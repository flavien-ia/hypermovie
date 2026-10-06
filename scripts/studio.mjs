#!/usr/bin/env node
// Le client de l'atelier, côté vidéo : tout ce que le harnais HyperMovie
// demande à la plateforme passe par ici.
//
// Même contrat que le client d'HyperBD, dont ce fichier reprend le cœur (la
// connexion, les appels, « du JSON, toujours ») : un seul endroit sait où vit
// le jeton et comment se forme une adresse. Un seul jeton sert aux deux
// harnais : sans accès propre, celui d'HyperBD est repris.
//
// Usage :
//   node studio.mjs <commande> [options]
//
//   connect --url <url> --token <jeton>    enregistre l'accès et le vérifie
//   me                                      qui suis-je, quelles clés j'ai
//   projects                                mes projets (tous genres)
//   new-video --title T --kind film|serie|teaser [--universe ID]
//                                           créer un projet vidéo
//   sequences <projet>                      les séquences d'un projet vidéo
//   sequence <id>                           le montage d'une séquence (plans, sons, fichiers)
//   import <projet> --manifeste <fichier.hypermovie.json> [--ffmpeg <chemin>] [--essai]
//                                           importer un montage et ses fichiers
//   drop-sequence <id>                      mettre une séquence à la corbeille
//
// Options communes : --url <adresse> remplace celle de l'accès enregistré
// (essayer un atelier lancé en local, par exemple).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

/** L'accès propre au harnais vidéo, et celui d'HyperBD, repris s'il est seul. */
const FICHIER_ACCES = join(homedir(), ".hypermovie", "acces.json");
const FICHIER_ACCES_BD = join(homedir(), ".hyperbd", "acces.json");

function lireAcces() {
  for (const f of [FICHIER_ACCES, FICHIER_ACCES_BD]) {
    if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  }
  throw new Error(
    "Aucun accès enregistré. Lancer `/video-connect` pour relier un compte de l'atelier.",
  );
}

function ecrireAcces(acces) {
  mkdirSync(dirname(FICHIER_ACCES), { recursive: true });
  writeFileSync(FICHIER_ACCES, JSON.stringify(acces, null, 2) + "\n", { mode: 0o600 });
}

/** Options de ligne de commande : `--cle valeur` et `--drapeau`. */
function opts(args) {
  const o = {};
  for (let i = 0; i < args.length; i++) {
    if (!args[i].startsWith("--")) continue;
    const cle = args[i].slice(2);
    const suivant = args[i + 1];
    if (suivant && !suivant.startsWith("--")) {
      o[cle] = suivant;
      i++;
    } else {
      o[cle] = true;
    }
  }
  return o;
}

const [, , commande, ...reste] = process.argv;
const o = opts(reste);
const arg = (i) => {
  const valeurs = [];
  for (let k = 0; k < reste.length; k++) {
    if (reste[k].startsWith("--")) {
      if (reste[k + 1] && !reste[k + 1].startsWith("--")) k++;
      continue;
    }
    valeurs.push(reste[k]);
  }
  return valeurs[i];
};

function accesCourant(acces) {
  const a = acces ?? lireAcces();
  return typeof o.url === "string" ? { ...a, url: o.url } : a;
}

async function appel(chemin, options = {}) {
  const { url, token } = accesCourant(options.acces);
  const reponse = await fetch(`${url.replace(/\/$/, "")}/api/v1${chemin}`, {
    method: options.method ?? "GET",
    headers: {
      authorization: `Bearer ${token}`,
      ...(options.body ? { "content-type": "application/json" } : {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const texte = await reponse.text();
  let data;
  try {
    data = texte ? JSON.parse(texte) : {};
  } catch {
    throw new Error(`Réponse illisible (${reponse.status}) : ${texte.slice(0, 200)}`);
  }
  if (!reponse.ok) {
    const m = data?.error?.message ?? `HTTP ${reponse.status}`;
    // Le détail des champs fautifs, pas seulement le message : sans lui, un
    // agent devine lequel il a mal rempli.
    const d = data?.error?.details;
    throw new Error(d ? `${m} ${JSON.stringify(d)}` : m);
  }
  return data;
}

// --- Le manifeste -------------------------------------------------------------

const FORMAT = "hypermovie-montage/1";

/** Les fichiers qu'un manifeste désigne, sans doublon, dans l'ordre où ils viennent (comme l'atelier). */
function fichiersDuManifeste(m) {
  const vus = new Set();
  for (const p of m.plans) {
    if (p.source?.type !== "noir" && p.source?.fichier) vus.add(p.source.fichier);
    if (p.vignette) vus.add(p.vignette);
  }
  for (const s of m.sons) vus.add(s.fichier);
  return [...vus];
}

/** Le ffmpeg de la machine : l'option, la variable, celui du PATH, ou celui de Python. */
function trouverFfmpeg() {
  const candidats = [o.ffmpeg, process.env.FFMPEG, "ffmpeg"].filter((c) => typeof c === "string");
  for (const c of candidats) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      /* suivant */
    }
  }
  try {
    const chemin = execFileSync(
      "python",
      ["-c", "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"],
      { encoding: "utf8" },
    ).trim();
    if (chemin) return chemin;
  } catch {
    /* pas de Python, ou pas le paquet */
  }
  return null;
}

/**
 * La durée et la définition d'un fichier, lues par ffmpeg (sa sortie
 * d'information). Sans ffmpeg, l'import se fait quand même : l'atelier saura
 * moins de choses sur les sons (leur longueur sur la bande).
 */
function mesurer(ffmpeg, chemin) {
  if (!ffmpeg) return { dureeS: null, largeur: null, hauteur: null };
  let sortie = "";
  try {
    execFileSync(ffmpeg, ["-hide_banner", "-i", chemin], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (e) {
    // ffmpeg sans fichier de sortie s'arrête en erreur : l'information est sur stderr.
    sortie = String(e.stderr ?? "");
  }
  const d = sortie.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const v = sortie.match(/Stream #[^\n]*Video:[^\n]*?(\d{2,5})x(\d{2,5})/);
  const image = /\.(png|jpe?g|webp)$/i.test(chemin);
  return {
    dureeS: d && !image ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : null,
    largeur: v ? Number(v[1]) : null,
    hauteur: v ? Number(v[2]) : null,
  };
}

/** Fait passer une liste de tâches, quelques-unes à la fois. */
async function parLots(elements, enMemeTemps, tache) {
  const file = [...elements];
  const ouvrier = async () => {
    for (let e = file.shift(); e !== undefined; e = file.shift()) await tache(e);
  };
  await Promise.all(Array.from({ length: Math.min(enMemeTemps, file.length) }, ouvrier));
}

const commandes = {
  async connect() {
    if (!o.url || !o.token) throw new Error("Il faut --url et --token.");
    const acces = { url: o.url, token: o.token };
    // Vérifié AVANT d'être enregistré : un accès gardé est un accès qui marche.
    const moi = await appel("/me", { acces });
    ecrireAcces(acces);
    return { ok: true, fichier: FICHIER_ACCES, ...moi };
  },
  me: () => appel("/me"),

  async projects() {
    const { projects } = await appel("/projects");
    return { projects: projects.filter((p) => !o.video || p.kind !== "bd") };
  },

  /** Un projet vidéo neuf. Sans --universe, l'atelier lui ouvre un univers à lui. */
  async "new-video"() {
    if (typeof o.title !== "string" || !o.title.trim()) throw new Error("Il faut --title <titre>.");
    const kind = typeof o.kind === "string" ? o.kind : "film";
    if (!["film", "serie", "teaser"].includes(kind)) {
      throw new Error("--kind vaut film, serie ou teaser.");
    }
    return appel("/projects", {
      method: "POST",
      body: {
        title: o.title.trim(),
        kind,
        ...(typeof o.universe === "string" ? { universeId: o.universe } : {}),
      },
    });
  },

  sequences: () => appel(`/projects/${arg(0)}/video`),
  sequence: () => appel(`/video/sequences/${arg(0)}`),
  "drop-sequence": () => appel(`/video/sequences/${arg(0)}`, { method: "DELETE" }),

  /**
   * Importer un montage : le manifeste, puis chacun de ses fichiers droit sur
   * le stockage du propriétaire du projet (adresses signées), puis
   * l'inscription de la séquence, d'un seul lot, quand tout est arrivé.
   * `--essai` vérifie tout sans rien envoyer.
   */
  async import() {
    const projet = arg(0);
    if (!projet) throw new Error("Il faut le projet : import <projet> --manifeste <fichier>.");
    if (typeof o.manifeste !== "string") throw new Error("Il faut --manifeste <fichier.hypermovie.json>.");
    const cheminManifeste = resolve(o.manifeste);
    const manifeste = JSON.parse(readFileSync(cheminManifeste, "utf8"));
    if (manifeste.format !== FORMAT) {
      throw new Error(`Le manifeste n'est pas au format « ${FORMAT} ».`);
    }
    const base = dirname(cheminManifeste);
    const noms = fichiersDuManifeste(manifeste);
    const manquants = noms.filter((n) => !existsSync(join(base, n)));
    if (manquants.length) {
      throw new Error(`Fichiers introuvables à côté du manifeste : ${manquants.slice(0, 5).join(", ")}`);
    }
    const octets = noms.reduce((t, n) => t + statSync(join(base, n)).size, 0);
    const ffmpeg = trouverFfmpeg();
    const mesures = new Map(noms.map((n) => [n, mesurer(ffmpeg, join(base, n))]));
    const images = manifeste.plans.reduce((t, p) => t + p.dureeImages, 0);
    const bilan = {
      titre: manifeste.titre,
      plans: manifeste.plans.length,
      sons: manifeste.sons.length,
      dureeS: images / manifeste.imagesParSeconde,
      fichiers: noms.length,
      mo: Math.round((octets / 1048576) * 10) / 10,
      mesures: ffmpeg ? "ffmpeg" : "aucune (ffmpeg introuvable)",
    };
    if (o.essai) return { essai: true, ...bilan };

    const { fichiers: adresses } = await appel(`/projects/${projet}/video/import/prepare`, {
      method: "POST",
      body: { fichiers: noms.map((nom) => ({ nom })) },
    });
    let envoyes = 0;
    await parLots(adresses, 4, async (a) => {
      const corps = readFileSync(join(base, a.nom));
      const r = await fetch(a.url, {
        method: "PUT",
        headers: { "content-type": a.mime },
        body: corps,
      });
      if (!r.ok) throw new Error(`Envoi refusé par le stockage (${r.status}) : ${a.nom}`);
      envoyes++;
      if (envoyes % 10 === 0) console.error(`… ${envoyes}/${adresses.length} fichiers envoyés`);
    });
    const r = await appel(`/projects/${projet}/video/import`, {
      method: "POST",
      body: {
        nomManifeste: cheminManifeste.split(/[\\/]/).at(-1),
        manifeste,
        fichiers: adresses.map((a) => ({ nom: a.nom, cle: a.cle, ...mesures.get(a.nom) })),
      },
    });
    const { url } = accesCourant();
    return {
      ...bilan,
      sequenceId: r.sequenceId,
      adresse: `${url.replace(/\/$/, "")}/projet/${projet}?sequence=${r.sequenceId}`,
    };
  },
};

const fn = commandes[commande];
if (!fn) {
  console.error(
    `Commande inconnue : ${commande ?? "(aucune)"}.\nConnues : ${Object.keys(commandes).join(", ")}.`,
  );
  process.exit(2);
}

// Le contrat est « du JSON, toujours », y compris pour dire non.
Promise.resolve()
  .then(fn)
  .then((r) => {
    console.log(JSON.stringify(r, null, 2));
  })
  .catch((e) => {
    console.log(JSON.stringify({ erreur: e.message, ...(e.details ?? {}) }, null, 2));
    // `exitCode` et non `exit()` : couper pendant qu'une requête se referme
    // fait planter libuv sous Windows (code 127 au lieu de 1).
    process.exitCode = 1;
  });

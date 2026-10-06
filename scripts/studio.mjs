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
//   universe <projet>                       personnages, variantes, décors, styles (et leurs id)
//   sequences <projet>                      les séquences d'un projet vidéo
//   sequence <id>                           le montage d'une séquence (plans, sons, fichiers)
//   import <projet> --manifeste <fichier.hypermovie.json> [--ffmpeg <chemin>] [--essai]
//                                           importer un montage et ses fichiers
//   drop-sequence <id>                      mettre une séquence à la corbeille
//   new-sequence <projet> --title T [--format 16:9|9:16|1:1|2.39:1] [--fps 24|25]
//   rename-sequence <id> --title T
//
//   La bande (un plan = une place, une durée, son découpage) :
//   plan <planId>                           un plan, ses plans-clés, ses prises, ses répliques
//   add-plan <sequenceId> [--name N] [--duration S | --frames N] [--at INDICE]
//            [--valeur V] [--angle A] [--mouvement M] [--action A] [--son S] [--pourquoi P]
//   set-plan <planId> [--name N] [--frames N] [--json <fichier>] [champs du découpage]
//   move-plan <planId> --at INDICE          split-plan <planId> --frame N
//   duplicate-plan <planId>                 drop-plan <planId>
//
//   Fabriquer (payant, sur les clés de qui appelle) :
//   key-frame <planId> [--precisions T] [--quality low|medium|high] [--count N]
//             [--model M] [--refs <fichier.json>]     dessiner le plan-clé (202)
//   animate <planId> [--consigne T] [--model M] [--duration S] [--definition 720p]
//           [--count N] [--mode depart|depart-sortie|reference] [--direct-sound]
//                                           animer depuis le plan-clé validé (202)
//   generation <id>                         où en est une génération
//   wait <id> [<id>...] [--every 20] [--max 900]       attendre qu'elles finissent
//   generations <sequenceId>                celles qui tournent dans la séquence
//   fetch-plan <planId> [--out <dossier>]   télécharger ses plans-clés et ses prises
//   validate <planId> <mediaId> [--exit]    ce que le plan joue (ou sa sortie visée)
//   like <mediaId> [--no]                   trash <mediaId>
//   models                                  le catalogue (durées, définitions, prix)
//   costs <projet>                          ce que le projet a coûté
//
//   Le son d'un plan :
//   lines <sequenceId>                      les répliques de la séquence
//   add-line <planId> --character <entryId> --text T [--direction D] [--offset S]
//   set-line <repliqueId> [--character ID|none] [--text T] [--direction D] [--offset S]
//   drop-line <repliqueId>                  say <repliqueId> [--no-extend]
//
//   Les voix de l'univers (le casting, que la personne écoute et choisit) :
//   voices <projet>
//   cast-voice <projet> --character <entryId> --description D --line L [--out <dossier>]
//   keep-voice <projet> --casting <dossier>/casting.json --choice N [--name N]
//   upload-voice <projet> --character <entryId> --name N --file <son> --attest
//   try-voice <voiceId> --text T [--direction D] [--out <fichier.mp3>]
//   retain-voice <voiceId>                  drop-voice <voiceId>
//   set-voice <voiceId> [--name N] [--stability 0-1] [--similarity 0-1] [--speed 0.7-1.2]
//   lexicon <projet>                        set-lexicon <projet> --file <lexique.json>
//
// Options communes : --url <adresse> remplace celle de l'accès enregistré
// (essayer un atelier lancé en local, par exemple).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";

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

/** Les arguments sans tiret, dans l'ordre (`wait id1 id2`). */
function positionnels() {
  const valeurs = [];
  for (let i = 0; arg(i) !== undefined; i++) valeurs.push(arg(i));
  return valeurs;
}

/** Une option obligatoire, ou une erreur qui dit laquelle manque. */
function exiger(nom) {
  const v = o[nom];
  if (v === undefined || v === true || String(v).trim() === "") throw new Error(`Il faut --${nom}.`);
  return String(v);
}

const lireJson = (chemin) => JSON.parse(readFileSync(resolve(chemin), "utf8"));

/** Ce qui est donné parmi les options, sous les noms de l'atelier. */
function champs(correspondance) {
  const r = {};
  for (const [option, [champ, nature]] of Object.entries(correspondance)) {
    const v = o[option];
    if (v === undefined) continue;
    r[champ] = nature === "nombre" ? Number(v) : nature === "drapeau" ? Boolean(v) : String(v);
  }
  return r;
}

/** Le découpage d'un plan, depuis les options (rien si aucune n'est donnée). */
function decoupageDesOptions() {
  const d = champs({
    valeur: ["valeur"],
    angle: ["angle"],
    mouvement: ["mouvement"],
    action: ["action"],
    son: ["son"],
    pourquoi: ["pourquoi"],
  });
  return Object.keys(d).length ? d : null;
}

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** Télécharger une adresse vers un fichier ; une data URI s'écrit directement. */
async function telecharger(adresse, chemin) {
  mkdirSync(dirname(chemin), { recursive: true });
  if (adresse.startsWith("data:")) {
    writeFileSync(chemin, Buffer.from(adresse.slice(adresse.indexOf(",") + 1), "base64"));
    return chemin;
  }
  const r = await fetch(adresse);
  if (!r.ok) throw new Error(`Téléchargement refusé (${r.status}) : ${chemin}`);
  writeFileSync(chemin, Buffer.from(await r.arrayBuffer()));
  return chemin;
}

/** La phrase que la personne accepte avant qu'une voix téléversée n'entre dans l'univers (la même que l'atelier). */
const ATTESTATION =
  "J’atteste avoir les droits sur cette voix : ce n’est ni une voix de bibliothèque, ni la voix d’une personne réelle sans son accord écrit.";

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

  /** La bibliothèque du projet : personnages (et variantes), décors, styles, avec leurs identifiants. */
  universe: () => appel(`/projects/${arg(0)}/universe`),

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

  async "new-sequence"() {
    const projet = arg(0);
    if (!projet) throw new Error("new-sequence <projet> --title <titre> [--format 16:9] [--fps 24].");
    return appel(`/projects/${projet}/video`, {
      method: "POST",
      body: { titre: exiger("title"), ...champs({ format: ["format"], fps: ["ips", "nombre"] }) },
    });
  },
  "rename-sequence": () =>
    appel(`/video/sequences/${arg(0)}`, { method: "PATCH", body: { titre: exiger("title") } }),

  // --- La bande ---------------------------------------------------------------------

  plan: () => appel(`/video/plans/${arg(0)}`),

  /** Un plan écrit, sans image encore : sa place, sa durée, son découpage. */
  "add-plan": () => {
    const decoupage = decoupageDesOptions();
    return appel(`/video/sequences/${arg(0)}/plans`, {
      method: "POST",
      body: {
        ...champs({
          name: ["nom"],
          duration: ["dureeS", "nombre"],
          frames: ["dureeImages", "nombre"],
          at: ["indice", "nombre"],
        }),
        ...(decoupage ? { decoupage } : {}),
      },
    });
  },

  /**
   * Régler un plan. Le découpage donné en options complète celui du plan (le
   * serveur le remplace en entier : on part de l'actuel). `--json` porte
   * n'importe quel champ de la route (fondus, refs, réglages...).
   */
  async "set-plan"() {
    const body = { ...(typeof o.json === "string" ? lireJson(o.json) : {}), ...champs({ name: ["nom"], frames: ["dureeImages", "nombre"] }) };
    const decoupage = decoupageDesOptions();
    if (decoupage) {
      const { plan } = await appel(`/video/plans/${arg(0)}`);
      body.decoupage = { ...(plan.decoupage ?? {}), ...decoupage };
    }
    return appel(`/video/plans/${arg(0)}`, { method: "PATCH", body });
  },
  "move-plan": () =>
    appel(`/video/plans/${arg(0)}/deplacer`, { method: "POST", body: { indice: Number(exiger("at")) } }),
  "split-plan": () =>
    appel(`/video/plans/${arg(0)}/couper`, { method: "POST", body: { aImages: Number(exiger("frame")) } }),
  "duplicate-plan": () => appel(`/video/plans/${arg(0)}/dupliquer`, { method: "POST" }),
  "drop-plan": () => appel(`/video/plans/${arg(0)}`, { method: "DELETE" }),

  // --- Fabriquer : le plan-clé, puis la prise -------------------------------------

  "key-frame": () =>
    appel(`/video/plans/${arg(0)}/plan-cle`, {
      method: "POST",
      body: {
        ...champs({
          precisions: ["precisions"],
          quality: ["qualite"],
          count: ["nombre", "nombre"],
          model: ["modele"],
        }),
        ...(typeof o.refs === "string" ? { refs: lireJson(o.refs) } : {}),
      },
    }),

  animate: () =>
    appel(`/video/plans/${arg(0)}/animer`, {
      method: "POST",
      body: champs({
        consigne: ["consigne"],
        model: ["modele"],
        duration: ["dureeS", "nombre"],
        definition: ["definition"],
        count: ["nombre", "nombre"],
        mode: ["mode"],
        "direct-sound": ["sonDirect", "drapeau"],
      }),
    }),

  generation: () => appel(`/video/generations/${arg(0)}`),
  generations: () => appel(`/video/sequences/${arg(0)}/generations`),

  /**
   * Attendre la fin de générations : un plan-clé prend une à trois minutes,
   * une prise une à dix. On demande des nouvelles toutes les `--every`
   * secondes (20 par défaut), au plus `--max` secondes (900).
   */
  async wait() {
    const ids = positionnels();
    if (!ids.length) throw new Error("wait <generationId> [<generationId>...].");
    const tous = Number(o.every ?? 20) * 1000;
    const limite = Date.now() + Number(o.max ?? 900) * 1000;
    const fini = new Map();
    for (;;) {
      for (const id of ids.filter((i) => !fini.has(i))) {
        const r = await appel(`/video/generations/${id}`);
        if (r.generation.statut === "fait" || r.generation.statut === "erreur") fini.set(id, r);
      }
      if (fini.size === ids.length || Date.now() > limite) break;
      await pause(tous);
    }
    return {
      termine: fini.size === ids.length,
      generations: ids.map((id) => fini.get(id) ?? { generation: { id, statut: "en_cours" } }),
    };
  },

  /** Les plans-clés et les prises d'un plan, téléchargés pour les regarder. */
  async "fetch-plan"() {
    const r = await appel(`/video/plans/${arg(0)}`);
    const dossier = resolve(typeof o.out === "string" ? o.out : `plan-${arg(0).slice(0, 8)}`);
    const fichiers = [];
    for (const f of r.fichiers) {
      if (!f.adresse) continue;
      const ext = f.genre === "video" ? "mp4" : (f.nom.split(".").pop() ?? "png");
      const chemin = join(dossier, `${f.role}-${f.id.slice(0, 8)}.${ext}`);
      await telecharger(f.adresse, chemin);
      fichiers.push({ id: f.id, role: f.role, aime: f.aime, chemin, joue: [r.plan.mediaId, r.plan.vignetteMediaId].includes(f.id) });
    }
    return { plan: r.plan.nom, etat: r.plan.etat, dossier, fichiers };
  },

  validate: () =>
    appel(`/video/plans/${arg(0)}/valider`, {
      method: "POST",
      body: o.exit ? { mediaId: arg(1) ?? null, sortie: true } : { mediaId: arg(1) },
    }),
  like: () => appel(`/video/fichiers/${arg(0)}`, { method: "PATCH", body: { aime: !o.no } }),
  trash: () => appel(`/video/fichiers/${arg(0)}`, { method: "DELETE" }),
  models: () => appel("/video/modeles"),
  costs: () => appel(`/projects/${arg(0)}/costs`),

  // --- Le son d'un plan -------------------------------------------------------------

  lines: () => appel(`/video/sequences/${arg(0)}/repliques`),
  "add-line": () =>
    appel(`/video/plans/${arg(0)}/repliques`, {
      method: "POST",
      body: champs({
        character: ["personnageId"],
        text: ["texte"],
        direction: ["didascalie"],
        offset: ["decalageS", "nombre"],
      }),
    }),
  "set-line": () => {
    const body = champs({ text: ["texte"], direction: ["didascalie"], offset: ["decalageS", "nombre"] });
    if (typeof o.character === "string") body.personnageId = o.character === "none" ? null : o.character;
    return appel(`/video/repliques/${arg(0)}`, { method: "PATCH", body });
  },
  "drop-line": () => appel(`/video/repliques/${arg(0)}`, { method: "DELETE" }),
  say: () => appel(`/video/repliques/${arg(0)}/dire`, { method: "POST", body: { allonger: !o["no-extend"] } }),

  // --- Les voix de l'univers ---------------------------------------------------------

  voices: () => appel(`/projects/${arg(0)}/universe/voix`),

  /**
   * Le casting d'une voix décrite : trois propositions qui disent la réplique
   * étalon, téléchargées pour que la personne les écoute. Le dossier garde un
   * `casting.json` : `keep-voice` le relit quand la personne a choisi.
   */
  async "cast-voice"() {
    const projet = arg(0);
    const demande = {
      entryId: exiger("character"),
      description: exiger("description"),
      repliqueEtalon: exiger("line"),
    };
    const { propositions } = await appel(`/projects/${projet}/universe/voix`, { method: "POST", body: demande });
    const dossier = resolve(typeof o.out === "string" ? o.out : `casting-${demande.entryId.slice(0, 8)}`);
    const ecoute = [];
    for (const [i, p] of propositions.entries()) {
      ecoute.push({ choix: i + 1, dureeS: p.dureeS, fichier: await telecharger(p.adresse, join(dossier, `proposition-${i + 1}.mp3`)) });
    }
    const casting = join(dossier, "casting.json");
    writeFileSync(casting, JSON.stringify({ projet, ...demande, propositions }, null, 2) + "\n");
    return { casting, propositions: ecoute };
  },

  /** Garder la proposition choisie par la personne (`--choice`, de 1 à 3). */
  async "keep-voice"() {
    const c = lireJson(exiger("casting"));
    const choix = Number(exiger("choice"));
    const p = c.propositions[choix - 1];
    if (!p) throw new Error(`Pas de proposition ${choix} dans ce casting.`);
    return appel(`/projects/${arg(0) ?? c.projet}/universe/voix/garder`, {
      method: "POST",
      body: {
        entryId: c.entryId,
        nom: typeof o.name === "string" ? o.name : `Voix ${choix}`,
        description: c.description,
        repliqueEtalon: c.repliqueEtalon,
        cle: p.cle,
        dureeS: p.dureeS ?? null,
        autres: c.propositions.map((x) => x.cle).filter((k) => k !== p.cle),
      },
    });
  },

  /**
   * Une voix depuis un fichier dont la personne a les droits. `--attest` ne
   * se passe qu'une fois qu'elle a accepté la phrase d'attestation.
   */
  async "upload-voice"() {
    const projet = arg(0);
    const fichier = resolve(exiger("file"));
    if (!o.attest) {
      throw new Error(`La personne doit d'abord accepter : « ${ATTESTATION} » Puis relancer avec --attest.`);
    }
    const { cle, mime, url } = await appel(`/projects/${projet}/universe/voix/televerser/preparer`, {
      method: "POST",
      body: { nom: basename(fichier) },
    });
    const r = await fetch(url, { method: "PUT", headers: { "content-type": mime }, body: readFileSync(fichier) });
    if (!r.ok) throw new Error(`Envoi refusé par le stockage (${r.status}).`);
    const { dureeS } = mesurer(trouverFfmpeg(), fichier);
    return appel(`/projects/${projet}/universe/voix/televerser`, {
      method: "POST",
      body: { entryId: exiger("character"), nom: exiger("name"), cle, dureeS, attestation: ATTESTATION },
    });
  },

  /** Faire dire une réplique à une voix, sans la poser : le son est écrit dans `--out`. */
  async "try-voice"() {
    const r = await appel(`/voix/${arg(0)}/essayer`, {
      method: "POST",
      body: { texte: exiger("text"), ...champs({ direction: ["didascalie"] }) },
    });
    const fichier = await telecharger(r.audio, resolve(typeof o.out === "string" ? o.out : `essai-${arg(0).slice(0, 8)}.mp3`));
    return { fichier, dureeS: r.dureeS, transcription: r.transcription };
  },
  "retain-voice": () => appel(`/voix/${arg(0)}/retenir`, { method: "POST" }),
  "drop-voice": () => appel(`/voix/${arg(0)}`, { method: "DELETE" }),

  /** Régler le jeu d'une voix : ce qui n'est pas donné reprend la valeur de l'atelier. */
  "set-voice": () => {
    const body = champs({ name: ["nom"] });
    if (o.stability !== undefined || o.similarity !== undefined || o.speed !== undefined) {
      body.reglages = {
        stabilite: Number(o.stability ?? 0.5),
        similarite: Number(o.similarity ?? 0.85),
        vitesse: Number(o.speed ?? 1),
      };
    }
    return appel(`/voix/${arg(0)}`, { method: "PATCH", body });
  },
  lexicon: () => appel(`/projects/${arg(0)}/universe/lexique`),
  "set-lexicon": () =>
    appel(`/projects/${arg(0)}/universe/lexique`, { method: "PUT", body: { entrees: lireJson(exiger("file")) } }),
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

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
//   connect [--url <url>] --token <jeton> [--autre-hote]   enregistre l'accès et le vérifie
//            (--token - : le jeton se lit sur l'entrée standard, masqué dans un terminal)
//            (https obligatoire ; un hôte autre que app.studio-entremondes.fr
//            : il exige --autre-hote, à ne passer que sur demande de la personne)
//   me                                      qui suis-je, quelles clés j'ai
//   parcours [--projet ID] [--activer] [--arreter] [--vu <etape>]   le tuto vidéo, étape par étape
//   projects [--video]                      mes projets (--video : les seuls projets vidéo)
//   new-video --title T --kind film|serie|teaser [--universe ID]
//             [--format 16:9|9:16|1:1|2.39:1] [--fps 24|25] [--duration S]
//                                           créer un projet vidéo (la durée : d'un épisode pour une série)
//   universe <projet>                       personnages, variantes, décors, cartes du monde, styles (et leurs id)
//   sequences <projet> [--trash]            les séquences d'un projet vidéo (--trash : et la corbeille)
//   sequence <id>                           le montage d'une séquence (plans, sons, fichiers)
//   import <projet> --manifeste <fichier.hypermovie.json> [--ffmpeg <chemin>] [--essai]
//                                           importer un montage et ses fichiers
//   drop-sequence <id>                      mettre une séquence à la corbeille
//   restore-sequence <id>                   la rendre (trente jours)
//   new-sequence <projet> --title T [--scene ID] [--format 16:9|9:16|1:1|2.39:1] [--fps 24|25]
//   rename-sequence <id> --title T
//
//   La bande (un plan = une place, une durée, son découpage) :
//   plan <planId>                           un plan, ses plans-clés, ses prises, ses répliques
//   add-plan <sequenceId> [--name N] [--duration S | --frames N] [--at INDICE]
//            [--valeur V] [--angle A] [--mouvement M] [--action A] [--son S] [--pourquoi P]
//   set-plan <planId> [--name N] [--frames N] [--json <fichier>] [champs du découpage]
//   move-plan <planId> --at INDICE          split-plan <planId> --frame N
//   duplicate-plan <planId>                 drop-plan <planId>
//   restore-plan <planId> [--at INDICE]     rendre un plan retiré (au bout par défaut)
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
//   archive <projet> [--out F.zip]          tout le projet (lignes, fichiers, univers) dans un .zip,
//                                           réimportable dans l'atelier (« Importer un projet »)
//
//   Fabriquer autrement (payant, sauf chain, set-nature et les notes) :
//   storyboard <sequenceId> --plans a,b,c [--refs <fichier.json>] [--precisions T] [--model M] [--quality Q]
//                                           les plans-clés d'un bloc dans une seule image, découpée (202)
//   block <sequenceId> --plans a,b,c [--definition 720p|1080p] [--draft] [--direct-sound] [--consigne T]
//                                           une prise Seedance qui enchaîne les plans d'un bloc (202)
//   animate-sequence <sequenceId> [--plans a,b,c]       animer les plans prêts, un par un
//   chain <planId>                          partir de la dernière image de la prise d'avant
//   set-nature <planId> --json <fichier>    carton, plan calculé, noir, image (le corps de la route)
//   final <mediaId>                         tirer un brouillon Seedance en définitive (1080p)
//   extend <mediaId> --duration S [--before] [--consigne T]  prolonger une prise (après, ou avant)
//   retouch <mediaId> --consigne T [--images a,b]       changer un élément d'une prise
//   notes <planId>                          add-note <planId> --text T [--at S] [--media ID] [--x X --y Y]
//   note-done <noteId> [--reopen]           régler une note de travail
//   recording <sequenceId> --file <son> [--project ID]   un enregistrement entier, réparti en répliques
//
//   Le son d'un plan :
//   lines <sequenceId>                      les répliques de la séquence
//   add-line <planId> --character <entryId> --text T [--direction D] [--offset S]
//   set-line <repliqueId> [--character ID|none] [--text T] [--direction D] [--offset S]
//            [--mouth image|hors-champ|off]
//   drop-line <repliqueId>                  say <repliqueId> [--no-extend]
//   import-line <repliqueId> --project ID --file <son> [--in-voice] [--no-extend]
//                                           l'enregistrement d'une réplique, tel quel (gratuit) ;
//                                           --in-voice : au timbre du personnage (payant)
//   restore-line <repliqueId>               restore-sound <sonId>
//
//   Les voix de l'univers (le casting, que la personne écoute et choisit) :
//   voices <projet>
//   cast-voice <projet> --character <entryId> --description D --line L [--out <dossier>]
//   keep-voice <projet> --casting <dossier>/casting.json --choice N [--name N]
//   upload-voice <projet> --character <entryId> --name N --file <son> --attest
//   try-voice <voiceId> --text T [--direction D] [--out <fichier.mp3>]
//   link-voice <projet> --character <entryId> --name N --id <id ElevenLabs> [--check]
//   voice <voiceId>                         une voix : réglages, effet, identifiant ElevenLabs
//   retain-voice <voiceId>                  drop-voice <voiceId> (à la corbeille)
//   voice-trash <projet>                    restore-voice <voiceId>
//   set-voice <voiceId> [--name N] [--stability 0-1] [--similarity 0-1] [--speed 0.7-1.2]
//             [--pitch 0.5-2] [--formants 0.7-1.5] [--intonation 0-2] [--robot 0-1]
//             [--robot-note 60-250] [--echo 0-1] [--no-effect] [--preset <nom|id> --project <projet>]
//   listen-voice <voiceId> [curseurs d'effet] [--on <essai.brut.mp3>] [--out <fichier.mp3>]   (gratuit)
//   voice-presets <projet>                  drop-voice-preset <projet> --preset <id>
//   save-voice-preset <projet> --name N [curseurs d'effet | --from-voice <voiceId>]
//   lexicon <projet>                        set-lexicon <projet> --file <lexique.json>
//
//   Le film entier, ses versions, ses relecteurs :
//   film <projet> [--episode ID]            le film assemblé (séquences, plans, sons, fichiers)
//   settings <projet>                       set-settings <projet> --json <réglages.json>
//   set-budget <projet> --usd N             le seul plafond du projet (jamais plus haut que celui
//                                           déjà posé : la personne le relève dans l'atelier)
//   bilan <projet> [--episode ID]           ce qu'on lit avant de figer
//   montages <projet>                       montage <id>
//   freeze <projet> [--name N] [--note T] [--episode ID]      figer un montage (V1, V2…)
//   links <projet>                          drop-link <lienId>
//   new-link <projet> [--label L] [--montage ID] [--episode ID] [--lang xx] [--password P]
//   feedback <projet> [--montage ID|courant]                   les retours des relecteurs
//   feedback-done <projet> --ids a,b,c [--reopen]
//   subtitles <projet> [--lang xx] [--format srt|vtt|json] [--episode ID] [--out <fichier>]
//   tirage <projet> [--montage ID] [--episode ID]              de quoi tirer le film avec ffmpeg
//   upload-master <montageId> --file <master.mp4> [--lang xx] [--lufs L] [--peak P]
//                                           (--lang : le master doublé, à côté de celui d'origine)
//   master <montageId> [--lang xx]          le master du montage, et les langues doublées
//
//   Le procédural et les coûts :
//   perimes <projet> [--sequence ID]        replay <planId> --what plan-cle|prise|voix [--line ID]
//   keep <planId> --what plan-cle|prise|voix [--line ID]       garder tel quel, au journal
//   replay-all <projet> --quote USD [--sequence ID] [--with-validated]
//   depenses <projet> [--balances]          ce que le projet a coûté, ses plafonds (et les soldes)
//   upload-lut <projet> --file <lut.cube> [--name N]          l'étalonnage par une LUT
//   drop-lut <projet>                       la retirer
//
//   L'univers, la banque, le labo :
//   ambiances <projet>                      set-ambiance <sequenceId> --decor <entryId>
//   bank <projet>                           reuse <planId> --sequence ID --at INDICE
//   lab <projet>                            test-move <projet> --character ID --image ID --model M [--duration S] [--definition 720p]
//
//   Les séries :
//   episodes <projet>                       new-episode <projet> [--title T]
//   set-episode <episodeId> [--title T] [--target S] [--synopsis T]    drop-episode <episodeId>
//   order-episodes <projet> --ids a,b,c     previously <episodeId> [--plans a,b,c] [--max S]
//
//   Les langues et le doublage :
//   translate <sequenceId> --lang xx [--all]                   traduire les répliques
//   dub <repliqueId> --lang xx              dub-sequence <sequenceId> --lang xx
//   lips <planId> --audio <voix-calée.wav> [--lang xx]         refaire les lèvres (Kling)
//
//   Le stockage, l'adaptation, l'agrandissement :
//   storage <projet>                        lighten <projet>
//   trash-list <projet>                     restore <projet> --ids a,b,c
//   empty-trash <projet> --confirm          définitif, après rapatriement et accord
//   albums <projet>                         adapt <projet> --album ID (--scene ID | --all)
//   upscale <mediaId> --target 1080|2160 [--model "Gaia CG"|Proteus|"Gaia 2"]
//
//   La Toile et l'univers (les mêmes noms que dans HyperBD) :
//   nodes <projet> [--ecartes]              node <id>
//   scenario <projet> --file <lot.json>     poser un lot de blocs et de liens (sans --file : lire)
//   write-node <id> --file <json>           set-status <id> --status S [--raison R]
//   promote <id> [--acte]                   reorder-scenes <projet> --file <{ orderedIds }>
//   drop-node <id>
//   docs <projet> [--kind K]                les textes du projet (brief, bible, voix...)
//   doc <id>                                un texte, corps compris
//   new-doc <projet> --kind K --title T --body-file F.md   (ou --file <json>)
//   write-doc <id> --body-file F.md [--title T]            (ou --file <json>)
//   journal <projet> [--limite N]           les décisions, et pourquoi
//   journal-add <projet> --text T [--decision]             (ou --file <json>) en consigner une
//   new-entry <projet> --kind character|decor|carte|style|text --name N [--snippet T] [--parent ID]   (carte : la carte du monde)
//   set-entry <projet> <entryId> [--name N] [--snippet T] [--mouvement T] [--cadre T] [--color #hex]
//   add-image <projet> <entryId> --file <image> [--star]   une image de référence existante (une fiche mère la range dans sa 1re variante)
//   universe-prompt <projet>                set-universe-prompt <projet> --body-file F.md   le prompt d'univers
//   cover <projet>                          set-cover <projet> --image ID | --output ID | --none   la couverture du projet
//   ambiance <projet> <entryId> [--description T --duration S]   l'ambiance d'un décor (la faire : payant)
//   upload-ambiance <projet> <entryId> --file <son> [--name N]   l'ambiance d'un décor, depuis un fichier
//
//   Toute autre route de l'API v1 :
//   call <GET|POST|PATCH|PUT|DELETE> </chemin> [--json <corps.json> | --body '{...}']
//
// Options communes : --url <adresse> remplace celle de l'accès enregistré
// (essayer un atelier lancé en local, par exemple). Une adresse qui n'est pas
// l'atelier officiel exige --autre-hote, à ne passer que sur demande de la personne.

import { execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";

/** L'accès propre au harnais vidéo, et celui d'HyperBD, repris s'il est seul. */
const FICHIER_ACCES = join(homedir(), ".hypermovie", "acces.json");
const FICHIER_ACCES_BD = join(homedir(), ".hyperbd", "acces.json");

/**
 * Branché au connecteur de l'atelier : le jeton de session (une heure) que
 * Claude obtient par l'outil `jeton_session` et passe à chaque appel, en
 * variable d'environnement. Il n'est jamais écrit sur le disque.
 */
function accesDeSession() {
  const jeton = process.env.STUDIO_SESSION?.trim();
  return jeton ? { url: `https://${ATELIER_OFFICIEL}`, token: jeton, session: true } : null;
}

function lireAcces() {
  const session = accesDeSession();
  if (session) return session;
  for (const f of [FICHIER_ACCES, FICHIER_ACCES_BD]) {
    if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  }
  throw new Error(
    "Aucun accès : appeler l'outil jeton_session du connecteur studio-entremondes, puis relancer la même commande précédée de STUDIO_SESSION=<le jeton> (sans jamais l'écrire dans un fichier). Si le connecteur n'est pas branché : `/video-connect`.",
  );
}

function ecrireAcces(acces) {
  mkdirSync(dirname(FICHIER_ACCES), { recursive: true });
  writeFileSync(FICHIER_ACCES, JSON.stringify(acces, null, 2) + "\n", { mode: 0o600 });
  // `mode` ne vaut qu'à la création : un fichier qui existait déjà garde ses
  // droits d'avant. On les resserre à chaque écriture. (Sous Windows, ce mode
  // ne protège rien : le fichier tient par les droits du profil utilisateur.)
  try {
    chmodSync(FICHIER_ACCES, 0o600);
  } catch {}
}

/**
 * Le jeton, lu sur l'entrée standard (`connect --token -`) : dans un terminal il
 * se colle sans s'afficher ; par un tube, il se lit tel quel. Il ne passe alors
 * ni par la ligne de commande ni par la conversation.
 */
async function lireJetonEntree() {
  const entree = process.stdin;
  if (entree.isTTY) {
    process.stderr.write("Colle ton jeton d'accès (il ne s'affiche pas), puis Entrée : ");
    entree.setRawMode(true);
    entree.resume();
    entree.setEncoding("utf8");
    const jeton = await new Promise((resoudre, rejeter) => {
      let tape = "";
      entree.on("data", (morceau) => {
        for (const c of morceau) {
          if (c === "\r" || c === "\n") return resoudre(tape);
          const code = c.charCodeAt(0);
          if (code === 3) return rejeter(new Error("Saisie du jeton annulée."));
          if (code === 127 || code === 8) tape = tape.slice(0, -1);
          else tape += c;
        }
      });
    }).finally(() => {
      entree.setRawMode(false);
      entree.pause();
      process.stderr.write("\n");
    });
    return jeton.trim();
  }
  let tout = "";
  entree.setEncoding("utf8");
  for await (const morceau of entree) tout += morceau;
  return tout.trim();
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

/** L'atelier officiel. Toute autre adresse se demande explicitement. */
const ATELIER_OFFICIEL = "app.studio-entremondes.fr";

/**
 * L'adresse à qui l'on confie le jeton. HTTPS obligatoire (sauf la machine
 * elle-même, pour un atelier de développement) ; un autre hôte que l'atelier
 * officiel n'est accepté que s'il a été demandé explicitement : à la connexion
 * (`connect --autre-hote`, noté dans le fichier d'accès), ou sur la commande
 * elle-même (`--url <adresse> --autre-hote`).
 */
function adresseAtelier(url, autreHote) {
  let u;
  try {
    u = new URL(String(url));
  } catch {
    throw new Error(`Adresse de l'atelier illisible : ${url}`);
  }
  const locale = ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
  if (u.protocol !== "https:" && !(u.protocol === "http:" && locale)) {
    throw new Error("Refusé : l'atelier se joint en https (seule la machine elle-même, localhost, peut être en http).");
  }
  if (u.username || u.password) throw new Error("Refusé : pas d'identifiants dans l'adresse de l'atelier.");
  if (u.hostname !== ATELIER_OFFICIEL && !autreHote) {
    throw new Error(
      `Refusé : ${u.hostname} n'est pas l'atelier officiel (${ATELIER_OFFICIEL}). Un autre atelier ne se relie que sur demande expresse de la personne (\`connect --autre-hote\`).`,
    );
  }
  return u.href.replace(/\/$/, "");
}

function accesCourant(acces) {
  const a = acces ?? lireAcces();
  const url = typeof o.url === "string" ? o.url : a.url;
  return { ...a, url: adresseAtelier(url, a.autreHote === true || o["autre-hote"] === true) };
}

async function appel(chemin, options = {}) {
  const { url: base, token } = accesCourant(options.acces);
  const reponse = await fetch(`${base}/api/v1${chemin}`, {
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
    if (reponse.status === 401 && process.env.STUDIO_SESSION) {
      throw new Error(
        "Jeton de session périmé (il dure une heure) ou accès retiré : en redemander un par l'outil jeton_session du connecteur studio-entremondes, puis relancer.",
      );
    }
    const m = data?.error?.message ?? `HTTP ${reponse.status}`;
    /**
     * Le DÉTAIL, pas seulement le message.
     *
     * L'atelier renvoie les champs fautifs (« status : valeur attendue parmi
     * idee, discute, valide, ecarte ») ; les jeter laissait « Requête
     * invalide. » tout seul, et un agent n'a plus qu'à deviner lequel des
     * quarante champs il a mal rempli. Chaque devinette est un aller-retour.
     */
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
const lireTexte = (chemin) => readFileSync(resolve(chemin), "utf8").replace(/\r\n?/g, "\n");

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

/** Les curseurs d'effet d'une voix, option du harnais vers champ de l'atelier (bornes dans lib/effets-voix.ts). */
const CURSEURS_EFFET = {
  pitch: "hauteur",
  formants: "formants",
  intonation: "intonation",
  robot: "robot",
  "robot-note": "robotHz",
  echo: "echo",
};
const EFFET_NEUTRE = { hauteur: 1, formants: 1, intonation: 1, robot: 0, robotHz: 131.25, echo: 0 };

/** L'effet donné en options, posé sur `base` (les curseurs absents gardent sa valeur) ; `null` si aucun n'est donné. */
function effetDesOptions(base) {
  const donnes = Object.entries(CURSEURS_EFFET).filter(([option]) => o[option] !== undefined && o[option] !== true);
  if (!donnes.length) return null;
  const effet = { ...EFFET_NEUTRE, ...(base ?? {}) };
  for (const [option, champ] of donnes) effet[champ] = Number(o[option]);
  return effet;
}

/** La phrase que la personne accepte avant qu'une voix téléversée n'entre dans l'univers (la même que l'atelier). */
const ATTESTATION =
  "J’atteste avoir les droits sur cette voix : ce n’est ni une voix de bibliothèque, ni la voix d’une personne réelle sans son accord écrit.";

/**
 * Envoyer un fichier sur le stockage du projet (adresse signée), puis
 * l'inscrire, pour un plan ou pour une piste, sous le rôle voulu.
 */
async function envoyerFichierDuProjet(projet, chemin, { role, planId } = {}) {
  const fichier = resolve(chemin);
  if (!existsSync(fichier)) throw new Error(`Fichier introuvable : ${fichier}`);
  const nom = basename(fichier);
  const { cle, mime, url } = await appel(`/projects/${projet}/video/fichiers/preparer`, {
    method: "POST",
    body: { nom },
  });
  const r = await fetch(url, { method: "PUT", headers: { "content-type": mime }, body: readFileSync(fichier) });
  if (!r.ok) throw new Error(`Envoi refusé par le stockage (${r.status}).`);
  const m = mesurer(trouverFfmpeg(), fichier);
  return appel(`/projects/${projet}/video/fichiers`, {
    method: "POST",
    body: { cle, nom, role, ...(planId ? { planId } : {}), dureeS: m.dureeS, largeur: m.largeur, hauteur: m.hauteur },
  });
}

/** Une liste d'identifiants séparés par des virgules. */
const liste = (v) =>
  String(v ?? "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

/** Une adresse avec ses paramètres (ceux qui sont donnés). */
function avecParametres(chemin, parametres) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(parametres)) if (typeof v === "string" && v) q.set(k, v);
  const t = q.toString();
  return t ? `${chemin}?${t}` : chemin;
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
    const url = typeof o.url === "string" ? o.url : `https://${ATELIER_OFFICIEL}`;
    if (typeof o.token !== "string") {
      throw new Error("Il faut --token <jeton>, ou --token - pour le lire sur l'entrée standard.");
    }
    const token = o.token === "-" ? await lireJetonEntree() : o.token;
    if (!token) throw new Error("Jeton vide.");
    const autreHote = o["autre-hote"] === true;
    const acces = { url: adresseAtelier(url, autreHote), token, ...(autreHote ? { autreHote: true } : {}) };
    // Vérifié AVANT d'être enregistré : un accès gardé est un accès qui marche.
    const moi = await appel("/me", { acces });
    ecrireAcces(acces);
    return { ok: true, fichier: FICHIER_ACCES, ...moi };
  },
  /** Qui suis-je, et sur quel atelier : l'adresse dit si l'accès vise l'atelier en ligne ou un atelier d'essai. */
  me: async () => ({ atelier: accesCourant().url, ...(await appel("/me")) }),

  /**
   * Le tuto vidéo, en miroir du Guide de l'atelier : ses étapes, dérivées des
   * données (rien ne s'y coche à la main, sauf un regard), avec pour chacune
   * le texte de l'atelier et celui de Claude.
   */
  parcours: () => {
    if (o.activer) {
      return appel("/parcours", {
        method: "POST",
        body: { action: "activer", harnais: "video", ...(typeof o.projet === "string" ? { projetId: o.projet } : {}) },
      });
    }
    if (o.arreter) return appel("/parcours", { method: "POST", body: { action: "arreter", harnais: "video" } });
    if (typeof o.vu === "string") {
      return appel("/parcours", { method: "POST", body: { action: "vu", harnais: "video", etape: o.vu } });
    }
    // `--projet` seul : l'état de ce film-là, sans le retenir comme celui du tuto.
    return appel(`/parcours?harnais=video${typeof o.projet === "string" ? `&projet=${encodeURIComponent(o.projet)}` : ""}`);
  },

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
    // Le format, la cadence et la durée visée (d'un épisode pour une série), dès la création.
    const video = champs({ format: ["format"], fps: ["ips", "nombre"], duration: ["dureeCibleS", "nombre"] });
    return appel("/projects", {
      method: "POST",
      body: {
        title: o.title.trim(),
        kind,
        ...(typeof o.universe === "string" ? { universeId: o.universe } : {}),
        ...(Object.keys(video).length ? { video } : {}),
      },
    });
  },

  /** La bibliothèque du projet : personnages (et variantes), décors, styles, avec leurs identifiants. */
  universe: () => appel(`/projects/${arg(0)}/universe`),

  sequences: () => appel(`/projects/${arg(0)}/video${o.trash ? "?corbeille=1" : ""}`),
  sequence: () => appel(`/video/sequences/${arg(0)}`),
  "drop-sequence": () => appel(`/video/sequences/${arg(0)}`, { method: "DELETE" }),
  "restore-sequence": () => appel(`/video/sequences/${arg(0)}/restaurer`, { method: "POST" }),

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
    if (!projet) throw new Error("new-sequence <projet> --title <titre> [--scene <sceneId>] [--format 16:9] [--fps 24].");
    return appel(`/projects/${projet}/video`, {
      method: "POST",
      body: { titre: exiger("title"), ...champs({ scene: ["sceneId"], format: ["format"], fps: ["ips", "nombre"] }) },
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
  "restore-plan": () =>
    appel(`/video/plans/${arg(0)}/restaurer`, { method: "POST", body: o.at !== undefined ? { indice: Number(o.at) } : {} }),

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

  /**
   * L'archive complète du projet (lignes, fichiers, univers) dans un .zip, à
   * garder sur cette machine : la même que « Exporter le projet » de
   * l'atelier, réimportable par « Importer un projet ». Réservé au
   * propriétaire. L'avancement s'écrit sur stderr.
   */
  async archive() {
    const { exporterProjet } = await import("./archive-projet.mjs");
    const { resolve } = await import("node:path");
    const sortie = resolve(typeof o.out === "string" ? o.out : `${arg(0)}-archive.zip`);
    return exporterProjet({
      appel,
      projet: arg(0),
      sortie,
      onProgres: (t) => process.stderr.write(`${t}
`),
    });
  },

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
    const body = champs({ text: ["texte"], direction: ["didascalie"], offset: ["decalageS", "nombre"], mouth: ["bouche"] });
    if (typeof o.character === "string") body.personnageId = o.character === "none" ? null : o.character;
    return appel(`/video/repliques/${arg(0)}`, { method: "PATCH", body });
  },
  "drop-line": () => appel(`/video/repliques/${arg(0)}`, { method: "DELETE" }),
  "restore-line": () => appel(`/video/repliques/${arg(0)}/restaurer`, { method: "POST" }),
  "restore-sound": () => appel(`/video/sons/${arg(0)}/restaurer`, { method: "POST" }),
  say: () => appel(`/video/repliques/${arg(0)}/dire`, { method: "POST", body: { allonger: !o["no-extend"] } }),
  /** Poser l'enregistrement d'une seule réplique, tel quel ou ramené au timbre de son personnage. */
  async "import-line"() {
    const media = await envoyerFichierDuProjet(exiger("project"), exiger("file"), { role: "voix" });
    return appel(`/video/repliques/${arg(0)}/importer`, {
      method: "POST",
      body: { mediaId: media.id, mode: o["in-voice"] ? "a-la-voix" : "tel-quel", allonger: !o["no-extend"] },
    });
  },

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
    if (!existsSync(fichier)) throw new Error(`Fichier introuvable : ${fichier}`);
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
    // Le brut (avant effet) se garde à côté : `listen-voice --on` le retraite sans repayer la synthèse.
    const brut = r.brut ? await telecharger(r.brut, fichier.replace(/\.mp3$/i, "") + ".brut.mp3") : null;
    return { fichier, brut, dureeS: r.dureeS, transcription: r.transcription };
  },

  /**
   * Brancher une voix du compte ElevenLabs de la personne (son identifiant, « Copy
   * voice ID » dans My Voices). `--check` dit seulement si elle y est. Rien n'est dépensé.
   */
  "link-voice": () => {
    const projet = arg(0);
    const voixExterneId = exiger("id");
    if (o.check) {
      return appel(`/projects/${projet}/universe/voix/brancher`, { method: "POST", body: { voixExterneId, verifier: true } });
    }
    return appel(`/projects/${projet}/universe/voix/brancher`, {
      method: "POST",
      body: { entryId: exiger("character"), nom: exiger("name"), voixExterneId },
    });
  },
  voice: () => appel(`/voix/${arg(0)}`),
  "retain-voice": () => appel(`/voix/${arg(0)}/retenir`, { method: "POST" }),
  "drop-voice": () => appel(`/voix/${arg(0)}`, { method: "DELETE" }),
  "voice-trash": () => appel(`/projects/${arg(0)}/universe/voix/corbeille`),
  "restore-voice": () => appel(`/voix/${arg(0)}/restaurer`, { method: "POST" }),

  /**
   * Régler une voix : son nom, son jeu, son effet. L'atelier remplace les
   * réglages en entier : on relit la voix d'abord, et ce qui n'est pas donné
   * garde sa valeur, effet compris. `--no-effect` le retire ; `--preset` pose
   * un préréglage de la personne (copié dans la voix), retouchable par les curseurs.
   */
  async "set-voice"() {
    const voiceId = arg(0);
    const body = champs({ name: ["nom"] });
    const jeu = o.stability !== undefined || o.similarity !== undefined || o.speed !== undefined;
    const curseurs = Object.keys(CURSEURS_EFFET).some((c) => o[c] !== undefined);
    if (jeu || curseurs || o["no-effect"] || o.preset) {
      const v = await appel(`/voix/${voiceId}`);
      let effet = v.reglages.effet ?? null;
      if (o.preset) {
        const { prereglages } = await appel(`/projects/${exiger("project")}/universe/voix/prereglages`);
        const p = prereglages.find((x) => x.id === o.preset || x.nom === o.preset);
        if (!p) throw new Error(`Pas de préréglage « ${o.preset} » : voir voice-presets.`);
        effet = p.effet;
      }
      if (o["no-effect"]) effet = null;
      effet = effetDesOptions(effet) ?? effet;
      body.reglages = {
        stabilite: o.stability !== undefined ? Number(o.stability) : v.reglages.stabilite,
        similarite: o.similarity !== undefined ? Number(o.similarity) : v.reglages.similarite,
        vitesse: o.speed !== undefined ? Number(o.speed) : v.reglages.vitesse,
        // Un effet au neutre ne s'enregistre pas : l'atelier le retire de lui-même.
        ...(effet ? { effet } : {}),
      };
    }
    if (!Object.keys(body).length) throw new Error("Rien à régler : --name, le jeu ou les curseurs d'effet.");
    await appel(`/voix/${voiceId}`, { method: "PATCH", body });
    return appel(`/voix/${voiceId}`);
  },

  /**
   * Écouter un effet avant de le poser, sans rien dépenser chez ElevenLabs : les
   * curseurs donnés s'ajoutent à l'effet de la voix. Sur l'essai brut `--on`
   * (écrit par try-voice), sinon sur les vingt premières secondes de l'étalon.
   */
  async "listen-voice"() {
    const voiceId = arg(0);
    const v = await appel(`/voix/${voiceId}`);
    const effet = effetDesOptions(v.reglages.effet) ?? v.reglages.effet ?? EFFET_NEUTRE;
    const body = { effet };
    if (typeof o.on === "string") {
      body.brut = `data:audio/mpeg;base64,${readFileSync(resolve(o.on)).toString("base64")}`;
    }
    const r = await appel(`/voix/${voiceId}/ecouter`, { method: "POST", body });
    const fichier = await telecharger(r.audio, resolve(typeof o.out === "string" ? o.out : `ecoute-${voiceId.slice(0, 8)}.mp3`));
    return { fichier, effet, surEtalon: r.surEtalon };
  },

  "voice-presets": () => appel(`/projects/${arg(0)}/universe/voix/prereglages`),
  async "save-voice-preset"() {
    const projet = arg(0);
    let effet = effetDesOptions(null);
    if (typeof o["from-voice"] === "string") {
      const v = await appel(`/voix/${o["from-voice"]}`);
      effet = effetDesOptions(v.reglages.effet) ?? v.reglages.effet ?? null;
    }
    if (!effet) throw new Error("Donne les curseurs d'effet, ou --from-voice <voiceId> d'une voix qui a un effet.");
    return appel(`/projects/${projet}/universe/voix/prereglages`, {
      method: "POST",
      body: { nom: exiger("name"), effet },
    });
  },
  "drop-voice-preset": () =>
    appel(`/projects/${arg(0)}/universe/voix/prereglages/${exiger("preset")}`, { method: "DELETE" }),
  lexicon: () => appel(`/projects/${arg(0)}/universe/lexique`),
  "set-lexicon": () =>
    appel(`/projects/${arg(0)}/universe/lexique`, { method: "PUT", body: { entrees: lireJson(exiger("file")) } }),

  // --- Fabriquer autrement : par blocs, retoucher, prolonger, tirer en définitive ----------
  storyboard: () =>
    appel(`/video/sequences/${arg(0)}/storyboard`, {
      method: "POST",
      body: {
        planIds: liste(exiger("plans")),
        ...(typeof o.refs === "string" ? { refs: lireJson(o.refs) } : {}),
        ...champs({ precisions: ["precisions"], model: ["modele"], quality: ["qualite"] }),
      },
    }),
  block: () =>
    appel(`/video/sequences/${arg(0)}/bloc`, {
      method: "POST",
      body: {
        planIds: liste(exiger("plans")),
        ...champs({
          definition: ["definition"],
          consigne: ["consigne"],
          draft: ["brouillon", "drapeau"],
          "direct-sound": ["sonDirect", "drapeau"],
        }),
      },
    }),
  "animate-sequence": () =>
    appel(`/video/sequences/${arg(0)}/animer`, {
      method: "POST",
      body: typeof o.plans === "string" ? { planIds: liste(o.plans) } : {},
    }),
  chain: () => appel(`/video/plans/${arg(0)}/enchainer`, { method: "POST" }),
  "set-nature": () => appel(`/video/plans/${arg(0)}/nature`, { method: "POST", body: lireJson(exiger("json")) }),
  final: () => appel(`/video/fichiers/${arg(0)}/definitive`, { method: "POST" }),
  extend: () =>
    appel(`/video/fichiers/${arg(0)}/prolonger`, {
      method: "POST",
      body: { sens: o.before ? "avant" : "apres", dureeS: Number(exiger("duration")), ...champs({ consigne: ["consigne"] }) },
    }),
  retouch: () =>
    appel(`/video/fichiers/${arg(0)}/retoucher`, {
      method: "POST",
      body: { consigne: exiger("consigne"), ...(typeof o.images === "string" ? { imageIds: liste(o.images) } : {}) },
    }),
  notes: () => appel(`/video/plans/${arg(0)}/commentaires`),
  "add-note": () =>
    appel(`/video/plans/${arg(0)}/commentaires`, {
      method: "POST",
      body: {
        texte: exiger("text"),
        instantS: Number(o.at ?? 0),
        ...(typeof o.media === "string" ? { mediaId: o.media } : {}),
        ...(o.x !== undefined && o.y !== undefined ? { x: Number(o.x), y: Number(o.y) } : {}),
      },
    }),
  "note-done": () => appel(`/video/commentaires/${arg(0)}`, { method: "PATCH", body: { resolu: !o.reopen } }),
  /** Un enregistrement entier (des comédiens d'une traite) : l'atelier le transcrit et pose chaque réplique. */
  async recording() {
    let projet = typeof o.project === "string" ? o.project : null;
    if (!projet) {
      const seq = await appel(`/video/sequences/${arg(0)}`);
      const premier = seq.plans?.[0]?.id;
      if (premier) projet = (await appel(`/video/plans/${premier}`)).projectId ?? null;
    }
    if (!projet) throw new Error("Il faut --project <projet>.");
    const media = await envoyerFichierDuProjet(projet, exiger("file"), { role: "voix" });
    return appel(`/video/sequences/${arg(0)}/enregistrement`, { method: "POST", body: { mediaId: media.id } });
  },

  // --- Le film entier, ses versions, ses relecteurs -----------------------------------
  film: () => appel(avecParametres(`/projects/${arg(0)}/video/film`, { episode: o.episode })),
  settings: () => appel(`/projects/${arg(0)}/video/reglages`),
  "set-settings": () => appel(`/projects/${arg(0)}/video/reglages`, { method: "PATCH", body: lireJson(exiger("json")) }),
  /** Poser le seul plafond du projet. Le relever n'appartient qu'à la personne, dans l'atelier. */
  async "set-budget"() {
    const brut = exiger("usd");
    const usd = Number(brut);
    if (!String(brut).trim() || !Number.isFinite(usd) || usd < 0) throw new Error("--usd attend un montant en dollars (par exemple 40).");
    const { plafonds } = await appel(`/projects/${arg(0)}/video/reglages`);
    const actuel = plafonds?.projetUsd ?? null;
    if (actuel !== null && usd > actuel) {
      throw new Error(`Le projet a déjà un plafond plus bas (${actuel} $) : il reste. Seule la personne le relève, dans les dépenses du film, dans l'atelier.`);
    }
    return appel(`/projects/${arg(0)}/video/reglages`, { method: "PATCH", body: { plafonds: { projetUsd: usd } } });
  },
  bilan: () => appel(avecParametres(`/projects/${arg(0)}/video/montages/bilan`, { episode: o.episode })),
  montages: () => appel(`/projects/${arg(0)}/video/montages`),
  montage: () => appel(`/video/montages/${arg(0)}`),
  freeze: () =>
    appel(`/projects/${arg(0)}/video/montages`, {
      method: "POST",
      body: { ...champs({ name: ["nom"], note: ["note"] }), ...(typeof o.episode === "string" ? { episodeId: o.episode } : {}) },
    }),
  links: () => appel(`/projects/${arg(0)}/video/liens`),
  "new-link": () =>
    appel(`/projects/${arg(0)}/video/liens`, {
      method: "POST",
      body: {
        ...champs({ label: ["label"], lang: ["langue"], password: ["password"] }),
        ...(typeof o.montage === "string" ? { montageId: o.montage } : {}),
        ...(typeof o.episode === "string" ? { episodeId: o.episode } : {}),
      },
    }),
  "drop-link": () => appel(`/video/liens/${arg(0)}`, { method: "DELETE" }),
  feedback: () => appel(avecParametres(`/projects/${arg(0)}/video/retours`, { montage: o.montage })),
  "feedback-done": () =>
    appel(`/projects/${arg(0)}/video/retours`, { method: "PATCH", body: { ids: liste(exiger("ids")), traite: !o.reopen } }),
  async subtitles() {
    const format = typeof o.format === "string" ? o.format : "srt";
    const chemin = avecParametres(`/projects/${arg(0)}/video/sous-titres`, { langue: o.lang, format, episode: o.episode });
    if (format === "json") return appel(chemin);
    const { url, token } = accesCourant();
    const r = await fetch(`${url.replace(/\/$/, "")}/api/v1${chemin}`, { headers: { authorization: `Bearer ${token}` } });
    const texte = await r.text();
    if (!r.ok) throw new Error(texte.slice(0, 300));
    const sortie = resolve(typeof o.out === "string" ? o.out : `sous-titres${o.lang ? `.${o.lang}` : ""}.${format}`);
    writeFileSync(sortie, texte);
    return { fichier: sortie, octets: Buffer.byteLength(texte) };
  },
  tirage: () => appel(avecParametres(`/projects/${arg(0)}/video/tirage`, { montage: o.montage, episode: o.episode })),
  master: () => appel(avecParametres(`/video/montages/${arg(0)}/master`, { langue: o.lang })),
  /** Poser un master tiré hors de l'atelier (par ffmpeg) sur son montage figé : celui d'origine, ou (`--lang`) un master doublé. */
  async "upload-master"() {
    const montage = arg(0);
    // Une langue mal écrite ne doit jamais faire remplacer le master d'origine.
    if (o.lang !== undefined && !/^[a-z]{2}$/.test(String(o.lang))) throw new Error("--lang attend une langue en deux lettres (par exemple en).");
    const fichier = resolve(exiger("file"));
    if (!existsSync(fichier)) throw new Error(`Fichier introuvable : ${fichier}`);
    const octets = statSync(fichier).size;
    const { key, uploadUrl, contentType } = await appel(`/video/montages/${montage}/master`, { method: "POST", body: { octets } });
    const r = await fetch(uploadUrl, { method: "PUT", headers: { "content-type": contentType }, body: readFileSync(fichier) });
    if (!r.ok) throw new Error(`Envoi refusé par le stockage (${r.status}).`);
    const m = mesurer(trouverFfmpeg(), fichier);
    return appel(`/video/montages/${montage}/master`, {
      method: "PUT",
      body: {
        key,
        dureeS: m.dureeS ?? 0,
        largeur: m.largeur ?? 1920,
        hauteur: m.hauteur ?? 1080,
        lufs: o.lufs !== undefined ? Number(o.lufs) : null,
        creteDbfs: o.peak !== undefined ? Number(o.peak) : null,
        ...(o.lang !== undefined ? { langue: o.lang } : {}),
      },
    });
  },

  // --- Le procédural et les coûts --------------------------------------------------
  perimes: () => appel(avecParametres(`/projects/${arg(0)}/video/perimes`, { sequence: o.sequence })),
  replay: () =>
    appel(`/video/plans/${arg(0)}/rejouer`, {
      method: "POST",
      body: { quoi: exiger("what"), ...(typeof o.line === "string" ? { repliqueId: o.line } : {}) },
    }),
  keep: () =>
    appel(`/video/plans/${arg(0)}/garder`, {
      method: "POST",
      body: { quoi: exiger("what"), ...(typeof o.line === "string" ? { repliqueId: o.line } : {}) },
    }),
  "replay-all": () =>
    appel(`/projects/${arg(0)}/video/perimes`, {
      method: "POST",
      body: {
        devisUsd: Number(exiger("quote")),
        ...(typeof o.sequence === "string" ? { sequenceId: o.sequence } : {}),
        avecValides: Boolean(o["with-validated"]),
      },
    }),
  depenses: () => appel(`/projects/${arg(0)}/video/depenses${o.balances ? "?soldes=1" : ""}`),
  /** L'étalonnage par une LUT (`.cube`) : envoyée sur le stockage, lue et vérifiée par l'atelier. */
  async "upload-lut"() {
    const fichier = resolve(exiger("file"));
    if (!existsSync(fichier)) throw new Error(`Fichier introuvable : ${fichier}`);
    const { key, uploadUrl, contentType } = await appel(`/projects/${arg(0)}/video/lut`, { method: "POST" });
    const r = await fetch(uploadUrl, { method: "PUT", headers: { "content-type": contentType }, body: readFileSync(fichier) });
    if (!r.ok) throw new Error(`Envoi refusé par le stockage (${r.status}).`);
    const nom = typeof o.name === "string" ? o.name : basename(fichier);
    return appel(`/projects/${arg(0)}/video/lut`, { method: "PUT", body: { key, nom } });
  },
  "drop-lut": () => appel(`/projects/${arg(0)}/video/lut`, { method: "DELETE" }),

  // --- L'univers, la banque, le labo -------------------------------------------------
  ambiances: () => appel(`/projects/${arg(0)}/video/ambiances`),
  "set-ambiance": () => appel(`/video/sequences/${arg(0)}/ambiance`, { method: "POST", body: { entryId: exiger("decor") } }),
  bank: () => appel(`/projects/${arg(0)}/video/banque`),
  async reuse() {
    const plan = await appel(`/video/plans/${arg(0)}`);
    const projet = plan.projectId ?? plan.plan?.projectId ?? exiger("project");
    return appel(`/projects/${projet}/video/banque`, {
      method: "POST",
      body: { planId: arg(0), sequenceId: exiger("sequence"), indice: Number(o.at ?? 5000) },
    });
  },
  lab: () => appel(`/projects/${arg(0)}/video/labo`),
  "test-move": () =>
    appel(`/projects/${arg(0)}/video/labo`, {
      method: "POST",
      body: {
        entryId: exiger("character"),
        imageId: exiger("image"),
        modele: exiger("model"),
        dureeS: Number(o.duration ?? 5),
        definition: typeof o.definition === "string" ? o.definition : "720p",
        ...champs({ consigne: ["consigne"] }),
      },
    }),

  // --- Les séries ---------------------------------------------------------------------
  episodes: () => appel(`/projects/${arg(0)}/video/episodes`),
  "new-episode": () => appel(`/projects/${arg(0)}/video/episodes`, { method: "POST", body: champs({ title: ["titre"] }) }),
  "set-episode": () =>
    appel(`/video/episodes/${arg(0)}`, {
      method: "PATCH",
      body: champs({ title: ["titre"], target: ["dureeCibleS", "nombre"], synopsis: ["synopsis"] }),
    }),
  "drop-episode": () => appel(`/video/episodes/${arg(0)}`, { method: "DELETE" }),
  "order-episodes": () => appel(`/projects/${arg(0)}/video/episodes`, { method: "PUT", body: { ids: liste(exiger("ids")) } }),
  async previously() {
    if (typeof o.plans !== "string") return appel(`/video/episodes/${arg(0)}/precedemment`);
    return appel(`/video/episodes/${arg(0)}/precedemment`, {
      method: "POST",
      body: { planIds: liste(o.plans), ...(o.max !== undefined ? { dureeMaxS: Number(o.max) } : {}) },
    });
  },

  // --- Les langues et le doublage ------------------------------------------------------
  translate: () =>
    appel(`/video/sequences/${arg(0)}/traduire`, { method: "POST", body: { langue: exiger("lang"), tout: Boolean(o.all) } }),
  dub: () => appel(`/video/repliques/${arg(0)}/doubler`, { method: "POST", body: { langue: exiger("lang") } }),
  /** Doubler toutes les répliques traduites d'une séquence qui ne le sont pas encore (une à une). */
  async "dub-sequence"() {
    const langue = exiger("lang");
    const { repliques } = await appel(`/video/sequences/${arg(0)}/repliques`);
    const resultats = [];
    for (const r of repliques ?? []) {
      const t = r.traductions?.[langue];
      const aJour = t?.texte?.trim() && (t.source === undefined || t.source === r.texte);
      const doublee = t?.sonId && t?.voixMediaId && (!t.texteDit || t.texteDit === t.texte);
      if (!r.personnageId || !aJour || doublee) continue;
      try {
        const d = await appel(`/video/repliques/${r.id}/doubler`, { method: "POST", body: { langue } });
        resultats.push({ repliqueId: r.id, dureeS: d.dureeS, depasseS: d.depasseS, transcription: d.transcription });
      } catch (e) {
        resultats.push({ repliqueId: r.id, erreur: e.message });
        break;
      }
    }
    return { langue, doublees: resultats.filter((r) => !r.erreur).length, resultats };
  },
  /** Refaire les lèvres d'un plan sur sa voix calée (un son de toute la durée de la prise). */
  async lips() {
    const planId = arg(0);
    const plan = await appel(`/video/plans/${planId}`);
    const projet = plan.projectId ?? plan.plan?.projectId ?? exiger("project");
    const media = await envoyerFichierDuProjet(projet, exiger("audio"), { role: "audio-levres", planId });
    return appel(`/video/plans/${planId}/levres`, {
      method: "POST",
      body: { langue: typeof o.lang === "string" ? o.lang : null, audioMediaId: media.id },
    });
  },

  // --- Le stockage, l'adaptation, l'agrandissement -------------------------------------------
  storage: () => appel(`/projects/${arg(0)}/video/stockage`),
  lighten: () => appel(`/projects/${arg(0)}/video/stockage/alleger`, { method: "POST" }),
  "trash-list": () => appel(`/projects/${arg(0)}/video/stockage/corbeille`),
  restore: () =>
    appel(`/projects/${arg(0)}/video/stockage/corbeille`, { method: "POST", body: { restaurer: liste(exiger("ids")) } }),
  async "empty-trash"() {
    if (!o.confirm) throw new Error("Définitif : relancer avec --confirm, après accord de la personne.");
    return appel(`/projects/${arg(0)}/video/stockage/corbeille`, { method: "POST", body: { vider: true } });
  },
  albums: () => appel(`/projects/${arg(0)}/video/adaptation`),
  /** Adapter une scène d'un album, ou toutes celles qui ne le sont pas encore et qui ont au moins une planche (`--all`), une à une. */
  async adapt() {
    const projet = arg(0);
    const albumId = exiger("album");
    if (typeof o.scene === "string") {
      return appel(`/projects/${projet}/video/adaptation`, { method: "POST", body: { albumId, sceneId: o.scene } });
    }
    if (!o.all) throw new Error("Il faut --scene <id> ou --all.");
    const { albums } = await appel(`/projects/${projet}/video/adaptation`);
    const album = (albums ?? []).find((a) => a.id === albumId);
    if (!album) throw new Error("Cet album n'est pas adaptable depuis ce film (même univers, droit de lecture).");
    // Une scène sans planche n'a rien à adapter : elle donnerait une séquence vide. On la saute, et on le dit.
    const restantes = album.scenes.filter((x) => !x.adapteeEn);
    const sautees = restantes.filter((x) => !(x.planches > 0)).map((x) => x.titre);
    const faites = [];
    for (const sc of restantes.filter((x) => x.planches > 0)) {
      faites.push({ scene: sc.titre, ...(await appel(`/projects/${projet}/video/adaptation`, { method: "POST", body: { albumId, sceneId: sc.id } })) });
    }
    return { adaptees: faites.length, scenes: faites, sansPlanche: sautees };
  },
  upscale: () =>
    appel(`/video/fichiers/${arg(0)}/agrandir`, {
      method: "POST",
      body: { cible: Number(exiger("target")), ...(typeof o.model === "string" ? { modele: o.model } : {}) },
    }),

  // --- La Toile ---------------------------------------------------------------------
  nodes: () => appel(`/projects/${arg(0)}/nodes${o.ecartes ? "?ecartes=1" : ""}`),
  node: () => appel(`/nodes/${arg(0)}`),
  /** Poser un lot de blocs et de liens d'un coup (sans `--file` : lire la Toile). */
  scenario: () =>
    o.file
      ? appel(`/projects/${arg(0)}/scenario`, { method: "POST", body: lireJson(String(o.file)) })
      : appel(`/projects/${arg(0)}/nodes${o.ecartes ? "?ecartes=1" : ""}`),
  "write-node": () => appel(`/nodes/${arg(0)}`, { method: "PATCH", body: lireJson(exiger("file")) }),
  "set-status": () =>
    appel(`/nodes/${arg(0)}/status`, {
      method: "POST",
      body: { status: typeof o.status === "string" ? o.status : "valide", ...(typeof o.raison === "string" ? { raison: o.raison } : {}) },
    }),
  promote: () => appel(`/nodes/${arg(0)}/promote`, { method: "POST", body: { type: o.acte ? "acte" : "scene" } }),
  "reorder-scenes": () => appel(`/projects/${arg(0)}/nodes/reorder`, { method: "POST", body: lireJson(exiger("file")) }),
  "drop-node": () => appel(`/nodes/${arg(0)}`, { method: "DELETE" }),

  // --- Les textes du projet, le journal (le même cœur que dans HyperBD) ------------------
  docs: () => appel(`/projects/${arg(0)}/docs${typeof o.kind === "string" ? `?kind=${o.kind}` : ""}`),
  doc: () => appel(`/docs/${arg(0)}`),
  /**
   * Un texte du projet : un JSON complet (`--file`), ou un Markdown (`--body-file`)
   * avec son genre et son titre. Une bible s'écrit en Markdown, pas en JSON échappé.
   */
  "new-doc": () => {
    if (typeof o.file === "string") return appel(`/projects/${arg(0)}/docs`, { method: "POST", body: lireJson(o.file) });
    if (typeof o["body-file"] !== "string" || typeof o.kind !== "string") {
      throw new Error("Il faut --file <JSON>, ou --kind <genre> --body-file <texte.md> [--title T].");
    }
    return appel(`/projects/${arg(0)}/docs`, {
      method: "POST",
      body: { kind: o.kind, title: typeof o.title === "string" ? o.title : "", body: lireTexte(o["body-file"]) },
    });
  },
  "write-doc": () => {
    if (typeof o.file === "string") return appel(`/docs/${arg(0)}`, { method: "PATCH", body: lireJson(o.file) });
    if (typeof o["body-file"] !== "string" && typeof o.title !== "string") {
      throw new Error("Il faut --file <JSON>, ou --body-file <texte.md> et/ou --title T.");
    }
    return appel(`/docs/${arg(0)}`, {
      method: "PATCH",
      body: {
        ...(typeof o["body-file"] === "string" ? { body: lireTexte(o["body-file"]) } : {}),
        ...(typeof o.title === "string" ? { title: o.title } : {}),
      },
    });
  },
  journal: () => appel(`/projects/${arg(0)}/journal${o.limite ? `?limite=${o.limite}` : ""}`),
  /** Le journal ne se réécrit pas : une entrée posée y reste. */
  "journal-add": () =>
    appel(`/projects/${arg(0)}/journal`, {
      method: "POST",
      body:
        typeof o.file === "string"
          ? lireJson(o.file)
          : { body: exiger("text"), kind: o.decision ? "decision" : "note" },
    }),

  // --- L'univers : écrire ses entrées ---------------------------------------------------
  "new-entry": () =>
    appel(`/projects/${arg(0)}/universe/entries`, {
      method: "POST",
      body: {
        kind: exiger("kind"),
        name: exiger("name"),
        ...champs({ snippet: ["promptSnippet"] }),
        ...(typeof o.parent === "string" ? { parentId: o.parent } : {}),
      },
    }),
  "set-entry": () =>
    appel(`/projects/${arg(0)}/universe/entries/${arg(1)}`, {
      method: "PATCH",
      body: champs({ name: ["name"], snippet: ["promptSnippet"], mouvement: ["mouvement"], cadre: ["cadreAnimation"], color: ["bubbleColor"] }),
    }),
  /**
   * Une image de référence déjà faite, versée dans une fiche (gratuit : un dépôt, aucune génération).
   * Donnée à une fiche mère (personnage, décor), l'atelier la range dans sa première variante.
   */
  async "add-image"() {
    const fichier = resolve(exiger("file"));
    if (!existsSync(fichier)) throw new Error(`Fichier introuvable : ${fichier}`);
    const ext = fichier.split(".").pop().toLowerCase();
    const contentType = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp" }[ext];
    if (!contentType) throw new Error("Une image PNG, JPEG ou WebP.");
    const base = `/projects/${arg(0)}/universe/entries/${arg(1)}`;
    const { key, uploadUrl } = await appel(`${base}/upload`, { method: "POST", body: { contentType, ext } });
    const r = await fetch(uploadUrl, { method: "PUT", headers: { "content-type": contentType }, body: readFileSync(fichier) });
    if (!r.ok) throw new Error(`Envoi refusé par le stockage (${r.status}).`);
    const { image } = await appel(`${base}/images`, { method: "POST", body: { key } });
    if (o.star && !image.isDefault) await appel(`/projects/${arg(0)}/universe/images/${image.id}/default`, { method: "POST" });
    return { image: { id: image.id, entryId: image.entryId, etoilee: Boolean(o.star) || image.isDefault } };
  },

  /**
   * La couverture du projet (la carte dans l'atelier) : la lire, ou la choisir parmi une image
   * de l'univers (`--image`), une variante de planche (`--output`), ou revenir à l'automatique (`--none`).
   */
  cover: () => appel(`/projects/${arg(0)}/cover`),
  "set-cover": () =>
    appel(`/projects/${arg(0)}/cover`, {
      method: "PUT",
      body:
        typeof o.image === "string"
          ? { universeImageId: o.image }
          : typeof o.output === "string"
            ? { outputId: o.output }
            : o.none
              ? { aucune: true }
              : (() => {
                  throw new Error("set-cover <projet> --image <universeImageId> | --output <outputId> | --none");
                })(),
    }),

  /** Le prompt d'univers : les lois du monde, écrites comme une consigne à donner à une IA. */
  "universe-prompt": () => appel(`/projects/${arg(0)}/universe/prompt`),
  "set-universe-prompt": () =>
    appel(`/projects/${arg(0)}/universe/prompt`, {
      method: "PUT",
      body: { prompt: readFileSync(resolve(exiger("body-file")), "utf8").trim() },
    }),

  /** L'ambiance d'un décor : la lire, ou la faire faire (`--description`, payant : un bruitage en boucle). */
  ambiance: () =>
    typeof o.description === "string"
      ? appel(`/projects/${arg(0)}/universe/entries/${arg(1)}/ambiance`, {
          method: "POST",
          body: { description: o.description, ...(o.duration !== undefined ? { dureeS: Number(o.duration) } : {}) },
        })
      : appel(`/projects/${arg(0)}/universe/entries/${arg(1)}/ambiance`),

  /** L'ambiance d'un décor depuis un fichier (un son fait ailleurs, dont on a les droits). */
  async "upload-ambiance"() {
    const fichier = resolve(exiger("file"));
    if (!existsSync(fichier)) throw new Error(`Fichier introuvable : ${fichier}`);
    const chemin = `/projects/${arg(0)}/universe/entries/${arg(1)}/ambiance/fichier`;
    const { key, uploadUrl, contentType } = await appel(chemin, { method: "POST", body: { nomFichier: basename(fichier) } });
    const r = await fetch(uploadUrl, { method: "PUT", headers: { "content-type": contentType }, body: readFileSync(fichier) });
    if (!r.ok) throw new Error(`Envoi refusé par le stockage (${r.status}).`);
    const m = mesurer(trouverFfmpeg(), fichier);
    return appel(chemin, {
      method: "PUT",
      body: { key, nom: typeof o.name === "string" ? o.name : basename(fichier), dureeS: m.dureeS ?? null },
    });
  },

  // --- Toute autre route ---------------------------------------------------------------
  /** `call GET /projects/<id>/video/film`, ou `call POST /video/... --json corps.json`. */
  async call() {
    const methode = String(arg(0) ?? "GET").toUpperCase();
    const chemin = String(arg(1) ?? "");
    if (!chemin.startsWith("/")) throw new Error("Le chemin commence par / et s'entend sous /api/v1.");
    const body = typeof o.json === "string" ? lireJson(o.json) : typeof o.body === "string" ? JSON.parse(o.body) : undefined;
    return appel(chemin, { method: methode, ...(body !== undefined ? { body } : {}) });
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

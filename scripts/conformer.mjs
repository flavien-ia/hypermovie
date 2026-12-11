#!/usr/bin/env node
// conformer.mjs : tirer un film hors de l'atelier, avec ffmpeg (§4.7 et §7.6
// du plan HyperMovie). Ce que la tireuse de l'atelier fait dans le navigateur,
// refait sur la machine.
//
//   node conformer.mjs film <projet> [--montage ID] [--episode ID] [--langue xx]
//        [--hauteur 1080] [--out film.mp4] [--cache <dossier>] [--sans-lut] [--srt]
//   node conformer.mjs voix-calee <planId> [--langue xx] [--out voix.wav]
//
// `film` : les plans bout à bout à la cadence du film (une prise à son point
// d'entrée, un plan-clé en mouvement lent, du noir, les fondus), les sons à
// leur place (une langue doublée remplace les voix source là où elle existe,
// et ses prises aux lèvres refaites remplacent les prises), la musique qui
// s'efface sous les voix, le mixage à -14 LUFS (crête à -1,5 dB), et
// l'étalonnage de l'atelier (sa LUT). Les cartons et les plans calculés se
// composent dans l'atelier : ici, ils prennent leur image quand ils en ont
// une, sinon du noir, et le rapport le dit. `--srt` écrit les sous-titres de
// la langue à côté du film.
//
// `voix-calee` : le son d'un plan sur toute la durée de sa prise, ses voix
// (dans une langue, ou la source) à leur place, du silence ailleurs. C'est ce
// que Kling attend pour refaire les lèvres (`studio.mjs lips`).
//
// Sortie : JSON, toujours. Exit 1 avec { erreur } en cas d'échec.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";

// --- Les options -------------------------------------------------------------------

const [, , sousCommande, ...reste] = process.argv;
const o = {};
const positionnels = [];
for (let i = 0; i < reste.length; i++) {
  if (!reste[i].startsWith("--")) {
    positionnels.push(reste[i]);
    continue;
  }
  const cle = reste[i].slice(2);
  const suivant = reste[i + 1];
  if (suivant && !suivant.startsWith("--")) {
    o[cle] = suivant;
    i++;
  } else o[cle] = true;
}

// --- L'atelier : le même accès que studio.mjs ------------------------------------

/**
 * Branché au connecteur de l'atelier : le jeton de session passé en variable
 * (outil jeton_session), jamais écrit sur le disque, et pour l'atelier seul.
 */
const SESSION = process.env.STUDIO_SESSION?.trim() || null;
const ATELIER = "https://app.studio-entremondes.fr";
const SANS_ACCES =
  "Aucun accès : appeler l'outil jeton_session du connecteur studio-entremondes, puis relancer la même commande précédée de STUDIO_SESSION=<le jeton> (sans jamais l'écrire dans un fichier). Si le connecteur n'est pas branché : `/video-connect`.";

function lireAcces() {
  if (SESSION) return { url: ATELIER, token: SESSION };
  for (const f of [join(homedir(), ".hypermovie", "acces.json"), join(homedir(), ".hyperbd", "acces.json")]) {
    if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  }
  throw new Error(SANS_ACCES);
}

async function appel(chemin) {
  const { url, token } = lireAcces();
  const r = await fetch(`${(!SESSION && typeof o.url === "string" ? o.url : url).replace(/\/$/, "")}/api/v1${chemin}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  const texte = await r.text();
  const data = texte ? JSON.parse(texte) : {};
  if (!r.ok) throw new Error(data?.error?.message ?? `HTTP ${r.status}`);
  return data;
}

// --- ffmpeg ------------------------------------------------------------------------

function trouverFfmpeg() {
  for (const c of [o.ffmpeg, process.env.FFMPEG, "ffmpeg"].filter((x) => typeof x === "string")) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      /* suivant */
    }
  }
  try {
    const chemin = execFileSync("python", ["-c", "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"], {
      encoding: "utf8",
    }).trim();
    if (chemin) return chemin;
  } catch {
    /* rien */
  }
  throw new Error("ffmpeg est introuvable : `/start-hypermovie` l'installe.");
}

function ffmpeg(bin, args) {
  try {
    execFileSync(bin, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: ["ignore", "ignore", "pipe"], maxBuffer: 1 << 26 });
  } catch (e) {
    throw new Error(`ffmpeg : ${String(e.stderr ?? e.message).trim().split("\n").slice(-4).join(" | ")}`);
  }
}

/** Un chemin tel que les filtres de ffmpeg le lisent (barres obliques, deux-points échappé). */
const cheminFiltre = (p) => resolve(p).replace(/\\/g, "/").replace(/:/g, "\\:");

const dbEnGain = (db) => Math.pow(10, db / 20);
const pair = (x) => Math.max(2, Math.round(x / 2) * 2);
const s3 = (x) => Math.max(0, Math.round(x * 1000) / 1000);

// --- Les fichiers : téléchargés une fois, gardés dans le cache ---------------------

async function local(cache, id, adresse, extension) {
  const chemin = join(cache, `${id}${extension}`);
  if (existsSync(chemin)) return chemin;
  const r = await fetch(adresse);
  if (!r.ok) throw new Error(`Téléchargement refusé (${r.status}) pour un fichier du film.`);
  writeFileSync(chemin, Buffer.from(await r.arrayBuffer()));
  return chemin;
}

const extensionDe = (genre) => (genre === "video" ? ".mp4" : genre === "image" ? ".img" : ".audio");

/**
 * Les voix d'une séquence dans la langue voulue (la règle de l'atelier) : une
 * séquence doublée dans cette langue joue ses voix doublées ; sinon la source.
 */
function sonsDansLaLangue(sons, langue) {
  if (!langue) return sons.filter((s) => !(s.piste === "voix" && s.langue));
  const double = sons.some((s) => s.piste === "voix" && s.langue === langue);
  return sons.filter((s) => (s.piste !== "voix" ? true : double ? s.langue === langue : !s.langue));
}

// --- Le film -------------------------------------------------------------------------

async function tirerFilm() {
  const projet = positionnels[0];
  if (!projet) throw new Error("Il faut le projet : `conformer.mjs film <projet>`.");
  const bin = trouverFfmpeg();
  const langue = typeof o.langue === "string" ? o.langue : null;
  const montageId = typeof o.montage === "string" ? o.montage : null;
  const episode = typeof o.episode === "string" ? o.episode : null;

  // La liste (l'état en cours, ou un montage figé) et les adresses de TOUS ses fichiers.
  const q = new URLSearchParams();
  if (montageId) q.set("montage", montageId);
  if (episode) q.set("episode", episode);
  const tirage = await appel(`/projects/${projet}/video/tirage${q.toString() ? `?${q}` : ""}`);
  const sequences = montageId
    ? (await appel(`/video/montages/${montageId}`)).liste.sequences
    : (await appel(`/projects/${projet}/video/film${episode ? `?episode=${episode}` : ""}`)).sequences;
  if (!sequences.length) throw new Error("Le film n'a pas de séquence.");

  const medias = new Map((tirage.medias ?? []).map((m) => [m.id, m]));
  const adresses = tirage.adresses ?? {};
  const cache = resolve(typeof o.cache === "string" ? o.cache : join(tmpdir(), `hypermovie-${projet.slice(0, 8)}`));
  mkdirSync(cache, { recursive: true });

  const r0 = sequences[0].reglages;
  const ips = r0.ips ?? 24;
  const hauteur = pair(Number(o.hauteur ?? r0.hauteur ?? 1080));
  const largeur = pair(((r0.largeur ?? 1920) * hauteur) / (r0.hauteur ?? 1080));

  const segments = [];
  const sons = [];
  const approches = [];
  const ignores = new Set();
  let t0 = 0;
  let n = 0;
  for (const sq of sequences) {
    const plans = [...sq.plans].sort((a, b) => a.rang - b.rang);
    const dureeSeq = plans.reduce((t, p) => t + p.dureeImages, 0) / ips;
    for (const p of plans) {
      const dureeS = p.dureeImages / ips;
      const dest = join(cache, `plan-${String(n++).padStart(4, "0")}.mp4`);
      const fondus = [];
      if (p.fondus?.entree) {
        fondus.push(`fade=t=in:st=0:d=${s3(p.fondus.entree.dureeS)}:color=${p.fondus.entree.couleur === "blanc" ? "white" : "black"}`);
      }
      if (p.fondus?.sortie) {
        const d = s3(p.fondus.sortie.dureeS);
        fondus.push(`fade=t=out:st=${s3(dureeS - d)}:d=${d}:color=${p.fondus.sortie.couleur === "blanc" ? "white" : "black"}`);
      }
      const cadre = `scale=${largeur}:${hauteur}:force_original_aspect_ratio=decrease,pad=${largeur}:${hauteur}:(ow-iw)/2:(oh-ih)/2,setsar=1`;
      const sortie = ["-an", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", String(ips), dest];
      const doublee = langue && p.source.type === "video" ? p.prisesLangues?.[langue] : null;
      const mediaId = doublee ?? p.mediaId;
      if (p.source.type === "video" && mediaId && adresses[mediaId]) {
        const fichier = await local(cache, mediaId, adresses[mediaId], ".mp4");
        const vf = [cadre, `fps=${ips}`, `tpad=stop_mode=clone:stop_duration=${s3(dureeS)}`, ...fondus].join(",");
        ffmpeg(bin, ["-ss", String(s3(p.source.entreeS ?? 0)), "-i", fichier, "-t", String(s3(dureeS)), "-vf", vf, ...sortie]);
      } else if (p.source.type === "image" && p.mediaId && adresses[p.mediaId]) {
        const fichier = await local(cache, p.mediaId, adresses[p.mediaId], ".img");
        const images = Math.max(1, Math.round(dureeS * ips));
        const zoom = p.source.mouvement?.zoom ?? 0.04;
        const [fx, fy] = p.source.mouvement?.foyer ?? [0.5, 0.5];
        // Le mouvement lent de l'atelier : la caméra avance de `zoom` vers le foyer, sur tout le plan.
        const vf = [
          `scale=${largeur * 2}:${hauteur * 2}:force_original_aspect_ratio=increase,crop=${largeur * 2}:${hauteur * 2}`,
          `zoompan=z='1+${zoom}*on/${images}':x='(iw-iw/zoom)*${fx}':y='(ih-ih/zoom)*${fy}':d=1:s=${largeur}x${hauteur}:fps=${ips}`,
          "setsar=1",
          ...fondus,
        ].join(",");
        ffmpeg(bin, ["-loop", "1", "-framerate", String(ips), "-t", String(s3(dureeS)), "-i", fichier, "-vf", vf, "-frames:v", String(images), ...sortie]);
      } else {
        // Carton, plan calculé, plan écrit, noir : l'image du plan s'il en a une, sinon du noir.
        const image = (p.source.type === "carton" || p.source.type === "calcule") && p.vignetteMediaId ? p.vignetteMediaId : null;
        if (p.source.type === "carton" || p.source.type === "calcule") approches.push({ sequence: sq.titre, plan: p.nom || `plan ${p.rang + 1}`, nature: p.source.type });
        if (image && adresses[image]) {
          const fichier = await local(cache, image, adresses[image], ".img");
          ffmpeg(bin, ["-loop", "1", "-framerate", String(ips), "-t", String(s3(dureeS)), "-i", fichier, "-vf", [cadre, ...fondus].join(","), ...sortie]);
        } else {
          ffmpeg(bin, ["-f", "lavfi", "-i", `color=c=black:s=${largeur}x${hauteur}:r=${ips}`, "-t", String(s3(dureeS)), ...(fondus.length ? ["-vf", fondus.join(",")] : []), ...sortie]);
        }
      }
      segments.push(dest);
    }
    // Les sons de la séquence, décalés de son début, avec le gain et le fondu de son master.
    const gain = sq.reglages.gainMasterDb ? dbEnGain(sq.reglages.gainMasterDb) : 1;
    for (const s of sonsDansLaLangue(sq.sons, langue)) {
      if (s.debutS >= dureeSeq || !adresses[s.mediaId]) continue;
      const m = medias.get(s.mediaId);
      const duree = Math.min(s.dureeS ?? Infinity, dureeSeq - s.debutS, (m?.dureeS ?? Infinity) - (s.entreeS ?? 0));
      sons.push({ ...s, debutFilmS: t0 + s.debutS, duree: Number.isFinite(duree) ? duree : dureeSeq - s.debutS, gain, fondu: sq.reglages.fonduSortieSon ? { debutS: t0 + sq.reglages.fonduSortieSon.debutS, dureeS: sq.reglages.fonduSortieSon.dureeS } : null });
    }
    t0 += dureeSeq;
  }
  const dureeFilmS = t0;

  // L'image : les plans bout à bout.
  const liste = join(cache, "plans.txt");
  writeFileSync(liste, segments.map((f) => `file '${f.replace(/\\/g, "/")}'`).join("\n"));
  const image = join(cache, "image.mp4");
  ffmpeg(bin, ["-f", "concat", "-safe", "0", "-i", liste, "-c", "copy", image]);

  // Le son : chaque son à sa place, la musique qui s'efface sous les voix, -14 LUFS.
  const son = join(cache, "son.m4a");
  if (sons.length) {
    const entrees = [];
    const chaines = [];
    const voix = [];
    const autres = [];
    for (const [i, s] of sons.entries()) {
      const fichier = await local(cache, s.mediaId, adresses[s.mediaId], ".audio");
      const boucle = (s.effets ?? []).some((e) => e.type === "boucle");
      entrees.push(...(boucle ? ["-stream_loop", "-1"] : []), "-i", fichier);
      const f = [`atrim=start=${s3(s.entreeS ?? 0)}:duration=${s3(s.duree)}`, "asetpts=PTS-STARTPTS", "aresample=48000", "aformat=channel_layouts=stereo"];
      let volume = s.gain;
      for (const e of s.effets ?? []) {
        if (e.type === "volume") volume *= e.gain;
        else if (e.type === "fondu-entree") f.push(`afade=t=in:st=0:d=${s3(e.dureeS)}`);
        else if (e.type === "fondu-sortie") f.push(`afade=t=out:st=${s3(e.debutS ?? Math.max(0, s.duree - e.dureeS))}:d=${s3(e.dureeS)}`);
        else if (e.type === "passe-bas") f.push(`lowpass=f=${Math.round(e.frequence)}`);
        else if (e.type !== "boucle") ignores.add(e.type);
      }
      if (volume !== 1) f.push(`volume=${volume.toFixed(4)}`);
      if (s.fondu) {
        const debut = s.fondu.debutS - s.debutFilmS;
        if (debut < s.duree) f.push(`afade=t=out:st=${s3(Math.max(0, debut))}:d=${s3(s.fondu.dureeS)}`);
      }
      const ms = Math.round(s.debutFilmS * 1000);
      f.push(`adelay=${ms}|${ms}`);
      chaines.push(`[${i}:a]${f.join(",")}[s${i}]`);
      (s.piste === "voix" ? voix : autres).push(`[s${i}]`);
    }
    const graphe = [...chaines];
    let sortieSon;
    if (voix.length && autres.length) {
      graphe.push(`${voix.join("")}amix=inputs=${voix.length}:normalize=0,asplit=2[vx][vxs]`);
      graphe.push(`${autres.join("")}amix=inputs=${autres.length}:normalize=0[mx]`);
      graphe.push("[mx][vxs]sidechaincompress=threshold=0.04:ratio=4:attack=40:release=400[duck]");
      graphe.push("[vx][duck]amix=inputs=2:normalize=0[mix]");
      sortieSon = "[mix]";
    } else {
      const tous = [...voix, ...autres];
      graphe.push(`${tous.join("")}amix=inputs=${tous.length}:normalize=0[mix]`);
      sortieSon = "[mix]";
    }
    graphe.push(`${sortieSon}apad=whole_dur=${s3(dureeFilmS)},atrim=0:${s3(dureeFilmS)},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]`);
    ffmpeg(bin, [...entrees, "-filter_complex", graphe.join(";"), "-map", "[a]", "-c:a", "aac", "-b:a", "192k", son]);
  } else {
    ffmpeg(bin, ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(s3(dureeFilmS)), "-c:a", "aac", "-b:a", "192k", son]);
  }

  // Le master : l'image étalonnée (la LUT de l'atelier), le son, prêt à lire en ligne.
  const out = resolve(typeof o.out === "string" ? o.out : `film${langue ? `.${langue}` : ""}.mp4`);
  const lut = !o["sans-lut"] && tirage.lutUrl ? await local(cache, "etalonnage", tirage.lutUrl, ".cube") : null;
  ffmpeg(bin, [
    "-i", image, "-i", son,
    ...(lut ? ["-vf", `lut3d=file='${cheminFiltre(lut)}'`, "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p"] : ["-c:v", "copy"]),
    "-c:a", "copy", "-shortest", "-movflags", "+faststart", out,
  ]);

  let srt = null;
  if (o.srt) {
    const p = new URLSearchParams({ format: "srt", ...(langue ? { langue } : {}), ...(episode ? { episode } : {}) });
    const { url, token } = lireAcces();
    const r = await fetch(`${url.replace(/\/$/, "")}/api/v1/projects/${projet}/video/sous-titres?${p}`, { headers: { authorization: `Bearer ${token}` } });
    if (r.ok) {
      srt = out.replace(/\.mp4$/i, ".srt");
      writeFileSync(srt, await r.text());
    }
  }

  return {
    fichier: out,
    sousTitres: srt,
    dureeS: Math.round(dureeFilmS * 100) / 100,
    largeur,
    hauteur,
    imagesParSeconde: ips,
    plans: segments.length,
    sons: sons.length,
    langue,
    etalonnage: lut ? "LUT de l'atelier" : "aucun",
    mixage: "-14 LUFS, crête -1,5 dB",
    cartonsEtCalculs: approches,
    effetsIgnores: [...ignores],
    cache,
  };
}

// --- La voix calée d'un plan -----------------------------------------------------------

async function voixCalee() {
  const planId = positionnels[0];
  if (!planId) throw new Error("Il faut le plan : `conformer.mjs voix-calee <planId>`.");
  const bin = trouverFfmpeg();
  const langue = typeof o.langue === "string" ? o.langue : null;
  const { plan, repliques = [], fichiers = [] } = await appel(`/video/plans/${planId}`);
  if (plan.source?.type !== "video" || !plan.mediaId) throw new Error("Le plan n'a pas de prise animée.");
  const prise = fichiers.find((f) => f.id === plan.mediaId);
  const dureePrise = prise?.dureeS;
  if (!dureePrise) throw new Error("La durée de la prise est inconnue.");
  const film = await appel(`/projects/${plan.projectId}/video/film`);
  const sq = film.sequences.find((s) => s.id === plan.sequenceId);
  if (!sq) throw new Error("La séquence du plan est introuvable dans le film.");
  const ips = sq.reglages.ips;
  let debutPlan = 0;
  for (const p of [...sq.plans].sort((a, b) => a.rang - b.rang)) {
    if (p.id === plan.id) break;
    debutPlan += p.dureeImages / ips;
  }
  const sons = new Map(sq.sons.map((s) => [s.id, s]));
  const posees = repliques
    .filter((r) => r.planId === plan.id)
    .map((r) => sons.get(langue ? r.traductions?.[langue]?.sonId : r.sonId))
    .filter(Boolean);
  if (!posees.length) throw new Error(`Aucune voix posée sur ce plan${langue ? ` en ${langue}` : ""}.`);
  const cache = join(tmpdir(), `hypermovie-voix-${planId.slice(0, 8)}`);
  mkdirSync(cache, { recursive: true });
  const entrees = [];
  const chaines = [];
  for (const [i, s] of posees.entries()) {
    const adresse = film.adresses[s.mediaId];
    if (!adresse) throw new Error("Une voix n'a pas d'adresse.");
    entrees.push("-i", await local(cache, s.mediaId, adresse, ".audio"));
    // L'instant de la prise où tombe la voix : sa place dans le plan, plus l'entrée du plan dans la prise.
    const quand = s.debutS - debutPlan + (plan.source.entreeS ?? 0);
    const avance = Math.max(0, -quand);
    const ms = Math.round(Math.max(0, quand) * 1000);
    chaines.push(`[${i}:a]atrim=start=${s3((s.entreeS ?? 0) + avance)}${s.dureeS ? `:duration=${s3(s.dureeS - avance)}` : ""},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,adelay=${ms}[v${i}]`);
  }
  const mix = posees.map((_, i) => `[v${i}]`).join("");
  chaines.push(`${mix}amix=inputs=${posees.length}:normalize=0,apad=whole_dur=${s3(dureePrise)},atrim=0:${s3(dureePrise)}[a]`);
  const out = resolve(typeof o.out === "string" ? o.out : `voix-calee-${planId.slice(0, 8)}${langue ? `-${langue}` : ""}.wav`);
  ffmpeg(bin, [...entrees, "-filter_complex", chaines.join(";"), "-map", "[a]", "-c:a", "pcm_s16le", out]);
  return { fichier: out, dureeS: dureePrise, voix: posees.length, langue };
}

// --- Le contrat : du JSON, toujours -----------------------------------------------------

const travaux = { film: tirerFilm, "voix-calee": voixCalee };
const travail = travaux[sousCommande];
if (!travail) {
  console.log(JSON.stringify({ erreur: `Sous-commande inconnue : ${sousCommande ?? "(aucune)"}. Connues : film, voix-calee.` }, null, 2));
  process.exitCode = 1;
} else {
  travail()
    .then((r) => console.log(JSON.stringify(r, null, 2)))
    .catch((e) => {
      console.log(JSON.stringify({ erreur: e.message }, null, 2));
      process.exitCode = 1;
    });
}

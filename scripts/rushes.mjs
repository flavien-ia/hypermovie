#!/usr/bin/env node
// rushes.mjs : regarder une prise comme on regarde un rush (§7.4, `_rushes`).
// Une prise n'est pas jugée contre son prompt, elle est jugée contre le
// montage : d'abord ce qui se mesure, puis ce qui se regarde.
//
//   node rushes.mjs <prise.mp4> [--out <dossier>] [--images 12]
//                   [--avant <prise du plan d'avant>] [--apres <prise du plan d'après>]
//
// Ce qui se mesure (ffmpeg) : la durée exacte, la définition, la cadence, la
// présence et le niveau du son, les images noires, les images figées, et les
// coupes parasites au milieu d'une prise (un changement de plan que le modèle
// a glissé tout seul).
// Ce qui se regarde : une planche-contact (des images à intervalle régulier),
// la première et la dernière image en pleine définition, et les mêmes pour
// les plans voisins quand on les donne (le raccord).
//
// Sortie : JSON { mesures, alertes, images }. Les images sont des chemins :
// le juge les lit lui-même.

import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const args = process.argv.slice(2);
/** Un nombre écrit à la française (virgule décimale). */
const fr = (x, n) => x.toFixed(n).replace(".", ",");
const opt = (nom) => {
  const i = args.indexOf(`--${nom}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : null;
};
const entree = args.find((a, i) => !a.startsWith("--") && (i === 0 || !args[i - 1].startsWith("--")));

function trouverFfmpeg() {
  for (const c of [opt("ffmpeg"), process.env.FFMPEG, "ffmpeg"].filter(Boolean)) {
    try {
      execFileSync(c, ["-version"], { stdio: "ignore" });
      return c;
    } catch {
      /* suivant */
    }
  }
  try {
    const p = execFileSync("python", ["-c", "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"], { encoding: "utf8" }).trim();
    if (p) return p;
  } catch {
    /* rien */
  }
  throw new Error("ffmpeg est introuvable : `/start-hypermovie` l'installe.");
}

/** Lancer ffmpeg et rendre ce qu'il écrit sur sa sortie d'erreur (où vivent ses mesures), qu'il réussisse ou non. */
function journal(bin, a) {
  const r = spawnSync(bin, ["-hide_banner", ...a], { encoding: "utf8", maxBuffer: 1 << 26 });
  return String(r.stderr ?? "");
}
function lancer(bin, a) {
  const r = journal(bin, ["-loglevel", "info", "-y", ...a]);
  return r;
}

function mesurer(bin, fichier) {
  const info = journal(bin, ["-i", fichier]);
  const d = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const v = info.match(/Video:[^\n]*?(\d{2,5})x(\d{2,5})[^\n]*?([\d.]+) fps/);
  const a = /Audio:/.test(info);
  return {
    dureeS: d ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : null,
    largeur: v ? Number(v[1]) : null,
    hauteur: v ? Number(v[2]) : null,
    imagesParSeconde: v ? Number(v[3]) : null,
    son: a,
  };
}

function main() {
  if (!entree || !existsSync(entree)) throw new Error("Il faut le fichier d'une prise : `rushes.mjs <prise.mp4>`.");
  const bin = trouverFfmpeg();
  const fichier = resolve(entree);
  const dossier = resolve(opt("out") ?? join(process.cwd(), `rushes-${basename(fichier).replace(/\.[^.]+$/, "")}`));
  mkdirSync(dossier, { recursive: true });
  const mesures = mesurer(bin, fichier);
  const alertes = [];

  // Les images noires et figées, les coupes parasites, le niveau du son : une seule passe.
  const analyse = journal(bin, [
    "-i", fichier,
    "-vf", "blackdetect=d=0.2:pic_th=0.94,freezedetect=n=0.003:d=0.6,select='gt(scene,0.42)',metadata=print",
    ...(mesures.son ? ["-af", "volumedetect"] : []),
    "-f", "null", "-",
  ]);
  for (const m of analyse.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)) {
    alertes.push({ nature: "noir", message: `Image noire de ${fr(Number(m[1]), 2)} s à ${fr(Number(m[2]), 2)} s.` });
  }
  for (const m of analyse.matchAll(/freeze_start: ([\d.]+)/g)) {
    alertes.push({ nature: "figee", message: `Image figée à partir de ${fr(Number(m[1]), 2)} s.` });
  }
  const coupes = [...analyse.matchAll(/pts_time:([\d.]+)[^\n]*\n[^\n]*lavfi\.scene_score=([\d.]+)/g)].map((m) => ({
    instantS: Number(m[1]),
    force: Number(m[2]),
  }));
  for (const c of coupes) {
    if (c.instantS > 0.15 && mesures.dureeS && c.instantS < mesures.dureeS - 0.15) {
      alertes.push({ nature: "coupe", message: `Coupe probable à ${fr(c.instantS, 2)} s (changement d'image de ${Math.round(c.force * 100)} %) : le modèle a changé de plan au milieu de la prise.` });
    }
  }
  const moyen = analyse.match(/mean_volume: (-?[\d.]+) dB/);
  const crete = analyse.match(/max_volume: (-?[\d.]+) dB/);
  const son = mesures.son ? { moyenDb: moyen ? Number(moyen[1]) : null, creteDb: crete ? Number(crete[1]) : null } : null;
  if (son?.creteDb !== null && son?.creteDb !== undefined && son.creteDb >= -0.1) alertes.push({ nature: "saturation", message: "Le son de la prise sature (crête à 0 dB)." });

  // Ce qui se regarde : la planche-contact, la première et la dernière image.
  const n = Math.max(4, Math.min(30, Number(opt("images") ?? 12)));
  const colonnes = n <= 6 ? n : Math.ceil(Math.sqrt(n * 1.5));
  const rangees = Math.ceil(n / colonnes);
  const planche = join(dossier, "planche-contact.jpg");
  const fps = mesures.dureeS ? (n / mesures.dureeS).toFixed(4) : "2";
  lancer(bin, ["-i", fichier, "-vf", `fps=${fps},scale=360:-2,tile=${colonnes}x${rangees}:padding=4:margin=4`, "-frames:v", "1", "-q:v", "3", planche]);
  const premiere = join(dossier, "premiere-image.png");
  const derniere = join(dossier, "derniere-image.png");
  lancer(bin, ["-i", fichier, "-frames:v", "1", premiere]);
  lancer(bin, ["-sseof", "-0.1", "-i", fichier, "-frames:v", "1", "-update", "1", derniere]);

  // Le raccord : la dernière image du plan d'avant, la première du plan d'après.
  const voisins = {};
  const avant = opt("avant");
  const apres = opt("apres");
  if (avant && existsSync(avant)) {
    voisins.avantDerniereImage = join(dossier, "avant-derniere-image.png");
    lancer(bin, ["-sseof", "-0.1", "-i", resolve(avant), "-frames:v", "1", "-update", "1", voisins.avantDerniereImage]);
  }
  if (apres && existsSync(apres)) {
    voisins.apresPremiereImage = join(dossier, "apres-premiere-image.png");
    lancer(bin, ["-i", resolve(apres), "-frames:v", "1", voisins.apresPremiereImage]);
  }

  return {
    fichier,
    mesures: { ...mesures, son },
    alertes,
    images: { planche, premiere, derniere, ...voisins },
  };
}

try {
  console.log(JSON.stringify(main(), null, 2));
} catch (e) {
  console.log(JSON.stringify({ erreur: e.message }, null, 2));
  process.exitCode = 1;
}

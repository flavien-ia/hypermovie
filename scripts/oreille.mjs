#!/usr/bin/env node
// oreille.mjs : ce qui se mesure d'un son (§7.4, `_oreille`). Claude ne peut
// pas écouter ; il mesure. Le jeu, le grain d'une voix, la justesse d'une
// musique reviennent à la personne.
//
//   node oreille.mjs <son> [--texte "la réplique"] [--attendue <secondes>]
//                    [--cible-lufs -14] [--piste voix|musique|bruits|ambiance]
//
// Mesures (ffmpeg) : la durée, la sonie intégrée (LUFS) et sa plage, la crête
// vraie, les silences au début, à la fin et au milieu. Avec `--texte` : le
// débit (signes par seconde, lisible en sous-titre jusqu'à 17). Avec
// `--attendue` : l'écart à la durée voulue. Le niveau se juge selon la piste :
// une voix autour de -16 à -20 LUFS dans un mixage à -14, une ambiance bien
// plus bas.
//
// La transcription de contrôle (les mots vraiment dits) est faite par
// l'atelier quand il dit une réplique : `studio.mjs say` la rend.
//
// Sortie : JSON { mesures, alertes }.

import { spawnSync, execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
/** Un nombre écrit à la française (virgule décimale). */
const fr = (x, n) => x.toFixed(n).replace(".", ",");
const opt = (nom) => {
  const i = args.indexOf(`--${nom}`);
  return i >= 0 && args[i + 1] !== undefined && !args[i + 1].startsWith("--") ? args[i + 1] : null;
};
const entree = args.find((a, i) => !a.startsWith("--") && (i === 0 || !args[i - 1].startsWith("--")));

/** Les plages de sonie raisonnables par piste, avant le master à -14 LUFS. */
const PLAGES = {
  voix: [-24, -14],
  musique: [-28, -14],
  bruits: [-34, -14],
  ambiance: [-40, -22],
};
const CPS_MAX = 17;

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

const journal = (bin, a) => String(spawnSync(bin, ["-hide_banner", ...a], { encoding: "utf8", maxBuffer: 1 << 26 }).stderr ?? "");
const nombre = (re, t) => {
  const m = t.match(re);
  return m ? Number(m[1]) : null;
};

function main() {
  if (!entree || !existsSync(entree)) throw new Error("Il faut un fichier son : `oreille.mjs <son>`.");
  const bin = trouverFfmpeg();
  const fichier = resolve(entree);
  const info = journal(bin, ["-i", fichier]);
  const d = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const dureeS = d ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : null;
  const analyse = journal(bin, ["-i", fichier, "-af", "ebur128=peak=true,silencedetect=n=-45dB:d=0.35", "-f", "null", "-"]);
  // Le résumé d'ebur128 est à la fin du journal.
  const resume = analyse.slice(analyse.lastIndexOf("Summary:"));
  const lufs = nombre(/I:\s+(-?[\d.]+) LUFS/, resume);
  const plage = nombre(/LRA:\s+(-?[\d.]+) LU/, resume);
  const crete = nombre(/Peak:\s+(-?[\d.]+) dBFS/, resume);
  const silences = [];
  const debuts = [...analyse.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Math.max(0, Number(m[1])));
  const fins = [...analyse.matchAll(/silence_end: (-?[\d.]+)/g)].map((m) => Number(m[1]));
  debuts.forEach((s, i) => silences.push({ debutS: s, finS: fins[i] ?? dureeS }));

  const alertes = [];
  if (crete !== null && crete > -1) alertes.push({ nature: "crete", message: `Crête à ${fr(crete, 1)} dBFS : au-dessus de -1, le master risque la saturation.` });
  const piste = opt("piste");
  const plageVoulue = piste ? PLAGES[piste] : null;
  if (plageVoulue && lufs !== null && (lufs < plageVoulue[0] || lufs > plageVoulue[1])) {
    alertes.push({ nature: "niveau", message: `${fr(lufs, 1)} LUFS pour une piste ${piste} : on l'attend entre ${plageVoulue[0]} et ${plageVoulue[1]}.` });
  }
  const debutSilence = silences.find((s) => s.debutS <= 0.05);
  if (debutSilence && debutSilence.finS - debutSilence.debutS > 0.6) alertes.push({ nature: "silence", message: `${fr((debutSilence.finS - debutSilence.debutS), 2)} s de silence au début : la voix tombera en retard sur l'image.` });
  const milieu = silences.filter((s) => s.debutS > 0.05 && (dureeS === null || s.finS < dureeS - 0.05) && s.finS - s.debutS > 1.2);
  if (milieu.length) alertes.push({ nature: "silence", message: `${milieu.length} silence${milieu.length > 1 ? "s" : ""} de plus d'une seconde au milieu.` });

  const texte = opt("texte");
  let debit = null;
  if (texte && dureeS) {
    debit = Math.round((texte.length / dureeS) * 10) / 10;
    if (debit > CPS_MAX) alertes.push({ nature: "debit", message: `${fr(debit, 1)} signes par seconde : le sous-titre ne se lira pas (17 au plus). Allonger la voix ou resserrer le texte.` });
  }
  const attendue = opt("attendue") ? Number(opt("attendue")) : null;
  if (attendue && dureeS && Math.abs(dureeS - attendue) > 0.25) {
    alertes.push({ nature: "duree", message: `${fr(dureeS, 2)} s pour ${fr(attendue, 2)} attendues (${dureeS > attendue ? "+" : ""}${fr((dureeS - attendue), 2)} s).` });
  }
  const cible = opt("cible-lufs") ? Number(opt("cible-lufs")) : null;
  return {
    fichier,
    mesures: {
      dureeS: dureeS !== null ? Math.round(dureeS * 1000) / 1000 : null,
      lufs,
      plageLu: plage,
      creteDbfs: crete,
      silences,
      debitSignesParSeconde: debit,
      ...(cible !== null && lufs !== null ? { gainPourCibleDb: Math.round((cible - lufs) * 10) / 10 } : {}),
    },
    alertes,
  };
}

try {
  console.log(JSON.stringify(main(), null, 2));
} catch (e) {
  console.log(JSON.stringify({ erreur: e.message }, null, 2));
  process.exitCode = 1;
}

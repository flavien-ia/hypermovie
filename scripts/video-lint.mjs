#!/usr/bin/env node
// video-lint.mjs : le contrôle mécanique d'un film (§7.4 du plan HyperMovie),
// le pendant de bd-lint. Il ne dit jamais si c'est bien fait (c'est le
// travail des juges) ; il dit ce qui se vérifie : un plan plus court que ses
// répliques, un film qui déborde sa durée, des plans tous pareils, un plan
// trop long pour un modèle vidéo, une réplique sans personnage, un sous-titre
// trop rapide à lire.
//
//   node video-lint.mjs --projet <id|slug> [--episode ID] [--sequence ID] [--url URL]
//
// Les recettes, pas des lois : un écart motivé et consigné n'est pas une
// faute. Le rapport en tient le compte, le jugement revient aux juges.
//
// Sortie : JSON { drapeaux: [{ niveau, ou, message }], compte, mesures }.
// Exit 0 même avec des drapeaux : c'est un rapport, pas un échec.

import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const lire = (nom) => {
  const i = args.indexOf(`--${nom}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : null;
};

/** Au-delà, la cohérence des modèles vidéo se dégrade (personnages, décors). */
const PLAN_MAX_S = 8;
/** La lecture confortable d'un sous-titre, en caractères par seconde. */
const CPS_MAX = 17;
/** Une réplique dite prend à peu près ce temps par caractère (sans voix posée). */
const S_PAR_CARACTERE = 0.07;
/** La durée d'un film peut s'écarter de sa cible dans ces bornes sans qu'on le signale. */
const TOLERANCE_CIBLE = 0.1;

/**
 * Branché au connecteur de l'atelier : le jeton de session passé en variable
 * (outil jeton_session), jamais écrit sur le disque, et pour l'atelier seul.
 */
const SESSION = process.env.STUDIO_SESSION?.trim() || null;
const ATELIER = "https://app.studio-entremondes.fr";
const SANS_ACCES =
  "Aucun accès : appeler l'outil jeton_session du connecteur studio-entremondes, puis relancer la même commande précédée de STUDIO_SESSION=<le jeton> (sans jamais l'écrire dans un fichier). Si le connecteur n'est pas branché : `/video-connect`.";

function acces() {
  if (SESSION) return { url: ATELIER, token: SESSION };
  for (const f of [join(homedir(), ".hypermovie", "acces.json"), join(homedir(), ".hyperbd", "acces.json")]) {
    if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  }
  throw new Error(SANS_ACCES);
}

async function appel(chemin) {
  const a = acces();
  const base = (SESSION ? ATELIER : (lire("url") ?? a.url)).replace(/\/$/, "");
  const r = await fetch(`${base}/api/v1${chemin}`, { headers: { authorization: `Bearer ${a.token}` } });
  const t = await r.text();
  const d = t ? JSON.parse(t) : {};
  if (!r.ok) throw new Error(d?.error?.message ?? `HTTP ${r.status}`);
  return d;
}

const arrondi = (x, n = 1) => Math.round(x * 10 ** n) / 10 ** n;
const virgule = (x, n = 1) => String(arrondi(x, n)).replace(".", ",");

async function main() {
  const projet = lire("projet");
  if (!projet) throw new Error("Il faut --projet <id ou slug>.");
  const episode = lire("episode");
  const seule = lire("sequence");
  const [film, reglages, episodes] = await Promise.all([
    appel(`/projects/${projet}/video/film${episode ? `?episode=${episode}` : ""}`),
    appel(`/projects/${projet}/video/reglages`),
    appel(`/projects/${projet}/video/episodes`).catch(() => ({ episodes: [] })),
  ]);
  const medias = new Map((film.medias ?? []).map((m) => [m.id, m]));
  const drapeaux = [];
  const drapeau = (niveau, ou, message) => drapeaux.push({ niveau, ou, message });

  let dureeFilm = 0;
  const durees = [];
  const valeurs = [];
  const mouvements = [];
  let plansTotal = 0;
  let paroles = 0;

  for (const sq of film.sequences) {
    if (seule && sq.id !== seule) continue;
    const ips = sq.reglages.ips ?? 24;
    // Le découpage n'est pas dans les listes légères du film : il se lit séquence par séquence.
    const montage = await appel(`/video/sequences/${sq.id}`);
    const plans = [...montage.plans].sort((a, b) => a.rang - b.rang);
    const sons = new Map((montage.sons ?? []).map((s) => [s.id, s]));
    const medDuMontage = new Map((montage.medias ?? []).map((m) => [m.id, m]));
    const { repliques = [] } = await appel(`/video/sequences/${sq.id}/repliques`);
    let debut = 0;
    for (const [i, p] of plans.entries()) {
      plansTotal++;
      const dureeS = p.dureeImages / ips;
      durees.push(dureeS);
      if (p.decoupage?.valeur) valeurs.push(p.decoupage.valeur.trim().toLowerCase());
      if (p.decoupage?.mouvement) mouvements.push(p.decoupage.mouvement.trim().toLowerCase());
      const ou = `${sq.titre}, plan ${i + 1}${p.nom ? ` (${p.nom})` : ""}`;
      // Un plan animé (ou à animer) au-delà de 8 secondes.
      if (dureeS > PLAN_MAX_S && (p.source.type === "video" || p.source.type === "image" || p.source.type === "vide")) {
        drapeau("attention", ou, `${virgule(dureeS)} s : au-delà de ${PLAN_MAX_S} s, la cohérence des modèles vidéo se dégrade. Couper, ou assumer (et le consigner).`);
      }
      // Les répliques du plan : leur durée (posée, sinon estimée), leur personnage, leur lisibilité.
      const siennes = repliques.filter((r) => r.planId === p.id && r.texte.trim());
      let fin = 0;
      for (const r of siennes) {
        paroles++;
        const son = r.sonId ? sons.get(r.sonId) : null;
        const media = son ? (medDuMontage.get(son.mediaId) ?? medias.get(son.mediaId)) : null;
        const dureeVoix = son?.dureeS ?? media?.dureeS ?? r.texte.length * S_PAR_CARACTERE;
        fin = Math.max(fin, (r.decalageS ?? 0.2) + dureeVoix);
        if (!r.personnageId) drapeau("erreur", ou, `« ${r.texte.slice(0, 40)} » n'a pas de personnage : elle ne peut pas être dite.`);
        if (son && dureeVoix > 0) {
          const cps = r.texte.length / dureeVoix;
          if (cps > CPS_MAX) drapeau("attention", ou, `Sous-titre trop rapide (${Math.round(cps)} signes par seconde, ${CPS_MAX} au plus) : « ${r.texte.slice(0, 40)} ».`);
        }
        if (r.texteDit && r.texteDit !== r.texte) drapeau("attention", ou, `« ${r.texte.slice(0, 40)} » : le texte a changé depuis que la voix l'a dit (à redire).`);
      }
      if (fin > dureeS + 0.05) {
        drapeau("erreur", ou, `Le plan dure ${virgule(dureeS)} s, ses répliques en demandent ${virgule(fin)} : l'allonger, ou les resserrer.`);
      }
      debut += dureeS;
    }
    dureeFilm += debut;
  }

  // La durée du film (ou de l'épisode) contre sa cible.
  const ep = episode ? (episodes.episodes ?? []).find((e) => e.id === episode) : null;
  const cible = ep?.dureeCibleS ?? reglages.dureeCibleS ?? null;
  if (cible && !seule) {
    const ecart = (dureeFilm - cible) / cible;
    if (Math.abs(ecart) > TOLERANCE_CIBLE) {
      drapeau("attention", episode ? "l'épisode" : "le film", `${virgule(dureeFilm / 60, 2)} min pour ${virgule(cible / 60, 2)} visées (${ecart > 0 ? "+" : ""}${Math.round(ecart * 100)} %).`);
    }
  }

  // La variété : les tics de la vidéo générée, nommés pour être repérés.
  if (durees.length >= 5) {
    const moyenne = durees.reduce((t, d) => t + d, 0) / durees.length;
    const ecartType = Math.sqrt(durees.reduce((t, d) => t + (d - moyenne) ** 2, 0) / durees.length);
    if (ecartType / moyenne < 0.12) drapeau("attention", "le rythme", `Tous les plans durent à peu près pareil (${virgule(moyenne)} s, écart ${virgule(ecartType)} s) : un tic de la vidéo générée.`);
  }
  for (let i = 2; i < valeurs.length; i++) {
    if (valeurs[i] === valeurs[i - 1] && valeurs[i] === valeurs[i - 2]) {
      drapeau("info", "la variété", `Trois plans de suite en « ${valeurs[i]} » : varier la valeur, ou le vouloir.`);
      break;
    }
  }
  const travellings = mouvements.filter((m) => /travelling avant|avance lentement|push in|zoom avant/.test(m)).length;
  if (mouvements.length >= 4 && travellings / mouvements.length > 0.5) {
    drapeau("attention", "la variété", `${travellings} mouvements sur ${mouvements.length} sont des travellings avant lents : le tic le plus fréquent de la vidéo générée.`);
  }
  if (plansTotal && valeurs.length < plansTotal / 2) {
    drapeau("info", "le découpage", `${plansTotal - valeurs.length} plans sur ${plansTotal} ne disent pas leur valeur : le modèle choisira le plan moyen de face.`);
  }

  const compte = {
    erreurs: drapeaux.filter((d) => d.niveau === "erreur").length,
    attentions: drapeaux.filter((d) => d.niveau === "attention").length,
    infos: drapeaux.filter((d) => d.niveau === "info").length,
  };
  return {
    drapeaux,
    compte,
    mesures: {
      plans: plansTotal,
      repliques: paroles,
      dureeS: arrondi(dureeFilm, 2),
      cibleS: cible,
      dureeMoyenneS: plansTotal ? arrondi(dureeFilm / plansTotal, 2) : null,
    },
  };
}

main()
  .then((r) => console.log(JSON.stringify(r, null, 2)))
  .catch((e) => {
    console.log(JSON.stringify({ erreur: e.message }, null, 2));
    process.exitCode = 1;
  });

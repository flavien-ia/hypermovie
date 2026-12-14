// Vérification STATIQUE du plugin : tout ce qui se contrôle sans serveur.
// À lancer avant chaque version : node tests/verifier.mjs
// Chaque contrôle dit ce qu'il vérifie et échoue en nommant le fichier fautif,
// pas en comptant des erreurs anonymes. Le pendant de celui d'HyperBD, plus le
// socle : ce que les deux plugins partagent, comparé à la copie d'HyperBD
// quand son dépôt est à côté.

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
let echecs = 0;
const ok = (b, quoi, detail = "") => {
  if (!b) echecs++;
  console.log(`${b ? "  ok  " : " ÉCHEC"} ${quoi}${detail ? ` : ${detail}` : ""}`);
};
const lire = (chemin) => readFileSync(chemin, "utf8").replace(/\r\n?/g, "\n");

// ── 1. Le numéro de version, dans plugin.json seul ───────────────────────────
// Depuis le Harness Creator du 14/12/2026, le numéro vit dans .claude-plugin/plugin.json et
// nulle part ailleurs : ni dans l'entrée du catalogue (marketplace.json), ni dans le manifest,
// ni dans le README. Le journal garde son entrée datée par version.
const plugin = JSON.parse(lire(join(RACINE, ".claude-plugin/plugin.json")));
const marche = JSON.parse(lire(join(RACINE, ".claude-plugin/marketplace.json")));
ok(plugin.name === "hypermovie", "nom du plugin", plugin.name);
ok(/^\d+\.\d+\.\d+$/.test(String(plugin.version ?? "")), "plugin.json porte le numéro de version", String(plugin.version ?? "absent"));
const entreesNumerotees = (marche.plugins ?? []).filter((p) => p && Object.prototype.hasOwnProperty.call(p, "version"));
ok(entreesNumerotees.length === 0, "le catalogue (marketplace.json) ne porte pas de numéro de version", entreesNumerotees.map((p) => `${p.name} ${p.version}`).join(", "));
const manifestHarnais = lire(join(RACINE, "MANIFEST.md"));
ok(!/^\|\s*Version\s*\|/m.test(manifestHarnais), "le manifest ne porte pas de ligne « Version »");
const readme = lire(join(RACINE, "README.md"));
// Une ligne « Version x.y.z », ou le numéro du moment cité comme version. Une phrase qui parle
// d'une ancienne version (« depuis la version 0.5.0 ») reste permise.
const readmeNu = readme.replace(/[*_]/g, "");
const versionDansReadme = /\bVersion\s*:?\s*v?\d+\.\d+\.\d+/.exec(readmeNu) ?? new RegExp(`\\bversion\\s*:?\\s*v?${String(plugin.version).replace(/\./g, "\\.")}\\b`, "i").exec(readmeNu);
ok(versionDansReadme === null, "le README ne dit pas le numéro de version", versionDansReadme?.[0] ?? "");
const changelog = lire(join(RACINE, "CHANGELOG.md"));
// Le titre d'une entrée est celui que l'export écrit : « ## 0.5.0 (2026-12-10) ». Une section
// « À venir » peut la précéder : elle n'a pas de numéro, l'export la remplace par la version.
const derniereEntree = /^## (\d+\.\d+\.\d+)(?:\s|$)/m.exec(changelog)?.[1];
ok(derniereEntree === plugin.version, "la dernière entrée du CHANGELOG est celle de la version", derniereEntree ?? "aucune");
for (const f of ["LICENSE", "SECURITY.md", "CHANGELOG.md", "socle.json"]) ok(existsSync(join(RACINE, f)), `${f} présent`);
ok(
  plugin.homepage === "https://app.studio-entremondes.fr/documentation/hypermovie",
  "la page du plugin dans le manifeste",
  plugin.homepage,
);

// ── 2. Chaque skill : dossier = frontmatter, description non vide ───────────
const skillsDir = join(RACINE, "skills");
const skills = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());
const ATTENDUES = 28;
ok(skills.length === ATTENDUES, `${ATTENDUES} skills`, String(skills.length));
const textes = new Map();
for (const s of skills) {
  const f = join(skillsDir, s, "SKILL.md");
  if (!existsSync(f)) {
    ok(false, "SKILL.md manquant", s);
    continue;
  }
  const t = lire(f);
  textes.set(s, t);
  const fm = /^---\n([\s\S]*?)\n---/.exec(t);
  if (!fm) {
    ok(false, "frontmatter absent", s);
    continue;
  }
  const nom = /(?:^|\n)name:\s*(\S+)/.exec(fm[1])?.[1];
  const desc = /(?:^|\n)description:\s*(.+)/.exec(fm[1])?.[1];
  if (nom !== s) ok(false, "nom ≠ dossier", `${s} vs ${nom}`);
  if (!desc || desc.trim().length < 20) ok(false, "description trop courte", s);
  // Le dialogue « Téléverser un plugin » de Claude Desktop refuse tout zip dont
  // une description porte un chevron, flèches comprises, sans que rien d'autre
  // ne le signale.
  if (desc && /[<>]/.test(desc)) ok(false, "chevron dans la description (Claude Desktop refuse le zip)", s);
  // Un « : » ou un « # » dans une valeur sans guillemets n'est pas du YAML : une IA stricte
  // ne lit pas l'en-tête, et Claude Desktop réécrit le fichier au téléversement.
  if (desc && !/^["']/.test(desc) && /:(\s|$)|\s#/.test(desc)) ok(false, "description à mettre entre guillemets", s);
}
console.log(`  ok   frontmatters des ${skills.length} skills (nom = dossier, description, sans chevron)`);

// ── 3. Chaque chemin ${CLAUDE_SKILL_DIR}/../../<x> référencé EXISTE ─────────
const refs = new Set();
for (const t of textes.values()) {
  for (const m of t.matchAll(/\$\{CLAUDE_SKILL_DIR\}\/\.\.\/\.\.\/([A-Za-z0-9_\-./]+)/g)) refs.add(m[1]);
  // Les gabarits cités en clair (« lis `templates/refus.md` ») aussi.
  for (const m of t.matchAll(/(?<![\w/.])(templates\/[A-Za-z0-9_\-./]+\.md)/g)) refs.add(m[1]);
}
let refsKo = 0;
for (const r of refs) {
  if (!existsSync(join(RACINE, r))) {
    refsKo++;
    ok(false, "référence morte", r);
  }
}
ok(refsKo === 0, `${refs.size} chemins référencés par les skills existent tous`);

// ── 4. Aucun chemin absolu (portabilité) ─────────────────────────────────────
let absolus = 0;
for (const [s, t] of textes) {
  if (/[Cc]:[\\/](DEV|Users)/.test(t)) {
    absolus++;
    ok(false, "chemin absolu dans une skill", s);
  }
}
ok(absolus === 0, "aucun chemin absolu dans les skills");

// ── 5. Les commandes citées existent : une skill, une commande du client ─────
// Une commande nommée (« /video-plans ») qui n'existe pas envoie la personne
// nulle part ; une commande du client mal orthographiée fait échouer l'agent.
function* fichiers(dir) {
  for (const e of readdirSync(dir)) {
    if (e === ".git" || e === "node_modules") continue;
    const p = join(dir, e);
    if (statSync(p).isDirectory()) yield* fichiers(p);
    else if (/\.(md|mjs|json)$/.test(e)) yield p;
  }
}
const nomsSkills = new Set(skills);
let commandesKo = 0;
for (const f of fichiers(RACINE)) {
  if (!f.endsWith(".md")) continue;
  const t = lire(f);
  for (const m of t.matchAll(/(?<![\w/.-])\/((?:video|new|start|tuto|update)-[a-z]+(?:-[a-z]+)*)\b/g)) {
    // Les commandes d'HyperBD (« /start-hyperbd ») vivent dans l'autre plugin.
    if (!nomsSkills.has(m[1]) && !m[1].endsWith("hyperbd")) {
      commandesKo++;
      ok(false, "commande citée sans skill", `/${m[1]} dans ${f.replace(RACINE, "")}`);
    }
  }
}
ok(commandesKo === 0, "toute commande /… citée a sa skill");

const cli = lire(join(RACINE, "scripts/studio.mjs"));
const bloc = cli.slice(cli.indexOf("const commandes = {"));
const implementees = new Set(
  [...bloc.matchAll(/^  (?:async )?(?:"([a-z-]+)"|([a-z-]+))\s*[:(]/gm)].map((m) => m[1] ?? m[2]),
);
let appelsKo = 0;
for (const [s, t] of textes) {
  for (const m of t.matchAll(/studio\.mjs" ([a-z][a-z-]*)/g)) {
    if (!implementees.has(m[1])) {
      appelsKo++;
      ok(false, "commande du client inconnue", `${m[1]} dans ${s}`);
    }
  }
}
ok(appelsKo === 0, "toute commande du client appelée par une skill existe");

// ── 6. Les scripts passent node --check ─────────────────────────────────────
const scripts = [...fichiers(join(RACINE, "scripts")), ...fichiers(join(RACINE, "tests"))].filter((f) => f.endsWith(".mjs"));
for (const f of scripts) {
  try {
    execFileSync(process.execPath, ["--check", f], { stdio: "pipe" });
  } catch (e) {
    ok(false, "syntaxe", `${f.replace(RACINE, "")} : ${String(e.stderr).slice(0, 100)}`);
  }
}
ok(true, `syntaxe des ${scripts.length} scripts (node --check)`);

// ── 7. Typographie : cadratins et échappements bannis partout ───────────────
let typo = 0;
for (const f of fichiers(RACINE)) {
  lire(f)
    .split("\n")
    .forEach((l, i) => {
      // La classe de caractères d'un DÉTECTEUR doit contenir ce qu'elle
      // bannit : c'est le mécanisme d'application, pas de la prose.
      const detecteur = l.includes("[—–]");
      if (!detecteur && /[—–]/.test(l)) {
        typo++;
        ok(false, "tiret cadratin", `${f.replace(RACINE, "")}:${i + 1}`);
      }
      if (/\\u[0-9a-fA-F]{4}/.test(l)) {
        typo++;
        ok(false, "échappement unicode", `${f.replace(RACINE, "")}:${i + 1}`);
      }
    });
}
ok(typo === 0, "typographie propre sur tout le dépôt (md, mjs, json)");

// ── 8. Le client documente ce qu'il implémente, et rien d'autre ─────────────
// L'aide range parfois deux commandes sur une ligne : la seconde vient après
// au moins deux espaces, suivie de ses arguments (« <… », « --… », « [… »)
// ou de la fin de ligne. Une description, elle, ne commence pas ainsi.
const aide = cli.slice(cli.indexOf("// Usage :"), cli.indexOf("// Options communes"));
const documentees = new Set();
for (const l of aide.split("\n")) {
  if (!l.startsWith("//   ")) continue;
  const corps = l.slice(2);
  const premiere = /^ {3}([a-z][a-z-]*)(?= |$)/.exec(corps);
  if (premiere) documentees.add(premiere[1]);
  for (const m of corps.slice(premiere ? premiere[0].length : 0).matchAll(/ {2,}([a-z][a-z-]*)(?= <| --| \[|$)/g)) {
    documentees.add(m[1]);
  }
}
const nonDoc = [...implementees].filter((c) => !documentees.has(c));
const fantomes = [...documentees].filter((c) => !implementees.has(c));
ok(nonDoc.length === 0, "toute commande implémentée est documentée", nonDoc.join(", ") || `${implementees.size} commandes`);
ok(fantomes.length === 0, "aucune commande documentée sans implémentation", fantomes.join(", "));

// ── 9. Les grilles de juges portent le format strict, et _juge les connaît ──
const juges = readdirSync(join(RACINE, "templates/juges"))
  .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
  .map((f) => f.replace(/\.md$/, ""));
ok(juges.length === 14, "14 grilles de juges", juges.join(", "));
const commun = lire(join(RACINE, "templates/juges/_commun.md"));
ok(/SCORES:/.test(commun) && /VERDICT:/.test(commun), "la grille commune porte le format parsable");
const tableJuge = textes.get("_juge") ?? "";
const citees = new Set([...tableJuge.matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]));
const sansGrille = [...citees].filter((j) => !juges.includes(j));
const horsTable = juges.filter((j) => !citees.has(j));
ok(sansGrille.length === 0, "chaque juge de la table de _juge a sa grille", sansGrille.join(", "));
ok(horsTable.length === 0, "chaque grille figure dans la table de _juge", horsTable.join(", "));

// ── 10. Le socle : ce qu'HyperBD et HyperMovie partagent ─────────────────────
// Un écart qui grandit veut dire qu'un côté a bougé sans l'autre : reporter le
// changement, puis mettre l'écart à jour dans socle.json. Sans le dépôt
// d'HyperBD à côté, la comparaison est sautée (ce n'est pas une faute).
const socle = JSON.parse(lire(join(RACINE, "socle.json")));
const dossierBd = process.env.HYPERBD_DIR || join(RACINE, "..", "hyperbd");

/** Le nombre de lignes qui diffèrent entre deux textes (ôtées plus ajoutées). */
function ecart(a, b) {
  let prec = new Array(b.length + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    const cour = new Array(b.length + 1).fill(0);
    for (let j = 0; j < b.length; j++) {
      cour[j + 1] = a[i] === b[j] ? prec[j] + 1 : Math.max(prec[j + 1], cour[j]);
    }
    prec = cour;
  }
  const commun = prec[b.length];
  return a.length - commun + (b.length - commun);
}

/** Le corps d'une fonction de premier niveau, de sa déclaration à son « } ». */
function fonction(lignes, nom) {
  const debut = lignes.findIndex((l) => new RegExp(`^(async )?function ${nom}\\(`).test(l));
  if (debut < 0) return null;
  const fin = lignes.findIndex((l, i) => i > debut && l === "}");
  return fin < 0 ? null : lignes.slice(debut, fin + 1);
}

for (const d of socle.derives) ok(existsSync(join(RACINE, d.fichier)), "fichier dérivé du socle présent", d.fichier);
if (!existsSync(join(dossierBd, ".claude-plugin", "plugin.json"))) {
  console.log(`  --   socle : dépôt d'HyperBD absent (${dossierBd}), comparaison sautée`);
} else {
  for (const f of socle.identiques) {
    const ici = join(RACINE, f);
    const la = join(dossierBd, f);
    ok(existsSync(ici) && existsSync(la) && lire(ici) === lire(la), "socle identique à HyperBD", f);
  }
  for (const { fichier, ecart: permis } of socle.adaptes) {
    const ici = join(RACINE, fichier);
    const la = join(dossierBd, fichier);
    if (!existsSync(ici) || !existsSync(la)) {
      ok(false, "socle adapté introuvable", fichier);
      continue;
    }
    const e = ecart(lire(la).split("\n"), lire(ici).split("\n"));
    ok(e <= permis, "socle adapté, sans dérive", `${fichier} (${e} lignes, ${permis} permises)`);
  }
  for (const { fichier, nom, ecart: permis } of socle.fonctions) {
    const a = fonction(lire(join(dossierBd, fichier)).split("\n"), nom);
    const b = fonction(lire(join(RACINE, fichier)).split("\n"), nom);
    if (!a || !b) {
      ok(false, "fonction du socle introuvable", `${nom} dans ${fichier}`);
      continue;
    }
    const e = ecart(a, b);
    ok(e <= permis, "fonction du socle, sans dérive", `${nom} (${e} lignes, ${permis} permises)`);
  }
}

// ── La clé de publication embarquée est celle que publie SECURITY.md ───────
// /update-hypermovie vérifie la signature de chaque archive contre ce fichier, tel que la
// version installée le porte : une clé qui dériverait de celle de SECURITY.md ferait
// refuser toutes les mises à jour, ou en accepter d'une clé que personne n'a annoncée.
{
  const fSignataires = join(RACINE, "scripts/update/allowed_signers");
  ok(existsSync(fSignataires), "la clé publique de publication est dans le dépôt", "scripts/update/allowed_signers");
  if (existsSync(fSignataires)) {
    const securite = readFileSync(join(RACINE, "SECURITY.md"), "utf8");
    const publiee = /^ssh-ed25519 (AAAA[0-9A-Za-z+/=]+) hypervibe-release-signing\r?$/m.exec(securite)?.[1] ?? null;
    const lignes = readFileSync(fSignataires, "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#"));
    const m = lignes.length === 1 ? /^hypermovie-release namespaces="file" ssh-ed25519 (AAAA[0-9A-Za-z+/=]+)(?: \S+)?$/.exec(lignes[0]) : null;
    ok(m !== null, "allowed_signers : une seule clé, principal hypermovie-release, espace « file »", lignes.join(" | ").slice(0, 160));
    ok(publiee !== null && m?.[1] === publiee, "la clé embarquée est celle de SECURITY.md", publiee ? "" : "aucune clé ssh-ed25519 dans SECURITY.md");
    // Le principal et l'espace que lit le code sont ceux du fichier.
    const sig = readFileSync(join(RACINE, "scripts/update/signature.mjs"), "utf8");
    ok(/PRINCIPAL = "hypermovie-release"/.test(sig) && /ESPACE = "file"/.test(sig), "signature.mjs vérifie le principal et l'espace du fichier");
  }
}

// ── La mise à jour : ce qu'elle promet selon l'endroit où vit le plugin ────
// Une vraie installation, dans des dossiers jetables (tests/recette-place.mjs),
// signature comprise : une clé jetable signe, une archive modifiée est refusée.
const recettePlace = spawnSync(process.execPath, [join(RACINE, "tests/recette-place.mjs")], { encoding: "utf8" });
if (recettePlace.status !== 0) console.log(recettePlace.stdout + recettePlace.stderr);
ok(recettePlace.status === 0, "la mise à jour ne promet une sauvegarde que là où elle dure, et n'installe que ce qui est signé");

console.log(`\n${echecs === 0 ? "STATIQUE : tout tient." : `STATIQUE : ${echecs} échec(s).`}`);
process.exitCode = echecs ? 1 : 0;

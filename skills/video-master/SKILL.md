---
name: video-master
description: "La sortie d'un film - figer un montage (V1, V2…, ses fichiers protégés de la purge), l'envoyer en visionnage par des liens (un par destinataire, avec mot de passe et langue), lire les retours, agrandir les prises retenues sur devis (Topaz, vers le 1080p ou le 4K), tirer le master (dans l'atelier, ou sur la machine avec ffmpeg : -14 LUFS, la LUT de l'étalonnage) et le poser sur le montage, avec ses sous-titres ; puis proposer d'alléger le stockage. Utiliser quand la personne dit « /video-master », « fige le montage », « envoie le film à… », « tire le master », « passe en 4K »."
argument-hint: "[projet] [--episode ID] [--montage ID]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect) ; ffmpeg pour tirer sur la machine ; fal pour l'agrandissement."
---

# Figer, montrer, sortir

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Figer, envoyer un lien, tirer le master ne coûtent rien ; l'agrandissement se paie (devis, puis oui).
- Un lien de visionnage part vers une vraie personne : tu le crées sur l'accord de la personne (pour qui, quel montage, quelle langue, quel mot de passe), et c'est elle qui l'envoie ; toi, tu ne l'envoies jamais.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 1 : figer

Avant : le bilan, et le contrôle (`/video-audit`).

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" bilan <projet> [--episode <episodeId>]
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" freeze <projet> --name "Premier montage complet" --note "<ce qui a changé>" [--episode <episodeId>]
```

Les montages figés du projet, avec leur identifiant (`--montage`, plus bas,
l'attend) et leur numéro (V1, V2…) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" montages <projet>
```

Un montage figé ne bouge plus ; ses prises, son master, sa LUT sont protégés
de la purge tant qu'il existe. Au gel, propose d'alléger le stockage
(`storage <projet>`, puis `lighten <projet>` avec l'accord : les prises ni
retenues ni aimées vont à la corbeille pour 30 jours, leur recette reste).

## Étape 2 : montrer

Avec l'accord de la personne sur le destinataire, le montage, la langue et le
mot de passe, crée le lien, puis donne-lui son adresse : c'est elle qui
l'envoie.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-link <projet> --label "Le producteur" --montage <montageId> [--lang en] [--password <mot>]
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" links <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" feedback <projet> --montage <montageId>
```

La page d'un lien : `https://app.studio-entremondes.fr/visionnage/<jeton>`. Le
relecteur regarde sans compte et pose ses retours à un instant ; il ne voit que
les siens. Marque les retours traités : `feedback-done <projet> --ids a,b`.

## Étape 3 : agrandir (sur devis)

Les prises sortent en 720p ou 1080p. Pour un master en 4K, les **seules prises
retenues** s'agrandissent chez Topaz (par fal) : 0,02 $ la seconde jusqu'au
1080p, 0,08 $ au-delà ; Gaia CG pour le dessin et l'animation, Proteus
polyvalent, Gaia 2 à moitié prix. Chiffre le total (durée des prises retenues
× prix), attends le oui, puis :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" upscale <mediaId> --target 2160 --model "Gaia CG"
```

La prise agrandie remplace l'origine là où un plan la jouait ; l'origine reste
sa doublure de lecture. L'agrandissement se suit par `generation <id>`.
L'étape « Agrandissement » du master, dans l'Aperçu, fait la même chose d'un
geste.

## Étape 4 : tirer le master

**Dans l'atelier** (Aperçu, Master) : l'étalonnage, la conformation, le
contrôle avant diffusion, le mixage à -14 LUFS, le fichier final, posé sur le
montage.

L'étalonnage par une **LUT** (un fichier `.cube`) : elle se pose sur le film,
qui passe alors en mode LUT, et se retire de même (le film revient sans
étalonnage, ou à ses réglages). Le tirage dans l'atelier comme sur la machine
l'applique.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" upload-lut <projet> --file <lut.cube> [--name "<nom>"]
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" drop-lut <projet>
```

**Sur la machine** (ffmpeg), puis posé sur le montage :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/conformer.mjs" film <projet> --montage <montageId> --out master.mp4 --srt [--langue en] [--hauteur 2160]
node "${CLAUDE_SKILL_DIR}/../../scripts/oreille.mjs" master.mp4 --cible-lufs -14
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" upload-master <montageId> --file master.mp4 --lufs <mesure> --peak <mesure>
```

Le rapport de la conformation dit les cartons et plans calculés approchés
(composés dans l'atelier, ici leur image ou du noir) : pour un master fidèle
aux cartons, tire dans l'atelier.

Un montage a un master d'origine, et un master par langue doublée. Un master
tiré avec `--langue en` se pose avec `--lang en` : il se range à côté de celui
d'origine, sans y toucher.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" upload-master <montageId> --file master.en.mp4 --lang en --lufs <mesure> --peak <mesure>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" master <montageId> [--lang en]
```

`master` relit celui du montage et dit les langues doublées qui existent.
Reposer un master, d'origine ou dans une langue, remplace le précédent de la
même langue (l'ancien fichier reste gardé avec le montage, protégé de la
purge) : s'il y en a déjà un, dis-le à la personne avant. Sans `--lang`, un
master doublé prendrait la place de celui d'origine.

## Étape 5 : les sous-titres

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" subtitles <projet> --lang en --format srt --out film.en.srt
```

La suite : `/video-doublage` pour d'autres langues.

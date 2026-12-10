---
name: video-univers
description: Le monde d'un film, d'une série ou d'un teaser dans l'atelier du Studio Entremondes. Reprend l'univers d'une BD existante ou en pose un neuf, puis lui ajoute ce que le film demande en plus du dessin - la manière de bouger des personnages, l'ambiance sonore des décors (en boucle), le cadre d'animation du style, la banque de plans réutilisables. Utiliser quand la personne dit « /video-univers », « l'univers du film », « comment ils bougent », « l'ambiance de ce décor ».
argument-hint: "[projet]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect). Une clé ElevenLabs pour faire les ambiances."
---

# L'univers du film

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle du monde (« Eva marche vite, épaules en avant »), jamais d'entrées ni d'identifiants.
- Une ambiance coûte un peu (un bruitage ElevenLabs) : annonce-le et attends un oui.

L'univers est la bibliothèque partagée : un projet film ouvert sur l'univers de
HELO y trouve ses personnages, ses décors, ses styles. Un univers, plusieurs
œuvres : la BD aujourd'hui, le film demain, sans rien dupliquer.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'atelier, l'univers

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe <projet>
```

Un univers neuf et vide se peuple comme dans HyperBD (personnages et leurs
variantes, décors, planches de style, textes) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-entry <projet> --kind character --name "Eva" --snippet "<ses traits, en mots>"
```

Le `snippet` compte plus qu'il n'en a l'air : ce sont les traits redonnés au
modèle à CHAQUE génération. Les images de référence ne suffisent pas à tenir un
personnage ; les redire en mots est ce qui le tient.

Un personnage ou un décor est une fiche mère (l'identité, en mots) et des
**variantes** (le concret : un costume, un âge, l'intérieur et l'extérieur d'un
même lieu). Les images vivent dans les variantes ; une fiche neuve naît avec sa
variante « Par défaut ». Un même lieu vu sous plusieurs angles est UN décor à
plusieurs variantes (`new-entry … --parent <id de la mère>`), pas plusieurs
décors. Un objet récurrent (une montre, un sac) est un décor. Une image déjà
faite (model sheet, décor peint) se verse sans rien générer :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" add-image <projet> <entryId> --file "<image>" [--star]
```

La **carte du monde** a sa catégorie (`--kind carte`) : où sont les lieux les
uns par rapport aux autres, les trajets, les distances. Elle tient les plans
d'établissement et les voyages cohérents d'un épisode à l'autre. Écris d'abord
son tracé en mots (la description de la fiche), fais-le valider, puis seulement
l'image.

## Étape 0 bis : le prompt d'univers

Les lois du monde, ses contraintes, son positionnement, écrits comme une
consigne à coller dans une IA (l'onglet « Prompt » de l'univers). Il vaut pour
toutes les œuvres de l'univers.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe-prompt <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-universe-prompt <projet> --body-file prompt-univers.md
```

## Étape 1 : la manière de bouger

Pour chaque personnage qui joue : sa démarche, un geste qui lui appartient, ce
qu'il ne fait jamais. Deux ou trois phrases. Elle part avec chaque prise où il
figure.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-entry <projet> <entryId> --mouvement "Marche vite, épaules en avant ; se frotte la nuque quand elle doute ; ne court jamais."
```

Un **test de mouvement** (dans le labo) anime une de ses images avec cette
manière de bouger, pour juger avant qu'il joue dans un plan : `/video-design`.

## Étape 2 : le cadre d'animation

Sur la planche de style : comment ça bouge, et ce qu'on ne veut jamais voir.
Il part avec chaque prise.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-entry <projet> <styleId> --cadre "Animation limitée, poses tenues ; jamais de zoom avant lent, jamais de ralenti, pas de lumière qui pulse."
```

## Étape 3 : l'ambiance des décors

Une ambiance sonore par décor (5 à 30 secondes, faite pour boucler), qui se
pose seule sous les séquences qui s'y passent.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" ambiance <projet> <decorId> --description "Vent sur un toit, ville lointaine, oiseaux à l'aube" --duration 20
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" ambiances <projet>
```

## Étape 4 : les voix

Le casting vocal est le travail de `/video-voix` (les voix appartiennent aux
personnages, dans l'univers). Rappelle-le si des personnages parlent et n'ont
pas de voix.

## Étape 5 : la banque de plans

Un plan marqué réutilisable (un établissement de lieu, un générique, un plan de
coupe) se reprend dans toute séquence du film :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" bank <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" reuse <planId> --sequence <sequenceId> --at <rang>
```

Fais juger l'univers par `_juge` (`originalite`, `incarnation`, `coherence`
dès qu'une bible existe). La suite : `/video-personnages`, `/video-scenario`.

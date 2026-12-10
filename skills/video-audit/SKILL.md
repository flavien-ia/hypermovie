---
name: video-audit
description: Relit un film ou un épisode avant sa sortie - le contrôle mécanique (video-lint), ce qui est périmé (un ingrédient a changé depuis la génération) avec son devis de reprise, la continuité plan à plan (images voisines jugées en aveugle), les prises non validées, le son (niveaux, lisibilité des sous-titres), les retours des relecteurs, et le stockage. Rend un rapport par lots, priorisé. Utiliser quand la personne dit « /video-audit », « relis le film », « qu'est-ce qui cloche », « avant de figer ».
argument-hint: "[projet] [--episode N]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect) ; ffmpeg pour regarder les prises."
---

# L'audit

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Un rapport priorisé : ce qui bloque, ce qui gêne, ce qui pourrait mieux. Jamais une liste plate.
- L'audit ne dépense rien ; reprendre ce qu'il trouve se chiffre à part, sur devis.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Lot 1 : le contrôle mécanique

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/video-lint.mjs" --projet <projet> [--episode <episodeId>]
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" bilan <projet> [--episode <episodeId>]
```

Le bilan dit où en est chaque échelon : plans encore écrits, fixes, animés,
validés, séquences au son validé, répliques sans voix.

## Lot 2 : le périmé

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" perimes <projet>
```

Pour chaque plan-clé, prise ou voix dont un ingrédient a changé (un personnage
retouché, un texte modifié, une voix changée), la cause en clair et le coût de
la reprise. Deux voies, que la personne choisit :

- **rejouer** (la même recette avec les ingrédients d'aujourd'hui) : un à un
  (`replay <planId> --what prise`) ou tout, sur devis (`replay-all <projet> --quote <USD>`) ;
- **garder tel quel** (`keep <planId> --what prise`) : la décision va au
  journal, avec ses causes.

## Lot 3 : la continuité

Pour chaque séquence animée : les dernières et premières images des plans
successifs (par `_rushes` sur les prises retenues), jugées par `_juge` avec la
grille `continuite` (espace, lumière, corps et objets, temps).

## Lot 4 : le son et les langues

Les niveaux par `_oreille`, la lisibilité des sous-titres (17 signes par
seconde au plus) par le juge `sous-titres` pour chaque langue, et le doublage
par le juge `doublage` là où il existe.

## Lot 5 : les retours, le stockage

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" feedback <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" storage <projet>
```

Les retours des relecteurs (à un instant, parfois à un endroit de l'image) :
lesquels sont traités, lesquels restent. Le stockage : ce que pèse le film, et
ce que l'allègement libérerait (proposé, jamais fait sans accord).

## Le rapport

Par priorité, chaque point avec son endroit (séquence, plan, instant), ce
qu'on propose, et son coût. La personne décide ; la suite : `/video-montage`
pour reprendre, `/video-master` pour sortir.

---
name: video-design
description: Le design des personnages et des décors pour le film - planches multi-vues (face, profil, dos, trois quarts) qui tiennent un personnage dans tous les angles, décors sous deux axes, et le test de mouvement du laboratoire (une image de référence animée avec la manière de bouger du personnage) pour juger avant qu'il joue dans un plan. Utiliser quand la personne dit « /video-design », « les planches de personnage », « teste comment il bouge », « le décor sous un autre angle ».
argument-hint: "[projet] [personnage ou décor]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé OpenAI ; BytePlus ou fal pour les tests de mouvement."
---

# Le design pour le film

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Chaque image et chaque test se paient : devis, puis oui.

Un personnage de BD tient sur une case ; un personnage de film doit tenir
quand il se retourne. Les références d'un film couvrent les angles et le
mouvement.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 1 : les planches multi-vues

Pour chaque personnage qui joue : une planche face, profil, dos, trois quarts,
dans le style verrouillé par `/video-da`. Elle se fait dans l'atelier (la fiche
du personnage, ses images) ; ajoute-la aux images de référence et marque celle
qui sert par défaut. Ses traits redits (`snippet`) disent ce que les images ne
garantissent pas.

## Étape 2 : les décors sous deux axes

Pour chaque décor où l'on filme dans les deux sens (un champ et un
contrechamp) : deux vues, une par axe. Sans elles, le modèle invente le
contrechamp, et le raccord saute.

## Étape 3 : le test de mouvement

Le laboratoire anime une image de référence avec la manière de bouger du
personnage (`/video-univers`), hors de toute séquence :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" test-move <projet> --character <entryId> --image <imageId> --model seedance-2.5 --duration 5 --definition 720p
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" lab <projet>
```

`lab` donne les essais, leur état et leur vidéo quand elle est là. Regarde-la
par `_rushes` (dimension mouvement et personnages) ; la personne juge la
démarche et le geste. Corrige la manière de bouger plutôt que de retenter à
l'identique.

La suite : `/video-voix`, `/video-decoupage`.

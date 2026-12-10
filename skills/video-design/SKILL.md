---
name: video-design
description: Le design des personnages et des décors pour le film - planches multi-vues (face, profil, dos, trois quarts) qui tiennent un personnage dans tous les angles, décors sous deux axes (images que la personne fait dans l'atelier), et le test de mouvement du laboratoire (une image de référence animée avec la manière de bouger du personnage) pour juger avant qu'il joue dans un plan. Utiliser quand la personne dit « /video-design », « les planches de personnage », « teste comment il bouge », « le décor sous un autre angle ».
argument-hint: "[projet] [personnage ou décor]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect) et BytePlus ou fal pour les tests de mouvement. Les planches et les vues de décor se font dans l'atelier (clé OpenAI dans Mon compte)."
---

# Le design pour le film

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Chaque test de mouvement se paie : devis, puis oui. Les planches et les vues de décor, la personne les fait dans l'atelier : le harnais ne les génère pas.

Un personnage de BD tient sur une case ; un personnage de film doit tenir
quand il se retourne. Les références d'un film couvrent les angles et le
mouvement.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 1 : les planches multi-vues

Pour chaque personnage qui joue : une planche face, profil, dos, trois quarts,
dans le style verrouillé par `/video-da`. La personne la fait dans l'atelier
(la fiche du personnage, ses images), où elle s'ajoute aux images de référence ;
celle qui sert par défaut s'y marque d'une étoile. Une planche déjà faite
ailleurs se verse sans rien dépenser :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" add-image <projet> <entryId> --file "<planche>" --star
```

Ses traits redits (`snippet`) disent ce que les images ne garantissent pas.

## Étape 2 : les décors sous deux axes

Pour chaque décor où l'on filme dans les deux sens (un champ et un
contrechamp) : deux vues, une par axe, dans les images de la fiche du décor.
La personne les fait dans l'atelier, ou les verse avec `add-image` comme une
planche. Sans elles, le modèle invente le contrechamp, et le raccord saute.

## Étape 3 : le test de mouvement

Le laboratoire anime une image de référence avec la manière de bouger du
personnage (elle s'écrit dans `/video-personnages`), hors de toute séquence :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" test-move <projet> --character <entryId> --image <imageId> --model seedance-2.5 --duration 5 --definition 720p
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" lab <projet>
```

`lab` donne les essais, leur état et leur vidéo quand elle est là. Regarde-la
par `_rushes` (dimension mouvement et personnages) ; la personne juge la
démarche et le geste. Corrige la manière de bouger (dans `/video-personnages`)
plutôt que de retenter à l'identique.

La suite : `/video-decoupage` des autres scènes, puis `/video-voix` si ce
n'est pas fait.

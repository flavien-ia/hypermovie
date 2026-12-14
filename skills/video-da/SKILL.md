---
name: video-da
description: "La direction artistique du mouvement d'un film - trois pistes de style ET de mouvement produites en vrai sur une scène étalon (deux plans-clés et une prise courte en brouillon chacune), le banc des modèles sur un même plan, le choix d'un profil d'animation robuste, puis le verrouillage du cadre d'animation. La DA est une décision d'ingénierie : on choisit le style qui absorbe les limites des modèles. Utiliser quand la personne dit « /video-da », « quel style d'animation », « fais le banc d'essai », « teste les modèles »."
argument-hint: "[projet] [scène étalon]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé OpenAI (plans-clés) et BytePlus ou fal (prises)."
---

# La direction artistique du mouvement

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Montre, ne décris pas : chaque piste se regarde (ses deux plans-clés et sa prise).
- **Tout se paie** : annonce le devis de chaque piste et du banc, attends un oui.

La leçon de Nathalie sur HELO vaut ici mot pour mot : on a choisi l'aquarelle
déstructurée parce qu'elle absorbait les limites de l'IA ; on choisit un style
d'animation pour la même raison.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : la scène étalon

Une scène représentative et exigeante (un dialogue, un mouvement, un décor du
film), choisie avec la personne. Le parcours : le scénario, le découpage de
cette scène étalon (`/video-decoupage`), la direction artistique (ici), le
design (`/video-design`), puis le découpage des autres scènes. Ses plans sont
donc déjà découpés, et ses personnages existent dans l'univers
(`/video-personnages`) ; leurs planches multi-vues viennent après, dans le
style que tu verrouilles ici.

## Étape 1 : trois pistes contrastées

Lis `templates/profils-animation.md`. Propose trois pistes qui diffèrent
vraiment (pas trois variantes d'un même style), chacune : un profil
d'animation, une matière, une palette, une façon de bouger, sa note de
robustesse. Pose-les sur la Toile en lot.

Pour chaque piste, sur le même plan de la scène étalon :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" key-frame <planId> --precisions "<la piste>" --quality medium --count 2
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" animate <planId> --model seedance-2.5 --duration 5 --definition 480p --count 1
```

Une prise courte en brouillon (480p) suffit pour juger le mouvement.

## Étape 2 : le banc des modèles

Sur le plan retenu, une prise par modèle (`models` donne le catalogue) : c'est
le banc d'essai de l'atelier. Regarde-les côte à côte dans l'atelier (fenêtre
Prises, comparer), et par `_rushes`. Au banc d'octobre 2026, Seedance 2.5 tient
le mieux le style et redit une réplique en référence ; MiniMax H3 Max dérive
après 3 ou 4 secondes.

## Étape 3 : juger, choisir, verrouiller

Par `_juge` avec la grille `animation` (tenue, robustesse, singularité, coût),
sur les plans-clés et les planches-contact des prises. La personne choisit.

Verrouille le choix :

- le **cadre d'animation** sur la planche de style (ce qu'on ne veut jamais
  voir) : `set-entry <projet> <styleId> --cadre "…"` ;
- les **négatifs** (ce qui revient et qu'on refuse : un zoom avant lent, une
  lumière qui pulse) ;
- le **modèle par défaut** et la **définition de travail** (brouillon 480p, puis
  définitive 1080p sur les plans validés).

La suite : `/video-design` (planches multi-vues, tests de mouvement), puis
`/video-decoupage` des autres scènes.

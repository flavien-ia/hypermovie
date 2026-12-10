---
name: video-montage
description: Le montage d'un film dans l'atelier - l'ordre des séquences, les coupes et les points d'entrée des prises (rogner sans rien détruire), les durées, les fondus, les cartons et les génériques, le « précédemment » d'un épisode, le rythme mesuré et jugé. Utiliser quand la personne dit « /video-montage », « monte le film », « resserre le rythme », « ajoute un carton », « le générique ».
argument-hint: "[projet] [--episode ID]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Le montage

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle en secondes, en coupes, en respirations ; jamais en identifiants.
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Le montage ne coûte rien : il se fait et se défait. Ctrl+Z, dans l'atelier,
  ne défait que les gestes faits dans l'atelier, pas ce que tu fais par l'API :
  avant de changer un plan, note sa valeur d'avant (`plan <planId>`) pour
  pouvoir la remettre, et un plan retiré se rend par `restore-plan`.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : le film tel qu'il est

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" film <projet> [--episode <episodeId>]
node "${CLAUDE_SKILL_DIR}/../../scripts/video-lint.mjs" --projet <projet> [--episode <episodeId>]
```

Une séquence au son validé est **cadenassée** : l'atelier y refuse toute
écriture, coupes, rognages, fondus, cartons et déplacements de plans compris.
Pour y toucher, la personne la rouvre dans l'atelier (`/video-son`). L'ordre
des séquences dans le film, lui, se change toujours.

Le film se regarde dans l'**Aperçu** de l'atelier (le meilleur état, l'animatique
seule, ou seulement le validé). Les mesures du linter (durée de chaque plan,
écart, densité de parole) nourrissent le juge `rythme`.

## Étape 1 : l'ordre et les coupes

- **L'ordre des séquences** : `call PUT /projects/<id>/video/ordre --body '{"ordre":[…]}'`.
- **Une coupe** : la durée d'un plan (`set-plan <planId> --frames N`), le
  passage de la prise qu'il joue (`call POST /video/plans/<id>/rogner --body '{"mediaId":"<prise>","entreeS":1.2,"sortieS":5.2}'` :
  en secondes dans la prise, rien n'est détruit),
  le couper en deux (`split-plan`), le déplacer (`move-plan`).
- **Les fondus** au noir ou au blanc : `set-plan <planId> --json fondus.json`, le
  fichier portant `{"fondus":{"entree":{"couleur":"noir","dureeS":1}}}` (`sortie` de même).

## Étape 2 : cartons, génériques, précédemment

- Un **carton** (un texte composé, une date, un lieu) ou un **générique** se
  posent dans l'éventail de l'atelier (« + Carton », « + Générique »).
- Le **précédemment** d'un épisode s'assemble des plans validés des épisodes
  passés, chacun raccourci :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" previously <episodeId>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" previously <episodeId> --plans <a,b,c> --max 2
```

## Étape 3 : juger le rythme

Par `_juge` avec la grille `rythme` (pulsation, densité, durée), adossée aux
mesures. Reprends les coupes qu'il signale ; la durée visée est un engagement
(plus de 10 % d'écart se discute avec la personne).

La suite : `/video-audit`, puis `/video-master`.

---
name: video-brief
description: Le point de départ d'un film, d'une série ou d'un teaser. Part d'une idée ou d'un document de référence, en extrait l'architecture du message, pose les questions qui comptent (à qui on parle, sur quel canal, quel format d'écran, quelle durée, quelles langues), fait choisir la distance de transposition et le profil d'animation, chiffre ce que ça coûtera, et règle le projet dans l'atelier. Utiliser quand la personne dit « /video-brief », « je veux faire un film sur… », « on part de ce rapport », ou au tout début d'un projet vidéo.
argument-hint: "[projet] [chemin d'un document source, ou rien] [--auto]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Le brief : ce qu'on raconte, à qui, en combien de temps

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de jargon technique.
- Une question à la fois, dans l'ordre ci-dessous ; en `--auto`, réponds-y toi-même et justifie chaque réponse au journal.

À la fin de cette étape, on saura ce qu'on raconte, à qui, sous quelle forme,
en combien de temps, et ce que ça coûtera. Rien n'est encore écrit : c'est le
moment de trancher ce qui pilotera tout le reste.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'atelier, le projet

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" projects --video
```

Pas d'atelier : `/video-connect`. Pas de projet : `/new-video` le crée (genre,
format, cadence, durée visée), puis reviens ici. Un seul projet vidéo : c'est
lui. Plusieurs, avec un projet nommé : celui qui correspond. Plusieurs, sans
projet nommé : demande lequel.

## Étape 1 : d'où l'on part

**Un document de référence** : lis-le EN ENTIER, puis produis l'architecture du
message (les thèses et leur sévérité : intouchable, importante, contextuelle ;
les données qui comptent ; les tensions internes de la source, le meilleur
carburant dramatique ; les publics). Elle s'écrira dans l'atelier à l'étape 4,
comme un texte du projet (`kind: architecture-message`). **Une idée libre** :
fais-la préciser en une conversation courte.

## Étape 2 : les questions qui comptent

1. **À qui on parle.** Âge, familiarité avec le sujet, ce qu'ils en pensent.
2. **Où ça se regarde.** Une salle, une plateforme, les réseaux en vertical
   (9:16), un écran d'exposition : le canal décide du format d'écran et de la
   durée autant que le budget. Les langues prévues (sous-titres, doublage) se
   disent maintenant.
3. **La durée.** Un court métrage de 3 à 10 minutes, des épisodes de 5 ou de 22
   minutes, un teaser de 40 à 60 secondes (sans voix : image et musique seules,
   un rythme qui accélère).
4. **La distance de transposition.** C'est le choix qui pilote tout l'aval.
   Propose les quatre, chacune avec un mini-pitch écrit POUR CE SUJET (pas une
   définition générale), recommande-en une et argumente en une phrase ; en
   mode guidé, la personne tranche, en `--auto`, tu tranches et tu consignes
   pourquoi. Le détail (force, risque, ce que chacune change pour un film) :
   `${CLAUDE_SKILL_DIR}/../../templates/distances-transposition.md`.

   | Distance | Ce que c'est | Sa force | Son risque |
   |---|---|---|---|
   | Didactique incarné | des personnages réels ou réalistes dans le monde du sujet : on montre la chose | crédibilité immédiate | l'ennui |
   | Fiction réaliste | une histoire inventée qui dramatise les conclusions | l'identification | le sujet peut s'effacer |
   | Allégorie de genre | un monde inventé isomorphe au message | mémorabilité, liberté | le spectateur peut manquer la cible |
   | Mythopoétique | fable, conte, mythe : on fait du sujet un mythe | portée et durée | la perte du propos |
5. **Le profil d'animation.** `templates/profils-animation.md` : chaque profil
   porte une note de robustesse. On choisit celui qui absorbe les limites des
   modèles (une animation limitée ou une BD animée pardonnent plus qu'une 2D
   fluide).

## Étape 3 : le devis

Les ordres de grandeur (octobre 2026) : un plan de 4 secondes en moyenne ;
deux prises en brouillon (480p) à environ 0,10 $ la seconde, puis la prise
retenue tirée en définitive (1080p) à environ 0,52 $ la seconde (Seedance 2.5
chez BytePlus, 10,70 $ le million de jetons, pour un écran 16:9) ; deux
images par plan-clé (environ 0,04 à 0,08 $) ; les voix à environ 0,10 $ la
minute dite. Un épisode de 5 minutes, environ 75 plans : de l'ordre de 200 à
300 $ d'animation, hors agrandissement final. Donne une fourchette, jamais un
chiffre unique, et dis ce qui la fait varier (les tours par plan). Le prix
exact d'une prise se lit dans le catalogue de l'atelier (`models`) et dans le
devis de chaque commande.

Propose les **plafonds** du projet (tours par plan, budget d'une séquence, du
projet) : ils arrêtent avant la dépense.

## Étape 4 : régler le projet

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-settings <projet> --json <reglages.json>
```

```json
{ "format": "16:9", "ips": 24, "dureeCibleS": 300, "langues": ["en"],
  "plafonds": { "toursParPlan": 3, "sequenceUsd": 40, "projetUsd": 300 } }
```

Écris le brief, en Markdown, comme un texte du projet (c'est lui que les
commandes suivantes relisent, et que le Guide de l'atelier reconnaît) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" docs <projet> --kind brief     # en existe-t-il déjà un ?
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-doc <projet> --kind brief --title "Brief" --body-file brief.md
```

Si `docs --kind brief` rend déjà un document, **réécris-le** au lieu d'en créer
un second (`write-doc <id> --body-file brief.md`).

Si le projet part d'un document source, écris aussi l'**architecture du
message**, de la même façon, comme un texte du projet :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-doc <projet> --kind architecture-message --title "Architecture du message" --body-file architecture.md
```

Consigne au journal, en mode guidé comme en `--auto`, la décision de distance
(avec les trois écartées et pourquoi) et les premières **questions ouvertes**
(ce qui reste à trancher et qu'on ne veut pas oublier) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" journal-add <projet> --text "<la décision, et pourquoi>" --decision
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" journal-add <projet> --text "<une question ouverte>"
```

Pose-le aussi sur la Toile, en une note (par `_toile`) : le public, le canal,
la durée, la distance, le profil, le devis. Une série reçoit aussi sa **bible**
(le concept, le format, le ton, les arcs de la saison), dans les réglages
(`"bible": "…"`), que `/video-scenario` complétera.

La suite : `/video-univers` (le monde), `/video-scenario` (le récit), ou
`/video-adapter` si un album de l'univers existe déjà.

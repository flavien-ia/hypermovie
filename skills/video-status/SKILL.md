---
name: video-status
description: Fait le point sur un projet vidéo de l'atelier (film, série, teaser) - ses séquences et leur durée, l'échelle de ses plans (écrits, plans-clés, animés, validés), ses sons, ses épisodes sur une série, ce qui est périmé, ce qu'il a coûté au regard de ses plafonds, ses montages figés et leurs retours, son stockage, et ce qui vient ensuite. Utiliser quand la personne dit « /video-status », « où en est le film », « fais le point sur le teaser », « combien ça a coûté », ou avant de reprendre le travail.
argument-hint: "[projet] [--episode <épisode>] (nom d'adresse ou titre ; par défaut le seul projet vidéo, ou on demande)"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Où en est le film

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne.
- Un point d'étape se lit d'un coup d'œil : des chiffres, une phrase, pas un tableau de bord.
- Rien ne se lit en local : tout l'état vient de l'atelier, à chaque fois.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'atelier répond ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur, invoque `video-connect`. Ne poursuis pas sans lien.

## Étape 1 : de quel projet parle-t-on ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" projects --video
```

Aucun projet vidéo : dis-le, nomme `/new-video`, qui en crée un, et arrête-toi là. Un seul projet vidéo : c'est lui. Plusieurs, avec un argument : celui qui correspond. Plusieurs, sans argument : demande lequel. Sur une série, l'épisode nommé, sinon la saison entière. Un épisode se désigne par son identifiant, que donne la liste des épisodes ; si la personne le nomme par son titre ou son rang, retrouve-le là :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" episodes <projet>
```

## Étape 2 : le film et son bilan

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" film <projet> [--episode <episodeId>]
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" bilan <projet> [--episode <episodeId>]
```

Le film donne les séquences dans l'ordre, leurs plans et leurs sons ; le bilan
compte l'échelle des plans : **écrits** (un découpage, pas encore d'image),
**plans-clés** (une image fixe du plan, pas encore animée), **animés** (une prise), **validés**
(la prise retenue), les séquences au son validé (cadenassées), les répliques
sans voix. Pour le détail d'une séquence :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" sequence <sequenceId>
```

## Étape 3 : ce qui tourne, ce qui est périmé

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" generations <sequenceId>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" perimes <projet>
```

Ce qui tourne (et ce qui a fini dans le quart d'heure, avec ses erreurs) ; ce
dont un ingrédient a changé depuis la génération (un personnage retouché, un
texte modifié, une voix changée), avec la cause et le coût de la reprise.

## Étape 4 : ce qui a coûté, ce qui pèse

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" depenses <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" storage <projet>
```

Les dépenses par poste (images, prises et lèvres, voix, bruits, musique,
traductions, transcriptions, agrandissement) et par séquence, au regard des
plafonds du projet ; le stockage : ce que pèse
le film, et ce qu'un allègement libérerait.

## Étape 5 : les versions et les retours

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" montages <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" feedback <projet>
```

Les montages figés (V1, V2…), leur master s'il est tiré, et les retours des
relecteurs encore à traiter.

## Étape 6 : le point

En quelques lignes : la durée du film (et l'écart à la durée visée), les
séquences, l'échelle des plans, ce qui tourne, ce qui est périmé, le coût et
ce qui reste sous les plafonds, les montages et les retours. Termine par ce
qui vient ensuite, selon l'échelon le plus bas : `/video-decoupage` ou
`/video-animatique` pour des plans écrits, `/video-plans` pour animer,
`/video-son` pour le son, `/video-montage` puis `/video-master` pour sortir ;
et l'adresse du projet dans l'atelier.

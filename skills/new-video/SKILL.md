---
name: new-video
description: "Crée un projet vidéo dans l'atelier du Studio Entremondes : un film, une série (une saison) ou un teaser, avec un titre de travail et un univers neuf ou réutilisé (celui d'une BD existante, par exemple). Utiliser quand la personne dit « /new-video », « nouveau film », « on fait un teaser », « nouvelle série », « je veux faire la bande-annonce de… »."
argument-hint: "[titre de travail] [--kind film|serie|teaser] [--universe <id>] [--format 16:9|9:16|1:1|2.39:1] [--fps 24|25] [--duration S]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Un nouveau projet vidéo

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de jargon technique.
- Une question à la fois, et seulement celles dont la réponse manque.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'atelier répond ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur : « Il faut d'abord relier l'atelier : tape `/video-connect`. » Et arrête-toi là.

## Étape 1 : le genre

S'il n'est pas donné, demande : **film, série ou teaser ?**

- **Film** : une œuvre d'un seul tenant.
- **Série** : une saison, qui contiendra des épisodes (la durée visée est alors celle d'un épisode).
- **Teaser** : une bande-annonce de 40 à 60 secondes, montée sur une musique, pour donner envie d'une œuvre (souvent sans voix).

## Étape 2 : le titre de travail

S'il est donné, prends-le. Sinon, une question : « Quel titre de travail ? Il se changera dans l'atelier à tout moment. »

## Étape 3 : l'univers

L'univers est la bibliothèque partagée : personnages, décors, références de style. Un teaser ou une adaptation reprend celui de l'œuvre d'origine.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" projects
```

Si un projet existant porte l'univers voulu (une BD dont on fait le teaser, par exemple), propose de le réutiliser : son `universeId` est dans la liste. Sinon, l'atelier ouvre un univers neuf au nom du projet.

## Étape 4 : l'écran, la cadence, la durée

Seulement ce qui n'est pas donné, et avec la valeur par défaut en tête :

- **le format de l'écran** : 16:9 (le défaut, l'écran large), 9:16 (le
  vertical des réseaux), 1:1, ou 2.39:1 (le scope du cinéma) ;
- **la cadence** : 24 images par seconde (le défaut, le cinéma) ou 25 (la
  télévision européenne) ;
- **la durée visée** (en secondes ; d'un épisode pour une série) : elle sert
  de cible au montage et de base au devis. Le brief peut la poser plus tard.

Tout se change ensuite dans les réglages du film.

## Étape 5 : créer

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-video --title "<titre>" --kind <film|serie|teaser> [--universe <universeId>] [--format 16:9] [--fps 24] [--duration <secondes>]
```

**Ne crée jamais deux projets pour une même demande.** Si la création répond une erreur, dis-la et arrête-toi ; ne réessaie pas.

Donne l'adresse du projet : `https://app.studio-entremondes.fr/projet/<slug>`.
Sur une série, les épisodes s'ajoutent avec le scénario (`/video-scenario`
écrit leurs fiches), ou un à un (`new-episode <projet> --title "<titre>"`).

La suite : `/video-brief` (ce qu'on raconte, à qui, et ce que ça coûtera),
puis le récit (`/video-scenario`, ou `/video-adapter` pour un album de
l'univers) ; ou `/video-importer` pour un montage fait ailleurs. Pour être
guidé pas à pas : `/tuto-hypermovie`.

## En mode tuto

Le tuto vidéo se lit par `parcours` (pas par `me`, qui rend celui de la BD) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" parcours
```

S'il est actif, ouvre par la ligne qui situe (« Étape N : le projet. », le
numéro et le titre étant ceux de l'étape courante), et ne marque rien à la
main : l'étape se coche d'elle-même quand le projet existe. À la fin, annonce
l'étape suivante du parcours (le brief, `/video-brief`) sans la dérouler :
c'est la personne qui tape la commande.

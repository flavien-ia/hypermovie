---
name: new-video
description: Crée un projet vidéo dans l'atelier du Studio Entremondes : un film, une série (une saison) ou un teaser, avec un titre de travail et un univers neuf ou réutilisé (celui d'une BD existante, par exemple). Utiliser quand la personne dit « /new-video », « nouveau film », « on fait un teaser », « nouvelle série », « je veux faire la bande-annonce de… ».
argument-hint: "[titre de travail] [--kind film|serie|teaser] [--univers <id>]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Un nouveau projet vidéo

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de jargon technique.
- Une question à la fois, et seulement celles dont la réponse manque.

## Étape 0 : l'atelier répond ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur : « Il faut d'abord relier l'atelier : tape `/video-connect`. » Et arrête-toi là.

## Étape 1 : le genre

S'il n'est pas donné, demande : **film, série ou teaser ?**

- **Film** : une œuvre d'un seul tenant.
- **Série** : une saison, qui contiendra des épisodes.
- **Teaser** : une bande-annonce de 40 à 60 secondes, montée sur une musique, pour donner envie d'une œuvre (souvent sans voix).

## Étape 2 : le titre de travail

S'il est donné, prends-le. Sinon, une question : « Quel titre de travail ? Il se changera dans l'atelier à tout moment. »

## Étape 3 : l'univers

L'univers est la bibliothèque partagée : personnages, décors, références de style. Un teaser ou une adaptation reprend celui de l'œuvre d'origine.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" projects
```

Si un projet existant porte l'univers voulu (une BD dont on fait le teaser, par exemple), propose de le réutiliser : son `universeId` est dans la liste. Sinon, l'atelier ouvre un univers neuf au nom du projet.

## Étape 4 : créer

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-video --title "<titre>" --kind <film|serie|teaser> [--universe <universeId>]
```

Donne l'adresse du projet : `https://app.studio-entremondes.fr/projet/<slug>`. La suite : `/video-voix` pour les voix des personnages, `/video-animatique` pour découper une première séquence et dessiner ses plans-clés, `/video-plans` pour l'animer ; ou `/video-importer` pour un montage fait ailleurs.

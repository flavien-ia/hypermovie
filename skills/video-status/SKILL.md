---
name: video-status
description: Fait le point sur un projet vidéo de l'atelier (film, série, teaser) : ses séquences, leur durée, leurs plans et leurs sons, et ce qui manque. Utiliser quand la personne dit « /video-status », « où en est le film », « fais le point sur le teaser », ou avant de reprendre le travail.
argument-hint: "[projet] (nom d'adresse ou titre ; par défaut le seul projet vidéo, ou on demande)"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js."
---

# Où en est le film

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne.
- Un point d'étape se lit d'un coup d'œil : des chiffres, une phrase, pas un tableau de bord.

## Étape 0 : l'atelier répond ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur, invoque `video-connect`. Ne poursuis pas sans lien.

## Étape 1 : de quel projet parle-t-on ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" projects --video
```

Un seul projet vidéo : c'est lui. Plusieurs, avec un argument : celui qui correspond. Plusieurs, sans argument : demande lequel.

## Étape 2 : les séquences

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" sequences <projet>
```

Chaque séquence donne son titre, son nombre de plans et sa durée en images (`images` divisé par `reglages.ips` donne les secondes). Pour le détail d'une séquence (ses plans, leurs sources, ses sons et leurs effets) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" sequence <sequenceId>
```

## Étape 3 : ce qui tourne, ce qui a coûté

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" generations <sequenceId>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" costs <projet>
```

La première dit les plans-clés, prises et voix qui tournent dans la séquence (et ceux qui ont fini dans le quart d'heure, avec leurs erreurs) ; la seconde, ce que le projet a coûté (la partie `video` : plans-clés, prises, voix).

## Étape 4 : le point

En quelques lignes : combien de séquences, la durée totale, le nombre de plans ; par séquence, l'échelle de ses plans d'après leur source : **écrits** (`vide` : un découpage, pas encore d'image), **plans-clés** (`image` : une image fixe en mouvement), **animés** (`video`, ou `noir`) ; combien de sons et sur quelles pistes (les voix posées sont sur la piste `voix`) ; ce qui tourne ; le coût vidéo. Termine par ce qui vient ensuite (`/video-animatique` pour les plans écrits, `/video-plans` pour animer) et l'adresse du projet dans l'atelier.

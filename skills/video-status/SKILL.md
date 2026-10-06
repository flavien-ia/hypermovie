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

## Étape 3 : le point

En quelques lignes : combien de séquences, la durée totale, le nombre de plans ; par séquence, combien de plans sont des prises animées, des images fixes en mouvement, des noirs ; combien de sons et sur quelles pistes. Termine par l'adresse du projet dans l'atelier.

Rien d'autre ne se mesure encore à ce jalon (pas de statut par plan, pas de coût vidéo) : ne l'invente pas.

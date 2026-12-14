---
name: _toile
description: "Helper interne. Les conventions de travail sur la Toile partagée d'un film ou d'une série : comment Claude pose des propositions (scènes avec leur durée prévue, intérieur ou extérieur, moment, fils du récit), comment il lit les arbitrages de la personne, ce qu'il ne touche jamais. Appelé par les commandes du récit. Ne pas invoquer directement."
user-invocable: false
allowed-tools: Bash, Read, Write
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js."
---

# Travailler sur la Toile sans marcher sur les pieds de personne

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle de ce que tu poses en termes de récit (« j'ai posé trois pistes de prémisse »), jamais en termes de blocs et d'identifiants.

La Toile est un espace partagé : la personne y travaille à la souris pendant
que tu y travailles par l'atelier. Ces conventions existent pour qu'aucun des
deux ne défasse le travail de l'autre. Ce sont les mêmes que dans HyperBD,
avec le temps du film en plus.

## Lire

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" nodes <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" node <blocId>
```

`nodes` donne les blocs sans leurs corps (léger) ; `node` un bloc entier.

## Poser : toujours en lot

Cinq propositions qui apparaissent ensemble se comparent d'un regard.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" scenario <projet> --file <lot.json>
```

```json
{
  "nodes": [
    { "type": "note", "title": "Trois pistes de prémisse, angles imposés" },
    { "type": "scene", "title": "Le toit de Gurugram", "body": "<la mise en scène>",
      "meta": { "synopsis": "Eva attend HELO sur le toit, à l'aube.",
                "dureePrevueS": 45, "interieur": "EXT", "moment": "aube",
                "lieu": "Gurugram", "intrigues": ["Intrigue principale"] } }
  ],
  "edges": [{ "from": 0, "to": 1, "type": "libre", "label": "" }]
}
```

Les types : `note`, `scene`, `acte` (un chapitre), `personnage`, `decor`,
`document`, `question`, `image`. Les liens désignent les blocs par leur RANG
dans le lot ; leurs types : `libre`, `cause`, `rappel`, `tension`. Une scène
ne se place pas : la Toile la range à son rang dans le récit, la hauteur vient
de la lentille. Soixante blocs au plus par lot.

**Ce qu'un film ajoute à une scène** (dans `meta`) :

- `dureePrevueS` : sa durée prévue, en secondes. La somme se compare à la
  durée visée du film (ou de l'épisode). C'est le budget du film : du temps,
  pas des pages.
- `interieur` (`INT`, `EXT`, `INT/EXT`) et `moment` (jour, nuit, aube...) :
  l'en-tête que le cinéma écrit toujours, qui sert aussi la continuité de la
  lumière.
- `intrigues` : les fils du récit qui la traversent (intrigue principale,
  secondaire, arc de saison), par leur nom. La lentille « Les fils du récit »
  les montre en rangées : l'outil d'écriture d'une série.

## Ce que tu proposes reste une proposition

Ce que Claude pose arrive en **proposition** (trait interrompu) : la personne
l'adopte, le change ou l'écarte. Tu ne valides jamais toi-même ; tu lis ses
arbitrages :

- un bloc **validé** est à elle : tu ne le réécris plus, tu proposes à côté ;
- un bloc **écarté** dort à la corbeille avec sa raison : tu ne le reposes pas
  (la raison dit pourquoi) ;
- un bloc **discuté** attend : tu peux le retravailler.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-status <blocId> --status discute
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" write-node <blocId> --file <bloc.json>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" promote <noteId>           # une note devient une scène
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" reorder-scenes <projet> --file <{ "orderedIds": [...] }>
```

## Ce que tu ne touches jamais

- une scène dont la séquence est **cadenassée** (son validé) ;
- les blocs validés par la personne ;
- la mise en page de la Toile (positions, lentille, zoom) : c'est son regard.

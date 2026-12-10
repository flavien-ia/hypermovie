---
name: video-scenario
description: Écrit le récit d'un film, d'une série ou d'un teaser sur la Toile de l'atelier - prémisse, structure, scènes avec leur durée prévue (le budget d'un film est du temps), intérieur ou extérieur, moment, fils du récit ; sur une série, aussi la bible, les arcs de saison et les fiches d'épisodes. Fait juger chaque étape en aveugle. Utiliser quand la personne dit « /video-scenario », « écris le scénario », « la structure du film », « les épisodes de la saison ».
argument-hint: "[projet] [--episode episodeId]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Le scénario

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle de récit, de scènes, de minutes ; jamais de blocs.
- Propose toujours plusieurs pistes ensemble, la personne arbitre (par `_toile`).

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : le brief, la Toile

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" settings <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" nodes <projet>
```

Sans brief (durée visée, public, distance), `/video-brief` d'abord.

## Étape 1 : la prémisse

Trois pistes, chacune sous un angle imposé différent (`templates/angles-divergence.md`),
posées ensemble sur la Toile. Évite les tropes non choisis
(`templates/registre-tropes.md`). Fais juger (`_juge` : `originalite`,
`dramaturgie`) : le juge conseille, la personne choisit la prémisse (par
`_toile`). Greffe le meilleur des écartées dans celle qu'elle a choisie ; les
écartées dorment à la corbeille avec leur raison.

## Étape 2 : la structure et les scènes

Les actes (chapitres en bandes sur la Toile), puis les scènes, chacune avec :

- son synopsis en deux lignes ;
- sa **durée prévue** (`dureePrevueS`) : la somme se compare à la durée visée.
  Une scène pivot peut tenir vingt secondes, une transition deux minutes : la
  durée dit l'importance ;
- son en-tête : intérieur ou extérieur, moment (pour la lumière) ;
- ses personnages et son décor ;
- ses **fils du récit** (`intrigues`) quand le film en tisse plusieurs.

La lentille « Le temps » et la largeur « à la durée » montrent le film de très
loin : on voit d'un regard qu'un acte mange la moitié du temps.

Fais juger la structure (`dramaturgie`, `incarnation`, `fidelite` si le projet a
une source).

## Étape 3 : une série

Sur une série, en plus :

- **la bible** (le concept, le format, le ton, les arcs de la saison) :
  écris un fichier JSON `{ "bible": "…" }`, puis
  `set-settings <projet> --json <fichier.json>` (l'option prend le chemin du
  fichier, pas le texte) ;
- **les épisodes**, chacun avec sa fiche (titre, durée visée, synopsis : un
  lieu, une question) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" episodes <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-episode <projet> --title "<titre>"
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-episode <episodeId> --target 300 --synopsis "<l'arc de l'épisode>"
```

- **les fils du récit** : l'arc de saison (pour CLOC : la montre) et l'arc de
  chaque épisode, en rangées sur la Toile ; les épisodes s'y voient en bandes.

Avec `--episode <episodeId>` (l'identifiant que donne `episodes <projet>`),
travaille cet épisode seulement.

## Étape 4 : passer au film

Chaque scène tournée devient une ou plusieurs séquences (vue Séquence ; une
séquence créée depuis une scène prend l'épisode de sa scène). La suite, dans
cet ordre : `/video-decoupage` de la scène étalon, `/video-da` (le style du
mouvement, essayé sur elle), `/video-design`, puis `/video-decoupage` des
autres scènes. `/video-voix` dès que les personnages qui parlent existent.

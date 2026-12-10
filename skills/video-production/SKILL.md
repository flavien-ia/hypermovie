---
name: video-production
description: L'orchestrateur d'un film, d'un épisode ou d'un teaser de bout en bout, sur le patron de /bd-album - mode guidé, --auto ou --full-auto, un budget global qui est un plafond, rien de lu en local (tout se recompose du serveur), et quatre signatures de la personne - le plan de production, l'animatique, la première séquence finie, le film relu. Utiliser quand la personne dit « /video-production », « fais le film », « produis l'épisode 3 », « enchaîne tout ».
argument-hint: "[projet] [--episode N] [--auto | --full-auto] [--budget USD]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), les clés des étapes à faire (OpenAI, ElevenLabs, BytePlus ou fal) ; ffmpeg."
---

# Produire un film de bout en bout

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Montre où on en est des quatre signatures, en courte liste à cocher.
- **Le budget est un plafond.** Chaque dépense s'annonce ; au plafond, tout s'arrête et on le dit.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Les trois modes

- **Guidé** (par défaut) : chaque commande s'arrête sur ses décisions, et les
  quatre signatures attendent la personne.
- **`--auto`** : les décisions d'écriture se prennent seules (et se
  justifient au journal), les signatures attendent toujours.
- **`--full-auto`** : seule la signature 1 (le plan de production et son
  devis) attend ; le reste s'enchaîne sous le plafond, et s'arrête au premier
  refus de clé, de crédit ou de plafond.

Rien n'est lu en local : à chaque reprise, l'état se recompose du serveur
(`film`, `bilan`, `perimes`, `depenses`). Une production s'interrompt et
reprend là où elle en était.

## Le parcours

| Temps | Commandes |
|---|---|
| 0. Fondation | `/video-brief` |
| 1. Récit | `/video-scenario` (ou `/video-adapter`) |
| 2. Direction artistique | `/video-da`, `/video-design` |
| 3. Voix et découpage | `/video-voix`, `/video-decoupage` |
| 4. Animatique | `/video-animatique` |
| 5. Plans | `/video-plans` (avec `_rushes`) |
| 6. Son | `/video-son` |
| 7. Montage | `/video-montage` |
| 8. Relecture et sortie | `/video-audit`, `/video-master`, `/video-doublage` |

Sur une série, `--episode N` produit l'épisode N (la bible et les arcs restent
ceux de la saison).

## Les quatre signatures

1. **Le plan de production** : le séquencier, la durée, le nombre de plans, les
   modèles, le devis (fourchette, ce qui la fait varier). On ne commence pas ce
   qu'on ne peut pas finir.
2. **L'animatique** : le film entier en images fixes et voix, dans l'Aperçu.
   C'est le dernier endroit où changer d'avis ne coûte rien (au banc d'essai,
   trois animatiques du teaser ont été corrigées avant le premier centime
   d'animation).
3. **La première séquence finie** : image, voix, son, sur une vraie séquence ;
   l'estimation se recale sur le réel (`depenses <projet>`).
4. **Le film relu** : le montage figé, les retours traités, le master.

## Les garde-fous

- Les plafonds du projet (tours par plan, budget d'une séquence, du projet)
  arrêtent avant la dépense : ils se relèvent par la personne seulement.
- Trois tours au plus par plan, puis on change de façon de faire.
- Une séquence au son validé est cadenassée : on ne la réécrit pas.
- Les refus suivent `templates/refus.md`.

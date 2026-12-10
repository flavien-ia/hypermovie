---
name: tuto-hypermovie
description: Le mode tuto d'HyperMovie, en miroir de l'atelier. Dit où l'on en est du premier film (la liste cochée, l'étape courante, le geste à faire des deux côtés), active ou reprend l'accompagnement pas à pas, ou l'arrête. L'avancement est celui que l'atelier affiche dans son Guide sur un projet vidéo, dérivé des mêmes données. Utiliser quand la personne dit « /tuto-hypermovie », « où j'en suis du film », « guide-moi pour la vidéo », « reprends le tuto », « arrête le tuto ».
argument-hint: "[--activer | --stop]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/start-hypermovie)."
---

# Le mode tuto : où j'en suis du premier film

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de jargon technique.
- Une liste cochée, une étape mise en avant, un geste : pas un tableau de bord.

Le tuto accompagne une personne de l'installation du harnais à son premier
montage figé. Il ne vit pas ici : la liste des étapes et leurs textes viennent
de l'atelier, qui les affiche aussi dans son Guide quand un projet vidéo est
ouvert. Les deux disent donc la même chose, au même moment, parce qu'ils lisent
le même état. Le chemin, raconté : `${CLAUDE_SKILL_DIR}/../../templates/tuto.md`.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'atelier répond ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur : « Il faut d'abord relier l'atelier : tape `/start-hypermovie`. » Et arrête-toi.

## Étape 1 : lire le parcours

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" parcours
```

La réponse dit, pour chaque étape : si elle est faite (dérivé des données : un
jeton qui a servi, les clés, un projet vidéo, son brief, une scène validée, une
voix retenue, une séquence entière en animatique, un plan animé validé, un
montage figé), si elle est « à regarder » et vue, laquelle est courante, et
pour chacune le texte de l'atelier et celui de Claude. Elle dit aussi si le
tuto est actif, écarté, ou terminé. Le film suivi est celui retenu à
l'activation, sinon le plus récent ; pour faire le point sur un autre film
sans le retenir : `parcours --projet <id>`.

## Étape 2 : selon l'argument

- **`--stop`** : `parcours --arreter`. Dis que le Guide de l'atelier reste
  dans son menu, et que `/tuto-hypermovie --activer` reprend.
- **`--activer`** (ou le tuto n'est pas actif et la personne veut être
  guidée) : `parcours --activer` (avec `--projet <id>` si elle nomme son
  film). Puis présente comme ci-dessous.
- **Sans argument** : présente.

## Étape 3 : présenter

1. **La liste cochée**, en deux parties (s'installer, le premier film), un
   titre par ligne, cochée ou non, et « à regarder » quand une étape faite
   attend encore un regard.
2. **L'étape courante**, mise en avant : son titre, **le lieu** (« dans
   l'atelier », « dans Claude Code », « des deux côtés »), le geste à faire,
   avec le texte `claude` de l'étape dit avec tes mots, et la commande à
   taper s'il y en a une. Si l'étape a un coût, dis-le. Si elle est bloquée
   (les clés), dis quoi faire d'abord.
3. **Une phrase sur l'atelier** : ce que le Guide y montre en ce moment
   (c'est la même étape), et où cliquer.

Si le tuto est **terminé** (un montage est figé) : dis-le, félicite en une
phrase, et donne la suite : `/video-son` et `/video-montage` pour finir le
film, `/video-master` pour le sortir, `/video-production` pour enchaîner le
suivant.

Si le tuto est **écarté** (la personne a dit « je me débrouille » dans
l'atelier) : présente quand même l'état, sans réactiver ; propose `--activer`
seulement si elle le demande.

## Règles

- **Une étape à la fois.** Ne déroule pas la suivante : c'est la personne qui
  tape la commande, et c'est à cela qu'elle apprend.
- **Rien ne se marque fait ici**, sauf un regard (`parcours --vu <etape>`)
  quand la personne dit qu'elle a regardé. Le reste, ce sont les données.
- **Pas de `--auto`** : le tuto est un mode guidé.
- Le jeton et les clés ne s'écrivent jamais dans la conversation.

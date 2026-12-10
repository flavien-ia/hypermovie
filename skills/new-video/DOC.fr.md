# /new-video

Crée un projet vidéo dans l'atelier : un film, une série (une saison) ou un teaser, avec son titre de travail, son univers, son format d'écran, sa cadence et sa durée visée.

## Quand l'utiliser

Quand tu veux commencer un film, une série ou un teaser. Tu peux aussi dire « nouveau film », « nouvelle série », « on fait un teaser » ou « je veux faire la bande-annonce de… ».

Avant, l'atelier doit être relié à Claude Code, ce que fait `/video-connect` (ou `/start-hypermovie`, qui prépare tout).

Tu peux tout donner en la lançant, ou rien : Claude ne te demande que ce qui manque, une question à la fois.

- **Le titre de travail** : tu l'écris juste après la commande.
- **Le genre** : `--kind` suivi de `film`, `serie` ou `teaser`.
- **Le format de l'écran** : `--format` suivi de `16:9`, `9:16`, `1:1` ou `2.39:1`.
- **La cadence** : `--fps` suivi de `24` ou `25`.
- **La durée visée** : `--duration` suivi d'un nombre de secondes.

## Comment ça se passe

1. **L'atelier répond-il ?** Claude vérifie qu'il a accès à ton atelier. Sinon, il te dit de taper `/video-connect` et s'arrête là.

2. **Le genre** : s'il n'est pas donné, Claude te demande : film, série ou teaser ?
   - un film est une œuvre d'un seul tenant ;
   - une série est une saison, qui contiendra des épisodes : la durée visée est alors celle d'un épisode ;
   - un teaser est une bande-annonce de 40 à 60 secondes, montée sur une musique, pour donner envie d'une œuvre (souvent sans voix).

3. **Le titre de travail** : s'il est donné, Claude le prend. Sinon, il te le demande, en une question. Il se change dans l'atelier à tout moment.

4. **L'univers** : c'est la bibliothèque partagée du projet : ses personnages, ses décors, ses références de style. Un teaser ou une adaptation reprend celui de l'œuvre d'origine. Claude regarde tes projets : si l'un d'eux porte l'univers que tu veux (une BD dont tu fais le teaser, par exemple), il te propose de le réutiliser. Sinon, l'atelier ouvre un univers neuf, au nom du projet.

5. **L'écran, la cadence, la durée** : seulement ce que tu n'as pas donné, avec la valeur par défaut en tête.
   - le format de l'écran : 16:9 (le défaut, l'écran large), 9:16 (le vertical des réseaux), 1:1, ou 2.39:1 (le scope du cinéma) ;
   - la cadence : 24 images par seconde (le défaut, le cinéma) ou 25 (la télévision européenne) ;
   - la durée visée, en secondes (d'un épisode pour une série) : elle sert de cible au montage et de base au devis. Le brief peut la poser plus tard.

   Tout se change ensuite dans les réglages du film.

6. **La création** : Claude crée le projet dans l'atelier et te donne son adresse. Si la création échoue, il te dit l'erreur et s'arrête : il ne réessaie pas, pour ne jamais créer deux projets d'une même demande. Si le tuto est actif, Claude te dit à quelle étape du parcours tu en es ; l'étape se coche d'elle-même quand le projet existe. Sur une série, les épisodes s'ajoutent avec le scénario (`/video-scenario` écrit leurs fiches), ou un à un.

7. **La suite** : Claude te l'annonce. D'abord `/video-brief` (ce qu'on raconte, à qui, et ce que ça coûtera), puis le récit, avec `/video-scenario`, ou `/video-adapter` pour partir d'un album de l'univers. Pour un montage fait ailleurs, c'est `/video-importer`. Pour être guidé pas à pas, `/tuto-hypermovie`.

## Ce que ça crée pour vous

- Un projet vidéo dans l'atelier, avec son titre de travail, son genre et son adresse
- Son univers : un univers neuf au nom du projet, ou celui d'un de tes projets, réutilisé
- Ses réglages de départ : le format de l'écran, la cadence et, si tu l'as donnée, la durée visée

Ce qui n'est pas fait :

- Le brief n'est pas lancé de lui-même : c'est la commande suivante, `/video-brief`
- Sur une série, aucun épisode n'est créé à ce stade

## Prérequis

- Node.js sur ton ordinateur
- Un accès à l'atelier, mis en place par `/video-connect` ou `/start-hypermovie`

# /video-montage

Monte le film dans l'atelier : l'ordre des séquences, les coupes et les points d'entrée des prises, les durées, les fondus, les cartons et les génériques, le « précédemment » d'un épisode, puis le rythme mesuré et jugé.

## Quand l'utiliser

Quand les séquences existent et que tu veux les assembler en film, ou resserrer un montage. Tu peux aussi le demander avec tes mots : « monte le film », « resserre le rythme », « ajoute un carton », « le générique ».

Le montage ne coûte rien : il se fait et se défait. Ctrl+Z, dans l'atelier, défait tes propres gestes, pas ce que Claude a fait : pour revenir sur une de ses coupes, demande-le-lui, il note la valeur d'avant pour pouvoir la remettre. Claude te parle en secondes, en coupes et en respirations, jamais en identifiants.

Ce que tu peux préciser en la lançant :

- **Le projet** : le film concerné.
- **L'épisode** (`--episode`) : sur une série, l'épisode à monter.

## Comment ça se passe

1. **Le film tel qu'il est** : Claude lit le film assemblé et passe le contrôle vidéo, qui mesure la durée de chaque plan, l'écart avec la durée visée et la densité de parole. Toi, tu regardes le film dans l'Aperçu de l'atelier : le meilleur état de chaque plan, l'animatique seule, ou seulement ce qui est validé.
2. **L'ordre et les coupes** :
   - l'ordre des séquences ;
   - la durée d'un plan ;
   - le passage de la prise que le plan joue, en secondes dans la prise : on rogne sans rien détruire ;
   - un plan coupé en deux, ou déplacé ;
   - les fondus au noir ou au blanc, à l'entrée ou à la sortie d'un plan, avec leur durée.

   Une séquence au son validé est cadenassée : rien ne s'y coupe, ne s'y rogne ni ne s'y déplace tant que tu ne l'as pas rouverte. L'ordre des séquences, lui, se change toujours.
3. **Cartons, génériques, précédemment** :
   - un carton (un texte composé, une date, un lieu) ou un générique se posent dans l'éventail de l'atelier, par « + Carton » et « + Générique » ;
   - le précédemment d'un épisode s'assemble à partir des plans validés des épisodes passés, chacun raccourci. Claude peut le composer seul, ou avec les plans que tu choisis et une durée maximale par plan.
4. **Le rythme** : un juge examine la pulsation, la densité et la durée du film, en s'appuyant sur les mesures. Claude reprend les coupes qu'il signale. La durée visée est un engagement : plus de 10 % d'écart se discute avec toi.

La suite : `/video-audit`, puis `/video-master`.

## Ce que ça crée pour vous

- Le film monté dans l'atelier : l'ordre des séquences, les durées, les coupes, les points d'entrée et de sortie dans les prises, les fondus
- Les cartons et les génériques, si tu les as posés
- Le précédemment de l'épisode, pour une série
- Le jugement du rythme, et les coupes reprises

Ce qui n'est pas fait : aucune prise n'est détruite ni régénérée, et rien n'est dépensé.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js installé sur ton ordinateur
- Des séquences dans le projet ; pour un précédemment, des plans validés dans les épisodes passés

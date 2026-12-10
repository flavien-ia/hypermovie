# /tuto-hypermovie

Te dit où tu en es de ton premier film, de l'installation jusqu'à ton premier montage figé, et active, reprend ou arrête l'accompagnement pas à pas.

## Quand l'utiliser

Quand tu fais ton premier film et que tu veux savoir où tu en es, te faire guider d'une étape à la suivante, reprendre le tuto ou l'arrêter. Tu peux aussi dire « où j'en suis du film », « guide-moi pour la vidéo », « reprends le tuto » ou « arrête le tuto ».

Le tuto ne vit pas dans Claude : la liste des étapes et leurs textes viennent de l'atelier, qui les affiche aussi dans son Guide quand un projet vidéo est ouvert. Les deux disent donc la même chose au même moment, parce qu'ils lisent le même état.

Trois façons de la lancer :

- `/tuto-hypermovie` seul : Claude te présente où tu en es.
- `/tuto-hypermovie --activer` : Claude active l'accompagnement, ou le reprend, puis te présente où tu en es.
- `/tuto-hypermovie --stop` : Claude arrête l'accompagnement.

Le tuto est un mode guidé : il n'a pas de mode automatique.

## Comment ça se passe

1. **L'atelier répond-il ?** Claude vérifie qu'il a accès à ton atelier. Sinon, il te dit de taper `/start-hypermovie` et s'arrête.

2. **La lecture du parcours** : Claude lit dans l'atelier, pour chaque étape, si elle est faite, si elle est « à regarder » et si tu l'as vue, et laquelle est l'étape courante. Il lit aussi si le tuto est actif, écarté ou terminé. Rien n'est compté par Claude : une étape est faite quand les données de l'atelier le disent. Elles suivent ce chemin : un jeton qui a servi, tes clés, un projet vidéo, son brief, une scène validée, une voix retenue, une séquence entière en animatique, un plan animé validé, un montage figé.

   Le film suivi est celui retenu quand le tuto a été activé, sinon ton film le plus récent. Tu peux demander le point sur un autre film sans changer celui que suit le tuto.

3. **Ta demande** :
   - avec `--stop`, le tuto est arrêté. Claude te dit que le Guide de l'atelier reste dans son menu, et que `/tuto-hypermovie --activer` le reprend ;
   - avec `--activer`, ou si le tuto n'est pas actif et que tu demandes à te faire guider, le tuto est activé, sur le film que tu nommes s'il y en a un, puis Claude te présente l'état ;
   - sans rien, Claude te présente l'état.

4. **La présentation** : trois temps, pas un tableau de bord.
   - la liste cochée, en deux parties (s'installer, le premier film) : un titre par ligne, cochée ou non, et « à regarder » quand une étape faite attend encore ton regard ;
   - l'étape courante, mise en avant : son titre, le lieu où elle se fait (dans l'atelier, dans Claude Code, ou des deux côtés), le geste à faire, et la commande à taper s'il y en a une. Si l'étape a un coût, Claude te le dit. Si elle est bloquée (les clés), il te dit quoi faire d'abord ;
   - une phrase sur l'atelier : ce que son Guide montre en ce moment (c'est la même étape), et où cliquer.

5. **Si le tuto est terminé** (un montage est figé) : Claude te le dit, te félicite en une phrase et te donne la suite : `/video-son` et `/video-montage` pour finir le film, `/video-master` pour le sortir, `/video-production` pour enchaîner le suivant.

6. **Si le tuto est écarté** (tu as dit « je me débrouille » dans l'atelier) : Claude te présente quand même l'état, sans le réactiver. Il ne te propose `--activer` que si tu le demandes.

Claude ne déroule jamais l'étape suivante : c'est toi qui tapes la commande, et c'est à cela que tu apprends.

## Ce que ça crée pour vous

- Un point d'étape : la liste cochée, l'étape courante et le geste à faire
- Le tuto activé, repris ou arrêté, selon ce que tu as demandé
- Une étape « à regarder » marquée vue, quand tu dis à Claude que tu l'as regardée : c'est la seule chose qui se marque ici

Ce qui n'est pas fait :

- Claude ne fait pas l'étape à ta place et n'enchaîne pas sur la suivante
- Les étapes ne se cochent pas ici : elles se cochent d'elles-mêmes quand l'atelier constate qu'elles sont faites
- Ni le jeton ni les clés ne s'écrivent dans la conversation

## Prérequis

- Node.js sur ton ordinateur
- Un accès à l'atelier, mis en place par `/start-hypermovie`

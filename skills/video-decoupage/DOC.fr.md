# /video-decoupage

Écrit le découpage technique d'une scène dans sa séquence, plan par plan, avec ses dialogues dans le même bloc, puis le fait contrôler et juger avant le premier plan-clé.

## Quand l'utiliser

Quand une scène doit passer du récit aux plans, avant l'animatique. La première découpée est la scène étalon, avant la direction artistique (`/video-da`) ; les autres viennent après le design (`/video-design`). Tu peux aussi dire « découpe la séquence » ou « fais le découpage technique ».

Le découpage ne coûte rien : c'est là qu'on prend le temps.

## Comment ça se passe

La séquence s'ouvre sur son contexte (le lieu, le moment, qui est là, le registre), puis chaque plan s'écrit en un bloc :

```
PLAN 4 · 8 s · plan rapproché · plongée · fixe
[Action, en une ou deux phrases, au présent]
Fillette (douce, à elle-même) : Il faut que j'y arrive…
[Son : grésillement de soudure, respiration étouffée]
[Pourquoi ce plan : on la voit seule avec son ambition]
```

Chaque plan dit sa durée, sa valeur, son angle, le mouvement de l'appareil, l'action au présent, ses répliques (aucune, une ou plusieurs, chacune avec son personnage et son jeu), son son, et pourquoi il existe : un plan qui ne sait pas répondre est coupé.

Claude suit des règles de métier. Ce sont des recettes, pas des lois : un écart motivé et noté n'est pas une faute.

- **La durée** : un plan dialogué dure au moins le temps de ses répliques ; au-delà de huit secondes, la cohérence des modèles vidéo se dégrade.
- **La variété** des valeurs, des angles et des mouvements. Claude évite les tics de la vidéo générée : tout en travelling avant lent, tous les plans de même durée, l'ouverture en plan large aérien, le champ et contrechamp mécanique, le ralenti partout.
- **La robustesse** : pas plus de deux ou trois personnages qui agissent dans un plan ; les mains et les interactions fines se cadrent large ou se suggèrent.
- **La bouche** : chaque réplique dit si elle est à l'image, hors champ ou en voix off. Seules les bouches à l'image demandent des lèvres calées, et devront être refaites au doublage.
- **Les raccords** : l'axe (la règle des 180 degrés), les regards, la lumière, le costume, les accessoires.
- **Les répliques d'un mot** se perdent (le modèle invente) : Claude les étoffe (« Quand ça ? » plutôt que « Quand ? »).

1. **La séquence** : Claude retrouve la séquence de la scène. Si la scène n'en a pas encore, il la crée, rattachée à sa scène (elle prend l'épisode de la scène, le format et la cadence du film).
2. **L'écriture** : si le projet a une bible de voix (`/video-voix`), Claude la relit pour les répliques. Il relit la séquence, puis l'écrit d'un coup : les plans et leurs répliques arrivent ensemble, accordés avec ce qui existe déjà (une réplique déjà dite garde sa voix). Il peut aussi ajouter ou retoucher un plan seul, ou une réplique seule.
3. **Le contrôle** : un contrôle automatique relit la séquence. Claude corrige les erreurs (un plan plus court que ses répliques, une réplique sans personnage) et pèse les points d'attention. Puis un juge indépendant, en aveugle, regarde la grammaire, les raccords, la robustesse et la nécessité de chaque plan, et un second les dialogues.

Claude annonce la suite : pour la scène étalon, la direction artistique (`/video-da`) ; pour les autres, l'animatique (`/video-animatique`), qui part de ce découpage pour faire les plans-clés et les voix, et voir le film en images fixes.

Tu peux nommer le projet et la séquence (ou la scène) en lançant la commande.

## Ce que ça crée pour vous

- Dans la vue Séquence : la séquence de la scène si elle n'existait pas, et ses plans, chacun avec son découpage (durée, valeur, angle, mouvement, action, son, raison d'être)
- Les répliques de chaque plan, rendues à leur personnage, avec leur jeu et leur bouche

Ce qui n'est pas fait :

- Aucun plan-clé n'est dessiné et aucune prise n'est animée
- Les répliques ne sont pas dites : c'est `/video-animatique`

## Prérequis

- Un accès à l'atelier (sinon `/start-hypermovie`)
- Une scène à découper (ou sa séquence), et les personnages qui y parlent dans l'univers
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)

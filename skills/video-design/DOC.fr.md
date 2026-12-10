# /video-design

Prépare les personnages et les décors à jouer dans un film : des planches multi-vues qui tiennent un personnage sous tous les angles, les décors vus dans les deux axes, et un test de mouvement pour juger comment un personnage bouge avant qu'il joue dans un plan.

## Quand l'utiliser

Une fois le style verrouillé par `/video-da`, avant que les personnages jouent dans des plans. Tu peux aussi dire « les planches de personnage », « teste comment il bouge » ou « le décor sous un autre angle ».

Un personnage de BD tient sur une case ; un personnage de film doit tenir quand il se retourne. Les références d'un film couvrent donc les angles et le mouvement.

Chaque image et chaque test se paient : Claude annonce le devis et attend ton oui.

## Comment ça se passe

1. **Les planches multi-vues** : pour chaque personnage qui joue, une planche de face, de profil, de dos et de trois quarts, dans le style verrouillé par `/video-da`. Elle se fait dans l'atelier, dans la fiche du personnage (ses images). Elle rejoint ses images de référence, et l'on marque celle qui sert par défaut. Les traits redits du personnage disent ce que les images ne garantissent pas.
2. **Les décors sous deux axes** : pour chaque décor où l'on filme dans les deux sens (un champ et un contrechamp), deux vues, une par axe. Sans elles, le modèle invente le contrechamp, et le raccord saute.
3. **Le test de mouvement** : le laboratoire de l'atelier anime une image de référence du personnage avec sa manière de bouger, hors de toute séquence (une prise de cinq secondes en 720p, avec Seedance 2.5). Claude suit les essais du laboratoire et regarde la vidéo quand elle est là, pour le mouvement et les personnages ; toi, tu juges la démarche et le geste. Si ça ne va pas, on corrige la manière de bouger plutôt que de retenter à l'identique.

Claude annonce la suite : les voix (`/video-voix`), le découpage (`/video-decoupage`).

Tu peux nommer le projet, et un personnage ou un décor, en lançant la commande.

## Ce que ça crée pour vous

- Pour chaque personnage qui joue : sa planche multi-vues parmi ses images de référence, avec une image marquée par défaut
- Pour chaque décor filmé dans les deux sens : une vue par axe
- Dans le laboratoire : les tests de mouvement, avec leur vidéo

Ce qui n'est pas fait :

- La manière de bouger ne s'écrit pas ici : elle vient de `/video-univers` ou de `/video-personnages`
- Aucun plan d'une séquence n'est dessiné ni animé

## Prérequis

- Un accès à l'atelier (sinon `/start-hypermovie`)
- Le style verrouillé avec `/video-da`
- Une clé OpenAI pour les images, et une clé BytePlus ou fal pour les tests de mouvement
- De quoi payer des images et des tests : c'est une étape qui coûte de l'argent
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)

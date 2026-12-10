# /video-importer

Importe dans l'atelier un montage fait ailleurs : un dossier qui contient un manifeste de montage (un fichier `.hypermovie.json`) et les images, prises et sons qu'il désigne. Les fichiers partent sur le stockage du propriétaire du projet, puis la séquence apparaît dans la vue Séquence, prête à être jouée.

## Quand l'utiliser

Après un montage fait hors de l'atelier (un banc d'essai, un logiciel de montage). Tu peux aussi dire « importe ce montage » ou « mets le teaser dans l'atelier ».

Un montage, c'est une liste de plans (chacun avec sa durée en images, sa source, ses fondus) et de sons posés dessus (chacun avec sa piste, son instant, ses effets). Le manifeste le décrit, et désigne ses fichiers par leur chemin à partir du dossier où il se trouve. L'atelier le rejoue tel quel, sans rien fabriquer.

## Comment ça se passe

Claude montre l'avancement sous la forme d'une courte liste à cocher : le manifeste, le projet, l'envoi, la séquence.

1. **L'atelier** : Claude vérifie que l'atelier répond. Sinon, il te dit que l'atelier n'est pas encore relié et lance `/video-connect` ; il ne poursuit pas sans lien.
2. **Le manifeste** : si tu donnes un fichier `.hypermovie.json`, c'est lui. Si tu donnes un dossier, Claude y cherche les manifestes : s'il y en a plusieurs, il te les liste par titre et te demande lequel. Si tu ne donnes rien, il te demande où est le montage.

   Claude vérifie ensuite le manifeste sans rien envoyer : le titre, le nombre de plans et de sons, la durée, le nombre de fichiers et leur poids. Si le manifeste désigne un fichier absent du dossier, Claude te dit lequel et s'arrête. Si ffmpeg manque sur ton ordinateur, l'import marche quand même, mais l'atelier ne connaîtra ni la durée des sons et des prises (leur bloc sur la bande), ni la taille des images et des prises : Claude te propose `/start-hypermovie` pour l'installer, ou continue si tu préfères.
3. **Le projet** : si tu as nommé un projet, c'est lui. Sinon, Claude te liste tes projets vidéo (film, série, teaser) par titre et te demande lequel. S'il n'y en a aucun, il te propose d'en créer un avec `/new-video` (le genre « teaser » pour une bande-annonce).
4. **L'envoi** : Claude t'annonce le poids avant de lancer (par exemple « 63 fichiers, 333 Mo, quelques minutes selon la connexion »). Les fichiers partent quatre par quatre, droit sur le stockage du propriétaire du projet. La séquence ne s'inscrit qu'une fois chaque fichier arrivé et vérifié, d'un seul coup : un import interrompu ne laisse jamais une séquence à moitié faite, et il suffit de le relancer.

   L'atelier peut refuser :
   - « Le propriétaire du projet doit renseigner son stockage » : il n'y a pas de stockage Cloudflare R2 dans « Mon compte ». Claude te le dit, te renvoie vers « Mon compte » et s'arrête.
   - « n'est pas un fichier vidéo / image / son » : un plan désigne un fichier du mauvais genre, et le manifeste est à corriger.
   - « n'est pas arrivé sur le stockage » : un envoi a échoué en route, il faut relancer l'import.
5. **Le résultat** : Claude te donne l'adresse de la séquence dans l'atelier, et te dit ce que tu y trouves : l'écran qui joue (espace pour lire, les flèches pour passer d'un plan à l'autre, F pour l'écran en grand), la bande des plans, les pistes son, et à droite ce qu'est le plan choisi.

Tu peux donner le dossier (ou le fichier du manifeste), puis le projet, en lançant la commande.

## Ce que ça crée pour vous

- Sur le stockage du propriétaire du projet : les images, les prises et les sons du montage
- Dans la vue Séquence : une séquence avec ses plans et ses sons, prête à être jouée
- L'adresse de cette séquence dans l'atelier

Ce qui n'est pas fait :

- Rien n'est généré ni fabriqué : l'atelier rejoue le montage tel qu'il est décrit

## Prérequis

- Un accès à l'atelier (sinon `/video-connect`, ou `/start-hypermovie` pour tout préparer)
- Un projet vidéo pour accueillir la séquence (sinon `/new-video`)
- Un stockage Cloudflare R2 renseigné dans « Mon compte » par le propriétaire du projet
- Un dossier avec le manifeste de montage et tous les fichiers qu'il désigne
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)
- ffmpeg, conseillé : sans lui, l'atelier ne connaît ni la durée des sons et des prises, ni la taille des images et des prises (`/start-hypermovie` propose de l'installer)

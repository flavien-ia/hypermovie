# /video-animatique

Fait l'animatique d'une séquence déjà découpée dans l'atelier : à partir de son découpage, les répliques dites par la voix des personnages, puis un plan-clé dessiné pour chaque plan. La séquence se joue alors en images fixes, avec ses voix : le film entier avant d'animer.

## Quand l'utiliser

Quand une scène est découpée (`/video-decoupage`) et que tu veux la voir avant de payer l'animation. Tu peux aussi le demander avec tes mots : « fais l'animatique », « dessine les plans-clés », « mets la scène en images ».

Un plan passe par quatre états : écrit (une place, une durée, son découpage), plan-clé (une image validée), animé (une prise validée), son (ses répliques dites et posées). L'animatique amène toute la séquence au plan-clé, avec ses voix. On la regarde, on la corrige, et seulement ensuite on anime (`/video-plans`) : c'est là que se gagnent le rythme et le coût.

Une séquence adaptée d'un album de l'univers (`/video-adapter`) arrive déjà en animatique : ses plans portent les cases de l'album pour images, et ses répliques les bulles. Tu la reprends ici pour la regarder, couper, redessiner ce qui doit l'être et faire dire les répliques.

Ce que tu peux préciser en la lançant :

- **Le projet** : le film concerné.
- **La séquence ou la scène** : une séquence déjà découpée, ou la scène dont elle vient. Une scène sans séquence, ou une séquence sans découpage, passe d'abord par `/video-decoupage`.

## Comment ça se passe

1. **L'atelier et les clés** : Claude vérifie ton accès et tes clés (le stockage, OpenAI pour les plans-clés, ElevenLabs pour les répliques). Sans accès, il te fait relier l'atelier (`/video-connect`). Une clé qui manque se colle dans Mon compte, sur l'atelier, jamais dans la conversation.
2. **La séquence** : Claude prend la séquence que tu as nommée, ou celle de ta scène. Si elle n'existe pas ou n'est pas découpée, il s'arrête et te renvoie à `/video-decoupage`. Il lit aussi l'univers du projet : les personnages, leurs variantes et les décors.
3. **Le découpage relu** : Claude te montre en liste le découpage déjà posé (pour chaque plan, sa valeur, son angle, son mouvement, son action, son son, son pourquoi et sa durée), sans le réécrire. Une retouche de détail est gratuite et réversible : un plan se corrige, se déplace ou se retire. Une scène à redécouper repasse par `/video-decoupage`.
4. **Les répliques** : chaque personnage qui parle doit avoir sa voix (sinon `/video-voix` d'abord). Les répliques viennent du découpage ; s'il en manque une, Claude la pose sur son plan, avec une indication de jeu et le moment où elle tombe. Claude annonce le coût (quelques centimes pour toute une scène, sur ta clé ElevenLabs) et attend ton accord avant de les faire dire. Chaque voix se pose sur la piste Voix, au moment prévu dans son plan ; le plan s'allonge si elle dépasse. Claude compare ce qui a vraiment été dit au texte : un mot qui diffère se corrige au lexique (`/video-voix`), puis se redit. Une réplique d'un seul mot passe mal : mieux vaut une phrase.
5. **Les plans-clés** : pour chaque plan, Claude choisit ses références dans l'univers. Il caste la variante (la tenue, l'âge) plutôt que le personnage, et le décor. L'image part du découpage du plan, avec en plus ce qui manque (la lumière, la place de chacun dans le cadre). Aucun texte dans l'image. Par défaut, deux images par plan, en qualité moyenne, quelques centimes chacune. Claude annonce le total (par exemple « 12 plans, 24 images, environ 1 $ ») et attend ton accord. Les images se dessinent en parallèle dans l'atelier, en une à trois minutes.

   Pour un bloc de plans qui se passent au même endroit et à la même heure, Claude préfère le storyboard : les plans-clés de deux à douze plans dessinés dans une seule image en grille (même lumière, mêmes costumes, mêmes décors), puis découpés, une case par plan. Une image au lieu de douze, et des raccords qui tiennent.
6. **Regarder et choisir** : Claude regarde les images (le cadre, la fidélité des personnages, la continuité avec le plan d'avant). Le premier plan-clé d'un plan est validé d'office ; si un autre est meilleur, il le valide à sa place. Un plan qui ne va pas se redessine avec d'autres précisions. Un visage qui dérive n'est pas gardé : il dériverait encore à l'animation. Le mouvement d'une image fixe (l'avance de la caméra, le point qu'elle vise) se règle dans l'atelier, ou par Claude ; un foyer placé en haut garde les têtes dans le cadre.
7. **Le point** : l'adresse de la séquence dans l'atelier, le nombre de plans, la durée, ce qui reste seulement écrit, et ce que ça a coûté. Claude te propose de la regarder d'un bout à l'autre avant d'animer.

**Quand une génération échoue.** Elle porte sa conduite (reformuler, attendre ou s'arrêter), et Claude la suit.

## Ce que ça crée pour vous

- Le découpage de la séquence, relu avec toi et retouché si besoin
- Les répliques posées sur leurs plans, dites par la voix de leur personnage sur la piste Voix
- Les plans-clés de chaque plan, dont celui que le plan joue
- Une séquence qui se joue de bout en bout en images fixes, avec ses voix

Ce qui n'est pas fait : le découpage lui-même, qui est le travail de `/video-decoupage`, et l'animation des plans, qui est celui de `/video-plans`.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js installé sur ton ordinateur
- Dans Mon compte : le stockage, une clé OpenAI (les plans-clés) et une clé ElevenLabs (les répliques)
- Une séquence découpée (`/video-decoupage`)
- Les personnages, leurs variantes et les décors dans l'univers du projet
- La voix de chaque personnage qui parle (`/video-voix`)
- Ton accord sur le coût annoncé, avant les répliques et avant les plans-clés

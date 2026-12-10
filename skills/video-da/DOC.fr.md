# /video-da

Choisit le style d'animation de ton film en le produisant pour de vrai : trois pistes de style et de mouvement essayées sur une même scène étalon, le banc des modèles vidéo sur un même plan, puis le verrouillage du cadre d'animation.

## Quand l'utiliser

Quand tu veux décider à quoi ressemblera ton film et comment il bougera. Tu peux aussi dire « quel style d'animation », « fais le banc d'essai » ou « teste les modèles ».

Ici, la direction artistique est une décision d'ingénierie : on choisit le style qui absorbe les limites des modèles vidéo, pas seulement celui qui plaît. Chaque piste se regarde (ses deux plans-clés et sa prise) plutôt que de se décrire.

Tout se paie : Claude annonce le devis de chaque piste et celui du banc des modèles, et attend ton oui avant de dépenser.

## Comment ça se passe

1. **La scène étalon** : une scène représentative et exigeante du film (un dialogue, un mouvement, un décor), choisie avec toi. Le parcours va ainsi : le scénario, le découpage de la scène étalon, la direction artistique, le design, puis le découpage des autres scènes. Les plans de la scène étalon sont donc déjà découpés (`/video-decoupage`) et ses personnages existent dans l'univers (`/video-personnages`) ; leurs planches multi-vues viennent après, dans le style choisi ici.
2. **Trois pistes contrastées** : Claude propose trois pistes qui diffèrent vraiment, pas trois variantes d'un même style. Chacune dit son profil d'animation (animation limitée, BD animée, 2D fluide, 3D stylisée, volume...), sa matière, sa palette, sa façon de bouger et sa note de robustesse : ce qu'elle pardonne aux modèles vidéo, et ce qui la casse. Les trois sont posées ensemble sur la Toile.
3. **Les pistes en vrai** : pour chaque piste, sur le même plan de la scène étalon, Claude fait deux plans-clés en qualité moyenne, puis une prise courte de cinq secondes en brouillon (480p). Une prise courte en brouillon suffit pour juger le mouvement.
4. **Le banc des modèles** : sur le plan retenu, une prise par modèle du catalogue de l'atelier. Tu les regardes côte à côte dans l'atelier (fenêtre Prises, comparer), et Claude les regarde aussi. Au banc d'octobre 2026, Seedance 2.5 tenait le mieux le style et redisait une réplique en référence ; MiniMax H3 Max dérivait après trois ou quatre secondes.
5. **Le jugement** : un juge indépendant, en aveugle, regarde les plans-clés et les planches-contact des prises, et juge chaque piste sur sa tenue, sa robustesse, sa singularité et son coût. Puis c'est toi qui choisis.
6. **Le verrouillage** : c'est ce qui transforme ton choix en règle.
   - Le cadre d'animation, écrit sur la planche de style : ce qu'on ne veut jamais voir.
   - Les négatifs : ce qui revient et qu'on refuse (un zoom avant lent, une lumière qui pulse).
   - Le modèle par défaut et la définition de travail : le brouillon en 480p, puis la définitive en 1080p sur les plans validés.

Claude annonce la suite : les planches de personnage et les tests de mouvement (`/video-design`), puis le découpage des autres scènes (`/video-decoupage`).

Tu peux nommer le projet et la scène étalon en lançant la commande.

## Ce que ça crée pour vous

- Trois pistes de style sur la Toile, chacune avec ses deux plans-clés et sa prise en brouillon
- Les prises du banc des modèles, sur un même plan, à comparer dans l'atelier
- Le cadre d'animation, sur la planche de style
- Les négatifs, le modèle par défaut et la définition de travail

Ce qui n'est pas fait :

- Les planches multi-vues et les tests de mouvement des personnages : c'est `/video-design`
- Les autres plans du film ne sont ni dessinés ni animés

## Prérequis

- Un accès à l'atelier (sinon `/start-hypermovie`)
- Une clé OpenAI pour les plans-clés, et une clé BytePlus ou fal pour les prises
- De quoi payer des images et des prises : c'est une étape qui coûte de l'argent
- Une scène étalon découpée (`/video-decoupage`), dont les personnages existent dans l'univers (`/video-personnages`)
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)

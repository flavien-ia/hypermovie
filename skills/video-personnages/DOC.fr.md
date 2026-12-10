# /video-personnages

Pose les personnages de ton film ou de ta série : leur fiche, les traits que chaque image doit retrouver, leurs variantes, leur manière de bouger et la description de leur voix à venir.

## Quand l'utiliser

Quand tu veux savoir qui joue dans ton film, ou créer un personnage précis. Tu peux aussi dire « les personnages du film » ou « crée le personnage de… ».

La méthode est celle d'HyperBD (une contradiction par protagoniste, des forces incarnées plutôt qu'un porte-parole), avec ce que le mouvement et la voix ajoutent.

Un personnage repris d'un album de l'univers garde tout : sa fiche, ses images, sa voix écrite. Claude n'ajoute que ce que le film demande.

## Comment ça se passe

1. **Ce qui existe** : Claude relit les personnages de l'univers (et leurs variantes) et les voix déjà rangées.
2. **La fiche** : pour chaque protagoniste, une contradiction interne (ce qu'il veut contre ce dont il a besoin), son désir et ce qui s'y oppose, ce qu'il tait. Les forces du récit sont incarnées par des personnages, jamais confiées à un porte-parole. Les fiches sont posées ensemble sur la Toile, en proposition, et c'est toi qui arbitres. Quand tu adoptes un personnage, il s'inscrit dans l'univers. Seuls son nom et ses traits redits y entrent ; la contradiction, le désir et ce qu'il tait restent sur la Toile, dans son bloc.
3. **Ce que le film ajoute** :
   - Les traits redits : ce que le modèle doit retrouver à chaque plan (le visage, la coiffure, la silhouette, les couleurs). Court, concret, visuel.
   - Les variantes : un costume, un âge, une blessure, chacune avec ses images. On choisit la variante plan par plan. Ces images, c'est toi qui les fais dans l'atelier (la fiche du personnage) ; une image déjà faite, Claude peut la verser dans la fiche sans rien dépenser.
   - La manière de bouger : la démarche, le geste, ce qui lui est interdit. Elle part avec chaque prise. C'est ici qu'elle s'écrit et se corrige, même après un test de mouvement de `/video-design`.
   - La voix : sa description (l'âge, le registre, le timbre, l'accent) prépare le casting de `/video-voix`. Jamais le clone d'une personne réelle : une voix neuve, faite pour le personnage, ou une voix de ton propre compte ElevenLabs, y compris une voix de la bibliothèque publique que tu y as ajoutée toi-même.
4. **Le jugement** : un juge indépendant, en aveugle, regarde l'incarnation (montré plutôt que dit), l'originalité et, dès qu'une bible existe, la cohérence avec elle.

Claude annonce la suite : les planches de personnage et les tests de mouvement (`/video-design`), puis les voix (`/video-voix`).

Tu peux nommer le projet, et un personnage, en lançant la commande.

## Ce que ça crée pour vous

- Sur la Toile : les fiches des personnages, en proposition
- Dans l'univers : chaque personnage que tu as adopté, avec ses traits redits
- Ses variantes, sa manière de bouger et la description de sa voix

Ce qui n'est pas fait :

- Aucune voix n'est créée : c'est `/video-voix`
- Les images des variantes ne sont pas générées : tu les fais dans l'atelier
- Les planches multi-vues et les tests de mouvement ne sont pas faits : c'est `/video-design`

## Prérequis

- Un accès à l'atelier (sinon `/start-hypermovie`)
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)

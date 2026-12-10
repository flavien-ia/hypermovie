# /video-audit

Relit un film ou un épisode avant sa sortie, en cinq lots (le contrôle mécanique, ce qui est périmé, la continuité, le son et les langues, les retours et le stockage), et rend un rapport classé par priorité, chaque point avec son endroit, sa proposition et son coût.

## Quand l'utiliser

Avant de figer un montage ou de sortir le film. Tu peux aussi le demander avec tes mots : « relis le film », « qu'est-ce qui cloche », « avant de figer ».

L'audit ne dépense rien : il lit, mesure et juge, sans rien rejouer. Reprendre ce qu'il trouve vient après le rapport, sur devis et sur ton oui.

Ce que tu peux préciser en la lançant :

- **Le projet** : le film concerné.
- **L'épisode** (`--episode`) : sur une série, l'épisode à relire.

## Comment ça se passe

1. **Le contrôle mécanique** : Claude passe le contrôle vidéo et lit le bilan du film, qui dit où en est chaque étape : les plans encore seulement écrits, ceux qui n'ont qu'une image fixe, ceux qui sont animés, ceux qui sont validés, les séquences au son validé, les répliques sans voix. Les plans animés dont la prise n'est pas encore validée sont cités au rapport.
2. **Le périmé** : pour chaque plan-clé, prise ou voix dont un ingrédient a changé depuis sa fabrication (un personnage retouché, un texte modifié, une voix changée), Claude te dit la cause en clair et le coût de la reprise. Rien n'est rejoué pendant l'audit : le rapport propose l'une des deux voies, que tu choisiras après.
3. **La continuité** : pour chaque séquence animée, la dernière image d'un plan et la première du suivant sont tirées des prises retenues, puis jugées en aveugle : l'espace, la lumière, les corps et les objets, le temps.
4. **Le son et les langues** : les niveaux sont mesurés ; la lisibilité des sous-titres est jugée pour chaque langue (17 signes par seconde au plus) ; le doublage est jugé là où il existe.
5. **Les retours et le stockage** : les retours des relecteurs, posés à un instant du film et parfois à un endroit de l'image, avec ceux qui sont traités et ceux qui restent. Puis ce que pèse le film, et ce qu'un allègement libérerait : il t'est proposé, jamais fait sans ton accord.
6. **Le rapport** : classé par priorité (ce qui bloque, ce qui gêne, ce qui pourrait être mieux), jamais en liste plate. Chaque point porte son endroit (la séquence, le plan, l'instant), ce que Claude propose et ce que ça coûte. C'est toi qui décides.
7. **Reprendre le périmé après le rapport** : deux voies, et c'est toi qui choisis :
   - rejouer : la même recette avec les ingrédients d'aujourd'hui, un élément à la fois, ou tout d'un coup, toujours sur devis et sur ton oui ; une séquence au son validé ne se rejoue pas tant que tu ne l'as pas rouverte ;
   - garder tel quel, sans frais : la décision va au journal, avec ses causes.

La suite : `/video-montage` pour reprendre, `/video-master` pour sortir.

## Ce que ça crée pour vous

- Le rapport d'audit, classé par priorité, chaque point avec son endroit, sa proposition et son coût
- Pour les éléments périmés : la reprise que tu as acceptée (rejouée sur devis), ou la décision de garder tel quel, notée au journal avec ses causes

Ce qui n'est pas fait : rien n'est rejoué sans ton choix et sans devis, et le stockage n'est jamais allégé sans ton accord.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js installé sur ton ordinateur, et ffmpeg pour regarder les prises
- Un film ou un épisode dans l'atelier

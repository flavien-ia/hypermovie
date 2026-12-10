# /video-status

Fait le point sur un projet vidéo de l'atelier (film, série ou teaser) : ses séquences et leur durée, où en sont ses plans, ses sons, ce qui est périmé, ce qu'il a coûté au regard de ses plafonds, ses versions et leurs retours, son stockage, et ce qui vient ensuite.

## Quand l'utiliser

Quand tu veux savoir où en est ton film, ce qu'il a coûté, ou avant de reprendre le travail après une pause. Tu peux aussi dire « où en est le film », « fais le point sur le teaser » ou « combien ça a coûté ».

Tu peux nommer le projet en la lançant, par son titre ou par le nom qui figure dans son adresse. Sur une série, tu peux aussi nommer un épisode avec `--episode` (par son titre ou son rang : Claude le retrouve dans la liste des épisodes) ; sans lui, le point porte sur la saison entière.

Tout l'état vient de l'atelier, relu à chaque fois : rien n'est lu sur ton ordinateur.

## Comment ça se passe

1. **L'atelier répond-il ?** Claude vérifie qu'il a accès à ton atelier. Sinon, il passe par `/video-connect`, et ne poursuit pas sans ce lien.

2. **Le projet** : si tu n'as aucun projet vidéo, Claude te le dit, te renvoie vers `/new-video` qui en crée un, et s'arrête. Si tu n'as qu'un projet vidéo, c'est lui. Si tu en as plusieurs et que tu en as nommé un, c'est celui qui correspond. Si tu en as plusieurs sans rien préciser, Claude te demande lequel. Sur une série, il prend l'épisode nommé, sinon la saison entière.

3. **Le film et son bilan** : Claude lit les séquences dans l'ordre, leurs plans et leurs sons. Il compte l'échelle des plans, du moins avancé au plus avancé :
   - **écrits** : un découpage, pas encore d'image ;
   - **plans-clés** : une image fixe du plan ;
   - **animés** : une prise existe ;
   - **validés** : la prise retenue est choisie.

   Il compte aussi les séquences dont le son est validé (cadenassées), et les répliques qui n'ont pas encore de voix.

4. **Ce qui tourne et ce qui est périmé** : Claude regarde les générations en cours, et celles qui ont fini dans le dernier quart d'heure, avec leurs erreurs. Puis ce qui est périmé : ce dont un ingrédient a changé depuis la génération (un personnage retouché, un texte modifié, une voix changée), avec la cause et le coût de la reprise.

5. **Le coût et le stockage** : les dépenses par poste (images, prises et lèvres, voix, bruits, musique, traductions, transcriptions, agrandissement) et par séquence, au regard des plafonds du projet. Puis le stockage : ce que pèse le film, et ce qu'un allègement libérerait.

6. **Les versions et les retours** : les montages figés (V1, V2…), leur master s'il est tiré, et les retours des relecteurs encore à traiter.

7. **Le point** : en quelques lignes, des chiffres et une phrase, pas un tableau de bord.
   - la durée du film, et l'écart à la durée visée ;
   - les séquences et l'échelle des plans ;
   - ce qui tourne et ce qui est périmé ;
   - le coût, et ce qui reste sous les plafonds ;
   - les montages et les retours.

   Claude termine par ce qui vient ensuite, selon l'échelon le plus bas : `/video-decoupage` ou `/video-animatique` pour des plans écrits, `/video-plans` pour animer, `/video-son` pour le son, `/video-montage` puis `/video-master` pour sortir le film. Il te donne aussi l'adresse du projet dans l'atelier.

## Ce que ça crée pour vous

- Un point d'étape dans la conversation : la durée, l'avancement des plans, ce qui tourne, ce qui est périmé, le coût face aux plafonds, les versions, les retours en attente et le stockage
- L'étape suivante, nommée avec sa commande, et l'adresse du projet

Cette commande lit et rend compte : elle ne génère rien, ne valide rien et ne relance rien.

## Prérequis

- Node.js sur ton ordinateur
- L'atelier relié à Claude Code (sinon Claude passe par `/video-connect`)
- Un projet vidéo dans l'atelier

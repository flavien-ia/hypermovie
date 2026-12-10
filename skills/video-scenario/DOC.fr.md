# /video-scenario

Écrit le récit de ton film, de ta série ou de ton teaser sur la Toile de l'atelier : la prémisse, la structure en actes, puis les scènes avec leur durée prévue. Sur une série, aussi la bible, les arcs de la saison et la fiche de chaque épisode.

## Quand l'utiliser

Une fois le brief posé, quand tu veux construire l'histoire. Tu peux aussi dire « écris le scénario », « la structure du film » ou « les épisodes de la saison ».

Sans brief (la durée visée, le public, la distance), Claude t'envoie d'abord vers `/video-brief`.

## Comment ça se passe

Tout se passe sur la Toile, l'espace partagé du projet, où tu travailles à la souris pendant que Claude y travaille de son côté. Il y pose ses propositions en lot, pour qu'elles se comparent d'un regard, et c'est toi qui arbitres. Ce qu'il pose arrive en proposition (en trait interrompu) : tu l'adoptes, tu le changes ou tu l'écartes. Claude ne valide jamais à ta place. Un bloc que tu as validé, il ne le réécrit plus : il propose à côté. Un bloc écarté reste à la corbeille avec sa raison, et il ne le repose pas.

1. **Le point de départ** : Claude relit le brief et ce qui est déjà posé sur la Toile.
2. **La prémisse** : Claude pose trois pistes ensemble, chacune construite sous un angle imposé différent. C'est ce qui empêche de s'arrêter à la première idée, qui est presque toujours la plus commune. Il évite les clichés que tu n'as pas choisis. Les pistes passent devant un juge indépendant, en aveugle, qui regarde leur originalité et leur dramaturgie. Le juge conseille, c'est toi qui choisis la prémisse : celle que tu retiens reçoit le meilleur des pistes écartées, et les écartées restent à la corbeille avec leur raison.
3. **La structure** : les actes d'abord (la Toile les montre en bandes), puis les scènes. Chaque scène porte :
   - son synopsis, en deux lignes ;
   - sa durée prévue : le budget d'un film est du temps, et la somme des scènes se compare à la durée visée. Une scène pivot peut tenir vingt secondes, une transition deux minutes : la durée dit l'importance ;
   - son en-tête : intérieur ou extérieur, et le moment (qui sert aussi la lumière) ;
   - ses personnages et son décor ;
   - ses fils du récit, quand le film en tisse plusieurs.

   La lentille « Le temps » et la largeur « à la durée » montrent le film de très loin : on voit d'un regard qu'un acte mange la moitié du temps. La structure est ensuite jugée sur sa dramaturgie, sur son incarnation (montrer plutôt que dire) et, si ton projet a une source, sur sa fidélité.
4. **Une série** : en plus, Claude écrit :
   - la bible : le concept, le format, le ton, les arcs de la saison ;
   - les épisodes, chacun avec sa fiche : son titre, sa durée visée et son synopsis (un lieu, une question) ;
   - les fils du récit : l'arc de la saison et l'arc de chaque épisode, en rangées sur la Toile, où les épisodes se voient en bandes.
5. **Passer au film** : chaque scène tournée devient une ou plusieurs séquences, dans la vue Séquence. Une séquence créée depuis une scène prend l'épisode de sa scène. Claude annonce la suite, dans cet ordre : le découpage de la scène étalon (`/video-decoupage`), le style du mouvement essayé sur elle (`/video-da`), le design (`/video-design`), puis le découpage des autres scènes. Les voix (`/video-voix`) viennent dès que les personnages qui parlent existent.

Tu peux nommer le projet en lançant la commande. Sur une série, `--episode` suivi de l'identifiant d'un épisode (celui que donne la liste des épisodes) fait travailler cet épisode seulement.

## Ce que ça crée pour vous

- Sur la Toile : la prémisse retenue, les actes, et les scènes avec leur synopsis, leur durée prévue, leur en-tête, leurs personnages, leur décor et leurs fils du récit
- Les pistes écartées, à la corbeille avec leur raison
- Sur une série : la bible, les épisodes avec leur fiche, l'arc de la saison et celui de chaque épisode

Ce qui n'est pas fait :

- Les plans ne sont pas découpés : c'est `/video-decoupage`
- Aucune image n'est générée

## Prérequis

- Un accès à l'atelier (sinon `/start-hypermovie`)
- Un brief avec la durée visée, le public et la distance (sinon `/video-brief`)
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)

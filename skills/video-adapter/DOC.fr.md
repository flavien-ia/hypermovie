# /video-adapter

Adapte en film un album de bande dessinée de ton univers, scène par scène : chaque scène de l'album devient une scène de la Toile et une séquence, chaque case un plan, chaque réplique du lettrage une réplique à dire, rendue à son personnage. Rien ne se génère.

## Quand l'utiliser

Quand tu veux tirer un film d'un album déjà fait dans l'atelier. Tu peux aussi dire « adapte l'album » ou « fais le film de la BD ».

L'adaptation ne coûte rien : c'est une bonne raison de commencer par là. Le film et l'album partagent l'univers (les personnages, les décors, les styles, les voix) : un même monde, plusieurs œuvres.

Un album n'est adaptable que s'il partage l'univers du film et que ton compte de l'atelier a le droit de le lire. Sinon, Claude te propose de créer le film sur l'univers de l'album, avec `/new-video`.

## Comment ça se passe

1. **Le film et l'album** : Claude liste les albums que ce film peut adapter.
2. **Le choix des scènes** : la liste donne chaque scène de l'album, son nombre de planches, et celles qui sont déjà adaptées. Claude te propose de tout adapter, ou seulement les scènes que tu choisis. Une scène sans planche est sautée : elle donnerait une séquence vide. Claude adapte les scènes une à une.

   Chaque scène adaptée dit combien de plans, d'images et de répliques elle a donnés. Les plans-clés sont les cases de l'album, posées au format de l'écran sur un fond tiré d'elles-mêmes : ils sont provisoires, à redessiner au format du film avec `/video-animatique`. Une case dont la forme n'est pas connue est recadrée à peu près : Claude les vérifie.
3. **La relecture et la traduction** : ce qu'une BD dit par ellipse, un film doit le montrer dans la durée. Pour chaque séquence adaptée, Claude :
   - relit le découpage : une case pleine page devient un plan qui dure, une suite de petites cases un enchaînement rapide ;
   - repère les ellipses (un déplacement, un geste, un temps entre deux cases) et propose les plans qui les montrent ;
   - reprend les encarts et les cartouches, devenus des voix off (« Récitant ») : il garde ceux qui servent, ou les fait porter par le son ;
   - vérifie que chaque réplique a son personnage, et dit pour chacune si elle est à l'image, hors champ ou en voix off.

   L'adaptation passe ensuite devant un juge indépendant, en aveugle (la fidélité, les ellipses, la durée, le cinéma), puis le découpage devant un second.

Claude annonce la suite : les voix des personnages (`/video-voix`), puis l'animatique (`/video-animatique`).

Tu peux nommer le projet du film et l'album en lançant la commande.

## Ce que ça crée pour vous

- Sur la Toile : une scène par scène adaptée
- Dans la vue Séquence : une séquence par scène, un plan par case, avec l'image de la case en plan-clé provisoire
- Les répliques du lettrage, rendues à leur personnage, et les encarts devenus voix off du Récitant
- Les plans proposés pour montrer les ellipses

Ce qui n'est pas fait :

- Aucune image n'est générée et aucune prise n'est animée : les plans-clés restent provisoires jusqu'à `/video-animatique`
- Les répliques ne sont pas dites

## Prérequis

- Un accès à l'atelier (sinon `/start-hypermovie`)
- Un album de bande dessinée dans le même univers que le film, que ton compte a le droit de lire
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)

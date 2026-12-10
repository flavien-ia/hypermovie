# /video-connect

Relie Claude Code à l'atelier vidéo du Studio Entremondes : reprend l'accès d'HyperBD s'il existe, sinon enregistre un jeton d'accès après l'avoir vérifié, puis fait le point sur tes clés.

## Quand l'utiliser

Quand Claude n'a pas encore d'accès à ton atelier, quand tu veux relier un autre compte, ou quand une autre commande d'HyperMovie constate qu'aucun accès n'est enregistré. Tu peux aussi dire « relie mon compte » ou « connecte-toi à l'atelier ».

Un seul jeton sert à HyperBD et à HyperMovie : si HyperBD est déjà relié sur ton ordinateur, son accès est repris tel quel.

Une option : `--url` suivi d'une adresse relie un autre atelier que l'atelier en ligne. Sans elle, c'est l'atelier en ligne.

## Comment ça se passe

1. **Y a-t-il déjà un accès ?** Claude vérifie, y compris celui d'HyperBD.
   - S'il y en a un qui répond, Claude te dit à quel compte il appartient et sur quel atelier. Si ce n'est pas l'atelier en ligne (un atelier local d'essai, par exemple), il te le dit et te propose de relier l'atelier en ligne. Sinon, il te propose de le garder tel quel ou de relier un autre compte. Si tu le gardes, c'est fini.
   - S'il n'y en a pas, ou s'il ne répond pas, on passe à l'étape suivante. Le plus souvent, un accès qui ne répond pas vise un atelier local éteint, repris de l'accès d'HyperBD : relier l'atelier en ligne règle la question pour HyperMovie, sans toucher à l'accès d'HyperBD.

2. **Obtenir un jeton** : tu le crées toi-même.
   - tu ouvres la page de ton compte sur l'atelier ;
   - dans « Jetons d'API », tu crées un jeton (tu le nommes par exemple « Claude Code ») ;
   - tu le copies et tu le colles dans la conversation. Il ne sera plus affiché ensuite.

   Le jeton est le seul secret qui se colle dans la conversation.

3. **Enregistrer et vérifier** : le jeton est vérifié avant d'être enregistré. S'il est refusé, le plus souvent il a été tronqué à la copie : Claude te propose de recommencer.

4. **Les clés** : l'atelier dit lesquelles sont en place, jamais leur valeur. Claude te dit en une ligne ce que chacune ouvre :
   - **Cloudflare R2** : le stockage, où se rangent images, prises et voix. Indispensable ;
   - **OpenAI** : les plans-clés, et la traduction des répliques ;
   - **ElevenLabs** : les voix des personnages, les répliques, les bruits, les ambiances et la musique ;
   - **BytePlus** : l'animation par Seedance 2.5, le modèle par défaut (et la retouche, le prolongement, la définitive) ;
   - **fal** : l'animation par MiniMax H3 Max, le secours ; les lèvres d'un doublage (Kling) et l'agrandissement (Topaz).

   Ce qui manque se colle dans « Mon compte », sur l'atelier (onglet HyperMovie pour ElevenLabs, BytePlus et fal), jamais dans la conversation.

## Ce que ça crée pour vous

- L'accès à l'atelier pour HyperMovie : celui d'HyperBD repris, ou un nouveau jeton enregistré dans ton dossier personnel
- Un point clair sur tes clés : lesquelles sont en place, lesquelles manquent, et ce que chacune ouvre

Ce qui n'est pas fait :

- Aucune clé n'est saisie par Claude : c'est toi qui les colles dans « Mon compte »
- L'accès d'HyperBD n'est pas modifié
- Aucun projet n'est créé

## Prérequis

- Node.js sur ton ordinateur
- Un compte sur l'atelier : le jeton s'y crée

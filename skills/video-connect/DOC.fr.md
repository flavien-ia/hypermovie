# /video-connect

Relie Claude à l'atelier vidéo du Studio Entremondes : par le connecteur studio-entremondes, où tu te connectes avec ton compte sans rien copier, ou, si tu le préfères, par un jeton d'accès (celui d'HyperBD est repris s'il existe). Puis fait le point sur tes clés.

## Quand l'utiliser

Quand Claude n'a pas encore d'accès à ton atelier, quand tu veux relier un autre compte, ou quand une autre commande d'HyperMovie constate qu'aucun accès n'est enregistré. Tu peux aussi dire « relie mon compte » ou « connecte-toi à l'atelier ».

Tant qu'HyperMovie n'a pas d'accès à lui, il reprend celui d'HyperBD, si HyperBD est déjà relié sur ton ordinateur. Si tu relies un autre compte, seul l'accès d'HyperMovie change : les deux harnais peuvent alors pointer vers des comptes différents.

Une option : `--url` suivi d'une adresse relie un autre atelier que l'atelier en ligne. Sans elle, c'est l'atelier en ligne. Claude ne relie une autre adresse que si tu le lui demandes toi-même, et te la répète avant : c'est là que partira ton jeton.

## Comment ça se passe

1. **Le connecteur** : HyperMovie déclare le connecteur « studio-entremondes », le même qu'HyperBD. Claude regarde s'il est branché. S'il l'est, il te dit à quel compte il appartient et passe aux droits et aux clés. Sinon, il te dit comment le connecter une fois, sans rien copier : dans Claude Code, `/mcp`, puis « studio-entremondes » et « Authenticate » ; dans l'application Claude, les connecteurs (Paramètres, Connecteurs), puis « Connecter ». L'atelier s'ouvre : tu te connectes, tu laisses les trois droits cochés (Lire, Écrire, Générer) et tu cliques sur « Autoriser ». Pour les fichiers et les mesures, Claude demande au connecteur un jeton de session d'une heure, qu'il passe à son script sans jamais l'écrire dans un fichier.

   Si tu préfères une clé d'API, ou si ton assistant ne sait pas brancher un connecteur, les étapes suivantes passent par un jeton.

2. **Par un jeton, y a-t-il déjà un accès ?** Claude vérifie, y compris celui d'HyperBD.
   - S'il y en a un qui répond, Claude te dit à quel compte il appartient et sur quel atelier. Si ce n'est pas l'atelier en ligne (un atelier local d'essai, par exemple), il te le dit et te propose de relier l'atelier en ligne. Sinon, il te propose de le garder tel quel ou de relier un autre compte. Si tu le gardes, c'est fini.
   - S'il n'y en a pas, ou s'il ne répond pas, on passe à l'étape suivante. Le plus souvent, un accès qui ne répond pas vise un atelier local éteint, repris de l'accès d'HyperBD : relier l'atelier en ligne règle la question pour HyperMovie, sans toucher à l'accès d'HyperBD.

3. **Obtenir un jeton** : tu le crées toi-même.
   - tu ouvres la page de ton compte sur l'atelier, onglet « Connecter Claude », partie « Clé d'API » ;
   - tu crées un jeton (tu le nommes par exemple « Claude Code »), en gardant ses trois droits cochés : Lire, Écrire, Générer ;
   - tu le copies. Il ne sera plus affiché ensuite.

   Tu as deux façons de le donner. La plus simple : le coller dans la conversation. Sans connecteur, c'est le seul secret qui s'y colle, et il y reste, dans l'historique, comme tout ce qui s'y écrit : c'est pour cela qu'il vaut mieux un jeton créé exprès pour Claude Code, que tu révoques d'un clic dans « Mon compte » s'il le faut. L'autre : le taper toi-même dans un terminal, avec la commande que Claude te donne. Elle te demande le jeton sans l'afficher, le vérifie et l'enregistre : il ne passe alors jamais par la conversation.

4. **Enregistrer et vérifier** : le jeton est vérifié avant d'être enregistré. S'il est refusé, le plus souvent il a été tronqué à la copie : Claude te propose de recommencer.

5. **Les droits de l'accès et les clés** : Claude vérifie que ton accès a ses trois droits. Sans le droit Générer, on peut écrire un scénario mais rien produire : Claude te le dit tout de suite et te propose de refaire la connexion (ou un jeton) avec les trois. Puis l'atelier dit quelles clés sont en place, jamais leur valeur. Claude te dit en une ligne ce que chacune ouvre :
   - **Cloudflare R2** : le stockage, où se rangent images, prises et voix. Indispensable ;
   - **OpenAI** : les plans-clés, et la traduction des répliques ;
   - **ElevenLabs** : les voix des personnages, les répliques, les bruits, les ambiances et la musique ;
   - **BytePlus** : l'animation par Seedance 2.5, le modèle par défaut (et la retouche, le prolongement, la définitive) ;
   - **fal** : l'animation par MiniMax H3 Max, le secours ; les lèvres d'un doublage (Kling) et l'agrandissement (Topaz).

   Ce qui manque se colle dans « Mon compte », sur l'atelier (onglet « Clés API », section HyperMovie pour ElevenLabs, BytePlus et fal), jamais dans la conversation.

## Ce que ça crée pour vous

- L'accès à l'atelier pour HyperMovie : par le connecteur, un accès accordé par ton compte, retirable dans « Mon compte », onglet « Connecter Claude », sans rien d'enregistré sur ton ordinateur ; par un jeton, celui d'HyperBD repris, ou un nouveau jeton enregistré dans ton dossier personnel
- Un point clair sur tes clés : lesquelles sont en place, lesquelles manquent, et ce que chacune ouvre

Ce qui n'est pas fait :

- Aucune clé n'est saisie par Claude : c'est toi qui les colles dans « Mon compte »
- L'accès d'HyperBD n'est pas modifié
- Aucun projet n'est créé

## Prérequis

- Node.js sur ton ordinateur
- Un compte sur l'atelier
- Pour le connecteur : un assistant qui sait brancher un connecteur (Claude Code, l'application Claude)

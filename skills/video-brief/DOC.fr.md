# /video-brief

Pose le point de départ d'un film, d'une série ou d'un teaser : ce qu'on raconte, à qui, sur quel canal, en combien de temps, à quelle distance du sujet, avec quel profil d'animation, et ce que ça coûtera. Puis règle le projet dans l'atelier.

## Quand l'utiliser

Au tout début d'un projet vidéo, quand tu as une idée ou un document de référence (un rapport, une étude). Le plus souvent, juste après `/new-video`. Tu peux aussi dire « je veux faire un film sur… » ou « on part de ce rapport ».

Rien n'est encore écrit à ce stade : c'est le moment de trancher ce qui pilotera tout le reste.

Tu peux donner deux choses en la lançant : le projet concerné, et l'emplacement d'un document source sur ton ordinateur (sans document, on part de ton idée).

En mode guidé, Claude te pose les questions une par une, dans l'ordre, et c'est toi qui réponds. En mode automatique (`--auto`), il y répond lui-même et justifie chaque réponse dans le journal du projet.

## Comment ça se passe

1. **L'atelier et le projet** : Claude vérifie qu'il a accès à ton atelier, sinon il te renvoie vers `/video-connect`. Puis il regarde tes projets vidéo. S'il n'y en a pas, on passe d'abord par `/new-video` (genre, format, cadence, durée visée), puis on revient ici. Si tu en as plusieurs et que tu n'en as nommé aucun, Claude te demande lequel.

2. **D'où l'on part** : deux cas.
   - Tu as un document de référence : Claude le lit en entier, puis en tire l'architecture du message : les thèses, chacune avec son poids (intouchable, importante, contextuelle) ; les données qui comptent ; les tensions internes de la source, le meilleur carburant dramatique ; les publics. Cette architecture est écrite dans l'atelier, comme un texte du projet.
   - Tu as une idée libre : Claude te la fait préciser en une conversation courte.

3. **Les questions qui comptent** : une à la fois, dans cet ordre.
   - **À qui on parle** : l'âge, la familiarité avec le sujet, ce que ces spectateurs en pensent.
   - **Où ça se regarde** : une salle, une plateforme, les réseaux en vertical (9:16), un écran d'exposition. Le canal décide du format d'écran et de la durée autant que le budget. Les langues prévues (sous-titres, doublage) se disent maintenant.
   - **La durée** : un court métrage de 3 à 10 minutes, des épisodes de 5 ou de 22 minutes, un teaser de 40 à 60 secondes (sans voix : image et musique seules, un rythme qui accélère).
   - **La distance de transposition** : c'est le choix qui pilote tout le reste. Claude te propose les quatre, chacune avec un court pitch écrit pour ton sujet, t'en recommande une, et tu tranches.

     | Distance | Ce que c'est | Sa force | Son risque |
     |---|---|---|---|
     | Didactique incarné | des personnages réels ou réalistes dans le monde du sujet : on montre la chose | crédibilité immédiate | l'ennui |
     | Fiction réaliste | une histoire inventée qui dramatise les conclusions | l'identification | le sujet peut s'effacer |
     | Allégorie de genre | un monde inventé qui dit la même chose que le message | mémorabilité, liberté | le spectateur peut manquer la cible |
     | Mythopoétique | fable, conte, mythe : on fait du sujet un mythe | portée et durée | la perte du propos |
   - **Le profil d'animation** : chaque profil porte une note de robustesse, c'est-à-dire ce qu'il pardonne aux modèles vidéo. On choisit celui qui absorbe leurs limites : une animation limitée ou une BD animée pardonnent plus qu'une 2D fluide.

     | Profil | Ce que c'est | Robustesse |
     |---|---|---|
     | Animation limitée | peu d'images qui bougent, des poses tenues, des mouvements de caméra sur l'image | ★★★★★ |
     | BD animée | le dessin de l'album, quelques éléments qui vivent (la pluie, un regard, un tissu) | ★★★★☆ |
     | 3D stylisée | volumes, lumière, matière d'un film d'animation en images de synthèse | ★★★☆☆ |
     | Volume | la pâte à modeler, les marionnettes, l'image par image | ★★★☆☆ |
     | 2D fluide | l'animation traditionnelle, tout bouge | ★★☆☆☆ |
     | Prise de vue réelle | l'image photographique | ★★☆☆☆ |

4. **Le devis** : Claude te donne une fourchette, jamais un chiffre unique, et te dit ce qui la fait varier (le nombre de tours par plan). Les ordres de grandeur, relevés en octobre 2026 :
   - un plan dure 4 secondes en moyenne ;
   - deux prises en brouillon (480p), à environ 0,10 $ la seconde ;
   - la prise retenue tirée en définitive (1080p), à environ 0,52 $ la seconde (Seedance 2.5, pour un écran 16:9) ;
   - deux images par plan-clé, pour environ 0,04 à 0,08 $ ;
   - les voix, à environ 0,10 $ la minute dite.

   Un épisode de 5 minutes, soit environ 75 plans, revient de l'ordre de 200 à 300 $ d'animation, hors agrandissement final. Ces sommes sont payées avec tes propres clés.

   Claude te propose aussi les plafonds du projet : le nombre de tours par plan, le budget d'une séquence, le budget du projet. Ils arrêtent le travail avant la dépense.

5. **Le réglage du projet** : Claude règle dans l'atelier le format d'écran, la cadence, la durée visée, les langues et les plafonds. Il écrit le brief comme un texte du projet : c'est lui que les commandes suivantes relisent, et que le Guide de l'atelier reconnaît. Il le pose aussi sur la Toile, en une note : le public, le canal, la durée, la distance, le profil, le devis. Il consigne au journal du projet la distance retenue, les trois écartées et pourquoi, et les premières questions ouvertes.

   Sur une série, le projet reçoit en plus sa bible : le concept, le format, le ton, les arcs de la saison. `/video-scenario` la complétera.

6. **La suite** : `/video-univers` pour le monde, `/video-scenario` pour le récit, ou `/video-adapter` si un album de l'univers existe déjà.

## Ce que ça crée pour vous

- Les réglages du projet dans l'atelier : format d'écran, cadence, durée visée, langues et plafonds
- Le brief, comme un texte du projet, relu par les commandes suivantes
- L'architecture du message, comme un texte du projet, si tu es parti d'un document
- Au journal du projet, la distance retenue et les écartées, et les questions ouvertes
- Une note sur la Toile qui le résume : le public, le canal, la durée, la distance, le profil, le devis
- Sur une série, la bible de la saison
- En mode automatique, au journal du projet, la justification de chaque réponse

Ce qui n'est pas fait :

- L'histoire n'est pas commencée : ni monde, ni personnages, ni scénario
- Rien n'est généré, donc rien n'est dépensé
- Le coût annoncé est une fourchette, pas un montant exact

## Prérequis

- Node.js sur ton ordinateur
- L'atelier relié à Claude Code (sinon Claude te renvoie vers `/video-connect`)
- Un projet vidéo dans l'atelier (sinon, on passe d'abord par `/new-video`)

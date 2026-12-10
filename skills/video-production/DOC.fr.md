# /video-production

Pilote la production d'un film, d'un épisode ou d'un teaser de bout en bout, en enchaînant les commandes du métier dans l'ordre, sous un budget global qui est un plafond, avec quatre moments où c'est toi qui signes.

## Quand l'utiliser

Quand tu veux enchaîner toute la fabrication plutôt que lancer chaque commande à la main. Tu peux aussi le demander avec tes mots : « fais le film », « produis l'épisode 3 », « enchaîne tout ».

Trois façons de la mener :

- **Le mode guidé** (par défaut) : chaque commande s'arrête sur ses décisions, et les quatre signatures t'attendent.
- **Le mode automatique** (`--auto`) : les décisions d'écriture se prennent seules (et se justifient au journal), mais les quatre signatures t'attendent toujours.
- **Le mode tout automatique** (`--full-auto`) : seule la première signature (le plan de production et son devis) t'attend. Le reste s'enchaîne sous le plafond, et s'arrête au premier refus de clé, de crédit ou de plafond. Il s'arrête aussi avant la sortie : le gel du montage, les liens de visionnage, l'agrandissement payant et le doublage te sont présentés, chacun avec son devis, et attendent ton oui.

Ce que tu peux aussi préciser :

- **Le projet** : le film concerné.
- **L'épisode** (`--episode`) : sur une série, l'épisode à produire. La bible et les arcs restent ceux de la saison.
- **Le budget** (`--budget`) : en dollars, pour toute la production. C'est un plafond. Obligatoire en mode automatique et tout automatique ; en mode guidé, Claude te le demande.

## Comment ça se passe

1. **Le parcours** : la production enchaîne les commandes du métier, dans cet ordre.

   | Temps | Commandes |
   |---|---|
   | 0. Fondation | `/video-brief` |
   | 1. Univers et personnages | `/video-univers`, `/video-personnages`, `/video-voix` |
   | 2. Récit | `/video-scenario` (ou `/video-adapter`) |
   | 3. Scène étalon | `/video-decoupage` de la scène étalon |
   | 4. Direction artistique | `/video-da` |
   | 5. Design | `/video-design` |
   | 6. Découpage | `/video-decoupage` des autres scènes |
   | 7. Animatique | `/video-animatique` |
   | 8. Plans | `/video-plans` |
   | 9. Son | `/video-son` |
   | 10. Montage | `/video-montage` |
   | 11. Relecture et sortie | `/video-audit`, `/video-master`, `/video-doublage` |

2. **Les quatre signatures** : Claude te montre où on en est, en courte liste à cocher.
   - Le plan de production : le séquencier, la durée, le nombre de plans, les modèles, le devis (une fourchette, et ce qui la fait varier). On ne commence pas ce qu'on ne peut pas finir.
   - L'animatique : le film entier en images fixes et en voix, dans l'Aperçu de l'atelier. C'est le dernier endroit où changer d'avis ne coûte rien (au banc d'essai, trois animatiques du teaser ont été corrigées avant le premier centime d'animation).
   - La première séquence finie : image, voix et son, sur une vraie séquence. L'estimation se recale sur ce qui a vraiment été dépensé.
   - Le film relu : le montage figé, les retours traités, le master.
3. **Le budget** : il devient le plafond du projet dans l'atelier (ce qui est déjà dépensé plus le budget ; un plafond plus bas déjà posé reste). Chaque dépense s'annonce, et Claude tient aussi le compte. Au plafond, tout s'arrête, et Claude te le dit.

**Les garde-fous.**

- Les plafonds du projet (le nombre de tours par plan, le budget d'une séquence, celui du projet) arrêtent avant la dépense. Toi seul les relèves, dans les dépenses du film, dans l'atelier.
- Trois tours au plus par plan (le plafond par défaut : trois plans-clés et trois prises) ; au-delà, Claude change de façon de faire (un autre plan-clé, une autre durée, un autre modèle) et te le dit.
- Une séquence au son validé est cadenassée : l'atelier y refuse toute modification (plans, coupes, répliques, sons, traduction, doublage, lèvres) tant que tu ne l'as pas rouverte.

**Quand une génération est refusée.** Un refus de sécurité se reformule ou se dessine autrement, jamais à l'identique. Un crédit épuisé, un plafond de facturation atteint chez le fournisseur ou une clé refusée arrêtent la production : Claude te dit ce qu'il faut faire, et rien n'est perdu de ce qui est déjà fait. Une limite de débit se réessaie plus tard.

**Reprendre.** Rien n'est gardé sur ton ordinateur : à chaque reprise, Claude recompose l'état du film depuis l'atelier (le film, son bilan, ce qui est périmé, ce qui a été dépensé). Une production s'interrompt et reprend là où elle en était.

## Ce que ça crée pour vous

- Tout ce que créent les commandes du parcours, dans l'ordre : le brief, le récit, la direction artistique, les voix et le découpage, l'animatique, les plans animés, le son, le montage, le contrôle, le master et, si tu le demandes, les autres langues (en tout automatique, la sortie attend ton oui)
- Le plan de production et son devis, soumis à ta signature
- Les décisions prises seules en mode automatique, justifiées au journal
- Le point du budget à chaque dépense

Ce qui n'est pas fait : aucun plafond n'est relevé à ta place, rien n'est dépensé au-delà du budget, et une séquence au son validé n'est pas réécrite.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js et ffmpeg installés sur ton ordinateur
- Dans Mon compte, les clés des étapes à faire : OpenAI, ElevenLabs, BytePlus ou fal
- Un budget en dollars pour toute la production

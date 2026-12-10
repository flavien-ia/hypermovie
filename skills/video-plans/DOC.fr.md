# /video-plans

Anime les plans d'une séquence à partir de leur plan-clé validé : la consigne de mouvement, le modèle, la durée, la définition, puis les prises regardées, la meilleure validée et son point d'entrée réglé, sous un budget annoncé.

## Quand l'utiliser

Après l'animatique, quand les plans-clés sont validés et que tu veux passer à la vidéo. Tu peux aussi le demander avec tes mots : « anime la séquence », « anime ce plan », « fais les prises », « passe l'animatique en vidéo ».

Une prise coûte cher. Claude annonce le budget plan par plan et le total, et attend ton oui explicite avant chaque lot. Il ne relance jamais une prise ratée sans te le dire.

Ce que tu peux préciser en la lançant :

- **Le projet** : le film concerné.
- **La séquence** : celle dont les plans s'animent.
- **Certains plans seulement** : ceux que tu désignes.

Ce que le banc d'essai a appris :

- **Seedance 2.5** (par BytePlus) donne les meilleures prises, et c'est le seul modèle qui redit une réplique donnée en référence, lèvres comprises. Il refuse les visages trop réalistes : un refus se contourne par un plan-clé plus dessiné, pas en insistant.
- **MiniMax H3 Max** (par fal) est le secours : sobre et propre, mais le trait dérive après trois ou quatre secondes. Mieux vaut des prises courtes.
- **Pas de musique du modèle** : le son du modèle reste coupé (c'est le réglage par défaut). La voix, l'ambiance et la musique se posent au montage.
- **Un teaser ne parle pas** : image et musique seules.
- **En 720p d'abord**, comme un brouillon ; la définitive vient quand le plan est juste.
- **Trois tours au plus par plan** ; au-delà, Claude change de façon de faire (un autre plan-clé, une autre durée, un autre modèle) et te le dit. C'est aussi le plafond par défaut de l'atelier : trois prises par plan.

## Comment ça se passe

1. **L'atelier et les clés** : Claude vérifie ton accès et tes clés. Une clé BytePlus ouvre Seedance, une clé fal ouvre MiniMax. Sans aucune des deux, il te renvoie vers Mon compte, sur l'atelier (onglet HyperMovie), et s'arrête. Il lit aussi le catalogue des modèles : pour chacun, ses durées, ses définitions, ses façons d'animer et son prix à la seconde.
2. **Quels plans** : un plan s'anime depuis son plan-clé validé. Un plan qui n'a que son découpage attend son plan-clé (`/video-animatique` d'abord) ; un plan déjà animé est signalé comme tel.
3. **Régler et chiffrer** : pour chaque plan à animer, Claude règle :
   - la consigne : le mouvement de l'appareil et l'action, au présent, sans rien ajouter que l'image ne porte (vide, elle part du découpage du plan) ;
   - la durée : celle du plan, ramenée à la durée la plus proche au-dessus dans le catalogue du modèle (le plan coupe ce qui dépasse) ;
   - la façon d'animer : depuis le plan-clé ; jusqu'à une image de sortie choisie ; ou, pour un plan parlé, avec la réplique déjà dite en référence (Seedance seulement) ;
   - le nombre de prises : une par défaut, deux pour un plan difficile.

   Le coût d'un plan, c'est le prix à la seconde multiplié par la durée et par le nombre de prises (par exemple Seedance en 720p, 5 secondes : environ 1,16 $ la prise). Claude te présente le tableau et le total, au regard de ce qui reste sous les plafonds du projet, et attend ton accord. Les plafonds (par plan, par séquence, par projet) arrêtent avant la dépense, et toi seul les relèves, dans les dépenses du film, dans l'atelier.
4. **Animer** : les prises tournent chez le fournisseur, puis l'atelier les copie sur le stockage dès qu'elles sont prêtes (une à dix minutes). Claude peut aussi lancer plusieurs plans d'un coup, avec ton accord sur le total :
   - tous les plans prêts d'une séquence, ou ceux que tu désignes, chacun avec ses propres réglages ;
   - un bloc de plans en une seule prise Seedance (30 secondes au plus), où chaque plan joue son passage : les raccords y gagnent, et un plan déjà validé ne bouge pas ;
   - un raccord dans le mouvement : le plan part de la dernière image de la prise d'avant.
5. **Regarder** : Claude regarde chaque prise comme un rush. Il mesure ce qui se mesure (un noir, une image figée, une coupe que le modèle a glissée au milieu, le son), fait une planche-contact, vérifie le raccord avec les plans voisins, puis un juge en aveugle rend une décision : valider, retoucher ou retourner. Toi, tu regardes la séquence dans l'atelier, et c'est ton avis qui tranche. Une remarque à un instant de la prise se pose en note de travail sur le plan, et se règle une fois traitée.
6. **Valider** : la première prise d'un plan est validée d'office (le plan la joue, et sa durée se ramène à celle de la prise). Si une autre est meilleure, Claude la valide à sa place. Il peut aussi régler le point d'entrée dans la prise, pour couper un début mou. Les prises écartées restent dans la fenêtre « Prises » du plan ; une prise peut être jetée, jamais celle que le plan joue.
7. **Reprendre une prise sans la refaire** : chaque reprise se paie, sur devis, et arrive comme une prise de plus du plan, qui se valide comme les autres.
   - Retoucher un élément (ajouter, retirer, remplacer), la prise gardant sa durée et son cadre : Seedance, pour des prises de 4 à 30 secondes.
   - Prolonger une prise trop courte, après ou avant.
   - Tirer en définitive un brouillon Seedance : en 1080p, la même prise sans la refaire, dans les sept jours.
8. **Le point** : les plans animés, ceux qui restent, ce qui a coûté, et l'adresse de la séquence dans l'atelier. Si un ingrédient a changé depuis (un personnage retouché, une réplique réécrite), Claude te le dit, avec le coût de la reprise : rejouer ou garder tel quel, c'est toi qui choisis (`/video-audit`).

**Quand une prise échoue.** Elle porte sa conduite, et Claude la suit : un refus de sécurité se reformule (ou le plan-clé se dessine autrement), un crédit épuisé arrête tout et Claude te le dit, une limite de débit se réessaie plus tard.

L'agrandissement vers le 4K ne se fait pas ici : il se fait à la sortie, sur les seules prises retenues (`/video-master`).

## Ce que ça crée pour vous

- Les prises de chaque plan animé, rangées sur ton stockage et visibles dans l'atelier
- Pour chaque plan, la prise qu'il joue, avec son point d'entrée
- Les notes de travail posées sur les prises
- Les reprises que tu as acceptées (retouches, prolongations, définitives), comme prises de plus
- Le point des dépenses du projet

Ce qui n'est pas fait : le son du modèle n'est pas gardé (la voix, l'ambiance et la musique se posent avec `/video-son`), et aucune prise n'est agrandie en 4K ici.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js installé sur ton ordinateur ; ffmpeg est conseillé pour regarder les prises
- Dans Mon compte : une clé BytePlus (Seedance) ou fal (MiniMax)
- Des plans au plan-clé validé (`/video-animatique`)
- Pour un plan parlé avec réplique en référence : la réplique déjà dite
- Ton oui explicite sur le devis de chaque lot

# /video-voix

Fait le casting vocal de ton film, de ta série ou de ton teaser : pour chaque personnage qui parle, trois voix décrites que tu écoutes et entre lesquelles tu choisis, une voix venue d'un fichier dont tu as les droits, ou une voix de ton propre compte ElevenLabs. Pose aussi la bible de voix et le lexique qui dit comment se prononcent les noms propres.

## Quand l'utiliser

Avant de faire dire les répliques. Tu peux aussi dire « trouve la voix d'Eva », « casting vocal », « il faut des voix pour les personnages », « la bible de voix » ou « comment ils parlent ». Si tu nommes un personnage en lançant la commande, Claude commence par lui.

Trois règles tiennent tout du long :

- Des voix à toi : jamais le clone d'une personne réelle. Une voix de ton propre compte ElevenLabs est permise, y compris une voix de la bibliothèque publique que tu y as ajoutée toi-même.
- Une voix appartient au personnage et le suit dans tous les films et toutes les séries de l'univers. Une variante (une tenue, un âge) hérite de la voix du personnage, sauf si elle a la sienne.
- C'est toi qui choisis une voix, à l'écoute. Claude propose et te fait écouter ; il ne garde ni ne retient rien sans ton choix explicite.

## Comment ça se passe

Claude montre l'avancement sous la forme d'une courte liste à cocher, un personnage par ligne.

1. **L'atelier et la clé** : Claude vérifie l'accès à l'atelier et ta clé ElevenLabs. Sans elle, l'atelier refuse de décrire une voix, de garder une proposition, de vérifier ou de brancher une voix de ton compte ElevenLabs, et de faire parler une voix. Restent possibles : téléverser une voix depuis un fichier, écouter et poser un effet, régler et ranger les voix, et le lexique. Claude te le dit en une phrase et te renvoie vers « Mon compte » de l'atelier (onglet HyperMovie). Il ne te demande jamais la clé dans la conversation.
2. **Qui parle** : Claude relit les personnages de l'univers et les voix déjà rangées, puis fait la liste de ceux qui parlent dans le scénario et n'ont pas encore de voix retenue.
3. **La bible de voix** : avant le timbre, la manière de parler. Le niveau de langue (et d'où il vient), le rythme, ce que chacun ne dit jamais, ses tics, ce qui le trahit. Elle se remplit avec toi, puis passe devant un juge indépendant, en aveugle : chaque réplique d'échantillon, sans le nom, doit trahir qui parle. Elle devient ensuite un texte du projet, que le découpage (`/video-decoupage`) relit avant d'écrire les répliques. Un teaser sans voix s'en passe.
4. **La description** : pour chaque personnage, deux ou trois phrases tirées de sa fiche et du scénario : l'âge, le registre (grave, médium, aigu), le timbre (clair, voilé, rauque), l'accent, la manière de parler (le débit, ce qu'elle retient). Sa voix, pas son apparence. Claude te la montre et l'ajuste avec toi. Il écrit aussi la réplique étalon, cent caractères au moins, que dira chaque proposition : par défaut une phrase où le personnage se présente, mieux une vraie réplique qui montre son jeu.
5. **Trois propositions** : cela coûte quelques centimes sur ta clé ElevenLabs, et Claude attend ton accord. Les trois propositions sont téléchargées sur ton ordinateur ; Claude te dit où les trouver et te demande laquelle on garde. Si aucune ne va, vous reprenez la description ensemble et il en relance trois autres. La première voix gardée d'un personnage devient la sienne ; les suivantes restent candidates, et l'une d'elles devient la sienne si tu le demandes.

   Deux autres chemins mènent à une voix :
   - **Depuis un fichier**, seulement si tu as les droits sur cette voix. Claude te montre la phrase d'attestation et attend un oui explicite : « J'atteste avoir les droits sur cette voix : ce n'est ni une voix de bibliothèque, ni la voix d'une personne réelle sans son accord écrit. » Il faut un fichier de dix à trente secondes, une seule voix, sans musique. Il devient l'étalon, sur le stockage du propriétaire de l'univers : rien n'est envoyé à ElevenLabs à ce moment-là. La voix se clone dans le compte ElevenLabs de qui la fait parler, au premier essai (sans crédit, mais elle occupe une place de voix personnalisée de son abonnement).
   - **Depuis ton compte ElevenLabs** : une voix que tu as déjà dans « My Voices » (son identifiant se copie par « Copy voice ID »). Une voix de la bibliothèque publique d'ElevenLabs va aussi, une fois que tu l'as ajoutée toi-même à ton compte. Il faut ta clé ElevenLabs, même pour vérifier. Claude vérifie qu'elle y est, puis la branche au personnage, sans rien dépenser. Son extrait d'écoute devient l'étalon ; chez toi, la voix parle telle quelle, sans clonage.
6. **L'essai** : Claude fait dire à la voix une vraie réplique du scénario, avec sa didascalie (calme, inquiète…). Il reçoit avec le son une transcription de contrôle, ce qu'on entend vraiment : si un mot diffère (un nom propre mal dit), on passe au lexique. Si le jeu ne va pas, il le règle avec toi : une stabilité basse fait jouer la voix davantage, une stabilité haute la garde égale, et la vitesse va de 0,7 à 1,2. Une réplique d'un seul mot passe mal : mieux vaut une phrase. Une voix peut aussi être renommée.

   **L'effet** se pose sur chaque réplique dite par la voix (un robot, une fillette, un géant). Six curseurs, neutres par défaut : la hauteur, la taille de voix (le timbre), l'ampleur de la mélodie, le robot, la note du robot et l'écho. Claude te le fait écouter avant de le poser, et c'est gratuit : sur le dernier essai, sinon sur les vingt premières secondes de l'étalon. Changer l'effet rend « périmées » les répliques déjà dites avec cette voix : Claude te le dit avant. Un effet peut se garder en préréglage, propre à toi dans cet univers, et se poser ensuite sur une autre voix : il y est copié, si bien que retirer le préréglage ne change le son d'aucune voix.

   **La corbeille** : à ta demande, une voix candidate va à la corbeille. Rien n'est effacé, ni la voix ni son étalon, et elle peut revenir parmi les candidates.
7. **Le lexique** : pour chaque nom propre de l'univers qui risque d'être mal dit (sigles, noms inventés, noms étrangers), Claude propose une graphie à dire : « HELO » se dit « Hélo », « Gurugram » se dit « Gourougram ». Chaque réplique y passe avant d'être dite. Le nouveau lexique remplace l'ancien : Claude part toujours de celui qui existe.
8. **Le point** : une ligne par personnage, avec le nom de sa voix retenue, ou ce qui manque. Claude te rappelle que les voix se règlent aussi dans la fiche du personnage, dans l'univers, et que les répliques se disent dans la table de montage (onglet Son d'un plan) ou avec `/video-animatique`.

## Ce que ça crée pour vous

- La bible de voix, en texte du projet
- Dans l'univers, pour chaque personnage qui parle : sa voix retenue, avec sa description et son étalon, et les voix candidates
- Les réglages de jeu et l'effet de chaque voix, et tes préréglages d'effet
- Le lexique de prononciation de l'univers
- Sur ton ordinateur : les propositions du casting, les essais et les écoutes d'effet, pour les réécouter

Ce qui n'est pas fait :

- Aucune réplique de scène n'est dite ni posée dans le film : c'est la table de montage ou `/video-animatique`

## Prérequis

- Un accès à l'atelier (sinon `/start-hypermovie`)
- Une clé ElevenLabs dans « Mon compte » de l'atelier, onglet HyperMovie (sans elle, on peut téléverser une voix depuis un fichier, régler les voix et le lexique, mais ni créer, ni brancher, ni faire parler une voix)
- Les personnages dans l'univers et un scénario qui dit qui parle
- Node.js sur ton ordinateur (`/start-hypermovie` l'installe s'il manque)

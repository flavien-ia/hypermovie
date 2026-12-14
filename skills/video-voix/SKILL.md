---
name: video-voix
description: "Le casting vocal d'un film, d'une série ou d'un teaser dans l'atelier du Studio Entremondes : pour chaque personnage qui parle, trois voix décrites et dites sur une réplique étalon, que la personne écoute et choisit ; ou une voix depuis un fichier dont elle a les droits, ou une voix de son propre compte ElevenLabs. La voix retenue entre dans l'univers et suit le personnage dans toutes les œuvres. Pose aussi la bible de voix (la manière de parler de chacun, que le découpage relit) et règle le lexique de prononciation (les noms propres). Utiliser quand la personne dit « /video-voix », « trouve la voix d'Eva », « casting vocal », « il faut des voix pour les personnages », « la bible de voix », « comment ils parlent », ou avant de faire dire les répliques."
argument-hint: "[projet] [personnage]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect) et une clé ElevenLabs dans Mon compte pour créer, garder, brancher et faire parler une voix (téléverser une voix depuis un fichier s'en passe)."
---

# Le casting vocal

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne : dis ce que tu fais.
- **C'est la personne qui choisit une voix, à l'écoute.** Tu proposes, tu fais écouter, tu ne gardes ni ne retiens rien sans son choix explicite.
- Montre l'avancement en courte liste à cocher, un personnage par ligne.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Les règles du studio

- **Des voix à nous.** Jamais le clone d'une personne réelle. Une voix se crée en la décrivant, depuis un fichier dont la personne a les droits (sa propre création, par exemple une voix déjà conçue pour le projet), ou en branchant une voix de son propre compte ElevenLabs, bibliothèque publique comprise si elle l'y a ajoutée elle-même.
- Une voix appartient au **personnage** et le suit dans tous les films et séries de l'univers. Une variante (une tenue, un âge) hérite de la voix du personnage, sauf si elle a la sienne.
- Le lexique de l'univers dit comment les noms propres se prononcent (« HELO » se dit « Hélo »). Chaque réplique y passe avant d'être dite.

## Étape 0 : l'atelier et la clé

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur, invoque `video-connect`. Regarde `cles.elevenlabs`. Sans elle, l'atelier refuse le casting (décrire trois voix), garder une proposition, vérifier ou brancher une voix du compte ElevenLabs, et l'essai d'une voix (la faire parler). Restent possibles : téléverser une voix depuis un fichier, écouter et poser un effet, régler, ranger et rendre les voix, les préréglages et le lexique. Dis-le en une phrase et renvoie vers **Mon compte** de l'atelier (onglet HyperMovie), sans jamais demander la clé dans la conversation.

## Étape 1 : qui parle ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" voices <projet>
```

La première commande donne les personnages (leur `id`, leur description, leurs variantes) ; la seconde, les voix déjà rangées (`entryId` = le personnage ou la variante, `etat` : `retenue` ou `candidate`). Fais la liste de ceux qui parlent dans le scénario et qui n'ont pas de voix retenue. Si un personnage est nommé en argument, commence par lui.

## Étape 1 bis : la bible de voix

Avant le timbre, la manière de parler : le niveau de langue (et d'où il vient),
le rythme, ce que chacun ne dit jamais, ses tics, ce qui le trahit. Elle se
remplit avec la personne, à partir de `${CLAUDE_SKILL_DIR}/../../templates/bible-voix-squelette.md`,
se fait juger par `_juge` (grille `voix` : chaque réplique d'échantillon, sans
le nom, doit trahir qui parle), puis devient un texte du projet, que
`/video-decoupage` relit avant d'écrire les répliques :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-doc <projet> --kind voix --title "Bible de voix" --body-file bible-voix.md
```

Un teaser sans voix s'en passe.

## Étape 2 : décrire la voix

Pour chaque personnage, écris une description de voix de deux ou trois phrases, à partir de sa fiche et du scénario : **l'âge, le registre (grave, médium, aigu), le timbre (clair, voilé, rauque), l'accent, la manière de parler (le débit, ce qu'elle retient)**. Pas son apparence : sa voix. Montre-la à la personne et ajuste avec elle.

Écris aussi la **réplique étalon** : cent caractères au moins, dite par chaque proposition. Par défaut : « Je m'appelle <nom>. Voici ma voix, telle qu'on l'entendra dans tous les films et toutes les séries de cet univers : posée, claire, et reconnaissable entre toutes. » Mieux : une vraie réplique du personnage, qui montre son jeu.

## Étape 3 : trois propositions

Quelques centimes sur sa clé ElevenLabs. Avec son accord :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" cast-voice <projet> --character <entryId> --description "<description>" --line "<réplique étalon>" --out "<dossier>/casting-<nom>"
```

Les trois propositions sont téléchargées dans le dossier (`proposition-1.mp3`...). Donne-lui les chemins et demande-lui de les écouter : **laquelle garde-t-on ?** Si aucune ne va, reprends la description avec elle et relance (trois autres).

Puis, avec son choix :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" keep-voice <projet> --casting "<dossier>/casting-<nom>/casting.json" --choice <1|2|3> --name "<nom de la voix>"
```

La première voix d'un personnage devient la sienne ; les suivantes restent candidates (`retain-voice <voiceId>` en fait la sienne, si la personne le demande).

### Ou depuis un fichier

Seulement si la personne a les droits sur cette voix. Montre-lui la phrase d'attestation et attends un oui explicite :

> J'atteste avoir les droits sur cette voix : ce n'est ni une voix de bibliothèque, ni la voix d'une personne réelle sans son accord écrit.

Un fichier de dix à trente secondes, une seule voix, sans musique :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" upload-voice <projet> --character <entryId> --name "<nom>" --file "<fichier son>" --attest
```

Le fichier devient l'étalon, sur le stockage du propriétaire de l'univers : rien n'est envoyé à ElevenLabs à ce moment-là. La voix se clone dans le compte ElevenLabs de qui la fait parler, au premier essai (sans crédit, mais elle occupe une place de voix personnalisée de son abonnement).

### Ou depuis son compte ElevenLabs

Une voix que la personne a déjà dans son compte (« My Voices », « Copy voice ID »). Une voix de la bibliothèque publique d'ElevenLabs est permise une fois que la personne l'a ajoutée elle-même à son compte. Il faut sa clé ElevenLabs dans Mon compte, même pour vérifier. Vérifier, puis brancher, sans rien dépenser :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" link-voice <projet> --id <identifiant ElevenLabs> --check
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" link-voice <projet> --character <entryId> --name "<nom>" --id <identifiant ElevenLabs>
```

Son extrait d'écoute devient l'étalon ; chez elle, la voix parle telle quelle, sans clonage.

## Étape 4 : l'essayer

Fais-lui dire une vraie réplique du scénario, avec sa didascalie :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" try-voice <voiceId> --text "<réplique>" --direction "<jeu : calme, inquiète…>" --out "<dossier>/essai-<nom>.mp3"
```

La réponse donne la **transcription de contrôle** : ce qu'on entend vraiment. Si un mot diffère (un nom propre mal dit), passe à l'étape 5. Si le jeu ne va pas, règle-le avec elle :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-voice <voiceId> --stability <0 à 1> --speed <0,7 à 1,2>
```

Une stabilité basse fait jouer la voix davantage ; haute, elle reste égale. Une réplique d'un seul mot passe mal : préfère une phrase.

`set-voice` relit la voix avant d'écrire : ce que tu ne donnes pas garde sa valeur, **effet compris**. `--name "<nom>"` la renomme. `voice <voiceId>` la montre telle qu'elle est (réglages, effet, et `voixElevenLabs`, son identifiant dans le compte ElevenLabs de la personne si elle l'a déjà fait parler).

### L'effet

Un effet se pose sur chaque réplique dite par la voix (un robot, une fillette, un géant). Six curseurs, neutres par défaut :

| Option | Ce qu'elle change | Bornes | Neutre |
|---|---|---|---|
| `--pitch` | la hauteur | 0,5 à 2 | 1 |
| `--formants` | la taille de voix (le timbre) | 0,7 à 1,5 | 1 |
| `--intonation` | l'ampleur de la mélodie | 0 à 2 | 1 |
| `--robot` | le robot (mélange) | 0 à 1 | 0 |
| `--robot-note` | la note du robot, en Hz | 60 à 250 | 131,25 |
| `--echo` | l'écho | 0 à 1 | 0 |

Fais-le **écouter avant de le poser**, c'est gratuit (rien chez ElevenLabs) : sur le dernier essai si tu as son brut (`try-voice` l'écrit à côté, en `.brut.mp3`), sinon sur les vingt premières secondes de l'étalon.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" listen-voice <voiceId> --pitch 1.4 --formants 1.2 --on "<dossier>/essai-<nom>.brut.mp3" --out "<dossier>/ecoute-<nom>.mp3"
```

Quand la personne valide, pose-le (`--no-effect` le retire). Changer l'effet rend « périmées » les répliques déjà dites avec cette voix : dis-le avant.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-voice <voiceId> --pitch 1.4 --formants 1.2
```

Les **préréglages** sont propres à la personne, dans cet univers. Les lister, en garder un (depuis des curseurs, ou depuis l'effet d'une voix), le poser sur une voix (il y est copié : le retirer ensuite ne change le son d'aucune voix), le retirer :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" voice-presets <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" save-voice-preset <projet> --name "Fillette" --from-voice <voiceId>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-voice <voiceId> --preset "Fillette" --project <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" drop-voice-preset <projet> --preset <id>
```

### La corbeille

`drop-voice <voiceId>` met une candidate à la corbeille, à la demande de la personne : rien n'est effacé, ni la voix ni son étalon. `voice-trash <projet>` liste la corbeille, `restore-voice <voiceId>` rend une voix, parmi les candidates.

## Étape 5 : le lexique

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" lexicon <projet>
```

Pour chaque nom propre de l'univers qui risque d'être mal dit (sigles, noms inventés, noms étrangers), propose une graphie à dire : « HELO » → « Hélo », « Gurugram » → « Gourougram ». Écris le lexique entier dans un fichier JSON `[{ "ecrit": "HELO", "dit": "Hélo" }]`, puis :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-lexicon <projet> --file "<lexique.json>"
```

Il remplace le précédent : pars toujours de celui qui existe.

## Étape 6 : le point

Une ligne par personnage : sa voix retenue (son nom), ou ce qui manque. Rappelle que les voix se règlent aussi dans la fiche du personnage, dans l'univers, et que les répliques se disent dans la table de montage (onglet Son d'un plan) ou avec `/video-animatique`.

---
name: video-voix
description: Le casting vocal d'un film, d'une série ou d'un teaser dans l'atelier du Studio Entremondes : pour chaque personnage qui parle, trois voix décrites et dites sur une réplique étalon, que la personne écoute et choisit ; ou une voix depuis un fichier dont elle a les droits. La voix retenue entre dans l'univers et suit le personnage dans toutes les œuvres. Règle aussi le lexique de prononciation (les noms propres). Utiliser quand la personne dit « /video-voix », « trouve la voix d'Eva », « casting vocal », « il faut des voix pour les personnages », ou avant de faire dire les répliques.
argument-hint: "[projet] [personnage]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect) et une clé ElevenLabs dans Mon compte."
---

# Le casting vocal

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne : dis ce que tu fais.
- **C'est la personne qui choisit une voix, à l'écoute.** Tu proposes, tu fais écouter, tu ne gardes ni ne retiens rien sans son choix explicite.
- Montre l'avancement en courte liste à cocher, un personnage par ligne.

## Les règles du studio

- **Des voix à nous.** Jamais une voix de bibliothèque, jamais le clone d'une personne réelle. Une voix se crée en la décrivant, ou depuis un fichier dont la personne a les droits (sa propre création, par exemple une voix déjà conçue pour le projet).
- Une voix appartient au **personnage** et le suit dans tous les films et séries de l'univers. Une variante (une tenue, un âge) hérite de la voix du personnage, sauf si elle a la sienne.
- Le lexique de l'univers dit comment les noms propres se prononcent (« HELO » se dit « Hélo »). Chaque réplique y passe avant d'être dite.

## Étape 0 : l'atelier et la clé

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur, invoque `video-connect`. Regarde `cles.elevenlabs` : sans elle, on ne peut ni décrire une voix ni l'essayer (on peut seulement en téléverser une). Dis-le en une phrase et renvoie vers **Mon compte** de l'atelier (onglet HyperMovie), sans jamais demander la clé dans la conversation.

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
le nom, doit trahir qui parle), puis devient un texte du projet, que le
découpage et les dialogues relisent :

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

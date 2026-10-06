---
name: video-plans
description: Anime les plans d'une séquence dans l'atelier du Studio Entremondes, à partir de leur plan-clé validé : la consigne de mouvement, le modèle (Seedance 2.5 par défaut, MiniMax H3 Max en secours), la durée, la définition, la réplique en référence pour un plan parlé ; puis regarder les prises, valider la meilleure, régler son point d'entrée, sous un budget annoncé. Utiliser quand la personne dit « /video-plans », « anime la séquence », « anime ce plan », « fais les prises », « passe l'animatique en vidéo ».
argument-hint: "[projet] [séquence] [plans]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé BytePlus (Seedance) ou fal (MiniMax) dans Mon compte ; ffmpeg conseillé pour regarder les prises."
---

# Animer les plans

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne : dis ce que tu fais.
- Montre l'avancement en courte liste à cocher, un plan par ligne (écrit, plan-clé, en cours, animé).
- **Une prise coûte cher.** Annonce le budget (plan par plan et le total) et attends un oui explicite avant chaque lot. Ne relance jamais une prise ratée sans le dire.

## Les leçons du banc d'essai

- **Seedance 2.5** (par BytePlus) donne les meilleures prises, et c'est le seul qui redit une réplique en référence, lèvres comprises. Il refuse les visages trop réalistes : un refus se contourne par un plan-clé plus dessiné, pas en insistant.
- **MiniMax H3 Max** (par fal) est le secours : sobre et propre, mais le trait dérive après trois ou quatre secondes. Préfère des prises courtes.
- **Pas de musique du modèle.** Le son du modèle reste coupé (c'est le réglage par défaut) : la voix, l'ambiance et la musique se posent au montage.
- **Un teaser ne parle pas** : image et musique seules.
- En 720p d'abord (le brouillon) ; la définitive vient quand le plan est juste.

## Étape 0 : l'atelier et les clés

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" models
```

`cles.byteplus` ouvre Seedance, `cles.fal` ouvre MiniMax. Sans aucune des deux, renvoie vers **Mon compte** de l'atelier (onglet HyperMovie) et arrête-toi. Le catalogue (`models`) donne pour chaque modèle ses durées, ses définitions, ses façons d'animer et son prix à la seconde.

## Étape 1 : quels plans ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" sequence <sequenceId>
```

Un plan s'anime depuis son plan-clé validé : un plan dont la source est `image` est prêt ; un plan `vide` n'a encore que son découpage (`/video-animatique` d'abord) ; un plan `video` est déjà animé. Pour le détail d'un plan (son découpage, ses réglages, ses prises) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" plan <planId>
```

## Étape 2 : régler et chiffrer

Pour chaque plan à animer :

- **La consigne** : le mouvement de l'appareil et l'action, au présent, sans rien ajouter que l'image ne porte (vide, elle part du découpage du plan).
- **La durée** : celle du plan, ramenée à une durée du catalogue (la plus proche au-dessus ; le plan coupe ce qui dépasse).
- **La façon** : depuis le plan-clé (`depart`) ; jusqu'à une image de sortie (`depart-sortie`, après `validate <planId> <mediaId> --exit`) ; ou, pour un plan parlé, **avec la réplique en référence** (`reference`, Seedance seulement, la réplique déjà dite).
- **Le nombre de prises** : une par défaut ; deux pour un plan difficile.

Le coût d'un plan = prix à la seconde × durée × nombre de prises (par exemple Seedance en 720p, 5 s : environ 1,16 $ la prise). Présente le tableau et le total ; attends l'accord.

## Étape 3 : animer

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" animate <planId> --consigne "<consigne>" --model seedance-2.5 --duration <s> --definition 720p --count 1 --mode depart
```

La réponse donne les `generationIds` et les réglages réellement partis (ramenés au catalogue du modèle). Les prises tournent chez le fournisseur ; l'atelier les copie sur le stockage dès qu'elles sont prêtes. Attends-les (une à dix minutes) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" wait <generationId> ... --every 30 --max 900
```

Une prise en erreur porte sa conduite (`erreur.conduite`) : un refus de sécurité se reformule (ou se dessine autrement), un crédit épuisé arrête tout (dis-le), une limite de débit se réessaie plus tard.

## Étape 4 : regarder

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" fetch-plan <planId> --out "<dossier>/plan-<n>"
```

Pour juger une prise sans la voir défiler, tires-en trois images (le début, le milieu, la fin) avec ffmpeg et regarde-les : les visages tiennent-ils, le trait dérive-t-il, l'action est-elle la bonne ?

```bash
ffmpeg -v error -ss <s> -i "<prise.mp4>" -frames:v 1 "<image.png>"
```

La personne, elle, regarde la séquence dans l'atelier : c'est son avis qui tranche.

## Étape 5 : valider

La première prise d'un plan est validée d'office (le plan la joue, sa durée ramenée à celle de la prise). Si une autre est meilleure :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" validate <planId> <mediaId>
```

Le point d'entrée dans la prise (pour couper un début mou) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-plan <planId> --json "<fichier>"
```

avec `{ "source": { "type": "video", "entreeS": 0.5 } }`. Les prises écartées restent dans la fenêtre « Prises » du plan ; `trash <mediaId>` en jette une (jamais celle que le plan joue).

## Étape 6 : le point

Les plans animés, ceux qui restent, ce qui a coûté (`costs <projet>`, partie `video`), et l'adresse de la séquence dans l'atelier.

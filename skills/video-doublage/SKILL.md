---
name: video-doublage
description: Fait parler un film d'autres langues - traduire les répliques (en gardant la longueur, le ton et les noms propres), doubler chaque réplique avec la voix de son personnage dans la langue, contrôler ce qui est dit (transcription) et ce qui déborde, refaire les lèvres des bouches à l'image (Kling, sur devis), puis juger le doublage et les sous-titres. La version doublée se regarde dans l'Aperçu et sort au master. Utiliser quand la personne dit « /video-doublage », « double le film en anglais », « version espagnole », « les sous-titres en… ».
argument-hint: "[projet] [langue] [--episode ID]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé OpenAI ou Anthropic (traduire) et ElevenLabs (doubler) ; fal pour les lèvres ; ffmpeg pour monter les voix calées."
---

# Le doublage

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Tu ne peux pas écouter : la transcription dit les mots, la personne juge le jeu.
- Traduire coûte peu, doubler un peu, refaire des lèvres davantage : devis par étape, puis oui.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : les langues du film

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" settings <projet>
```

Une langue s'ajoute au film par `set-settings <projet> --json reglages.json`, le
fichier portant `{"langues":["fr","en"]}` (la liste entière : elle remplace
l'ancienne). Ses sous-titres viennent avec la traduction (étape 1), son
doublage quand on le lance (étape 2).

Une séquence au son validé est **cadenassée** : l'atelier y refuse la
traduction, le doublage et les lèvres comme toute autre écriture. La personne
la rouvre dans l'atelier d'abord.

## Étape 1 : traduire

Séquence par séquence. Les séquences du film, ou d'un épisode avec
`--episode <episodeId>` (l'identifiant que donne `episodes <projet>`) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" film <projet> [--episode <episodeId>]
```

Puis, pour chacune :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" translate <sequenceId> --lang en
```

La traduction garde la longueur (une réplique doit tenir dans le temps de sa
voix), le registre de chaque personnage et les noms propres de l'univers.
Retouche à la main ce qui sonne faux : `call PATCH /video/repliques/<id>/traduction --body '{"langue":"en","texte":"…"}'`.
Une traduction faite sur un texte qui a changé depuis est à reprendre : relance
`translate <sequenceId> --lang en`, qui ne traduit que les répliques jamais
traduites et celles dont le texte a changé (les autres, retouches à la main
comprises, ne bougent pas). `--all` retraduit toute la séquence, retouches
comprises : demande avant. `dub-sequence` passe sans le dire une réplique dont
la traduction est périmée : retraduis d'abord, puis double.

## Étape 2 : doubler

Chaque réplique traduite se dit avec la voix de son personnage (la même voix,
dans l'autre langue), posée sur la piste Voix de la langue, à la place de la
voix source :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" dub-sequence <sequenceId> --lang en
```

Pour chaque voix doublée : la transcription (les mots vraiment dits) et
`depasseS` (de combien elle déborde sa place). Une voix qui déborde demande une
traduction resserrée, pas un plan allongé. Redouble une réplique seule :
`dub <repliqueId> --lang en`. `dub-sequence` passe aussi les répliques déjà
doublées sur leur texte actuel, et celles sans personnage ; il s'arrête à la
première erreur.

## Étape 3 : les lèvres

Seules les bouches à l'image se refont. Pour chaque plan concerné (une prise de
2 à 10 s, en 720p au moins ; 0,014 $ la seconde par tranches de 5 s) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/conformer.mjs" voix-calee <planId> --langue en --out voix-en.wav
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" lips <planId> --lang en --audio voix-en.wav
```

La prise aux lèvres refaites devient la prise du plan dans cette langue ; la
source ne bouge pas. Le panneau Son de l'atelier fait la même chose, plan par
plan.

## Étape 4 : juger et regarder

Par `_juge` : `doublage` (texte, durée, lèvres, adaptation) et `sous-titres`.
La version doublée se regarde dans l'Aperçu (« Doublée : … ») ; un lien de
visionnage dans cette langue la montre ; le master la tire
(`conformer.mjs film <projet> --langue en`). Un montage n'a qu'un master, sans
langue : poser le master doublé sur le montage (`upload-master`) remplace
celui d'origine comme master du montage. Dis-le à la personne avant, et garde
sinon le master doublé en fichier (`/video-master`).

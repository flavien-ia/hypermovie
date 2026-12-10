---
name: video-doublage
description: Fait parler un film d'autres langues - traduire les répliques (en gardant la longueur, le ton et les noms propres), doubler chaque réplique avec la voix de son personnage dans la langue, contrôler ce qui est dit (transcription) et ce qui déborde, refaire les lèvres des bouches à l'image (Kling, sur devis), puis juger le doublage et les sous-titres. La version doublée se regarde dans l'Aperçu et sort au master. Utiliser quand la personne dit « /video-doublage », « double le film en anglais », « version espagnole », « les sous-titres en… ».
argument-hint: "[projet] [langue] [--episode N]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé OpenAI (traduire) et ElevenLabs (doubler) ; fal pour les lèvres ; ffmpeg pour monter les voix calées."
---

# Le doublage

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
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
l'ancienne). Elle donne ses sous-titres tout de suite, et un doublage quand on
le lance.

## Étape 1 : traduire

Séquence par séquence :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" translate <sequenceId> --lang en
```

La traduction garde la longueur (une réplique doit tenir dans le temps de sa
voix), le registre de chaque personnage et les noms propres de l'univers.
Retouche à la main ce qui sonne faux : `call PATCH /video/repliques/<id>/traduction --body '{"langue":"en","texte":"…"}'`.
Une traduction faite sur un texte qui a changé depuis est à reprendre.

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
`dub <repliqueId> --lang en`.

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

## Étape 4 : juger, regarder

Par `_juge` : `doublage` (texte, durée, lèvres, adaptation) et `sous-titres`.
La version doublée se regarde dans l'Aperçu (« Doublée : … ») ; un lien de
visionnage dans cette langue la montre ; le master la tire
(`conformer.mjs film <projet> --langue en`).

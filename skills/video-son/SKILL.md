---
name: video-son
description: Le son d'une séquence dans l'atelier - les voix posées et calées, les lèvres calées sur une réplique redite (Kling), les bruitages et les ambiances (ElevenLabs, ou l'ambiance du décor en boucle), la musique au tempo (les coupes s'aimantent à ses temps, elle baisse sous les voix), les niveaux mesurés, puis le cadenas du son validé. Pas de musique du modèle vidéo : on ne garde que la voix de la prise. Utiliser quand la personne dit « /video-son », « le son de la séquence », « mets une ambiance », « compose la musique », « cale les lèvres ».
argument-hint: "[projet] [séquence]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé ElevenLabs ; fal pour les lèvres ; ffmpeg pour mesurer."
---

# Le son de la séquence

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Tu ne peux pas écouter : dis ce que tu mesures, et laisse l'oreille à la personne.
- Chaque génération se paie (voix, bruit, musique, lèvres) : devis, puis oui.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'état du son

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" sequence <sequenceId>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" lines <sequenceId>
```

Une séquence au son validé est **cadenassée** : rien n'y bouge plus. Pour la
retoucher, la personne la rouvre dans l'atelier.

## Étape 1 : les voix

Chaque réplique avec un personnage se dit avec sa voix (`say <repliqueId>`),
posée au début de son plan plus son écart. Contrôle chaque voix par `_oreille`
(la transcription, la durée, le niveau). Les autres voies : importer un
enregistrement (tel quel ou à la voix du personnage), reprendre le son de la
prise (isolé et converti), dire la séquence d'un bloc (un dialogue qui
s'enchaîne) : `call POST /video/sequences/<id>/dire`.

## Étape 2 : les lèvres

Une réplique redite ne colle plus aux lèvres de sa prise. Pour un plan dont la
bouche est à l'image : monte la voix calée sur la prise, puis fais refaire les
lèvres (Kling, chez fal ; 0,014 $ la seconde par tranches de 5 s ; une prise de
2 à 10 s en 720p au moins). La prise refaite remplace la sienne (sauf un plan
validé).

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/conformer.mjs" voix-calee <planId> --out voix.wav
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" lips <planId> --audio voix.wav
```

## Étape 3 : bruitages, ambiances, musique

- **L'ambiance du décor** (faite une fois dans l'univers), en boucle sous toute
  la séquence : `set-ambiance <sequenceId> --decor <entryId>`.
- **Un bruitage ou une ambiance** décrits : `call POST /video/sequences/<id>/bruitage --body '{"texte":"…","dureeS":4,"piste":"bruits"}'`.
- **La musique**, composée au tempo : `call POST /video/sequences/<id>/musique --body '{"prompt":"…","dureeS":45,"tempo":96}'`.
  Les thèmes du projet se reprennent (`call GET /projects/<id>/video/themes`).
  Elle baisse seule sous les voix ; ses temps aimantent les coupes.

Pas de musique du modèle vidéo : la consigne des prises demande « sans
musique », et seule la voix de la prise se garde (isolée).

## Étape 4 : les niveaux, le cadenas

Mesure les sons posés par `_oreille` (voix entre -24 et -14 LUFS, ambiances
plus bas, crête sous -1 dBFS). Quand la personne a écouté et approuvé :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" call PUT /video/sequences/<sequenceId>/son-valide --body '{"valide":true}'
```

La suite : `/video-montage`.

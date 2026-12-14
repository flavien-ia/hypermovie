---
name: _oreille
description: "Helper interne. Ce qui se mesure d'un son, puisque Claude ne peut pas écouter : la réplique dite est-elle le texte (la transcription de contrôle de l'atelier), dure-t-elle ce qu'on attend, le niveau est-il juste pour sa piste, y a-t-il du silence ou de la saturation, le sous-titre se lit-il. Le jeu et le grain d'une voix, la justesse d'une musique reviennent à la personne. Appelé par /video-voix, /video-son, /video-doublage et /video-audit. Ne pas invoquer directement."
user-invocable: false
allowed-tools: Bash, Read
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et ffmpeg."
---

# Écouter avec des mesures

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Dis honnêtement ce que tu ne peux pas savoir : « je ne peux pas juger le jeu ; à toi d'écouter ».

## 1. Les mots : la transcription de contrôle

Quand l'atelier dit une réplique (`studio.mjs say`, `dub`), il la transcrit et
rend ce qu'on entend vraiment (`transcription`). Compare-la au texte : un mot
avalé, un mot inventé se signalent. Au banc d'essai, « Quand ? » est devenu
« Quoi ? » : les répliques d'un seul mot passent mal, on les étoffe au
découpage (« Quand ça ? »).

## 2. Ce qui se mesure

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/oreille.mjs" <son> --piste voix|musique|bruits|ambiance \
  [--texte "la réplique"] [--attendue <secondes>] [--cible-lufs -14]
```

- **La sonie** (LUFS) selon la piste : une voix entre -24 et -14 avant le
  master, une ambiance bien plus bas ; le master, lui, sort à -14 LUFS.
- **La crête** : au-dessus de -1 dBFS, le master risque la saturation.
- **Les silences** : un long silence au début fait tomber la voix en retard sur
  l'image.
- **Le débit** : au-delà de 17 signes par seconde, le sous-titre ne se lit plus.
- **La durée** contre celle qu'on attend.

Une musique : sa grille des temps (tempo, temps, phase) est mesurée par
l'atelier quand on la pose ; les coupes s'y aimantent dans la vue Séquence.

## 3. Ce que tu rends

Les alertes, chacune avec ce qu'on peut faire (redire, resserrer le texte,
baisser une ambiance), et ce qui reste à l'oreille de la personne.

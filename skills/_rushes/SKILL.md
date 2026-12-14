---
name: _rushes
description: "Helper interne. Le regard sur une prise, le pendant de _vision-qa d'HyperBD : mesurer ce qui se mesure (durée, définition, noirs, images figées, coupes parasites, son), regarder une planche-contact et les raccords avec les plans voisins, puis faire juger la prise contre le montage, en aveugle, et rendre une décision (valider, retoucher, retourner). Appelé par /video-plans, /video-audit et /video-production. Ne pas invoquer directement."
user-invocable: false
allowed-tools: Bash, Read, Write, Agent
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et ffmpeg."
---

# Regarder une prise comme un rush

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Dis ce que tu as vu en mots de cinéma (« le visage dérive au moment où elle se retourne »), jamais en scores bruts.

Une prise n'est pas jugée contre son prompt : elle est jugée contre le
montage. Une belle prise qui ne raccorde pas est une mauvaise prise.

## 1. Rapatrier la prise et ses voisines

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" fetch-plan <planId> --out <dossier>
```

Prends aussi la prise retenue du plan d'avant et du plan d'après (même
commande), pour le raccord.

## 2. Mesurer et regarder

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/rushes.mjs" <prise.mp4> --out <dossier>/rushes --images 12 \
  [--avant <prise du plan d'avant>] [--apres <prise du plan d'après>]
```

La réponse donne les **mesures** (durée exacte, définition, cadence, son), les
**alertes** (noir, image figée, coupe parasite au milieu, son qui sature) et
les **images** : la planche-contact, la première et la dernière image en
pleine définition, et celles des voisins.

Une alerte mesurée suffit parfois à décider : une coupe parasite au milieu
d'une prise de 5 secondes la rend inutilisable telle quelle (on la rogne, ou
on la retourne).

## 3. Faire juger

Par `_juge`, avec la grille `rushes`. Le dossier du juge contient : la
planche-contact, la première et la dernière image, celles des voisins, le
plan-clé du plan, les images de référence des personnages et des décors du
plan, son découpage et ses répliques, et les mesures. Jamais l'historique des
tentatives.

## 4. Décider

Le juge rend `DECISION: VALIDER | RETOUCHER « … » | RETOURNER « … »`.

- **VALIDER** : `studio.mjs validate <planId> <mediaId>`.
- **RETOUCHER** : une consigne courte sur la même prise (Seedance 2.5) :
  `studio.mjs call POST /video/fichiers/<mediaId>/retoucher --body '{"consigne":"…"}'`.
  Annonce le coût d'abord.
- **RETOURNER** : une nouvelle prise, consigne corrigée (`/video-plans`).

Trois tours au plus par plan, coût cumulé affiché, arrêt net au budget. Au
delà, on change de façon de faire, et on le dit.

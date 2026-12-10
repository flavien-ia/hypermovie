---
name: video-decoupage
description: Le découpage technique d'une séquence, plan par plan, avec ses dialogues dans le même bloc - la durée, la valeur, l'angle, le mouvement de l'appareil, l'action au présent, les répliques et leur bouche (à l'image, hors champ, en voix off), le son, et « pourquoi ce plan » (un plan qui ne sait pas répondre est coupé). Passe le linter vidéo et fait juger la grammaire avant le premier plan-clé. Utiliser quand la personne dit « /video-decoupage », « découpe la séquence », « fais le découpage technique ».
argument-hint: "[projet] [séquence ou scène]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Le découpage

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle de plans, de cadres, de répliques ; jamais d'identifiants.
- Le découpage ne coûte rien : c'est là qu'on prend le temps.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Le bloc de plan

```
[Contexte de la séquence : lieu, moment, qui, registre]

PLAN 4 · 8 s · plan rapproché · fixe
[Action, en une ou deux phrases, au présent]
Fillette (douce, à elle-même) : Il faut que j'y arrive…        ← 0..n répliques
[Son : grésillement de soudure, respiration étouffée]
[Pourquoi ce plan : on la voit seule avec son ambition]
```

## Les règles de métier (des recettes, pas des lois)

- **Durée** : un plan dialogué dure au moins ses répliques ; au-delà de 8
  secondes, la cohérence des modèles se dégrade.
- **Variété** : valeurs, angles, mouvements. Les tics de la vidéo générée :
  tout en travelling avant lent, tous les plans de même durée, l'ouverture en
  plan large aérien, le champ et contrechamp mécanique, le ralenti partout.
- **Robustesse** : pas plus de deux ou trois personnages qui agissent dans un
  plan ; les mains et les interactions fines se cadrent large ou se suggèrent.
- **La bouche** : chaque réplique dit si elle est à l'image, hors champ ou en
  voix off. Seules les bouches à l'image demandent des lèvres calées, et
  devront être refaites au doublage.
- **Les raccords** : axe (180 degrés), regards, lumière, costume, accessoires.
- **Les répliques d'un mot** se perdent (le modèle invente) : étoffe-les
  (« Quand ça ? » plutôt que « Quand ? »).

Un écart motivé et consigné n'est pas une faute.

## Étape 1 : écrire la séquence d'un coup

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" sequence <sequenceId>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" call PUT /video/sequences/<sequenceId>/plans --json <sequence-ecrite.json>
```

La séquence écrite d'un coup (`PUT …/plans`) pose les plans et leurs répliques,
réconciliés avec ce qui existe (une réplique déjà dite garde sa voix). Pour un
plan seul : `add-plan`, `set-plan`, `add-line`, `set-line … --mouth image`.

## Étape 2 : contrôler

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/video-lint.mjs" --projet <projet> --sequence <sequenceId>
```

Corrige les erreurs (plan plus court que ses répliques, réplique sans
personnage), pèse les attentions. Puis `_juge` avec la grille `decoupage`
(grammaire, raccords, robustesse, nécessité), et `voix` pour les dialogues.

La suite : `/video-animatique` (plans-clés et voix : le film en images fixes).

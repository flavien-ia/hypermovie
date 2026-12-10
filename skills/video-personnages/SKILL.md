---
name: video-personnages
description: Les personnages d'un film ou d'une série - leur fiche (contradiction interne, désir, ce qu'ils taisent), leurs traits redits à chaque génération, leurs variantes (costumes, âges), leur manière de bouger, et leur voix à venir. Reprend la méthode d'HyperBD (une contradiction par protagoniste, des forces incarnées plutôt qu'un porte-parole) avec ce que le mouvement et la voix ajoutent. Utiliser quand la personne dit « /video-personnages », « les personnages du film », « crée le personnage de… ».
argument-hint: "[projet] [personnage]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Les personnages

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle des personnages comme des gens, jamais comme des entrées.
- Propose en lot sur la Toile, la personne arbitre (par `_toile`).

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : ce qui existe

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" voices <projet>
```

Un personnage repris d'un album garde tout : sa fiche, ses images, sa voix
écrite. On n'ajoute que ce que le film demande.

## Étape 1 : la fiche

Pour chaque protagoniste : **une contradiction interne** (ce qu'il veut contre
ce dont il a besoin), son désir et ce qui s'y oppose, ce qu'il tait. Pour les
forces du récit : incarnées par des personnages, jamais confiées à un
porte-parole. Les fiches se posent sur la Toile en proposition (blocs
`personnage`), puis s'inscrivent dans l'univers quand la personne les adopte.
Seuls le nom et les traits redits entrent dans l'univers ; la contradiction, le
désir et ce qu'il tait restent sur la Toile, dans le bloc du personnage :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-entry <projet> --kind character --name "<nom>" --snippet "<traits visuels, en mots>"
```

## Étape 2 : ce que le film ajoute

- **Les traits redits** (`snippet`) : ce que le modèle doit retrouver à chaque
  plan (visage, coiffure, silhouette, couleurs). Court, concret, visuel.
- **Les variantes** : un costume, un âge, une blessure (`--parent <entryId>`),
  chacune avec ses images ; on choisit la variante plan par plan. Le harnais
  ne génère pas ces images : la personne les fait dans l'atelier (la fiche du
  personnage). Une image déjà faite se verse sans rien dépenser :
  `add-image <projet> <entryId> --file <image> [--star]` (`--star` en fait
  celle qui sert par défaut).
- **La manière de bouger** (`set-entry <projet> <entryId> --mouvement "…"`) :
  démarche, geste, interdit. Elle part avec chaque prise. C'est ici qu'elle
  s'écrit et se corrige, y compris après un test de mouvement de
  `/video-design`.
- **La voix** : sa description (âge, registre, timbre, accent) prépare le
  casting de `/video-voix`. Jamais le clone d'une personne réelle. Une voix
  neuve, faite pour le personnage, ou une voix du propre compte ElevenLabs de
  la personne, bibliothèque publique comprise si elle l'y a ajoutée
  elle-même.

## Étape 3 : juger

Par `_juge` : `incarnation` (montré plutôt que dit), `coherence` (dès qu'une
bible existe), `originalite`. Puis `/video-design` pour les planches de
personnage et les tests de mouvement, `/video-voix` pour les voix.

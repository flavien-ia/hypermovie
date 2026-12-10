---
name: video-univers
description: Le monde d'un film, d'une série ou d'un teaser dans l'atelier du Studio Entremondes. Peuple l'univers du projet (celui d'une BD existante, rattaché à la création par /new-video, ou un neuf) de ses personnages, décors, carte du monde et prompt d'univers, puis lui ajoute ce que le film demande en plus du dessin - l'ambiance sonore des décors (en boucle), posée sous les séquences, et la banque de plans réutilisables. La manière de bouger des personnages relève de /video-personnages, le cadre d'animation de /video-da. Utiliser quand la personne dit « /video-univers », « l'univers du film », « l'ambiance de ce décor », « la banque de plans ».
argument-hint: "[projet]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect). Une clé ElevenLabs pour faire les ambiances."
---

# L'univers du film

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle du monde (« Eva marche vite, épaules en avant »), jamais d'entrées ni d'identifiants.
- Une ambiance coûte un peu (un bruitage ElevenLabs) : annonce-le et attends un oui.

L'univers est la bibliothèque partagée : un projet film ouvert sur l'univers de
HELO y trouve ses personnages, ses décors, ses styles. Un univers, plusieurs
œuvres : la BD aujourd'hui, le film demain, sans rien dupliquer.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'atelier, l'univers

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur : « Il faut d'abord relier l'atelier : tape `/video-connect`. » Et arrête-toi là.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe <projet>
```

L'univers du projet a été fixé à sa création, par `/new-video` : celui d'une
œuvre existante (une BD dont on fait le teaser, par exemple), ou un univers
neuf au nom du projet. Cette skill ne le change pas : elle le peuple.

Un univers neuf et vide se peuple comme dans HyperBD (personnages et leurs
variantes, décors, planches de style, textes) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-entry <projet> --kind character --name "Eva" --snippet "<ses traits, en mots>"
```

Le `snippet` compte plus qu'il n'en a l'air : ce sont les traits redonnés au
modèle à CHAQUE génération. Les images de référence ne suffisent pas à tenir un
personnage ; les redire en mots est ce qui le tient.

Un personnage ou un décor est une fiche mère (l'identité, en mots) et des
**variantes** (le concret : un costume, un âge, l'intérieur et l'extérieur d'un
même lieu). Les images vivent dans les variantes ; une fiche neuve naît avec sa
variante « Par défaut ». Un même lieu vu sous plusieurs angles est UN décor à
plusieurs variantes (`new-entry … --parent <id de la mère>`), pas plusieurs
décors. Un objet récurrent (une montre, un sac) est un décor. Une image déjà
faite (model sheet, décor peint) se verse sans rien générer :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" add-image <projet> <entryId> --file "<image>" [--star]
```

La **carte du monde** a sa catégorie (`--kind carte`) : où sont les lieux les
uns par rapport aux autres, les trajets, les distances. Elle tient les plans
d'établissement et les voyages cohérents d'un épisode à l'autre. Écris d'abord
son tracé en mots (la description de la fiche), fais-le valider, puis seulement
l'image.

## Étape 0 bis : le prompt d'univers

Les lois du monde, ses contraintes, son positionnement, écrits comme une
consigne à coller dans une IA (l'onglet « Prompt » de l'univers). Il vaut pour
toutes les œuvres de l'univers.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe-prompt <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-universe-prompt <projet> --body-file prompt-univers.md
```

## Étape 1 : ce qui se règle ailleurs

Deux réglages vivent dans l'univers mais ont chacun leur skill, la seule qui
les écrit :

- **La manière de bouger** d'un personnage (sa démarche, un geste qui lui
  appartient, ce qu'il ne fait jamais) : `/video-personnages`. Le test de
  mouvement qui la juge, dans le labo : `/video-design`.
- **Le cadre d'animation** de la planche de style (comment ça bouge, ce qu'on
  ne veut jamais voir) : `/video-da`.

Si l'un manque, dis-le et nomme la skill ; ne l'écris pas ici.

## Étape 2 : l'ambiance des décors

Une ambiance sonore par décor (5 à 30 secondes, faite pour boucler). Deux
façons de la donner à un décor :

- **La faire faire** (un bruitage ElevenLabs, payant : annonce-le et attends
  un oui) :

  ```bash
  node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" ambiance <projet> <decorId> --description "Vent sur un toit, ville lointaine, oiseaux à l'aube" --duration 20
  ```

- **La verser depuis un fichier** (un son fait ailleurs, dont la personne a les
  droits ; rien n'est généré, rien n'est payé à ElevenLabs) :

  ```bash
  node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" upload-ambiance <projet> <decorId> --file "<son>" [--name "<nom>"]
  ```

L'ambiance d'un décor ne se pose **pas** d'elle-même sous les séquences : on
la pose sous chaque séquence qui s'y passe (elle est copiée sur la piste
Ambiance, en boucle, sur toute la durée de la séquence). Les décors qui en ont
une, puis la pose :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" ambiances <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-ambiance <sequenceId> --decor <decorId>
```

## Étape 3 : les voix

Le casting vocal est le travail de `/video-voix` (les voix appartiennent aux
personnages, dans l'univers). Rappelle-le si des personnages parlent et n'ont
pas de voix.

## Étape 4 : la banque de plans

Un plan mis dans la banque du film (un établissement de lieu, un générique, un
plan de coupe) se reprend dans toute séquence du film. On l'y met dans
l'atelier (le menu du plan, « Mettre dans la banque du film »), ou par ses
réglages, avec un fichier `banque.json` qui contient `{ "reutilisable": true }`
(`false` l'en retire) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" set-plan <planId> --json banque.json
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" bank <projet>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" reuse <planId> --sequence <sequenceId> --at <rang>
```

Fais juger l'univers par `_juge` (`originalite`, `incarnation`, `coherence`
dès qu'une bible existe). La suite : `/video-personnages`, `/video-scenario`.

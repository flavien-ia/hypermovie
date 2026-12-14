---
name: video-plans
description: "Anime les plans d'une séquence dans l'atelier du Studio Entremondes, à partir de leur plan-clé validé : la consigne de mouvement, le modèle (Seedance 2.5 par défaut, MiniMax H3 Max en secours), la durée, la définition, la réplique en référence pour un plan parlé ; puis regarder les prises, valider la meilleure, régler son point d'entrée, sous un budget annoncé. Utiliser quand la personne dit « /video-plans », « anime la séquence », « anime ce plan », « fais les prises », « passe l'animatique en vidéo »."
argument-hint: "[projet] [séquence] [plans]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé BytePlus (Seedance) ou fal (MiniMax) dans Mon compte ; ffmpeg conseillé pour regarder les prises."
---

# Animer les plans

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne : dis ce que tu fais.
- Montre l'avancement en courte liste à cocher, un plan par ligne (écrit, plan-clé, en cours, animé).
- **Une prise coûte cher.** Annonce le budget (plan par plan et le total) et attends un oui explicite avant chaque lot. Ne relance jamais une prise ratée sans le dire.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Les leçons du banc d'essai

- **Seedance 2.5** (par BytePlus) donne les meilleures prises, et c'est le seul qui redit une réplique en référence, lèvres comprises. Il refuse les visages trop réalistes : un refus se contourne par un plan-clé plus dessiné, pas en insistant.
- **MiniMax H3 Max** (par fal) est le secours : sobre et propre, mais le trait dérive après trois ou quatre secondes. Préfère des prises courtes.
- **Pas de musique du modèle.** Le son du modèle reste coupé (c'est le réglage par défaut) : la voix, l'ambiance et la musique se posent au montage.
- **Un teaser ne parle pas** : image et musique seules.
- En 720p d'abord (le brouillon) ; la définitive vient quand le plan est juste.
- **Trois tours au plus par plan**, puis on change de façon de faire (un autre
  plan-clé, une autre durée, un autre modèle) et on le dit. C'est aussi le
  plafond par défaut de l'atelier : trois prises par plan (les prises en
  erreur ne comptent pas).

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

Le coût d'un plan = prix à la seconde × durée × nombre de prises (par exemple Seedance en 720p, 5 s : environ 1,16 $ la prise). Présente le tableau et le total, au regard de ce qui reste sous les plafonds du projet (`depenses <projet>`) ; attends l'accord. Les plafonds (par plan, par séquence, par projet) arrêtent avant la dépense :
seule la personne les relève, dans les dépenses du film, dans l'atelier.

## Étape 3 : animer

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" animate <planId> --consigne "<consigne>" --model seedance-2.5 --duration <s> --definition 720p --count 1 --mode depart
```

La réponse donne les `generationIds` et les réglages réellement partis (ramenés au catalogue du modèle). Les prises tournent chez le fournisseur ; l'atelier les copie sur le stockage dès qu'elles sont prêtes. Attends-les (une à dix minutes) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" wait <generationId> ... --every 30 --max 900
```

Une prise en erreur porte sa conduite (`erreur.conduite`) : un refus de sécurité se reformule (ou se dessine autrement), un crédit épuisé arrête tout (dis-le), une limite de débit se réessaie plus tard (`templates/refus.md`).

**Plusieurs plans d'un coup**, avec l'accord sur le total :

- `animate-sequence <sequenceId> [--plans a,b,c]` : chaque plan prêt, avec ses propres réglages ;
- `block <sequenceId> --plans a,b,c [--definition 720p]` : une seule prise Seedance (30 s au plus) qui enchaîne les plans d'un bloc, chacun jouant son passage. Les raccords y gagnent ; un plan déjà validé ne bouge pas.

**Un raccord dans le mouvement** : `chain <planId>` fait partir le plan de la dernière image de la prise d'avant.

## Étape 4 : regarder

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" fetch-plan <planId> --out "<dossier>/plan-<n>"
```

Regarde chaque prise comme un rush, par `_rushes` : ce qui se mesure (un noir, une image figée, une coupe que le modèle a glissée au milieu, le son), une planche-contact, et le raccord avec les plans voisins ; puis un juge en aveugle rend une décision (valider, retoucher, retourner).

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/rushes.mjs" "<prise.mp4>" --out "<dossier>/rushes" --images 12 [--avant "<prise d'avant>"] [--apres "<prise d'après>"]
```

La personne, elle, regarde la séquence dans l'atelier : c'est son avis qui tranche. Une remarque à un instant de la prise se pose en note de travail (`add-note <planId> --text "…" --at <s>`), et se règle une fois traitée (`note-done <noteId>`).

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

## Étape 5 bis : reprendre une prise sans la refaire

Chacune se paie, sur devis :

- **retoucher** un élément (ajouter, retirer, remplacer), la prise gardant sa durée et son cadre : `retouch <mediaId> --consigne "<ce qui change>" [--images <ids>]` (Seedance, prises de 4 à 30 s) ;
- **prolonger** une prise trop courte, après ou avant : `extend <mediaId> --duration <s> [--before] [--consigne "…"]` ;
- **tirer en définitive** un brouillon Seedance (1080p, la même prise, sans la refaire, dans les sept jours) : `final <mediaId>`.

Chaque reprise arrive comme une prise de plus du plan ; on la valide comme les autres. L'agrandissement vers le 4K se fait à la sortie, sur les seules prises retenues (`/video-master`).

## Étape 6 : le point

Les plans animés, ceux qui restent, ce qui a coûté (`depenses <projet>`), et l'adresse de la séquence dans l'atelier. Si un ingrédient a changé depuis (un personnage retouché, une réplique réécrite), `perimes <projet>` le dit, avec le coût de la reprise : rejouer ou garder tel quel, c'est la personne qui choisit (`/video-audit`).

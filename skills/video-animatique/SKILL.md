---
name: video-animatique
description: Fait l'animatique d'une séquence dans l'atelier du Studio Entremondes : le découpage écrit plan par plan sur la bande (valeur, angle, action, durée), les répliques dites par la voix des personnages et posées sur la piste Voix, puis le plan-clé de chaque plan, dessiné avec les personnages et les décors de l'univers. La séquence se joue alors en images fixes en mouvement, avec ses voix : le film entier avant d'animer. Utiliser quand la personne dit « /video-animatique », « fais l'animatique », « découpe la séquence », « dessine les plans-clés », « mets la scène en images ».
argument-hint: "[projet] [séquence ou scène]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect), une clé OpenAI (plans-clés) et ElevenLabs (répliques) dans Mon compte."
---

# L'animatique d'une séquence

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne : dis ce que tu fais.
- Montre l'avancement en courte liste à cocher : le découpage, les répliques, les plans-clés, le point.
- **Rien de payant sans un oui.** Avant de faire dire les répliques et avant de dessiner les plans-clés, annonce le nombre et le coût estimé, et attends l'accord.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Ce qu'on fait

L'échelle d'un plan : **écrit** (une place, une durée, son découpage), **plan-clé** (une image validée), **animé** (une prise validée), **son** (ses répliques dites et posées). L'animatique, c'est la séquence entière au niveau plan-clé, avec ses voix : on la regarde, on la corrige, et seulement ensuite on anime (`/video-plans`). C'est là que se gagnent le rythme et le coût.

Une séquence adaptée d'un album de l'univers (`/video-adapter`) arrive déjà en animatique : ses plans portent les cases de l'album pour images, et ses répliques les bulles. On la reprend ici pour la regarder, couper, redessiner ce qui doit l'être, et faire dire les répliques. Le découpage plan par plan d'une scène se fait aussi avec `/video-decoupage`.

## Étape 0 : l'atelier et les clés

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur, invoque `video-connect`. Il faut `cles.r2` (le stockage), `cles.openai` (les plans-clés) et `cles.elevenlabs` (les répliques). Ce qui manque se met dans **Mon compte** de l'atelier : ne demande jamais une clé dans la conversation.

## Étape 1 : la séquence

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" sequences <projet>
```

Prends la séquence nommée, ou crée-la vide (le format du projet : 16:9 pour un film, 9:16 pour un format vertical) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" new-sequence <projet> --title "<titre>" --format 16:9
```

Lis aussi l'univers, pour les identifiants des personnages (et de leurs variantes) et des décors :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" universe <projet>
```

## Étape 2 : le découpage

À partir de la scène (le scénario, ou ce que la personne raconte), écris le découpage plan par plan : pour chacun, **la valeur** (plan d'ensemble, plan moyen, gros plan...), **l'angle**, **le mouvement de l'appareil**, **l'action** au présent en une ou deux phrases, **le son**, **pourquoi ce plan** (un plan qui ne sait pas répondre se coupe), et **sa durée**. Montre-le à la personne sous forme de liste et ajuste avec elle avant de l'écrire.

Puis, plan par plan, dans l'ordre :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" add-plan <sequenceId> --name "<nom court>" --duration <secondes> --valeur "<valeur>" --angle "<angle>" --mouvement "<mouvement>" --action "<action>" --son "<son>" --pourquoi "<pourquoi>"
```

Gratuit et réversible : `set-plan`, `move-plan`, `drop-plan` corrigent. La séquence se joue déjà dans l'atelier (des cartes grises, chacune son nom).

## Étape 3 : les répliques

Chaque personnage qui parle doit avoir sa voix (sinon `/video-voix` d'abord). Pour chaque réplique, sur son plan :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" add-line <planId> --character <entryId du personnage ou de sa variante> --text "<réplique>" --direction "<jeu, court>" --offset <secondes après le début du plan>
```

Annonce le coût (quelques centimes pour toute une scène, sur sa clé ElevenLabs), puis, avec l'accord, dis-les :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" say <repliqueId>
```

La voix se pose sur la piste Voix, au début du plan plus l'écart ; le plan s'allonge si elle dépasse. Compare la **transcription** au texte : un mot qui diffère se corrige au lexique (`/video-voix`, étape 5), puis se redit. Une réplique d'un seul mot passe mal : préfère une phrase.

## Étape 4 : les plans-clés

Pour chaque plan, prépare ses références dans un fichier JSON (les identifiants viennent de `universe`) :

```json
{ "characterIds": ["<variante qui est dans le plan>"], "decorIds": ["<décor>"], "plateIds": [], "charImageSel": {}, "decorImageSel": {} }
```

Caste la **variante** (la tenue, l'âge) plutôt que le personnage. Le prompt part du découpage du plan ; `--precisions` ajoute ce qui manque (la lumière, la place de chacun dans le cadre). Pas de texte dans l'image.

Le coût : une image en qualité moyenne coûte quelques centimes ; par défaut deux images par plan. Annonce le total (« 12 plans, 24 images, environ 1 $ »), attends l'accord, puis lance-les (elles tournent en parallèle dans l'atelier) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" key-frame <planId> --refs "<refs.json>" --precisions "<précisions>" --quality medium --count 2
```

Pour un bloc de plans qui se passent au même endroit, à la même heure, préfère le **storyboard** : les plans-clés de deux à douze plans dessinés dans une seule image en grille (même lumière, mêmes costumes, mêmes décors), puis découpés, une case par plan. Une image au lieu de douze, et des raccords qui tiennent :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" storyboard <sequenceId> --plans <a,b,c> --refs "<refs.json>" --precisions "<précisions>"
```

Chaque appel rend un `generationId`. Attends-les ensemble (une à trois minutes) :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" wait <generationId> <generationId> ... --every 20
```

Une génération en erreur porte sa conduite (`erreur.conduite`) : reformuler, attendre, ou s'arrêter. Suis-la.

## Étape 5 : regarder et choisir

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" fetch-plan <planId> --out "<dossier>/plan-<n>"
```

Regarde les images (le cadre, la fidélité des personnages, la continuité avec le plan d'avant). Le premier plan-clé d'un plan est validé d'office ; si un autre est meilleur :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" validate <planId> <mediaId>
```

Un plan qui ne va pas se redessine avec d'autres précisions. Ne garde pas un visage qui dérive : il dérivera encore à l'animation.

Le mouvement d'une image fixe (l'avance de la caméra, son foyer) se règle dans l'atelier, ou par `set-plan <planId> --json <fichier>` avec `{ "source": { "type": "image", "mouvement": { "zoom": 0.06, "foyer": [0.5, 0.35] } } }` (un foyer en haut garde les têtes dans le cadre).

## Étape 6 : le point

Donne l'adresse de la séquence dans l'atelier (`https://app.studio-entremondes.fr/projet/<slug>?sequence=<sequenceId>`), le nombre de plans, la durée, ce qui reste écrit, le coût (`costs <projet>`). Propose de la regarder d'un bout à l'autre avant d'animer ; l'animation, c'est `/video-plans`.

---
name: video-importer
description: "Importe un montage vidéo dans l'atelier du Studio Entremondes : un dossier qui contient un manifeste de montage (un fichier « .hypermovie.json », format hypermovie-montage/1) et les images, prises et sons qu'il désigne. Les fichiers partent sur le stockage du propriétaire du projet, puis la séquence apparaît dans la vue Séquence, prête à être jouée. Utiliser quand la personne dit « /video-importer », « importe ce montage », « mets le teaser dans l'atelier », ou après un montage fait hors de l'atelier (banc d'essai, logiciel de montage)."
argument-hint: "<dossier ou fichier .hypermovie.json> [projet]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js, un accès à l'atelier (/video-connect) et le stockage Cloudflare R2 du propriétaire du projet dans Mon compte ; ffmpeg conseillé (il mesure la durée des sons et des prises, et la taille des images et des prises)."
---

# Importer un montage

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne : décris ce que tu fais en clair.
- Montre l'avancement sous forme d'une courte liste à cocher : le manifeste, le projet, l'envoi, la séquence.

Un montage, c'est une liste de plans (chacun sa durée en images, sa source, ses fondus) et de sons posés dessus (chacun sa piste, son instant, ses effets). Le manifeste le décrit ; ses fichiers sont désignés par leur chemin **relatif** au dossier du manifeste. L'atelier le rejoue tel quel, sans rien rendre.

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : l'atelier répond ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

En cas d'erreur, dis que l'atelier n'est pas encore relié et invoque `video-connect`. Ne poursuis pas sans lien.

## Étape 1 : le manifeste

- Un fichier `.hypermovie.json` est donné : c'est lui.
- Un dossier est donné : cherche les fichiers `*.hypermovie.json` dedans. Un seul : c'est lui. Plusieurs : demande lequel, en les listant par titre (le champ `titre` de chacun).
- Rien n'est donné : demande où est le montage.

Vérifie-le sans rien envoyer :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" import <projet> --manifeste "<fichier>" --essai
```

(`<projet>` peut être n'importe quel nom à ce stade : l'essai ne touche pas à l'atelier.) La réponse donne le titre, le nombre de plans et de sons, la durée, le nombre de fichiers et leur poids. Une erreur « Fichiers introuvables » veut dire que le manifeste désigne un fichier absent du dossier : dis lequel, ne poursuis pas.

Si la réponse dit « mesures : aucune », ffmpeg manque : l'import marche quand même, mais l'atelier ne connaîtra ni la durée des sons et des prises (leur bloc sur la bande), ni la taille des images et des prises. Propose `/start-hypermovie` pour l'installer, ou continue si la personne préfère.

## Étape 2 : dans quel projet ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" projects --video
```

- Un projet est nommé en argument : prends-le.
- Sinon, liste les projets vidéo (film, série, teaser) par titre et demande lequel. S'il n'y en a aucun, propose d'en créer un avec `/new-video` (le genre « teaser » pour une bande-annonce).

## Étape 3 : importer

Annonce le poids avant de lancer (« 63 fichiers, 333 Mo, quelques minutes selon la connexion »), puis :

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" import <projet> --manifeste "<fichier>"
```

Les fichiers partent quatre par quatre, droit sur le stockage du propriétaire du projet ; la séquence ne s'inscrit qu'une fois chacun arrivé et vérifié, d'un seul coup : un import interrompu ne laisse jamais une séquence à moitié faite. Il suffit de le relancer.

Refus possibles :

| Réponse | Ce que ça veut dire | Que faire |
|---|---|---|
| « Le propriétaire du projet doit renseigner son stockage » | pas de Cloudflare R2 dans Mon compte | le dire, renvoyer vers Mon compte, s'arrêter |
| « n'est pas un fichier vidéo / image / son » | un plan désigne un fichier du mauvais genre | corriger le manifeste |
| « n'est pas arrivé sur le stockage » | un envoi a échoué en route | relancer l'import |

## Étape 4 : le résultat

La réponse donne l'adresse de la séquence dans l'atelier. Donne-la, et dis ce qu'on y trouve : l'écran qui joue (espace pour lire, les flèches pour passer d'un plan à l'autre, F pour l'écran en grand), la bande des plans, les pistes son, et à droite ce qu'est le plan choisi.

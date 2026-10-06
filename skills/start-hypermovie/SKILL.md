---
name: start-hypermovie
description: Prépare tout, une seule fois, pour travailler avec HyperMovie : vérifie Node.js, propose d'installer ffmpeg (il mesure les prises et les sons), relie Claude Code à l'atelier vidéo (en reprenant l'accès d'HyperBD s'il existe), puis vérifie le stockage. Utiliser quand la personne dit « /start-hypermovie », « installe HyperMovie », « prépare tout pour la vidéo », ou juste après avoir installé le plugin.
compatibility: "Agent Skills standard (Claude Code ou Codex). Installe ffmpeg avec l'accord de la personne."
---

# Démarrer : la machine, l'atelier, le stockage

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne.
- Montre l'avancement sous forme d'une courte liste à cocher : la machine, l'atelier, le stockage, la suite.
- **Un seul secret se colle dans la conversation : le jeton d'accès.** Les clés d'API se collent dans Mon compte, sur l'atelier.

## Étape 1 : Node.js

```bash
node --version 2>/dev/null
```

Une version 18 ou plus : c'est bon. Sinon, installe-le comme le fait `/start-hyperbd` (winget sur Windows, Homebrew sur macOS), puis vérifie à nouveau.

## Étape 2 : ffmpeg

HyperMovie a besoin de ffmpeg pour regarder les prises et mesurer les sons. Vérifie :

```bash
ffmpeg -version 2>/dev/null | head -1
```

S'il manque, **demande l'accord** avant d'installer quoi que ce soit, en disant à quoi il sert. Avec l'accord :

- Windows : `winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements`
- macOS : `brew install ffmpeg`
- Linux : le gestionnaire de paquets du système (`sudo apt install ffmpeg`)

Sans accord, continue : l'import d'un montage marche quand même, il saura juste moins de choses sur les sons.

## Étape 3 : l'atelier

Invoque `video-connect`. Si HyperBD est déjà relié sur cette machine, son accès est repris sans rien demander.

## Étape 4 : le stockage et les clés

Les fichiers d'un film (prises, images, sons) se rangent sur le stockage Cloudflare R2 de la personne. Si la réponse de l'étape 3 dit que R2 manque, explique-le en une phrase et renvoie vers **Mon compte** de l'atelier. Dis aussi, en une ligne, ce que ses autres clés ouvrent : OpenAI pour les plans-clés, ElevenLabs pour les voix, BytePlus (Seedance) ou fal (MiniMax) pour animer.

## Étape 5 : la suite

Dis ce qu'on peut faire aujourd'hui :

- `/new-video` : créer un film, une série ou un teaser ;
- `/video-voix` : le casting vocal des personnages ;
- `/video-animatique` : découper une séquence, faire dire ses répliques, dessiner ses plans-clés ;
- `/video-plans` : animer les plans depuis leur plan-clé ;
- `/video-importer` : importer un montage fait ailleurs et le rejouer dans l'atelier ;
- `/video-status` : faire le point sur un projet.

Le montage fin, la projection et la sortie (le master, le 9:16) arrivent aux jalons suivants.

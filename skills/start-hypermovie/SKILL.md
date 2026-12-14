---
name: start-hypermovie
description: "Prépare tout, une seule fois, pour travailler avec HyperMovie : installe Node.js s'il manque, propose d'installer ffmpeg (il mesure les prises et les sons), relie Claude Code à l'atelier vidéo (en reprenant l'accès d'HyperBD s'il existe), puis vérifie le stockage. Utiliser quand la personne dit « /start-hypermovie », « installe HyperMovie », « prépare tout pour la vidéo », ou juste après avoir installé le plugin."
compatibility: "Agent Skills standard (Claude Code ou Codex). Installe Node.js s'il manque, et ffmpeg avec l'accord de la personne."
---

# Démarrer : la machine, l'atelier, le stockage

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne.
- Montre l'avancement sous forme d'une courte liste à cocher : la machine, l'atelier, le stockage, la suite.
- **Par le connecteur, aucun secret ne passe par la conversation.** Sans lui, un seul s'y colle : le jeton d'accès. Les clés d'API se collent dans Mon compte, sur l'atelier.

## Étape 1 : Node.js

```bash
node --version 2>/dev/null
```

Une version 18 ou plus : c'est bon. Sinon, suis `${CLAUDE_SKILL_DIR}/NODE.md`, posé à côté de cette skill : Node.js s'installe d'office, **sans demander l'accord**, en disant à la personne en une phrase ce qui se passe. Il couvre Windows, macOS et Linux, et le poste d'entreprise qui refuse l'installation. Puis reprends ici.

## Étape 2 : ffmpeg

HyperMovie a besoin de ffmpeg pour regarder les prises (les rushes), mesurer les sons et tirer un film sur la machine. Vérifie :

```bash
ffmpeg -version 2>/dev/null | head -1
```

S'il manque, **demande l'accord** avant d'installer quoi que ce soit, en disant à quoi il sert. Avec l'accord :

- Windows : `winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements`
- macOS : `brew install ffmpeg`
- Linux : le gestionnaire de paquets du système (`sudo apt install ffmpeg`)

Sans accord, continue : tout ce qui se fait dans l'atelier marche quand même ; Claude regardera moins bien les prises, et le master se tirera dans l'atelier.

## Étape 3 : l'atelier

HyperMovie déclare le connecteur **studio-entremondes**, le même qu'HyperBD. Appelle son outil `moi`.

- **Il répond avec un compte** : l'accès existe. Dis à qui il appartient, vérifie ses droits (`token.scopes`) comme à l'étape 3 de `video-connect`, et passe à l'étape 4.
- **Le connecteur demande une connexion, ou ses outils ne sont pas là** : suis l'étape 0 de la skill `video-connect` (la connexion par le compte, sans rien copier) ; si la personne préfère une clé d'API, ses étapes 0 bis à 3 (l'accès d'HyperBD repris s'il existe, sinon un jeton).

Par le connecteur, le script de l'atelier travaille avec le jeton de session de l'outil `jeton_session`, passé en tête de chaque commande (`STUDIO_SESSION=<jeton> node …`), jamais écrit dans un fichier ni montré ; périmé, redemande-le.

## Étape 4 : le stockage et les clés

Les fichiers d'un film (prises, images, sons) se rangent sur le stockage Cloudflare R2 de la personne. Si la réponse de l'étape 3 dit que R2 manque, explique-le en une phrase et renvoie vers **Mon compte** de l'atelier. Dis aussi, en une ligne par clé, ce que les autres ouvrent : **OpenAI** pour les plans-clés et les traductions, **ElevenLabs** pour les voix, les bruits et la musique, **BytePlus** pour Seedance 2.5 (l'animation par défaut, la retouche, le prolongement), **fal** pour MiniMax (le secours), Kling (refaire les lèvres d'un doublage) et Topaz (agrandir les prises du master). Aucune n'est payée par l'atelier : chacun paie avec les siennes, et rien ne part sans un devis et un oui.

## Étape 5 : la suite

Propose d'abord l'accompagnement : « Veux-tu que je t'accompagne pour ton
premier film ? Je te dirai quoi faire ici, et quoi aller voir dans
l'atelier. » Oui : `/tuto-hypermovie --activer`.

Puis, en quelques lignes, le chemin d'un film :

- **la fondation** : `/new-video` (film, série ou teaser), `/video-brief` ;
- **le récit** : `/video-univers`, `/video-personnages`, `/video-scenario`, ou `/video-adapter` (un album de BD de l'univers) ;
- **le style** : `/video-da` (le mouvement), `/video-design` (les personnages et les décors, leurs tests de mouvement) ;
- **les voix et le découpage** : `/video-voix`, `/video-decoupage` ;
- **l'animatique** : `/video-animatique` (le film entier en images fixes, avant le premier centime d'animation) ;
- **les plans, le son, le montage** : `/video-plans`, `/video-son`, `/video-montage` ;
- **la sortie** : `/video-audit`, `/video-master`, `/video-doublage` ;
- **le pilotage** : `/video-production` (tout, de bout en bout), `/video-status`, `/update-hypermovie`.

Un montage fait ailleurs s'importe avec `/video-importer`.

# /start-hypermovie

Prépare tout, une seule fois, pour travailler avec HyperMovie : ton ordinateur (Node.js et ffmpeg), le lien entre Claude Code et l'atelier vidéo, puis le stockage et tes clés.

## Quand l'utiliser

Juste après avoir installé le plugin, avant ton premier film. Tu peux aussi dire « installe HyperMovie » ou « prépare tout pour la vidéo ».

HyperMovie déclare le connecteur « studio-entremondes », le même qu'HyperBD : tu le connectes une fois avec ton compte, sans jeton à créer ni à coller.

## Comment ça se passe

Claude montre l'avancement sous la forme d'une courte liste à cocher : la machine, l'atelier, le stockage, la suite.

1. **Node.js** : Claude vérifie que Node.js est sur ton ordinateur, en version 18 ou plus. S'il manque, il l'installe d'office, sans te demander ton accord, et te dit ce qu'il fait (par winget sur Windows, par Homebrew ou l'installateur officiel sur macOS) ; sur Linux, il te donne la commande à lancer toi-même, puisqu'elle demande ton mot de passe. Si ton ordinateur refuse l'installation (un poste d'entreprise, par exemple), Claude n'insiste pas et te donne le message à envoyer à ton service informatique.

2. **ffmpeg** : HyperMovie s'en sert pour regarder les prises (les rushes), mesurer les sons et tirer un film sur ton ordinateur. S'il manque, Claude te dit à quoi il sert et te demande ton accord avant d'installer quoi que ce soit. Avec ton accord, il l'installe par winget sur Windows, par Homebrew sur macOS, ou par le gestionnaire de paquets de ton système sur Linux.

   Sans accord, on continue : tout ce qui se fait dans l'atelier marche quand même. Claude regardera seulement moins bien les prises, et le master se tirera dans l'atelier.

3. **L'atelier** : Claude relie Claude à ton atelier, comme le fait `/video-connect`. Par le connecteur « studio-entremondes » : s'il n'est pas encore branché, Claude te dit comment le connecter une fois (dans Claude Code, `/mcp` ; dans l'application Claude, les connecteurs), tu te connectes avec ton compte, tu laisses les trois droits cochés (Lire, Écrire, Générer) et tu autorises. Si tu préfères une clé d'API : l'accès d'HyperBD est repris s'il existe sur cet ordinateur, sinon tu crées un jeton dans l'atelier, onglet « Connecter Claude », et tu le colles dans la conversation, où il reste dans l'historique, d'où l'intérêt d'un jeton créé exprès pour Claude Code.

4. **Le stockage et les clés** : les fichiers d'un film (prises, images, sons) se rangent sur ton stockage Cloudflare R2. S'il manque, Claude te l'explique en une phrase et te renvoie vers « Mon compte », dans l'atelier. Il te dit aussi, en une ligne par clé, ce que les autres ouvrent :
   - **OpenAI** : les plans-clés et les traductions ;
   - **ElevenLabs** : les voix, les bruits et la musique ;
   - **BytePlus** : Seedance 2.5, l'animation par défaut, avec la retouche et le prolongement d'une prise ;
   - **fal** : MiniMax (l'animation de secours), Kling (refaire les lèvres d'un doublage) et Topaz (agrandir les prises du master).

   Les clés se collent dans « Mon compte », jamais dans la conversation. Aucune n'est payée par l'atelier : chacun paie avec les siennes, et rien ne part sans un devis et ton oui.

5. **La suite** : Claude te propose de t'accompagner pour ton premier film, en te disant quoi faire dans Claude Code et quoi aller voir dans l'atelier. Si tu dis oui, le mode tuto s'active (c'est `/tuto-hypermovie`). Puis il te montre en quelques lignes le chemin d'un film :
   - la fondation : `/new-video` (film, série ou teaser), `/video-brief` ;
   - le récit : `/video-univers`, `/video-personnages`, `/video-scenario`, ou `/video-adapter` pour partir d'un album de BD de l'univers ;
   - le style : `/video-da` (le mouvement), `/video-design` (les personnages et les décors, leurs tests de mouvement) ;
   - les voix et le découpage : `/video-voix`, `/video-decoupage` ;
   - l'animatique : `/video-animatique`, le film entier en images fixes, avant le premier centime d'animation ;
   - les plans, le son, le montage : `/video-plans`, `/video-son`, `/video-montage` ;
   - la sortie : `/video-audit`, `/video-master`, `/video-doublage` ;
   - le pilotage : `/video-production` (tout, de bout en bout), `/video-status`, `/update-hypermovie`.

   Un montage fait ailleurs s'importe avec `/video-importer`.

## Ce que ça crée pour vous

- Node.js sur ton ordinateur, s'il manquait
- ffmpeg sur ton ordinateur, s'il manquait et que tu as dit oui
- L'accès à l'atelier : par le connecteur, un accès accordé par ton compte, sans rien d'enregistré sur ton ordinateur ; par un jeton, celui d'HyperBD repris, ou un nouveau jeton enregistré dans ton dossier personnel
- Un point clair sur ton stockage et sur tes clés
- Le mode tuto activé, si tu l'as demandé

Ce qui n'est pas fait :

- Aucune clé n'est saisie par Claude : c'est toi qui les colles dans « Mon compte »
- Aucun projet n'est créé : pour commencer un film, c'est `/new-video`

## Prérequis

- Le plugin HyperMovie installé
- Un compte sur l'atelier : l'accès de Claude et les clés se règlent dans son « Mon compte »
- Pour produire : un stockage Cloudflare R2, et les clés des services dont tu as besoin, chacune payée sur ton propre compte

Node.js et ffmpeg ne sont pas à installer avant : la commande s'en charge s'ils manquent.

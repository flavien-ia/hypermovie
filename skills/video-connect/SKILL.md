---
name: video-connect
description: Relie Claude Code à l'atelier vidéo du Studio Entremondes (app.studio-entremondes.fr) : reprend l'accès d'HyperBD s'il existe, sinon enregistre un jeton d'API et le vérifie. Utiliser quand la personne dit « /video-connect », « relie mon compte », « connecte-toi à l'atelier », ou quand une autre commande HyperMovie constate qu'aucun accès n'est enregistré.
argument-hint: "[--url <adresse de l'atelier>]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js."
---

# Relier l'atelier

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle un langage simple et concret. N'expose jamais de nom de script ni de chemin interne.
- **Le jeton d'accès est le seul secret qui se colle dans la conversation.** Les clés d'API se collent dans Mon compte, sur l'atelier, jamais ici.

## Étape 0 : y a-t-il déjà un accès ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

Un seul jeton sert aux deux harnais : si HyperBD est déjà relié, son accès est repris tel quel.

- **Ça répond avec un compte** : affiche à qui il appartient, puis propose de garder tel quel ou de relier un autre compte. Si la personne garde, tu as fini.
- **Ça répond une erreur** : continue à l'étape 1.

## Étape 1 : obtenir un jeton

Dis-lui :

> Pour que je puisse travailler dans l'atelier, il me faut un jeton d'accès.
>
> 1. Ouvre **https://app.studio-entremondes.fr/compte**
> 2. Dans **Jetons d'API**, crée un jeton (nomme-le par exemple « Claude Code »)
> 3. Copie-le et colle-le ici : il ne sera plus affiché ensuite

Attends le jeton. Il commence par `sek_`.

## Étape 2 : enregistrer et vérifier

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" connect --url "<adresse>" --token "<jeton>"
```

L'adresse par défaut est `https://app.studio-entremondes.fr`. Le jeton est vérifié **avant** d'être enregistré. En cas de refus, le plus souvent le jeton a été tronqué à la copie : propose de recommencer.

## Étape 3 : les clés

Pour le jalon actuel de l'atelier vidéo (importer et rejouer un montage), une seule clé compte : **Cloudflare R2**, où se rangent les fichiers. Si la réponse dit qu'elle manque, dis-le en une phrase et renvoie vers Mon compte. Les clés de voix et de vidéo viendront avec la fabrication dans l'atelier.

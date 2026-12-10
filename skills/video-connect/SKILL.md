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

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : y a-t-il déjà un accès ?

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" me
```

Un seul jeton sert aux deux harnais : si HyperBD est déjà relié, son accès est repris tel quel.

- **Ça répond avec un compte** : affiche à qui il appartient et sur quel atelier (`atelier`). Si l'adresse n'est pas `https://app.studio-entremondes.fr` (un atelier local d'essai, par exemple), dis-le et propose de relier l'atelier en ligne. Sinon, propose de garder tel quel ou de relier un autre compte. Si la personne garde, tu as fini.
- **Ça répond une erreur** : continue à l'étape 1. Un « fetch failed » veut dire que l'adresse enregistrée ne répond pas (souvent un atelier local éteint, repris de l'accès d'HyperBD) : relier l'atelier en ligne règle la question pour HyperMovie, sans toucher à l'accès d'HyperBD.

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

La réponse dit quelles clés sont en place (`cles`), jamais leur valeur. Dis en une ligne ce qu'elles ouvrent :

- **Cloudflare R2** (`r2`) : le stockage, où se rangent images, prises et voix. Indispensable.
- **OpenAI** (`openai`) : les plans-clés, et la traduction des répliques.
- **ElevenLabs** (`elevenlabs`) : les voix des personnages, les répliques, les bruits, les ambiances et la musique.
- **BytePlus** (`byteplus`) : l'animation par Seedance 2.5, le modèle par défaut (et la retouche, le prolongement, la définitive).
- **fal** (`fal`) : l'animation par MiniMax H3 Max, le secours ; les lèvres d'un doublage (Kling) et l'agrandissement (Topaz).

Ce qui manque se colle dans **Mon compte** de l'atelier (onglet HyperMovie pour les trois dernières), jamais dans la conversation.

---
name: video-adapter
description: Adapte un album de bande dessinée de l'univers en film, scène par scène, dans l'atelier du Studio Entremondes - chaque scène de l'album devient une scène de la Toile et une séquence, chaque case un plan (l'image de la case en plan-clé provisoire), chaque réplique du lettrage une réplique à dire, rendue à son personnage. Rien ne se génère. Puis fait juger l'adaptation et propose ce que le film doit montrer là où l'album taisait. Utiliser quand la personne dit « /video-adapter », « adapte l'album », « fais le film de la BD ».
argument-hint: "[projet film] [album]"
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js et un accès à l'atelier (/video-connect)."
---

# Adapter un album

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- Parle de scènes, de cases et de plans ; jamais d'identifiants.
- L'adaptation ne coûte rien : dis-le, c'est un argument pour commencer par là.

C'est la création arborescente outillée : une œuvre-univers, plusieurs
œuvres-objets. Le film et l'album partagent l'univers (personnages, décors,
styles, voix).

## Rules of use

- **The source of truth.** For each piece of data, say which tool holds the reference and read it there, never in a copy and never from memory. When that tool cannot be reached, say so and stop instead of answering from elsewhere.
- **A result with its proof.** Announce a result with what proves it: where it was read, when, and the figure or the line itself. Never say that something is done or checked without it.

## Étape 0 : le film, l'album

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" albums <projet>
```

Un album n'est adaptable que s'il partage l'univers du film. Sinon : créer le
film sur l'univers de l'album (`/new-video` avec son univers).

## Étape 1 : choisir les scènes

La liste donne chaque scène, son nombre de planches, et celles déjà adaptées.
Propose de tout adapter (les scènes sans planche donnent une séquence vide :
on peut les passer), ou les scènes choisies.

```bash
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" adapt <projet> --album <albumId> --scene <sceneId>
node "${CLAUDE_SKILL_DIR}/../../scripts/studio.mjs" adapt <projet> --album <albumId> --all
```

Chaque scène adaptée rend son nombre de plans, d'images et de répliques. Les
plans-clés sont les cases de l'album, posées au format de l'écran sur un fond
tiré d'elles-mêmes : provisoires, à redessiner au format du film
(`/video-animatique`). Une case sans géométrie sur son gabarit est recadrée à
peu près : vérifie-les.

## Étape 2 : relire, puis traduire

Ce qu'une BD dit par ellipse, un film doit le montrer dans la durée. Pour
chaque séquence adaptée :

- relis le découpage (`studio.mjs sequence <id>`) : une case pleine page
  devient un plan qui dure, une suite de petites cases un enchaînement rapide ;
- repère les **ellipses** (un déplacement, un geste, un temps entre deux
  cases) et propose les plans qui les montrent ;
- les encarts et cartouches sont devenus des voix off (« Récitant ») : garde
  ceux qui servent, ou fais-les porter par le son ;
- vérifie que chaque réplique a son personnage, et déclare sa bouche (à
  l'image, hors champ, en voix off).

Fais juger par `_juge` avec la grille `adaptation`, puis `decoupage`.

La suite : `/video-voix` (les voix des personnages), `/video-animatique`.

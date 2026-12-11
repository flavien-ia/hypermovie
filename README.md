# HyperMovie

Le harnais vidéo du Studio Entremondes : faire un film, une série ou un teaser avec Claude Code, main dans la main avec l'atelier vidéo (app.studio-entremondes.fr).

**Version 0.5.0.** Toute la chaîne, du brief au master doublé.

HyperMovie est le pendant d'HyperBD, en plugin séparé : chacun s'installe seul. Un seul connecteur sert aux deux, « studio-entremondes » : vous le connectez une fois avec votre compte de l'atelier, sans jeton à copier (un jeton d'accès reste possible, et celui d'HyperBD est alors repris s'il existe). Ils partagent un cœur, écrit une fois et embarqué par chacun (`socle.json`) : le client de l'atelier, les juges et leur format, la méthode d'écriture, la mise à jour vérifiée.

## S'installer

1. Télécharger l'archive depuis la page de documentation de l'atelier (`/documentation/hypermovie`), et la déposer dans Claude Desktop (Personnaliser, Plugins, Téléverser).
2. Taper `/start-hypermovie` dans Claude Code : Node.js, ffmpeg (avec votre accord), la connexion à l'atelier, le tour des clés.
3. Taper `/tuto-hypermovie --activer` pour être accompagné pas à pas jusqu'au premier montage figé, en miroir du Guide de l'atelier.

## Les commandes

| Temps | Commandes | Ce qui s'y passe |
|---|---|---|
| Fondation | `/start-hypermovie`, `/video-connect`, `/new-video`, `/video-brief` | la machine, la connexion à l'atelier, les clés ; le projet (film, série ou teaser, format, cadence, durée) ; le brief et son devis |
| Récit | `/video-univers`, `/video-personnages`, `/video-scenario`, `/video-adapter` | la Toile avec des durées ; la bible, les arcs et les épisodes d'une série ; ou l'adaptation d'un album de l'univers |
| Direction artistique | `/video-da`, `/video-design` | le style du mouvement sur une scène étalon, le banc des modèles, le cadre d'animation ; les personnages et les décors, leurs tests de mouvement |
| Voix et découpage | `/video-voix`, `/video-decoupage` | la bible de voix et le casting vocal ; le découpage technique et les dialogues, plan par plan |
| Animatique | `/video-animatique` | les plans-clés, les voix, le calage : le film entier en images fixes |
| Plans | `/video-plans` | animer, regarder les rushes, retoucher, prolonger, valider, sous budget |
| Son | `/video-son` | les lèvres, les bruits, les ambiances, la musique, les niveaux |
| Montage | `/video-montage` | les coupes, le rythme, les cartons, les génériques, le précédemment |
| Relecture et sortie | `/video-audit`, `/video-master`, `/video-doublage` | la continuité, les périmés, le montage figé, les liens de visionnage, l'agrandissement, le master, les langues |
| Pilotage | `/video-production`, `/video-status`, `/tuto-hypermovie`, `/update-hypermovie` | de bout en bout sous un plafond, avec quatre signatures ; l'état ; le tuto ; la mise à jour |

Un montage fait ailleurs s'importe avec `/video-importer`. Les helpers internes : `_juge` (les grilles, en aveugle), `_toile` (écrire sur la Toile), `_rushes` (regarder une prise), `_oreille` (mesurer un son).

## Les clés

Elles se collent dans Mon compte de l'atelier, jamais dans la conversation : Cloudflare R2 (le stockage), OpenAI (les plans-clés, les traductions), ElevenLabs (les voix, les bruits, la musique), BytePlus (Seedance 2.5, l'animation par défaut, la retouche, le prolongement) et fal (MiniMax en secours, Kling pour les lèvres d'un doublage, Topaz pour l'agrandissement). Chacun paie avec les siennes ; le stockage reste celui du propriétaire du projet. Rien de payant ne part sans un devis et un oui.

## Les scripts

| Script | Rôle |
|---|---|
| `scripts/studio.mjs` | le client de l'atelier : du JSON, toujours, y compris pour dire non |
| `scripts/video-lint.mjs` | le contrôle mécanique d'un film (durées, cadence de parole, sous-titres) |
| `scripts/rushes.mjs` | regarder une prise : mesures, planche-contact, raccords |
| `scripts/oreille.mjs` | mesurer un son : sonie, crête, silences, débit |
| `scripts/conformer.mjs` | tirer un film avec ffmpeg (mixage à -14 LUFS, LUT, sous-titres), ou la voix calée d'un plan |
| `scripts/verifier.mjs` | la vérification statique du plugin, socle compris |
| `scripts/empaqueter.mjs` | l'archive à téléverser |
| `scripts/update/update-hypermovie.mjs` | la mise à jour vérifiée (empreinte SHA-256) |
| `scripts/plugin-place.mjs` | où vit le plugin, donc ce qu'une mise à jour peut promettre |
| `scripts/update/recette-place.mjs` | la recette de cette promesse, lancée par le vérificateur |

## Le manifeste de montage

Format `hypermovie-montage/1`, un fichier `*.hypermovie.json` posé dans le dossier de ses fichiers, qu'il désigne par leur chemin relatif :

```json
{
  "format": "hypermovie-montage/1",
  "titre": "Teaser HELO 2",
  "imagesParSeconde": 24,
  "largeur": 1920,
  "hauteur": 1080,
  "plans": [
    { "nom": "Crane devant la foule", "dureeImages": 48,
      "source": { "type": "video", "fichier": "animation/T06.mp4", "entreeS": 1 },
      "vignette": "plan-clé/T06.png" },
    { "nom": "Le Sceau sur un front", "dureeImages": 12,
      "source": { "type": "image", "fichier": "plan-clé/T08.png",
                  "mouvement": { "zoom": 0.12, "foyer": [0.5, 0.5] } } },
    { "nom": "Noir", "dureeImages": 36, "source": { "type": "noir" },
      "fondus": { "entree": { "couleur": "noir", "dureeS": 0.6 } } }
  ],
  "sons": [
    { "piste": "musique", "nom": "La montée", "fichier": "son/musique A.mp3",
      "debutS": 0, "effets": [{ "type": "passe-bas", "frequence": 1200, "aPartirDeS": 23.75 }] }
  ],
  "master": { "gainDb": -1.22, "fonduSortie": { "debutS": 44.2, "dureeS": 0.8 } }
}
```

- Un plan : sa durée **en images**, sa source (une prise et son point d'entrée, une image fixe et son mouvement, ou du noir), une vignette facultative, des fondus au noir ou au blanc.
- Une image fixe en mouvement : la caméra avance de `zoom` sur toute la durée du plan, vers le `foyer` (fractions de l'image) ; un foyer en haut garde les têtes dans le cadre.
- Un son : sa piste (`musique`, `bruits`, `voix`, `ambiance`), l'instant où il entre, le point d'entrée dans le fichier, sa durée (facultative), ses effets (`volume`, `rampe`, `fondu-entree`, `fondu-sortie`, `passe-bas`), dont les instants se comptent depuis l'entrée du son.
- Le master : le gain du mixage entier et son fondu de sortie.

Le schéma de référence est celui de l'atelier (`src/lib/video-montage.ts` d'app-studio-entremondes) : l'import est refusé s'il ne le suit pas.

## Sécurité

Ce que le plugin touche, ce qu'il ne fait jamais, et comment vérifier qu'une
archive est bien celle qui a été publiée : [SECURITY.md](SECURITY.md). Les
versions sont dans [CHANGELOG.md](CHANGELOG.md).

Un garde-fou regarde chaque commande et chaque écriture de fichier de Claude
avant qu'elle parte. Il ne pose une question que devant trois gestes : retirer
un épisode, une séquence ou un plan, envoyer le jeton à une autre adresse que
l'atelier officiel, toucher à la main au fichier d'accès à l'atelier. Tout le
reste passe sans rien demander. Ces interdits, et les outils que le plugin
touche avec le droit qu'il se donne sur chacun, sont écrits dans
[MANIFEST.md](MANIFEST.md).

## Avant chaque version

```bash
node scripts/verifier.mjs
node scripts/empaqueter.mjs
```

Le vérificateur contrôle les manifestes, les skills, les commandes citées, la typographie, l'aide du client, les juges, et le socle partagé avec HyperBD quand son dépôt est à côté. La sécurité du plugin est décrite dans `SECURITY.md`.

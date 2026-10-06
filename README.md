# HyperMovie

Le harnais vidéo du Studio Entremondes : faire un film, une série ou un teaser avec Claude Code, main dans la main avec l'atelier vidéo (app.studio-entremondes.fr).

HyperMovie est le pendant d'HyperBD, en plugin séparé : chacun s'installe seul. Un seul jeton d'accès sert aux deux (celui d'HyperBD est repris s'il existe).

## Où on en est : le jalon M2, la table de montage complète

L'atelier ouvre les projets film, série et teaser. Dans la vue Séquence, la bande se monte à la main (ajouter un plan, le tirer, régler sa durée, couper, dupliquer, annuler) et chaque plan monte une échelle : **écrit** (sa place, sa durée, son découpage), **plan-clé** (une image dessinée avec les personnages et les décors de l'univers, comme une case de BD), **animé** (une prise faite depuis ce plan-clé), **son** (ses répliques, dites par la voix de leur personnage et posées sur la piste Voix). La séquence est donc toujours une animatique, qui se change en film plan par plan. Les voix appartiennent aux personnages, dans l'univers ; un montage fait ailleurs s'importe toujours depuis son manifeste.

| Commande | Ce qu'elle fait |
|---|---|
| `/start-hypermovie` | la machine (Node, ffmpeg), l'atelier, le stockage et les clés |
| `/video-connect` | relier un compte de l'atelier |
| `/new-video` | créer un film, une série ou un teaser |
| `/video-voix` | le casting vocal des personnages, et le lexique de prononciation |
| `/video-animatique` | découper une séquence, faire dire ses répliques, dessiner ses plans-clés |
| `/video-plans` | animer les plans depuis leur plan-clé, regarder, valider |
| `/video-importer` | importer un montage et ses fichiers |
| `/video-status` | faire le point sur un projet vidéo |

Les clés se collent dans Mon compte de l'atelier, jamais dans la conversation : Cloudflare R2 (le stockage), OpenAI (les plans-clés), ElevenLabs (les voix), BytePlus (Seedance 2.5, l'animation par défaut) ou fal (MiniMax H3 Max, le secours). Chacun paie avec les siennes ; le stockage reste celui du propriétaire du projet.

Les jalons suivants (montage figé, projection et sortie ; série et langues) sont décrits dans le plan HyperMovie.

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

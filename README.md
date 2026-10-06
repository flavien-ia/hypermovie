# HyperMovie

Le harnais vidéo du Studio Entremondes : faire un film, une série ou un teaser avec Claude Code, main dans la main avec l'atelier vidéo (app.studio-entremondes.fr).

HyperMovie est le pendant d'HyperBD, en plugin séparé : chacun s'installe seul. Un seul jeton d'accès sert aux deux (celui d'HyperBD est repris s'il existe).

## Où on en est : le jalon M1, la table de montage

L'atelier ouvre les projets film, série et teaser. Une séquence s'y importe depuis un manifeste de montage, et la vue Séquence la rejoue dans le navigateur sans rien rendre : les prises, les images fixes en mouvement, les fondus, les sons et leurs effets.

| Commande | Ce qu'elle fait |
|---|---|
| `/start-hypermovie` | la machine (Node, ffmpeg), l'atelier, le stockage |
| `/video-connect` | relier un compte de l'atelier |
| `/new-video` | créer un film, une série ou un teaser |
| `/video-importer` | importer un montage et ses fichiers |
| `/video-status` | faire le point sur un projet vidéo |

Les jalons suivants (les voix dans l'univers et le mode Son ; fabriquer dans l'atelier ; montage, projection et sortie ; série et langues) sont décrits dans le plan HyperMovie.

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

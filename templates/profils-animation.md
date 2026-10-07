# Les profils d'animation

> Lu par `/video-da` pour proposer des pistes de mouvement, et par le juge
> `animation`. Chaque profil porte une **note de robustesse** : ce qu'il
> pardonne aux modèles vidéo, et ce qu'il leur demande. La direction
> artistique est une décision d'ingénierie : on choisit le style qui absorbe
> les limites des modèles.

| Profil | Ce que c'est | Robustesse | Ce qu'il pardonne | Ce qui le casse |
|---|---|---|---|---|
| **Animation limitée** | peu d'images qui bougent, des poses tenues, des mouvements de caméra sur l'image (l'esthétique de l'anime de télévision) | ★★★★★ | les mains, les foules, les visages (ils bougent peu) | rien ne bouge vraiment : il faut une mise en scène forte |
| **BD animée** | le dessin de l'album, la matière de la planche, quelques éléments qui vivent (la pluie, un regard, un tissu) | ★★★★☆ | la dérive du trait (l'image bouge peu) | les grands déplacements, les gestes amples |
| **2D fluide** | l'animation traditionnelle, tout bouge | ★★☆☆☆ | rien : chaque image se voit | les mains, la dérive du visage dès 3 ou 4 s |
| **3D stylisée** | volumes, lumière, matière d'un film d'animation en images de synthèse | ★★★☆☆ | la cohérence des volumes | les contacts (mains, objets), les cheveux |
| **Volume** | la pâte à modeler, les marionnettes, l'image par image | ★★★☆☆ | les petites incohérences (elles font partie du style) | les mouvements trop fluides (on perd la matière) |
| **Prise de vue réelle** | l'image photographique | ★★☆☆☆ | rien | les visages réalistes (refusés par certains fournisseurs), les mains, la physique |

## Ce que le banc d'essai a appris (octobre 2026, sur HELO)

- Seedance 2.5 tient le mieux le style et les visages ; MiniMax H3 Max dérive
  après 3 ou 4 secondes.
- Un plan court (4 à 6 secondes) tient mieux qu'un plan long ; au-delà de 8,
  tout se dégrade.
- Un style dessiné absorbe les défauts ; un style réaliste les expose (et
  BytePlus refuse les visages trop réalistes).
- Pas de musique du modèle : la voix seule se garde, la musique et les
  ambiances se posent au montage.

## Le cadre d'animation

Un profil se précise dans le **cadre d'animation** du style (dans l'univers) :
comment ça bouge, ce qu'on ne veut jamais voir (« pas de zoom avant lent, pas
de ralenti, pas de lumière qui pulse »). Il part avec chaque prise.

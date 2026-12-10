# /video-master

Sort le film : fige un montage en version (V1, V2...), le montre à des relecteurs par des liens de visionnage, lit leurs retours, agrandit les prises retenues sur devis, tire le master avec ses sous-titres et le pose sur le montage, puis propose d'alléger le stockage.

## Quand l'utiliser

Quand le montage est relu et que tu veux le figer, le montrer ou le sortir. Tu peux aussi le demander avec tes mots : « fige le montage », « envoie le film à... », « tire le master », « passe en 4K ».

Figer, créer un lien et tirer le master ne coûtent rien ; l'agrandissement se paie, sur devis, puis sur ton oui.

Ce que tu peux préciser en la lançant :

- **Le projet** : le film concerné.
- **L'épisode** (`--episode`) : sur une série, l'épisode à sortir.
- **Le montage** (`--montage`) : la version figée concernée. Claude liste les montages figés du film pour la retrouver.

## Comment ça se passe

1. **Figer** : avant, Claude lit le bilan du film, et le contrôle se fait par `/video-audit`. Puis il fige le montage, avec un nom (par exemple « Premier montage complet ») et une note sur ce qui a changé. Un montage figé ne bouge plus ; ses prises, son master et son étalonnage sont protégés de la purge tant qu'il existe. Au moment du gel, Claude te propose d'alléger le stockage : avec ton accord, les prises ni retenues ni aimées vont à la corbeille pour 30 jours, et leur recette reste.
2. **Montrer** : un lien de visionnage par destinataire (par exemple « Le producteur »), sur une version figée, avec si tu le veux une langue et un mot de passe. Un lien part vers une vraie personne : Claude le crée sur ton accord (pour qui, quelle version, quelle langue, quel mot de passe), et c'est toi qui l'envoies. Le relecteur regarde sans compte et pose ses retours à un instant du film ; il ne voit que les siens. Claude lit ces retours, et marque traités ceux qui le sont.
3. **L'agrandissement sur devis** : les prises sortent en 720p ou en 1080p. Pour un master en 4K, seules les prises retenues s'agrandissent, chez Topaz (par fal) : 0,02 $ la seconde jusqu'au 1080p, 0,08 $ au-delà. Trois modèles : Gaia CG pour le dessin et l'animation, Proteus polyvalent, Gaia 2 à moitié prix. Claude chiffre le total (la durée des prises retenues multipliée par le prix) et attend ton oui. La prise agrandie remplace l'originale là où un plan la jouait ; l'originale reste sa doublure de lecture. L'étape « Agrandissement » du master, dans l'Aperçu de l'atelier, fait la même chose d'un geste.
4. **Tirer le master**, de deux façons :
   - dans l'atelier (Aperçu, Master) : l'étalonnage, la conformation, le contrôle avant diffusion, le mixage à -14 LUFS, le fichier final, posé sur le montage ;
   - sur ton ordinateur, avec ffmpeg : Claude assemble le film avec ses sous-titres (dans une langue choisie, jusqu'au 2160p), mesure le son visé à -14 LUFS, puis pose le fichier sur le montage avec ses mesures. Le rapport de cet assemblage dit quels cartons et plans calculés n'ont été qu'approchés (ici, leur image ou du noir) : pour un master fidèle aux cartons, tire-le dans l'atelier.

   L'étalonnage peut venir d'une LUT (un fichier `.cube`) : Claude la pose sur le film, ou la retire, et les deux tirages l'appliquent. Un montage n'a qu'un master, sans langue : un master doublé posé sur le même montage prend la place de celui d'origine (l'ancien fichier reste gardé avec le montage). Claude te le dit avant ; sinon, le master doublé reste un fichier à part.
5. **Les sous-titres** : Claude sort les sous-titres du film dans la langue demandée, en fichier.

La suite : `/video-doublage`, pour d'autres langues.

## Ce que ça crée pour vous

- Un montage figé, versionné, protégé de la purge avec ses prises, son master et son étalonnage
- Des liens de visionnage, un par destinataire, créés sur ton accord et prêts à envoyer
- Les retours des relecteurs, lus et marqués traités au fil de l'eau
- Les prises retenues agrandies, si tu as accepté le devis
- Le master, posé sur le montage (un seul par montage)
- Si tu en donnes une, la LUT d'étalonnage du film
- Le fichier de sous-titres, dans la langue demandée
- Si tu l'acceptes, un stockage allégé : les prises ni retenues ni aimées à la corbeille pour 30 jours

Ce qui n'est pas fait : aucun lien n'est envoyé à ta place, aucun agrandissement n'est lancé sans ton oui, et le stockage n'est allégé qu'avec ton accord.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js installé sur ton ordinateur ; ffmpeg pour tirer le master sur ton ordinateur
- Une clé fal dans Mon compte, pour l'agrandissement
- Un montage relu (`/video-montage`, `/video-audit`)

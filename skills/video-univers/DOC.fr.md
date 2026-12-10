# /video-univers

Pose le monde d'un film, d'une série ou d'un teaser dans l'atelier : ses personnages, ses décors et son prompt d'univers, puis ce que le film demande en plus du dessin (l'ambiance sonore des décors, la banque de plans réutilisables).

## Quand l'utiliser

Après le brief, quand tu veux construire ou compléter le monde de ton film. Tu peux aussi dire « l'univers du film », « l'ambiance de ce décor » ou « la banque de plans ».

L'univers du projet a été choisi à sa création, par `/new-video` : celui d'une œuvre existante, ou un univers neuf. Cette commande ne le change pas, elle le peuple. La manière de bouger des personnages se règle avec `/video-personnages`, le cadre d'animation du style avec `/video-da`.

L'univers est la bibliothèque partagée : un film ouvert sur l'univers d'une BD y trouve ses personnages, ses décors, ses styles. Un univers sert plusieurs œuvres, la BD aujourd'hui, le film demain, sans rien dupliquer. Si ton projet reprend l'univers d'une BD, une grande part est déjà là : cette commande y ajoute ce qui est propre au film.

Tu peux nommer le projet en la lançant.

## Comment ça se passe

Claude te parle du monde (« Eva marche vite, épaules en avant »), jamais de fiches ni d'identifiants.

1. **L'univers** : Claude vérifie qu'il a accès à ton atelier (sinon, il te dit de taper `/video-connect` et s'arrête), puis lit ce que contient l'univers du projet. Un univers neuf et vide se peuple de ses fiches : les personnages, les décors, les planches de style, les textes.
   - Chaque personnage reçoit ses traits, en mots. Ils comptent plus qu'il n'y paraît : ils sont redonnés au modèle à chaque génération. Les images de référence ne suffisent pas à tenir un personnage ; le redire en mots est ce qui le tient.
   - Un personnage ou un décor est une fiche mère (son identité, en mots) et des variantes (le concret : un costume, un âge, l'intérieur et l'extérieur d'un même lieu). Les images vivent dans les variantes ; une fiche neuve naît avec sa variante « Par défaut ». Un même lieu vu sous plusieurs angles est un seul décor à plusieurs variantes, pas plusieurs décors. Un objet récurrent (une montre, un sac) se range comme un décor.
   - Une image déjà faite (une model sheet, un décor peint) se verse dans une fiche sans rien générer.
   - La carte du monde a sa propre catégorie : où sont les lieux les uns par rapport aux autres, les trajets, les distances. Elle tient les plans d'établissement et les voyages cohérents d'un épisode à l'autre. Claude écrit d'abord son tracé en mots, te le fait valider, puis seulement vient l'image.

2. **Le prompt d'univers** : les lois du monde, ses contraintes, son positionnement, écrits comme une consigne à donner à une IA. Il se lit dans l'onglet « Prompt » de l'univers, et vaut pour toutes les œuvres de l'univers.

3. **Ce qui se règle ailleurs** : la manière de bouger d'un personnage appartient à `/video-personnages` (et son test de mouvement à `/video-design`), le cadre d'animation du style à `/video-da`. S'il en manque un, Claude te le dit et te nomme la commande ; il ne l'écrit pas ici.

4. **L'ambiance des décors** : une ambiance sonore par décor, de 5 à 30 secondes, faite pour boucler. Deux façons de la donner :
   - la faire faire : c'est un bruitage ElevenLabs, payé avec ta clé. Claude t'annonce ce qu'elle coûte et attend ton oui avant de la faire ;
   - la verser depuis un fichier, un son fait ailleurs dont tu as les droits : rien n'est généré, rien n'est payé à ElevenLabs.

   Une ambiance ne se pose pas d'elle-même sous les séquences : Claude la pose sous chaque séquence qui se passe dans ce décor, où elle tourne en boucle sur toute la durée de la séquence.

5. **Les voix** : le casting vocal est le travail de `/video-voix`, car les voix appartiennent aux personnages, dans l'univers. Si des personnages parlent et n'ont pas de voix, Claude te le rappelle.

6. **La banque de plans** : un plan mis dans la banque du film (l'établissement d'un lieu, un générique, un plan de coupe) se reprend dans toute séquence du film. Tu l'y mets dans l'atelier, par le menu du plan (« Mettre dans la banque du film »), ou Claude le fait pour toi. Claude te montre la banque et peut placer un de ses plans dans une séquence.

7. **Le jugement et la suite** : Claude fait juger l'univers par un juge qui le lit en aveugle, sur l'originalité et l'incarnation, et sur la cohérence dès qu'une bible existe. Puis il t'annonce la suite : `/video-personnages`, `/video-scenario`.

## Ce que ça crée pour vous

Dans l'univers du projet, selon ce qui manquait :

- Les fiches des personnages et des décors, avec leurs variantes et leurs traits en mots
- Les images de référence que tu as versées
- La carte du monde, son tracé en mots d'abord
- Le prompt d'univers
- Les ambiances sonores des décors, celles que tu as acceptées ou versées

Dans le film :

- Les ambiances posées sous les séquences qui se passent dans leur décor
- Les plans mis dans la banque, et ceux repris dans les séquences où tu les as voulus

Ce qui n'est pas fait :

- La manière de bouger des personnages : c'est `/video-personnages`
- Le cadre d'animation : c'est `/video-da`
- Le casting vocal : c'est `/video-voix`
- Le récit : c'est `/video-scenario`

## Prérequis

- Node.js sur ton ordinateur
- L'atelier relié à Claude Code (`/video-connect`)
- Un projet vidéo dans l'atelier
- Une clé ElevenLabs dans « Mon compte », pour faire les ambiances (pas pour en verser une depuis un fichier)

# /video-univers

Pose le monde d'un film, d'une série ou d'un teaser dans l'atelier : ses personnages, ses décors et son prompt d'univers, puis ce que le film demande en plus du dessin (la manière de bouger des personnages, le cadre d'animation du style, l'ambiance sonore des décors, la banque de plans réutilisables).

## Quand l'utiliser

Après le brief, quand tu veux construire ou compléter le monde de ton film. Tu peux aussi dire « l'univers du film », « comment ils bougent » ou « l'ambiance de ce décor ».

L'univers est la bibliothèque partagée : un film ouvert sur l'univers d'une BD y trouve ses personnages, ses décors, ses styles. Un univers sert plusieurs œuvres, la BD aujourd'hui, le film demain, sans rien dupliquer. Si ton projet reprend l'univers d'une BD, une grande part est déjà là : cette commande y ajoute ce qui est propre au film.

Tu peux nommer le projet en la lançant.

## Comment ça se passe

Claude te parle du monde (« Eva marche vite, épaules en avant »), jamais de fiches ni d'identifiants.

1. **L'univers** : Claude lit ce que contient l'univers du projet. Un univers neuf et vide se peuple de ses fiches : les personnages, les décors, les planches de style, les textes.
   - Chaque personnage reçoit ses traits, en mots. Ils comptent plus qu'il n'y paraît : ils sont redonnés au modèle à chaque génération. Les images de référence ne suffisent pas à tenir un personnage ; le redire en mots est ce qui le tient.
   - Un personnage ou un décor est une fiche mère (son identité, en mots) et des variantes (le concret : un costume, un âge, l'intérieur et l'extérieur d'un même lieu). Les images vivent dans les variantes ; une fiche neuve naît avec sa variante « Par défaut ». Un même lieu vu sous plusieurs angles est un seul décor à plusieurs variantes, pas plusieurs décors. Un objet récurrent (une montre, un sac) se range comme un décor.
   - Une image déjà faite (une model sheet, un décor peint) se verse dans une fiche sans rien générer.
   - La carte du monde a sa propre catégorie : où sont les lieux les uns par rapport aux autres, les trajets, les distances. Elle tient les plans d'établissement et les voyages cohérents d'un épisode à l'autre. Claude écrit d'abord son tracé en mots, te le fait valider, puis seulement vient l'image.

2. **Le prompt d'univers** : les lois du monde, ses contraintes, son positionnement, écrits comme une consigne à donner à une IA. Il se lit dans l'onglet « Prompt » de l'univers, et vaut pour toutes les œuvres de l'univers.

3. **La manière de bouger** : pour chaque personnage qui joue, deux ou trois phrases : sa démarche, un geste qui lui appartient, ce qu'il ne fait jamais (par exemple « Marche vite, épaules en avant ; se frotte la nuque quand elle doute ; ne court jamais. »). Elle part avec chaque prise où il figure. Pour la juger avant qu'il joue dans un plan, un test de mouvement anime une de ses images : c'est `/video-design`.

4. **Le cadre d'animation** : sur la planche de style, comment ça bouge et ce qu'on ne veut jamais voir (par exemple « Animation limitée, poses tenues ; jamais de zoom avant lent, jamais de ralenti, pas de lumière qui pulse. »). Il part avec chaque prise.

5. **L'ambiance des décors** : une ambiance sonore par décor, de 5 à 30 secondes, faite pour boucler, qui se pose sous les séquences qui s'y passent. Chaque ambiance est un bruitage ElevenLabs, payé avec ta clé : Claude t'annonce ce qu'elle coûte et attend ton oui avant de la faire.

6. **Les voix** : le casting vocal est le travail de `/video-voix`, car les voix appartiennent aux personnages, dans l'univers. Si des personnages parlent et n'ont pas de voix, Claude te le rappelle.

7. **La banque de plans** : un plan marqué réutilisable (l'établissement d'un lieu, un générique, un plan de coupe) se reprend dans toute séquence du film. Claude te montre la banque et peut placer un de ses plans dans une séquence.

8. **Le jugement et la suite** : Claude fait juger l'univers par un juge qui le lit en aveugle, sur l'originalité et l'incarnation, et sur la cohérence dès qu'une bible existe. Puis il t'annonce la suite : `/video-personnages`, `/video-scenario`.

## Ce que ça crée pour vous

Dans l'univers du projet, selon ce qui manquait :

- Les fiches des personnages et des décors, avec leurs variantes et leurs traits en mots
- Les images de référence que tu as versées
- La carte du monde, son tracé en mots d'abord
- Le prompt d'univers
- La manière de bouger de chaque personnage qui joue
- Le cadre d'animation du style
- Les ambiances sonores des décors, celles que tu as acceptées

Dans le film :

- Les plans de la banque repris dans les séquences où tu les as voulus

Ce qui n'est pas fait :

- Le casting vocal : c'est `/video-voix`
- Le récit : c'est `/video-scenario`

## Prérequis

- Node.js sur ton ordinateur
- L'atelier relié à Claude Code (`/video-connect`)
- Un projet vidéo dans l'atelier
- Une clé ElevenLabs dans « Mon compte », pour faire les ambiances

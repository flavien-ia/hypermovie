# Changelog

Chaque version a son entrée ici, écrite pour les gens qui utilisent le plugin,
pas pour ceux qui le développent.

## v0.4.0 (11 octobre 2026)

### Nouveautés
- **Le prompt d'univers** : `/video-univers` lit et écrit les lois du monde (l'onglet « Prompt » de l'univers), écrites comme une consigne à donner à une IA.
- **La carte du monde** : une catégorie à part dans l'univers, pour la géographie, les trajets et les distances. On écrit son tracé en mots, on le fait valider, puis seulement l'image.
- **Verser une image de référence déjà faite** (model sheet, décor peint) dans une fiche, sans rien générer. Donnée à une fiche, elle va dans sa variante, là où l'atelier la montre.
- **La couverture d'un projet** se lit et se choisit depuis le harnais, parmi les images de l'univers ou les planches du projet.
- **L'étalonnage par une LUT**, l'ambiance d'un décor depuis un son qu'on a déjà, et rendre ce qui a été retiré (une séquence, un plan, une réplique, un son).

### Améliorations
- `/video-univers` explique les variantes : un lieu vu sous plusieurs angles est un décor à plusieurs variantes, un objet récurrent est un décor, et les images vivent dans les variantes.
- La connexion dit sur quel atelier on travaille : un accès repris d'HyperBD qui vise un atelier local se voit, et se remplace par l'atelier en ligne. Les clés disent tout ce qu'elles ouvrent, et les soldes chez les fournisseurs se lisent.

## v0.3.1 (11 octobre 2026)

### Nouveautés
- **L'archive complète d'un film** : `studio.mjs archive <projet> [--out film.zip]` range tout le projet (séquences, plans, prises, voix, répliques, montages) et tous ses fichiers, avec son univers, dans un .zip sur votre machine. La même archive que « Exporter le projet » dans l'atelier, qui s'y remet par « Importer un projet », en projet neuf.

## v0.3.0 (7 octobre 2026)

### Nouveautés
- **Toute la chaîne d'un film**, du brief au master doublé : `/video-brief`, `/video-univers`, `/video-personnages`, `/video-scenario`, `/video-adapter`, `/video-da`, `/video-design`, `/video-decoupage`, `/video-son`, `/video-montage`, `/video-audit`, `/video-master`, `/video-doublage`.
- **`/video-production`** : un film, un épisode ou un teaser de bout en bout, en mode guidé, `--auto` ou `--full-auto`, sous un budget qui est un plafond, avec quatre signatures (le plan de production, l'animatique, la première séquence finie, le film relu). Rien ne se lit en local : une production s'interrompt et reprend là où elle en était.
- **Les séries** : la bible et les arcs de la saison, les fiches d'épisodes, le précédemment assemblé des plans validés des épisodes passés.
- **L'adaptation d'un album** de l'univers : ses cases deviennent des plans-clés, ses bulles des répliques.
- **Le doublage** : traduire en gardant la longueur et le registre, doubler avec la voix du personnage, refaire les lèvres (Kling), juger le doublage et les sous-titres.
- **La sortie** : figer un montage (V1, V2…), l'envoyer en visionnage par des liens, lire les retours, agrandir les prises retenues vers le 4K (Topaz), tirer le master dans l'atelier ou sur la machine (ffmpeg, -14 LUFS, la LUT de l'étalonnage), avec ses sous-titres.
- **Fabriquer autrement** : le storyboard d'un bloc (les plans-clés de douze plans dans une seule image), la prise Seedance qui enchaîne un bloc de plans, la retouche d'une prise, son prolongement, la définitive d'un brouillon, le raccord dans le mouvement, les notes de travail à un instant d'une prise, un enregistrement entier réparti en répliques.
- **Les juges** : quatorze grilles en aveugle, dont celles du film (découpage, animation, rushes, continuité, rythme, adaptation, doublage, sous-titres), avec le format `SCORES` et `VERDICT` d'HyperBD.
- **Regarder et écouter** : `_rushes` mesure une prise (noirs, images figées, coupes parasites, son) et en tire une planche-contact ; `_oreille` mesure un son (sonie, crête, silences, débit) ; `video-lint` contrôle un film entier.
- **`/tuto-hypermovie`**, en miroir du Guide de l'atelier sur un projet vidéo, et **`/update-hypermovie`**, la mise à jour vérifiée.

### Améliorations
- Le brief et la bible de voix deviennent des textes du projet, que les commandes suivantes relisent.
- `/new-video` règle le format de l'écran, la cadence et la durée visée dès la création.
- `/video-status` dit aussi les périmés, les dépenses au regard des plafonds, les montages figés, les retours et le stockage.
- `/start-hypermovie` présente toutes les clés et propose le tuto.

### Coulisses
- Le cœur partagé avec HyperBD est déclaré (`socle.json`) et comparé à chaque vérification.
- `scripts/verifier.mjs` contrôle aussi que chaque commande citée existe, et que l'aide du client dit tout ce qu'il fait.

## v0.2.0 (6 octobre 2026)

### Nouveautés
- **Les voix** : le casting vocal des personnages (trois voix décrites, la personne choisit à l'écoute), rangées dans l'univers ; le lexique de prononciation.
- **L'animatique** : le découpage écrit plan par plan, les répliques dites et posées, les plans-clés dessinés avec les personnages et les décors de l'univers.
- **Les plans animés** : Seedance 2.5 par défaut, MiniMax H3 Max en secours, la réplique en référence pour un plan parlé.

## v0.1.0 (6 octobre 2026)

### Nouveautés
- **Importer un montage** fait ailleurs (le manifeste `hypermovie-montage/1` et ses fichiers) et le rejouer dans l'atelier.

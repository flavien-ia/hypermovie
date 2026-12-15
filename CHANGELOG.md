# Changelog

Chaque version a son entrée ici, écrite pour les gens qui utilisent le plugin,
pas pour ceux qui le développent.

## 0.7.1 (2026-12-15)

### Sécurité
- **Ton accès à l'atelier est mieux gardé** : le fichier où il vit ne se lit plus sans ton accord, ni par l'outil de lecture, ni par une recherche, ni par une commande qui passe par un autre dossier ou par un motif de fichier. Ce n'était pas le cas jusqu'ici.
- **Le garde-fou ne se laisse plus contourner par une commande écrite autrement** : l'interdit d'envoyer ton accès à une autre adresse que l'atelier ne se contourne plus par une tabulation ou des guillemets. Il lit une commande comme le shell la lit (guillemets, variable, commande confiée à un autre programme), et il te demande ton accord quand il ne sait pas la lire. Il se tait tant que rien de ce qu'il garde n'est en jeu.
- Cette protection a une limite dans deux assistants : Codex ne lance aucun garde-fou avant une lecture ou une recherche de fichier, Mistral Vibe aucun avant une recherche par motif. Elle y vaut toujours pour écrire le fichier et pour les commandes, et la notice d'installation de ces deux versions le dit.

### Améliorations
- **Plus besoin de redémarrer après une mise à jour** : `/update-hypermovie` te fait taper `/reload-plugins`, qui charge la nouvelle version dans la conversation en cours. Fermer et rouvrir Claude Code ne sert plus que si la commande n'est pas reconnue.
- Le numéro de version n'est plus écrit qu'à un seul endroit, et la page de présentation ne le répète plus. Rien ne change à l'usage, ni à la mise à jour.

### Corrections
- Dans Mistral Vibe, la notice d'installation et la mise à jour indiquent la bonne commande pour charger le plugin : `/reload-plugins`.

## 0.7.0 (2026-12-14)

### Nouveautés
- **L'enregistrement d'une seule réplique** : donne le fichier à Claude, il le pose sur la réplique, tel quel (gratuit) ou ramené au timbre du personnage (payant, sur devis).
- **Un master par langue** : le master doublé se range sur le montage à côté de celui d'origine, au lieu de prendre sa place.

### Améliorations
- **Le budget d'une production se pose seul**, sans toucher aux plafonds par séquence et par plan. Un plafond plus bas que tu as déjà posé reste : toi seul le relèves, dans l'atelier.

### Corrections
- Les descriptions de 14 commandes s'écrivent dans un format que toutes les IA savent lire.

## 0.6.1 (2026-12-11)

### Corrections
- **Le contrôle du film et la fabrication du master passent aussi par le connecteur.** Sans jeton d'accès enregistré sur l'ordinateur, ces deux commandes répondaient encore qu'il n'y avait aucun accès.

## 0.6.0 (2026-12-11)

### Nouveautés
- **Le connecteur de l'atelier.** HyperMovie se branche à l'atelier par le connecteur « studio-entremondes », le même qu'HyperBD : tu le connectes une fois avec ton compte (dans Claude Code, `/mcp` ; dans l'application Claude, les connecteurs), en choisissant ce que Claude peut faire. Plus de jeton à créer ni à coller, rien d'enregistré sur ton ordinateur, et l'accès se retire d'un clic dans Mon compte, onglet « Connecter Claude ». Le jeton d'accès reste possible si tu le préfères.

### Corrections
- **Les voix marchent de bout en bout** : relire une voix, sa corbeille, l'écoute d'un effet et les préréglages répondaient par une erreur, faute de leurs adresses dans l'atelier. L'atelier les sert depuis le 11 décembre, et l'écoute rend maintenant l'adresse du son traité.

## 0.5.0 (2026-12-10)

### Nouveautés
- **Tes voix ElevenLabs dans le film** : `/video-voix` branche une voix de ton propre compte ElevenLabs sur un personnage, en plus des voix créées en les décrivant ou depuis un fichier.
- **Relire une voix** : la voix d'un personnage se relit telle que l'atelier la tient, avec son effet et son jeu.
- **Les effets de voix** : six curseurs règlent l'effet d'une voix, un effet s'écoute gratuitement avant de le garder, et un réglage se range en préréglage pour resservir.
- **La corbeille des voix** : une voix retirée va à la corbeille et se restaure.
- **Un garde-fou** : avant de retirer un épisode, une séquence ou un plan, d'envoyer ton jeton à une autre adresse que l'atelier, ou de toucher à la main au fichier d'accès, Claude te demande ton accord. Tout le reste passe sans question.
- **Une page de documentation par commande**, en français et en anglais.
- **Le jeton peut se taper dans un terminal** : `/video-connect` te donne une commande qui le demande sans l'afficher, pour qu'il ne passe jamais par la conversation.
- **Adapter tout un album d'un coup** saute les scènes qui n'ont aucune planche, et te dit lesquelles.

### Améliorations
- **La mise à jour vérifie ce qu'elle installe.** `/update-hypermovie` n'installe qu'une archive signée par la clé de publication et dont l'empreinte est confirmée par la release GitHub de sa version. Sinon elle refuse, et dit quoi faire.
- `/update-hypermovie` ne promet la sauvegarde de l'ancienne version que là où elle dure : sous Claude Desktop, qui efface les dossiers qu'il ne connaît pas, elle le dit.
- Changer la voix d'un personnage n'efface plus son effet ni son jeu quand tu ne les redonnes pas.
- Le plugin dit ce qu'il touche : son manifest nomme l'atelier et GitHub, avec le droit qu'il se donne sur chacun.
- **Une autre adresse que l'atelier est refusée** par le harnais lui-même : il ne confie ton jeton qu'à l'atelier officiel, sauf si tu demandes expressément d'en relier un autre.
- **Node.js s'installe d'office quand il manque** : `/start-hypermovie` te dit ce qui s'installe, puis le fait. ffmpeg reste proposé, avec ton accord.
- **Le parcours suit un seul ordre** : le scénario, le découpage de la scène étalon, la direction artistique, le design, puis le découpage du reste. `/video-decoupage` crée la séquence de la scène, `/video-animatique` part du découpage qui existe.
- **Le budget de `/video-production`** est obligatoire en automatique et devient le plafond du projet. Le tout automatique s'arrête avant le gel du montage, les liens, l'agrandissement payant et le doublage, et te les présente en devis.
- **L'audit ne dépense rien** : rejouer ce qui est périmé vient après le rapport, sur devis.
- **Les voix** : une voix de ton propre compte ElevenLabs peut être branchée. Le clone d'une personne réelle reste interdit.
- Les skills disent ce que l'atelier fait vraiment : ce que bloque le cadenas du son, qu'un master doublé remplace celui d'origine, et que Ctrl+Z dans l'atelier ne défait pas ce que Claude a fait.
- Le harnais te tutoie, comme l'atelier.

### Corrections
- **Les prix du brief sont ceux de l'atelier** : la prise définitive est en 1080p, à environ 0,52 $ la seconde, et le brouillon à environ 0,10 $.
- Un teaser dure 40 à 60 secondes, partout.
- Le téléchargement de la mise à jour présente le jeton du harnais : sans lui, l'atelier refusait l'archive aux comptes qui ont HyperMovie.

## 0.4.0 (2026-10-11)

### Nouveautés
- **Le prompt d'univers** : `/video-univers` lit et écrit les lois du monde (l'onglet « Prompt » de l'univers), écrites comme une consigne à donner à une IA.
- **La carte du monde** : une catégorie à part dans l'univers, pour la géographie, les trajets et les distances. On écrit son tracé en mots, on le fait valider, puis seulement l'image.
- **Verser une image de référence déjà faite** (model sheet, décor peint) dans une fiche, sans rien générer. Donnée à une fiche, elle va dans sa variante, là où l'atelier la montre.
- **La couverture d'un projet** se lit et se choisit depuis le harnais, parmi les images de l'univers ou les planches du projet.
- **L'étalonnage par une LUT**, l'ambiance d'un décor depuis un son qu'on a déjà, et rendre ce qui a été retiré (une séquence, un plan, une réplique, un son).

### Améliorations
- `/video-univers` explique les variantes : un lieu vu sous plusieurs angles est un décor à plusieurs variantes, un objet récurrent est un décor, et les images vivent dans les variantes.
- La connexion dit sur quel atelier on travaille : un accès repris d'HyperBD qui vise un atelier local se voit, et se remplace par l'atelier en ligne. Les clés disent tout ce qu'elles ouvrent, et les soldes chez les fournisseurs se lisent.

## 0.3.1 (2026-10-11)

### Nouveautés
- **L'archive complète d'un film** : `studio.mjs archive <projet> [--out film.zip]` range tout le projet (séquences, plans, prises, voix, répliques, montages) et tous ses fichiers, avec son univers, dans un .zip sur votre machine. La même archive que « Exporter le projet » dans l'atelier, qui s'y remet par « Importer un projet », en projet neuf.

## 0.3.0 (2026-10-07)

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

## 0.2.0 (2026-10-06)

### Nouveautés
- **Les voix** : le casting vocal des personnages (trois voix décrites, la personne choisit à l'écoute), rangées dans l'univers ; le lexique de prononciation.
- **L'animatique** : le découpage écrit plan par plan, les répliques dites et posées, les plans-clés dessinés avec les personnages et les décors de l'univers.
- **Les plans animés** : Seedance 2.5 par défaut, MiniMax H3 Max en secours, la réplique en référence pour un plan parlé.

## 0.1.0 (2026-10-06)

### Nouveautés
- **Importer un montage** fait ailleurs (le manifeste `hypermovie-montage/1` et ses fichiers) et le rejouer dans l'atelier.

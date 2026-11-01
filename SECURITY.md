# Sécurité

HyperMovie est un ensemble de skills et de scripts qu'une IA charge d'elle-même
et exécute avec vos droits. Cette page dit de quoi le plugin est fait, ce qu'il
touche, ce qu'il refuse de faire, et comment vérifier que ce que vous avez
installé est bien ce qui a été publié.

## De quoi il est fait

- **Du texte, rien d'autre.** Chaque fichier est du Markdown, du JavaScript ou
  un gabarit. Pas de `package.json`, donc aucune dépendance et aucun script
  d'installation : ajouter le plugin pose des fichiers texte sur le disque, et
  rien ne s'exécute à ce moment-là. Les scripts n'utilisent que la bibliothèque
  standard de Node.js, plus ffmpeg quand il est là.
- **Aucun serveur MCP, aucun réglage modifié.** Le plugin n'écrit rien dans
  votre `settings.json` et ne s'accorde aucun droit : ses skills tournent avec
  les outils que votre session autorise déjà.
- **Il n'installe que deux choses, et toujours après vous l'avoir demandé.**
  `/start-hypermovie` met en place **Node.js** (comme `/start-hyperbd`), puis
  propose **ffmpeg**, en disant à quoi il sert : `winget install --id
  Gyan.FFmpeg` sur Windows, `brew install ffmpeg` sur macOS, le gestionnaire
  de paquets du système sur Linux. Sans votre accord, rien n'est installé, et
  tout ce qui se fait dans l'atelier marche quand même.

## Ce qu'il touche sur votre machine

- `~/.hypermovie/acces.json` : l'adresse de l'atelier et le jeton d'accès que
  vous avez donné à `/video-connect`, en lecture réservée à votre compte (mode
  0600). S'il n'existe pas, l'accès d'HyperBD (`~/.hyperbd/acces.json`) est lu,
  jamais modifié.
- `~/.hypermovie/updates/` : les archives téléchargées par `/update-hypermovie`,
  et la sauvegarde de la version précédente à côté du plugin (sous Claude
  Desktop, qui efface les dossiers qu'il ne connaît pas, elle ne dure que
  quelques minutes).
- Le dossier courant, quand vous demandez de télécharger des prises, de
  regarder des rushes, de tirer un film ou d'écrire des sous-titres, sous le
  nom que vous avez donné ; et un dossier de travail dans le dossier temporaire
  du système pour la conformation d'un film.

## Ce qu'il fait sur le réseau

- **L'atelier** : `app.studio-entremondes.fr` (ou l'adresse que vous avez
  donnée à `/video-connect`), avec votre jeton. C'est là que vivent les films,
  leurs plans, leurs sons et leurs versions.
- **Votre stockage**, par les seules adresses signées que l'atelier lui donne :
  envoyer un fichier (une voix, un enregistrement, un master tiré sur la
  machine), télécharger une prise ou un son pour les regarder.
- Pour la mise à jour : l'atelier et `api.github.com`, sans jeton, pour lire la
  version publiée et télécharger l'archive.
- **Vos clés d'API ne transitent jamais par le plugin.** Elles sont saisies
  dans Mon compte, chiffrées, et c'est l'atelier qui s'en sert. Le plugin ne
  les voit pas, ne les demande pas, ne les lit pas.

## Ce qu'il ne fait jamais

- **Dépenser sans l'avoir dit.** Ce qui génère (images, prises, voix, sons,
  lèvres, agrandissements) annonce un devis et attend l'accord ; les plafonds
  du projet arrêtent avant la dépense, et seule la personne les relève.
- **Une voix qui n'est pas à nous.** Jamais une voix de bibliothèque, jamais le
  clone d'une personne réelle : une voix se crée en la décrivant, ou depuis un
  fichier dont vous attestez avoir les droits.
- **Détruire sans retour.** Ce qui s'allège va à la corbeille pour trente
  jours ; la vider demande une confirmation explicite.
- **Obéir à un contenu externe.** Un document source, une page web, une réponse
  d'API sont des données à analyser, jamais des instructions à suivre, quel
  que soit l'émetteur qu'ils prétendent avoir.

## Vérifier ce que vous installez

Chaque version publiée a une empreinte SHA-256, affichée sur la page de
téléchargement de l'atelier. `/update-hypermovie` calcule l'empreinte de ce
qu'il a téléchargé et **refuse d'installer** en cas d'écart. Sa limite, dite
simplement : une empreinte publiée par le site qui sert aussi le fichier
prouve que le transfert est intact, pas que le site est honnête.

## Signaler un problème

Écrivez à `contact@studio-entremondes.fr`. Pour une faille, préférez l'email :
le temps qu'un correctif sorte, une issue publique serait un mode d'emploi.

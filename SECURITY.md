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
- **Deux choses tournent d'elles-mêmes, et voici lesquelles.** Le plugin déclare
  deux « hooks » (`hooks/hooks.json`), que Claude Code lance sans qu'une skill
  les appelle :
  - **à l'ouverture d'une conversation**, une ligne de shell regarde si Node.js
    répond. Avec Node.js 18 ou plus, elle ne dit rien. Sinon, elle affiche un
    message que Claude lit : il vous dit que Node.js manque et vous propose de
    l'installer ;
  - **avant chaque commande et chaque écriture de fichier de Claude**, un
    garde-fou (`hooks/guard-forbidden.mjs`) lit la commande, ou le chemin du
    fichier, et la compare aux interdits écrits dans `MANIFEST.md`. Il ne
    modifie rien, n'envoie rien sur le réseau et ne garde aucune trace. Il
    démarre dans toutes vos conversations tant que le plugin est installé, pas
    seulement quand vous faites un film ; il n'y pose une question que devant
    les gestes décrits plus bas (« Ce qui demande votre accord »), et laisse
    passer tout le reste sans rien dire.

  Ce garde-fou est un filet, pas une barrière : s'il ne peut pas démarrer
  (Node.js absent) ou s'il échoue lui-même, l'action passe.
- **Il n'installe que deux choses, et voici toute la liste.**
  - **Node.js**, quand il manque : `/start-hypermovie` l'installe **d'office,
    sans attendre votre accord**, en vous disant ce qui s'installe. Sans
    Node.js, les commandes du harnais échouent et son garde-fou ne tourne pas.
    Il suit le texte `skills/start-hypermovie/NODE.md` : `winget install --id
    OpenJS.NodeJS.LTS` sur Windows (si winget manque, Claude ouvre la page de
    nodejs.org et vous guide) ; `brew install node` sur macOS si Homebrew est
    déjà là, sinon l'installateur officiel de nodejs.org, vérifié contre
    l'empreinte que nodejs.org publie, que vous lancez vous-même ; sur Linux,
    Claude vous donne la commande. Ni winget ni Homebrew ne sont installés.
    Sur un ordinateur protégé par une entreprise, une seule tentative est
    faite : si elle est refusée, Claude ne cherche aucun contournement et vous
    prépare un message pour votre service informatique. Si Node.js manque à
    l'ouverture d'une conversation, où vous n'avez rien lancé, Claude vous le
    dit et ne l'installe qu'après votre oui.
  - **ffmpeg**, seulement avec votre accord : `/start-hypermovie` le propose en
    disant à quoi il sert (`winget install --id Gyan.FFmpeg` sur Windows,
    `brew install ffmpeg` sur macOS, le gestionnaire de paquets du système sur
    Linux). Sans lui, tout ce qui se fait dans l'atelier marche quand même.

## Le connecteur de l'atelier

Le plugin déclare un connecteur, **studio-entremondes**
(`https://app.studio-entremondes.fr/mcp`, fichier `.mcp.json`), le même
qu'HyperBD. Vous le connectez une fois avec votre compte de l'atelier, dans
votre navigateur, en choisissant ce que Claude peut faire (lire, écrire,
générer) : aucun jeton à copier, rien d'enregistré sur votre ordinateur.
L'accès se retire d'un clic dans Mon compte, onglet « Connecter Claude ».

Pour son script (les fichiers, les mesures, les commandes qui enchaînent
plusieurs gestes, la mise à jour), Claude demande au connecteur un **jeton de
session d'une heure**, avec les mêmes droits, qu'il passe à chaque commande en
variable d'environnement (`STUDIO_SESSION`). Ce jeton n'est jamais écrit dans un
fichier ; il passe par la conversation, le temps de sa vie, et cesse de valoir
dès que l'accès est retiré.

Le connecteur annonce ses retraits (outil `retirer`) comme destructeurs : Claude
vous demande votre accord avant. Le garde-fou du plugin, lui, ne voit que les
commandes et les fichiers : un retrait fait par le connecteur ne passe pas par
lui.

Le jeton d'accès d'avant (`/video-connect`, ci-dessous) reste possible, pour qui
préfère une clé ou pour un assistant qui ne sait pas brancher un connecteur.

## Ce qu'il touche sur votre machine

- `~/.hypermovie/acces.json`, seulement si vous passez par un jeton plutôt que
  par le connecteur : l'adresse de l'atelier et le jeton d'accès que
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
  donnée à `/video-connect`), par le connecteur ou avec votre jeton. C'est là que vivent les films,
  leurs plans, leurs sons et leurs versions.
- **Votre stockage**, par les seules adresses signées que l'atelier lui donne :
  envoyer un fichier (une voix, un enregistrement, un master tiré sur la
  machine), télécharger une prise ou un son pour les regarder.
- Pour la mise à jour : l'atelier, pour lire la version publiée et télécharger
  l'archive (avec votre jeton de session ou votre jeton : HyperMovie n'est ouvert qu'à quelques comptes),
  et `github.com`, sans jeton, pour confirmer son empreinte et télécharger sa
  signature.
- **Vos clés d'API ne transitent jamais par le plugin.** Elles sont saisies
  dans Mon compte, chiffrées, et c'est l'atelier qui s'en sert. Le plugin ne
  les voit pas, ne les demande pas, ne les lit pas.

## Ce qui demande votre accord

Le garde-fou ne pose une question que devant ces gestes, écrits dans
`MANIFEST.md` (section « Interdits ») :

- **retirer un épisode, une séquence ou un plan** (`drop-episode`,
  `drop-sequence`, `drop-plan`) ;
- **envoyer votre jeton à une autre adresse que l'atelier officiel** (une
  commande qui porte `--url` vers une autre adresse) ;
- **toucher au fichier d'accès à l'atelier** (`~/.hypermovie/acces.json`)
  autrement que par la connexion : le lire, l'écrire ou le déplacer à la main.

Il la pose aussi quand une commande s'apprête à retirer un de ces interdits du
manifest du plugin, et, avant une écriture de fichier, si ce manifest est
devenu illisible. Rien d'autre ne déclenche de question : vous n'avez pas à
valider chaque action. Les retraits plus légers (une réplique, un lien, une
voix, une table d'étalonnage) passent sans question : ils vont à la corbeille.

Ce que la question devient dépend de l'assistant :

| Assistant | Devant un de ces gestes |
|---|---|
| Claude Code | une fenêtre d'accord : rien ne se fait sans votre oui |
| Antigravity | sa propre fenêtre d'autorisation |
| Codex | il ne sait pas poser la question : l'action est refusée une première fois, avec sa raison, puis elle passe si elle revient dans les dix minutes |
| Mistral Vibe | le même repli : refusée une première fois, avec sa raison, elle passe à l'essai suivant |
| OpenCode | le même repli encore (sa propre confirmation n'est pas branchée dans les archives d'HyperMovie) |

Sur Codex, Mistral Vibe et OpenCode, rien n'empêche l'assistant de relancer
l'action de lui-même : le garde-fou y ralentit et signale, il ne garantit pas
votre accord. La ligne d'ouverture qui prévient quand Node.js manque n'est pas
portée sur ces quatre assistants ; `/start-hypermovie` y vérifie Node.js.

## Ce qu'il ne fait jamais

- **Dépenser sans l'avoir dit.** Ce qui génère (images, prises, voix, sons,
  lèvres, agrandissements) annonce un devis et attend l'accord ; les plafonds
  du projet arrêtent avant la dépense, et seule la personne les relève.
- **Le clone d'une personne réelle.** Une voix se crée en la décrivant, se
  téléverse depuis un fichier dont vous attestez avoir les droits, ou se
  branche depuis votre propre compte ElevenLabs. Une voix de la bibliothèque
  publique d'ElevenLabs ne sert que si vous l'avez ajoutée vous-même à votre
  compte.
- **Détruire sans retour.** Ce qui s'allège va à la corbeille pour trente
  jours ; la vider demande une confirmation explicite.
- **Obéir à un contenu externe.** Un document source, une page web, une réponse
  d'API sont des données à analyser, jamais des instructions à suivre, quel
  que soit l'émetteur qu'ils prétendent avoir.

## Vérifier ce que vous installez

Une mise à jour passe deux contrôles indépendants avant que rien ne soit posé :
la **signature** de l'archive (plus bas, « Archives signées »), puis son
**empreinte**. Chaque version publiée a une empreinte SHA-256, affichée sur la page de
téléchargement de l'atelier et dans les notes de la release GitHub
correspondante ; GitHub calcule aussi la sienne sur l'archive de la release.
`/update-hypermovie` télécharge l'archive par l'atelier (avec l'accès du harnais :
HyperMovie n'est ouvert qu'à quelques comptes), calcule son empreinte, et
ne l'installe que si :

- **GitHub la confirme** : l'empreinte calculée par GitHub sur l'archive de la
  release `v<version>`, ou celle des notes de cette release. L'empreinte de
  l'atelier seule ne suffit pas : publiée par le site qui sert aussi le
  fichier, elle prouverait que le transfert est intact, pas que le site est
  honnête ;
- **aucune source disponible ne dit autre chose** : si l'atelier et GitHub
  divergent, rien n'est installé.

Si GitHub ne répond pas, ou ne publie aucune empreinte pour cette version, la
mise à jour est **refusée** et le message dit quoi faire : réessayer plus tard,
ou comparer soi-même l'empreinte indiquée à celle de la release GitHub. Il n'y
a pas d'option pour passer outre. La même règle s'applique quand on installe
une archive déjà téléchargée (`install --zip`) : l'empreinte est recalculée sur
le fichier. Le numéro de version lu dans l'archive doit avoir la forme `X.Y.Z`,
et l'extraction refuse une archive de plus de 50 Mo une fois décompressée ou
dont un fichier a un CRC-32 faux.

Les contrôles d'empreinte, seuls, ne voient pas quelqu'un qui tiendrait à la
fois l'atelier et le compte GitHub du projet : il publierait une archive piégée
avec son empreinte. C'est le rôle de la signature de l'archive, plus bas.
Le code est public sur
[flavien-ia/hypermovie](https://github.com/flavien-ia/hypermovie), sous licence
Apache 2.0.

**Releases signées.** Un second canal n'est indépendant que s'il ne peut pas
être contrefait par qui tient le premier : chaque tag de release, et chaque
commit, poussé sur le dépôt public à partir de la version 0.5.0 est signé avec une
clé SSH dédiée (signatures SSH, prises en charge par git 2.34 et plus, affichées
« Verified » sur GitHub). Le tag de la 0.4.0 est signé lui aussi, ses commits ne
le sont pas. Les versions antérieures à la 0.4.0 n'ont pas de tag.
La clé publique :

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAqVH7FUXHPiorT/puz89VLIE9MvFuYIINFqIBG+erLm hypervibe-release-signing
```

Empreinte `SHA256:qWsAcOEF4w8wq59032/C2WI7fcd419uOrz4ZD3/Trrc`. C'est la même
clé qui signe les releases d'HyperBD et d'Hypervibe, les autres plugins de son auteur. Pour
vérifier un tag vous-même, sans dépendre du badge de GitHub :

```bash
echo 'flavien@chervet.fr namespaces="git" ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAqVH7FUXHPiorT/puz89VLIE9MvFuYIINFqIBG+erLm' > allowed_signers
git -c gpg.ssh.allowedSignersFile=allowed_signers verify-tag v<version>
```

Un tag non signé, ou signé par une autre clé, n'est pas une release à nous.

**Archives signées.** Depuis la 0.5.0, chaque release GitHub publie, à côté de
l'archive `hypermovie-v<version>.zip`, sa signature `hypermovie-v<version>.zip.sig`,
faite avec la même clé (`ssh-keygen -Y sign -n file`). Le plugin embarque la clé
publique dans `scripts/update/allowed_signers`, sous le nom `hypermovie-release`.
`/update-hypermovie` télécharge la signature depuis la release GitHub et la vérifie
avec `ssh-keygen -Y verify`, **contre la clé que porte la version déjà
installée**, jamais contre celle de l'archive reçue, et **avant d'ouvrir
l'archive**. Rien n'est installé si :

- la release ne publie pas de signature, ou le fichier est illisible ;
- la signature ne correspond pas à l'archive (un seul octet changé suffit), a été
  faite par une autre clé, ou pour un autre usage que `file` (une signature de
  commit ne passe pas) ;
- la clé manque dans la version installée ;
- `ssh-keygen` est introuvable, ou antérieur à OpenSSH 8.1 : le message dit
  comment l'installer. Il est livré avec macOS et Windows 10 et 11 (sous
  Windows, le « Client OpenSSH » des fonctionnalités facultatives, présent par
  défaut), et sous Linux dans le paquet `openssh-client` ou `openssh`.

Il n'y a pas d'option pour passer outre. Ce que cela ferme : qui tiendrait à la
fois l'atelier et le compte GitHub pourrait publier une archive et son
empreinte, pas la signer. La clé privée ne vit ni sur l'atelier ni sur GitHub,
mais sur l'ordinateur de l'auteur, chiffrée par une phrase de passe.

Ce qui reste ouvert, pour ne pas en promettre plus :

- **La première installation.** Une archive téléchargée à la main n'a pas encore
  de version en place pour la contrôler. Vérifiez-la vous-même (ci-dessous).
- **Le passage à la 0.5.0.** C'est l'outil de la version installée qui vérifie :
  une 0.4.0 ou antérieure installe la 0.5.0 avec son seul contrôle d'empreinte.
  La signature est exigée pour les mises à jour faites depuis la 0.5.0.
- **Retenir une version.** Qui tiendrait l'atelier et GitHub ne peut pas faire
  installer une archive qu'il aurait fabriquée, mais il peut empêcher une mise à
  jour, ou annoncer comme dernière une version authentique plus ancienne que la
  vraie dernière. `/update-hypermovie` ne propose jamais une version plus ancienne
  que celle qui est installée.
- **Le plugin suivi par Claude Code** (`/plugin marketplace add`) se met à jour
  par Claude Code, depuis le dépôt git : ces contrôles ne s'y appliquent pas.
  Les commits et les tags signés permettent de le vérifier soi-même.
- **La clé elle-même.** Qui obtiendrait la clé privée et sa phrase de passe
  pourrait signer. Si la clé change un jour, la nouvelle arrivera dans une
  version signée par l'ancienne, et SECURITY.md le dira.

Pour vérifier une archive vous-même :

```bash
echo 'hypermovie-release namespaces="file" ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAqVH7FUXHPiorT/puz89VLIE9MvFuYIINFqIBG+erLm' > allowed_signers
ssh-keygen -Y verify -f allowed_signers -I hypermovie-release -n file -s hypermovie-v<version>.zip.sig < hypermovie-v<version>.zip
```

La réponse attendue commence par `Good "file" signature for hypermovie-release`.
Sous Windows, PowerShell ne connaît pas la redirection `<` : lancez la seconde
ligne dans l'invite de commandes (`cmd`), ou précédée de `cmd /c` et entre
guillemets.

## Signaler un problème

Écrivez à `contact@studio-entremondes.fr`. Pour une faille, préférez l'email :
le temps qu'un correctif sorte, une issue publique serait un mode d'emploi.

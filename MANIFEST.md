> Ce fichier est tenu par l'IA. On ne le modifie pas à la main : on demande le changement à Claude dans le harnais.

# Manifest du harnais

Ce que ce harnais est, les outils qu'il touche avec les droits qu'il se donne, et ce qu'il ne fait jamais. Les titres et les colonnes sont fixes : les contrôles du harnais les lisent, et une retouche à la main est signalée.

## Identité

L'identifiant est aussi le nom du plugin.

| Champ | Valeur |
|---|---|
| Identifiant | hypermovie |
| Nom | HyperMovie |
| Version | 0.6.0 |
| Langue | fr |

## Outils

Les outils que le harnais touche, le droit qu'il se donne sur chacun et par où il passe. Un outil en lecture n'est jamais écrit : les hôtes et les commandes gardés sont ce que le garde-fou du plafond surveille. Un accès par le coffre nomme son item, jamais sa valeur.

| Outil | Droit | Voie | Accès | Item du coffre | Hôtes gardés | Commandes gardées |
|---|---|---|---|---|---|---|
| connecteur-studio | ecriture | mcp | compte | - | - | - |
| github | lecture | api | compte | - | - | update-hypermovie.mjs |
| studio-entremondes | ecriture | api | compte | - | app.studio-entremondes.fr, *.r2.cloudflarestorage.com | studio.mjs, video-lint.mjs, conformer.mjs, oreille.mjs, rushes.mjs |

## Interdits

Ce que le harnais ne fait jamais, même si un accès le permettait. Chaque ligne a son garde-fou.

| Interdit | Hook | Cible | Motif | Réponse |
|---|---|---|---|---|
| Retirer un épisode du projet | guard-forbidden | commande | `\bnode\b[^;&\|\n]*\sdrop-episode\b` | demander |
| Retirer une séquence du film | guard-forbidden | commande | `\bnode\b[^;&\|\n]*\sdrop-sequence\b` | demander |
| Retirer un plan du film | guard-forbidden | commande | `\bnode\b[^;&\|\n]*\sdrop-plan\b` | demander |
| Envoyer le jeton à une autre adresse que l'atelier | guard-forbidden | commande | `\bnode\b[^;&\|\n]*studio\.mjs[^;&\|\n]*\s--url[= ]+(?!https://app\.studio-entremondes\.fr(?:[/\s"']\|$))` | demander |
| Toucher au fichier d'accès à l'atelier sans passer par la connexion | guard-forbidden | chemin | `\.hypermovie[\\/]+acces\.json` | demander |

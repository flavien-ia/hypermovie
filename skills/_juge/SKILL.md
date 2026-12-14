---
name: _juge
description: "Helper interne. Fait juger un artefact par un subagent EN AVEUGLE, selon une grille du plugin (narratives : originalité, dramaturgie, cohérence, fidélité, incarnation, voix ; propres au film : découpage, rythme, rushes, continuité, animation, adaptation, sous-titres, doublage), et rend un verdict parsable. Appelé par les commandes HyperMovie. Ne pas invoquer directement."
user-invocable: false
allowed-tools: Bash, Read, Write, Agent
compatibility: "Agent Skills standard (Claude Code ou Codex). Nécessite Node.js."
---

# Faire juger un artefact

## Communication

- Détecte la langue de la personne et réponds TOUJOURS dans cette langue (par défaut : français).
- En français, tutoie la personne, comme le fait l'atelier (sauf si elle te demande le vouvoiement).
- N'expose jamais de chemin interne ni de nom de fichier technique : parle des juges par ce qu'ils gardent.

Tu fais relire par un juge qui ne sait rien de la conversation. C'est tout
l'intérêt : un relecteur qui a suivi la fabrication trouve toujours que c'est
bien, parce qu'il se souvient de ce qu'on voulait faire au lieu de regarder ce
qui est là.

## Les juges disponibles

Les grilles vivent dans `templates/juges/` du plugin ; chacune commence par
renvoyer à `_commun.md` (la position du juge, la règle de l'écart motivé, le
format de sortie).

| Juge | Ce qu'il garde | Quand |
|---|---|---|
| `originalite` | fraîcheur, spécificité, tropes conscients | prémisse, univers, direction artistique |
| `dramaturgie` | désir et obstacle, causalité, progression | structure, scènes |
| `coherence` | faits, mécaniques, personnages, canon | dès qu'une bible existe |
| `fidelite` | thèses portées, exactitude, nuance | projets à source SEULEMENT |
| `incarnation` | montré plutôt que dit, sous-texte | univers, personnages, scènes |
| `voix` | différenciation, registre, oralité, fonction | bible de voix, dialogues |
| `decoupage` | grammaire, raccords, robustesse, nécessité | le découpage d'une séquence, AVANT les plans-clés |
| `rythme` | pulsation, densité, durée (adossé aux mesures) | l'animatique, le montage |
| `rushes` | personnages, action, mouvement, continuité, fabrication | une prise, contre le montage (via `_rushes`) |
| `continuite` | espace, lumière, corps et objets, temps | une séquence animée |
| `animation` | tenue, robustesse, singularité, coût | les pistes de direction artistique du mouvement |
| `adaptation` | fidélité, ellipses, durée, cinéma | une séquence adaptée d'un album |
| `sous-titres` | lisibilité, sens, temps | les sous-titres d'une langue |
| `doublage` | texte, durée, lèvres, adaptation | le doublage d'une langue |

Les juges qui REGARDENT (`rushes`, `continuite`, `animation`) reçoivent des
images en chemins (planches-contact, premières et dernières images, plans-clés,
références) : ils les lisent eux-mêmes.

## Le protocole

1. **Prépare le dossier du juge** : écris dans un dossier de travail les
   fichiers que la grille demande (l'artefact, ses références, les mesures),
   rien d'autre. Jamais la conversation, jamais l'historique des tentatives.
2. **Lance le juge** par l'outil Agent, avec cette consigne et rien de plus :

   > Tu es un juge. Lis `<chemin de la grille>`, puis `_commun.md` dans le même
   > dossier, puis les fichiers de `<dossier>`. Juge ce qui t'est soumis selon
   > la grille, et réponds EXACTEMENT au format de sortie de `_commun.md`.

3. **Lis le verdict** : la première ligne `SCORES:`, la deuxième `VERDICT:`
   (PASS, REVISE ou FAIL) ; pour `rushes`, la ligne `DECISION:` en plus.
4. **Applique** : PASS on avance ; REVISE on reprend ce qu'il signale (des
   retouches ciblées, pas une réécriture) et on resoumet, deux fois au plus ;
   FAIL on revient à l'étape d'avant, et on le dit à la personne.

## Ce que tu dis à la personne

Le verdict en une phrase, les deux ou trois points qui comptent, et ce que tu
proposes. Jamais les scores bruts sans leur sens. Un écart que la personne a
choisi et consigné n'est pas une faute : le juge le lit au journal.

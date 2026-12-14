# /video-son

Fait le son d'une séquence dans l'atelier : les voix posées et contrôlées, les lèvres recalées sur une réplique redite, les bruitages, les ambiances et la musique, les niveaux mesurés, puis le cadenas du son validé.

## Quand l'utiliser

Quand les plans d'une séquence sont animés et que tu veux en faire le son. Tu peux aussi le demander avec tes mots : « le son de la séquence », « mets une ambiance », « compose la musique », « cale les lèvres ».

Claude ne peut pas écouter : il te dit ce qu'il mesure, et c'est ton oreille qui juge. Chaque génération se paie (une voix, un bruit, une musique, des lèvres) : Claude te donne le devis, puis attend ton oui.

Ce que tu peux préciser en la lançant :

- **Le projet** : le film concerné.
- **La séquence** : celle dont tu fais le son.

## Comment ça se passe

1. **L'état du son** : Claude lit la séquence et ses répliques. Une séquence dont le son est déjà validé est cadenassée : l'atelier y refuse toute modification, pour Claude comme pour toi (les plans et leurs coupes, les répliques, les sons, la traduction, le doublage, les lèvres). Seuls l'ordre des séquences dans le film et le gel d'un montage restent possibles. Pour la retoucher, c'est toi qui la rouvres dans l'atelier.
2. **Les voix** : chaque réplique d'un personnage se dit avec sa voix, posée au moment prévu dans son plan. Claude contrôle chaque voix : ce qui a été vraiment dit, sa durée, son niveau. D'autres voies existent : un enregistrement entier de tes comédiens, que l'atelier transcrit et répartit en répliques (un peu payant ; Claude l'importe) ; l'enregistrement d'une seule réplique, tel quel (gratuit) ou converti à la voix du personnage (payant), que Claude pose à partir de ton fichier, ou toi dans le panneau Son de l'atelier ; reprendre le son de la prise, isolé et ramené au timbre du personnage (payant) ; ou dire la séquence d'un bloc, en une génération à plusieurs voix (payant), pour un dialogue qui s'enchaîne.
3. **Les lèvres** : une réplique redite ne colle plus aux lèvres de sa prise. Pour un plan où la bouche est à l'image, Claude monte la voix calée sur la prise, puis fait refaire les lèvres par Kling (chez fal). Le prix : 0,014 $ la seconde, par tranches de 5 secondes, pour une prise de 2 à 10 secondes en 720p au moins. La prise refaite remplace celle du plan. Sur un plan déjà validé, elle arrive parmi ses prises sans rien remplacer : Claude la valide si tu la préfères.
4. **Bruitages, ambiances, musique** :
   - l'ambiance du décor, faite une fois pour toutes dans l'univers, posée en boucle sous toute la séquence ;
   - un bruitage ou une ambiance que tu décris, avec sa durée ;
   - la musique, composée au tempo que tu choisis. Les thèmes du projet peuvent se reprendre. Elle baisse d'elle-même sous les voix, et ses temps aimantent les coupes.

   Pas de musique du modèle vidéo : les prises sont demandées sans musique, et seule la voix de la prise se garde, isolée.
5. **Les niveaux** : Claude mesure les sons posés : les voix entre -24 et -14 LUFS, les ambiances plus bas, les crêtes sous -1 dBFS. Il te dit ce qu'il mesure ; toi, tu écoutes.
6. **Le cadenas** : quand tu as écouté et approuvé, Claude valide le son de la séquence, qui se cadenasse. Ensuite, couper ou retoucher un de ses plans, au montage aussi, demande de la rouvrir. La suite : `/video-montage`.

## Ce que ça crée pour vous

- Les voix des répliques, posées sur la piste Voix de la séquence
- Les prises aux lèvres refaites, pour les plans parlés où la bouche est à l'image
- L'ambiance du décor en boucle, les bruitages et les ambiances que tu as demandés
- La musique de la séquence, qui baisse sous les voix
- Le relevé des niveaux mesurés
- Une séquence au son validé, cadenassée, une fois que tu l'as approuvée

Ce qui n'est pas fait : aucune musique du modèle vidéo n'est gardée, et le son n'est validé que sur ton accord, après ton écoute.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js installé sur ton ordinateur, et ffmpeg pour mesurer les sons
- Dans Mon compte : une clé ElevenLabs, et une clé fal pour refaire les lèvres
- La voix de chaque personnage qui parle (`/video-voix`)
- Des plans animés (`/video-plans`)
- Ton oui sur le devis de chaque génération

# /video-doublage

Fait parler ton film d'autres langues : les répliques traduites, doublées avec la voix de leur personnage, contrôlées, les lèvres refaites pour les bouches à l'image, puis le doublage et les sous-titres jugés.

## Quand l'utiliser

Quand tu veux ton film dans une autre langue, en version doublée ou sous-titrée. Tu peux aussi le demander avec tes mots : « double le film en anglais », « version espagnole », « les sous-titres en... ».

Claude ne peut pas écouter : la transcription dit les mots vraiment prononcés, et c'est toi qui juges le jeu. Traduire coûte peu, doubler un peu, refaire des lèvres davantage : Claude donne un devis à chaque étape, puis attend ton oui.

Ce que tu peux préciser en la lançant :

- **Le projet** : le film concerné.
- **La langue** : celle dans laquelle le film doit parler.
- **L'épisode** (`--episode`) : sur une série, l'épisode concerné ; Claude ne traduit et ne double alors que ses séquences.

## Comment ça se passe

1. **Les langues du film** : Claude lit les réglages du film et y ajoute la langue demandée. Ses sous-titres viennent avec la traduction, son doublage quand on le lance. Une séquence au son validé est cadenassée : l'atelier n'y accepte ni traduction, ni doublage, ni lèvres tant que tu ne l'as pas rouverte.
2. **Traduire** : séquence par séquence. La traduction garde la longueur (une réplique doit tenir dans le temps de sa voix), le registre de chaque personnage et les noms propres de l'univers. Ce qui sonne faux se retouche à la main. Une traduction faite sur un texte qui a changé depuis est à reprendre : Claude relance la traduction de la séquence, qui ne refait que les répliques jamais traduites et celles dont le texte a changé (tes retouches restent). Tout retraduire, retouches comprises, ne se fait qu'avec ton accord. Une réplique à la traduction périmée n'est pas doublée tant qu'elle n'est pas retraduite.
3. **Doubler** : chaque réplique traduite se dit avec la voix de son personnage (la même voix, dans l'autre langue), posée sur la piste Voix de cette langue, à la place de la voix d'origine. Pour chaque voix doublée, Claude te donne la transcription (les mots vraiment dits) et de combien elle déborde de sa place. Une voix qui déborde demande une traduction resserrée, pas un plan allongé. Une réplique seule peut se redoubler.
4. **Les lèvres** : seules les bouches à l'image se refont, avec Kling. Pour chaque plan concerné, une prise de 2 à 10 secondes, en 720p au moins, à 0,014 $ la seconde par tranches de 5 secondes. Claude monte la voix doublée calée sur la prise, puis fait refaire les lèvres. La prise aux lèvres refaites devient la prise du plan dans cette langue ; la version d'origine ne bouge pas. Le panneau Son de l'atelier fait la même chose, plan par plan.
5. **Juger et regarder** : un juge examine le doublage (le texte, la durée, les lèvres, l'adaptation), un autre les sous-titres. La version doublée se regarde dans l'Aperçu de l'atelier (« Doublée : ... ») ; un lien de visionnage dans cette langue la montre ; le master la tire (`/video-master`). Un montage n'a qu'un master, sans langue : poser le master doublé sur le montage remplace celui d'origine, et Claude te le dit avant.

## Ce que ça crée pour vous

- La langue ajoutée au film, avec ses sous-titres
- Les répliques traduites, retouchables à la main
- Les voix doublées de chaque réplique, sur la piste Voix de la langue, avec leur transcription et leur débordement
- Pour les plans où la bouche est à l'image : une prise aux lèvres refaites dans cette langue, si tu as accepté le devis
- Le jugement du doublage et des sous-titres
- Une version doublée qui se regarde dans l'Aperçu

Ce qui n'est pas fait : la version d'origine (ses voix, ses prises) n'est pas modifiée, et aucun plan n'est allongé pour faire tenir une voix trop longue.

## Prérequis

- Un accès à l'atelier enregistré (`/start-hypermovie` ou `/video-connect`)
- Node.js installé sur ton ordinateur, et ffmpeg pour monter les voix calées
- Dans Mon compte : une clé OpenAI ou Anthropic (traduire), une clé ElevenLabs (doubler), et une clé fal pour refaire les lèvres
- Des répliques posées dans les séquences, et la voix de chaque personnage qui parle (`/video-voix`)
- Ton oui sur le devis de chaque étape

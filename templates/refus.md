# Quand une génération est refusée

> Ce document sert à toutes les commandes qui dépensent : `/video-animatique`
> (les plans-clés), `/video-plans` (les prises), `/video-son` (voix, bruits,
> musique), `/video-doublage`, `/video-master` (l'agrandissement) et
> `/video-production` (qui enchaîne tout).

Une génération refusée porte sa **raison**, typée par l'atelier, et sa
**conduite**. On suit la conduite, on ne la devine pas.

| Raison | Ce que ça veut dire | Conduite |
|---|---|---|
| `refus_securite` | le fournisseur refuse le contenu (un visage trop réaliste chez BytePlus, une violence, une marque) | reformuler ou dessiner autrement (un plan-clé plus dessiné, un cadrage plus large) ; jamais insister à l'identique. Un refus ne coûte rien, il est noté au journal |
| `credit_epuise` | le compte du fournisseur (BytePlus, fal, ElevenLabs, OpenAI) n'a plus de crédit | **s'arrêter** : rien ne passera avant un rechargement. Le dire, avec ce qui reste à faire |
| `plafond_facturation` | le plafond de dépense mensuel du compte du fournisseur est atteint | **s'arrêter** : la personne le relève chez le fournisseur |
| `cle_refusee` | la clé de Mon compte est révoquée, mal copiée, ou sans droit sur ce modèle (un modèle Seedance non activé chez BytePlus : `ModelNotOpen`) | **s'arrêter** et renvoyer vers Mon compte (ou la console du fournisseur pour activer le modèle) |
| `limite_debit` | trop de demandes à la fois | attendre et réessayer, une à la fois |
| `autre` | réseau, incident chez le fournisseur | réessayer une fois plus tard ; une prise en cours chez le fournisseur n'est pas perdue |

**Les plafonds du projet** (tours par plan, budget d'une séquence, du projet)
arrêtent AVANT la dépense : l'atelier refuse de lancer et le dit. On
s'arrête, on le dit ; le plafond se relève dans les réglages du film, par la
personne seulement.

## Ce qu'on ne fait jamais

- **Relancer en boucle.** Trois tours au plus par plan ; au-delà, on change de
  façon de faire (un autre plan-clé, une autre durée, un autre modèle) et on le
  dit.
- **Contourner un refus de sécurité** en déguisant la demande. Le refus dit
  quelque chose du contenu : on change le contenu.
- **Dépenser sans devis.** Toute dépense s'annonce (par plan, et le total), et
  attend un oui explicite.

## Un arrêt n'est pas un échec du plan

Un arrêt pour crédit, plafond ou clé laisse le film exactement où il était :
les prises faites restent, les plans-clés aussi. On reprend là où l'on s'est
arrêté, une fois la cause levée.

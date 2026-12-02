---
slug: "/blog/audit-netlinking"
title: "Audit netlinking : analyser ses liens entrants"
meta-description: "Comment faire un audit netlinking avec la Search Console : lister les sites qui vous lient, lire les ancres, récupérer les liens perdus, repérer les liens à risque selon les règles de Google."
intention: "audit netlinking (246 impr., pos. 68,9 sur /blog/audit-seo). Dossier Netlinking, mère /netlinking-relations-presse. /blog/audit-seo garde l'audit complet ; cette page détaille la procédure sur les liens entrants seulement."
---

# Comment faire un audit netlinking ?

Un dirigeant reçoit un mail : « Votre site reçoit des liens toxiques, nous pouvons les nettoyer. » Il ouvre la Search Console, voit une longue liste de domaines inconnus, et ne sait pas s'il doit s'inquiéter. Un audit netlinking sert à répondre à cette question avec méthode, avant de dépenser un euro en liens.

**En bref :** un audit netlinking est l'analyse des liens qui pointent vers votre site depuis d'autres sites. Il se fait en cinq contrôles : la liste des domaines qui vous lient, les pages qu'ils visent, les ancres utilisées, les liens perdus à récupérer, et les liens qui pourraient enfreindre les règles de Google sur le spam. Le rapport « Liens » de la Search Console, gratuit, suffit pour commencer.

Cette page détaille la partie « liens entrants » d'un audit. Pour l'audit complet du site (technique, contenus, maillage interne, liens), voyez la [méthode complète de l'audit SEO](/blog/audit-seo).

## Où trouver la liste de vos liens entrants ?

Dans la Search Console, rapport « Liens », colonne « Liens externes ». Google y montre vos pages les plus liées, les principaux sites qui vous lient et les principaux textes d'ancrage ([aide Search Console](https://support.google.com/webmasters/answer/9049606?hl=fr)).

Exportez les trois tableaux. Gardez en tête les limites que Google indique lui-même :

- le rapport est un **échantillon**, pas une liste complète ;
- les tableaux s'arrêtent à 1 000 lignes ;
- il peut contenir des liens supprimés depuis ;
- il ne dit pas si un lien est en `nofollow`.

Un outil payant (Ahrefs, Semrush, Majestic) complète la vue, mais il ne voit pas le web comme Google. Pour une PME, la Search Console donne déjà l'essentiel.

## Quels sont les cinq contrôles d'un audit netlinking ?

Qui vous lie, vers quelles pages, avec quelles ancres, quels liens sont perdus, et lesquels sont à risque. Notez vos réponses dans un tableau, domaine par domaine.

### 1. Qui vous lie ?

Pour chaque domaine, notez son sujet, sa zone et s'il a de vrais lecteurs. Ouvrez le site : publie-t-il encore ? Parle-t-il de votre métier ou de votre ville ? Un annuaire sans visiteurs et un journal local n'ont pas le même poids, même si un outil leur donne le même score.

### 2. Vers quelles pages ?

Le tableau « Principales pages de destination » montre où arrivent les liens. Souvent, presque tout vise l'accueil. C'est normal. Le contrôle utile : vos pages de service reçoivent-elles au moins quelques liens ? Si non, c'est une piste pour la suite, pas un problème à corriger dans l'urgence.

### 3. Quelles ancres ?

L'ancre est le texte cliquable du lien. Un profil naturel contient surtout votre nom, votre adresse web et des formules comme « son site ». Méfiez-vous d'un profil où beaucoup de liens reprennent mot pour mot votre mot-clé (« plombier pas cher Rennes ») : Google cite les liens à ancre optimisée dans des articles ou des communiqués diffusés en masse parmi les exemples de spam de liens ([Google Search Central](https://developers.google.com/search/docs/essentials/spam-policies)).

### 4. Des liens sont-ils perdus ?

Croisez les pages de destination avec votre liste de pages en 404. Un lien qui arrive sur une page supprimée ne sert plus à rien. Une redirection 301 vers la page la plus proche le remet en service. Cherchez aussi les mentions de votre entreprise sans lien : le site qui vous cite déjà accepte souvent d'ajouter l'adresse.

### 5. Des liens sont-ils à risque ?

Google classe comme spam de liens, entre autres ([Google Search Central](https://developers.google.com/search/docs/essentials/spam-policies)) :

- l'achat ou la vente de liens pour le classement ;
- les échanges de liens excessifs ;
- les liens créés par des programmes automatiques ;
- les liens répandus dans le pied de page ou le gabarit de nombreux sites ;
- les liens d'annuaires ou de sites de favoris de faible qualité.

Un lien payé n'est pas interdit en soi : il doit porter l'attribut `rel="sponsored"` (ou `nofollow`), que Google recommande pour les liens publicitaires ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)).

## Faut-il désavouer les liens douteux ?

Presque jamais. Google indique que l'outil de désaveu n'a pas d'utilité pour la majorité des sites. Il le réserve au cas où de nombreux liens artificiels pointent vers vous **et** ont causé, ou risquent de causer, une action manuelle ([aide Search Console](https://support.google.com/webmasters/answer/2648487?hl=fr)).

Avant toute décision, ouvrez le rapport « Actions manuelles » de la Search Console. S'il affiche « Liens artificiels vers votre site », suivez la procédure de Google : exporter les liens, demander leur retrait aux sites, désavouer ce qui reste, puis demander un réexamen ([aide Search Console](https://support.google.com/webmasters/answer/9044175?hl=fr)). S'il n'affiche rien, des liens de sites inconnus ne sont pas une urgence. Le mail sur les « liens toxiques » n'en est pas une non plus.

| Constat | Décision |
|---|---|
| Site réel, sujet ou zone proche | Garder ; entretenir la relation |
| Lien vers une page en 404 | Redirection 301 vers la page la plus proche |
| Mention sans lien | Demander l'ajout du lien |
| Lien payé sans `sponsored` ni `nofollow` | Demander l'ajout de l'attribut ou le retrait |
| Action manuelle « liens artificiels » | Retrait, puis désaveu, puis demande de réexamen |
| Domaines inconnus, sans action manuelle | Ne rien faire |

## Que faire une fois l'audit terminé ?

Comparer, puis construire. Prenez trois concurrents qui sortent devant vous et regardez les sites qui les citent : un annuaire professionnel, un partenaire commun, la presse locale. Ce sont vos premières pistes, et ce sont aussi les sites que les IA lisent quand elles cherchent un prestataire dans votre ville (voir [comment être trouvé sur Google Maps et cité par les IA](/blog/entreprise-locale-recommandee-par-ia)).

Pour obtenir de nouveaux liens et des mentions de marque, achetés sur des sites choisis selon votre thématique et marqués comme Google le demande : [netlinking, achat de liens et de citations pour les IA](/netlinking-relations-presse).

Vous voulez un regard extérieur sur vos liens avant d'acheter quoi que ce soit ? Le **diagnostic offert de 30 minutes** sert à cela : nous ouvrons ensemble votre rapport « Liens » et je vous dis ce qui mérite d'être fait, ou non.

## Questions fréquentes

**Qu'est-ce qu'un audit netlinking ?**
C'est l'analyse des liens qui pointent vers votre site depuis d'autres sites. Il liste les domaines qui vous lient, les pages qu'ils visent et les ancres utilisées. Il repère les liens perdus à récupérer et ceux qui pourraient enfreindre les règles de Google sur le spam de liens. Il se termine par une décision par lien : garder, corriger, demander le retrait, ou ne rien faire.

**Peut-on faire un audit netlinking gratuitement ?**
Oui, pour l'essentiel. Le rapport « Liens » de la Search Console montre les principaux sites qui vous lient, vos pages les plus liées et les principaux textes d'ancrage. Google précise que c'est un échantillon limité à 1 000 lignes par tableau. Un outil payant complète la liste, mais il ne remplace pas la lecture de chaque site, une par une.

**Un score de « liens toxiques » donné par un outil est-il fiable ?**
C'est un indice, pas un verdict. Ces scores sont calculés par chaque éditeur d'outil, pas par Google. Google indique que la plupart des sites n'ont pas besoin de désavouer de liens. La vraie alerte est une action manuelle « liens artificiels » dans la Search Console. Sans elle, ouvrez les sites signalés avant de décider quoi que ce soit.

**Quelle différence entre un audit netlinking et un audit SEO ?**
L'audit netlinking ne regarde que les liens venus d'autres sites. L'audit SEO couvre tout le site : exploration, indexation, contenus, maillage interne, et les liens entrants en une partie. Si vous ne savez pas encore d'où vient votre problème de visibilité, commencez par l'audit SEO. Si le reste est sain et que vous préparez un achat de liens, l'audit netlinking suffit.

## Sources

- [Aide Search Console : rapport sur les liens](https://support.google.com/webmasters/answer/9049606?hl=fr)
- [Google Search Central : règles relatives au spam (spam de liens)](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google Search Central : qualifier ses liens sortants](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)
- [Aide Search Console : désavouer des liens](https://support.google.com/webmasters/answer/2648487?hl=fr)
- [Aide Search Console : rapport sur les actions manuelles](https://support.google.com/webmasters/answer/9044175?hl=fr)

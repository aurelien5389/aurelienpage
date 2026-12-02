---
slug: "/blog/mesurer-demandes-devis-formation"
title: "Suivi des conversions d'un organisme de formation"
meta-description: "Devis intra, demande d'information, pré-inscription, appel : reliez chaque demande à sa formation et à sa source avec GA4, Google Ads et les UTM."
date: "2026-12-02"
---

# Comment mesurer les demandes de devis d'un organisme de formation ?

> **En bref :** séparez quatre demandes : devis intra, demande d'information, pré-inscription inter et appel. Rattachez chacune à sa formation par un champ caché ou la page d'origine, et à sa source : Google naturel, annonce, assistant IA, plateforme ou salon. Suivez-les comme événements clés dans GA4 et conversions dans Google Ads, dans le respect du consentement. Puis lisez un tableau simple, une fois par mois, formation par formation.

Une entreprise veut un devis pour douze salariés. Une personne demande si sa formation est finançable. Une autre se pré-inscrit à la session de mars. Une quatrième appelle. Si tout arrive sous le nom « contact », vous ne savez pas quelle formation se vend, ni grâce à quoi.

Je travaille en organisme de formation depuis plus de 5 ans : responsable SEO et content manager de 2017 à 2019, chargé de web marketing depuis 2024. Le problème revient partout : des demandes arrivent, sans formation ni source.

## Quelles demandes faut-il distinguer ?

Quatre, au minimum. Elles n'ont ni la même valeur, ni le même délai, ni le même interlocuteur.

| Demande | Qui la fait ? | Ce qu'elle annonce |
|---|---|---|
| Devis intra | Une entreprise, pour un groupe de salariés | Une session dédiée, souvent la demande la plus lourde à traiter |
| Demande d'information | Un particulier ou un salarié, souvent sur le financement ou les dates | Un projet encore ouvert, parfois lointain |
| Pré-inscription inter | Une personne qui vise une session datée | Une place à confirmer sur une session existante |
| Appel | N'importe lequel des trois | Une urgence ou une question précise |

Gardez à part le téléchargement d'un programme ou l'inscription à une lettre d'information. Ce ne sont pas des demandes.

Un seul formulaire suffit, avec un choix « devis entreprise, information ou pré-inscription », à condition que ce choix soit transmis à vos outils de mesure.

## Comment relier chaque demande à sa formation ?

Avec un champ caché ou la page d'origine. Sans ce lien, vous savez combien de demandes arrivent, mais pas sur quoi.

Deux méthodes simples :

- **le champ caché** : sur chaque fiche formation, le formulaire contient un champ invisible rempli avec l'intitulé ou le code de la formation. Il arrive dans le mail et dans votre tableur avec la demande ;
- **la page d'origine** : le formulaire enregistre l'adresse de la page où il a été envoyé. Si chaque formation a sa page, l'adresse dit la formation.

Pour les appels, le lien se fait à la main. La personne qui décroche note la formation demandée et la façon dont l'appelant vous a connu. Une ligne de tableur suffit.

Ce lien montre aussi quelles sessions se remplissent par le site. Pour une session en retard, voir [comment remplir une session de formation ?](/blog/remplir-session-formation)

## Comment savoir d'où vient chaque demande ?

En combinant ce que les outils mesurent et ce que la personne déclare.

**Google naturel.** Ces visites viennent du travail sur vos fiches formations, voir [l'accompagnement SEO](/accompagnement-seo).

**Les annonces.** Le taggage automatique de Google Ads ajoute un identifiant de clic (GCLID) aux adresses de vos annonces. Analytics s'en sert pour retrouver la campagne, le mot clé et le coût du clic ([Aide Google Ads](https://support.google.com/google-ads/answer/1752125?hl=fr)). Pour les autres régies, ajoutez vous-même des paramètres UTM.

**Les assistants IA.** Certains visiteurs arrivent d'un assistant conversationnel qui a cité votre site : repérez-le dans le rapport des sources d'Analytics. D'autres lisent la réponse, puis tapent votre nom dans Google. Seule une question dans le formulaire les révèle.

**Les plateformes.** Les demandes reçues par une plateforme de réservation ou de financement n'arrivent souvent pas sur votre site. Comptez-les à part, avec la formation concernée.

**Les salons et la documentation papier.** Un QR code qui pointe vers une adresse avec UTM rend ces contacts visibles dans Analytics.

Les paramètres UTM se placent à la fin d'une adresse. Google demande de toujours renseigner `utm_source`, `utm_medium` et `utm_campaign`. Sinon, les rapports affichent « (not set) » ([Aide Google Analytics](https://support.google.com/analytics/answer/10917952?hl=fr)). Exemple pour un salon : `utm_source=salon-emploi`, `utm_medium=qr-code`, `utm_campaign=sessions-2027`. Écrivez-les toujours en minuscules : sinon « Salon » et « salon » deviennent deux sources.

Ajoutez enfin au formulaire une question courte : « Comment nous avez-vous connus ? » Elle rattrape ce que les outils ne voient pas : bouche-à-oreille, assistant IA, conseiller en évolution professionnelle.

## Quels événements GA4 et quelles conversions Google Ads créer ?

Un événement par envoi de demande, avec des paramètres qui disent quoi et pour quelle formation.

Dans Google Analytics 4, Google propose l'événement recommandé `generate_lead` pour mesurer un prospect généré, par exemple par un formulaire. Il accepte un paramètre `lead_source`, qui indique la source du prospect ([Google for Developers](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag)). Ajoutez vos propres paramètres : le type de demande (devis intra, information, pré-inscription) et la formation, repris du champ caché.

Marquez ensuite l'événement comme **événement clé**, en cliquant sur l'étoile dans la liste des événements. Une propriété standard accepte jusqu'à 30 événements clés. Les rapports standards peuvent demander jusqu'à 24 heures pour refléter le changement ([Aide Google Analytics](https://support.google.com/analytics/answer/13128484?hl=fr)).

Dans Google Ads, vous créez les conversions à partir de ces événements clés ou avec la balise Google Ads. Pour les appels, Google distingue les appels à partir des annonces et les appels vers le numéro affiché sur votre site. Vous fixez vous-même la durée minimale à partir de laquelle un appel compte comme conversion ([Aide Google Ads](https://support.google.com/google-ads/answer/6095882?hl=fr)). Un appel de quelques secondes est rarement une demande.

Quelles demandes donner aux enchères de Google ? Le devis intra, la pré-inscription et l'appel, presque toujours. La demande d'information dépend de votre public : si elle mène rarement à une inscription, gardez-la en observation. Les réglages (action principale ou secondaire, comptage, test avec Tag Assistant) sont détaillés dans [comment vérifier le suivi des conversions Google Ads ?](/blog/suivi-conversions-google-ads)

Plus tard, Google Ads accepte aussi l'import de conversions hors ligne, depuis un fichier ou une API ([Aide Google Ads](https://support.google.com/google-ads/answer/1722022?hl=fr)). Vous signalez alors quelles demandes sont devenues des inscriptions. C'est utile quand le volume le justifie.

## Que change le consentement RGPD ?

Tout, pour les chiffres publicitaires. La CNIL soumet au consentement préalable les cookies liés à la publicité personnalisée, et plus largement ceux qui ne servent pas exclusivement à la communication ou à un service demandé par l'utilisateur. Le visiteur doit pouvoir accepter ou refuser avec le même degré de simplicité ([CNIL](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/que-dit-la-loi)).

Certains outils de mesure d'audience peuvent être exemptés, sous conditions strictes. Ils doivent servir uniquement à mesurer l'audience pour le compte de l'éditeur, produire des statistiques anonymes et ne pas recouper les données avec d'autres traitements ([CNIL](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience)). Un suivi des conversions publicitaires, qui sert aussi la régie, sort de ce cadre. Il attend l'accord du visiteur.

Le mode Consentement de Google ne remplace pas votre bandeau. Il ne fournit ni bannière ni widget : il adapte les balises au choix recueilli par votre bandeau ([Aide Google Ads](https://support.google.com/google-ads/answer/10000067?hl=fr)). En mise en œuvre de base, aucune donnée n'est transmise à Google avant l'interaction avec la bannière. En mise en œuvre avancée, les balises envoient des signaux sans cookie en cas de refus, et Google modélise une partie des conversions (même source).

Conséquence : Google Ads et Analytics afficheront moins de demandes que vous n'en recevez. C'est normal. Votre tableur reste la référence ; les outils servent à comparer les sources entre elles.

## À quoi ressemble un tableau de bord mensuel par formation ?

À une seule page, remplie le premier lundi du mois. Une ligne par formation, une colonne par type de demande, puis la source principale.

**Exemple fictif :**

| Formation | Devis intra | Informations | Pré-inscriptions | Appels | Source principale | Décision du mois |
|---|---|---|---|---|---|---|
| Prise de parole en public | 3 | 5 | 2 | 4 | Annonces Google | Garder la campagne, revoir la page des dates |
| Management d'équipe | 1 | 8 | 0 | 1 | Google naturel | Ajouter les dates de session sur la fiche |
| Bureautique | 0 | 6 | 1 | 2 | Assistant IA (déclaré) | Compléter la fiche avec prix et financement |
| Gestion de projet | 2 | 1 | 3 | 3 | Salon (QR code) | Reprendre le QR code au prochain salon |

Trois questions à poser devant ce tableau, chaque mois :

1. Quelle formation reçoit des demandes d'information mais aucune pré-inscription ? La fiche manque souvent de dates, de prix ou de modalités de financement.
2. Quelle source apporte des devis intra, et laquelle n'apporte que des questions ? Le budget publicitaire suit la réponse.
3. Quelle formation importante ne reçoit rien ? Ni annonce ni contenu ne la portent encore.

Ces chiffres viennent de votre tableur de demandes, complété par Analytics et Google Ads pour la source. Un tableau tenu chaque mois vaut mieux qu'un outil complet que personne n'ouvre.

Si vous lancez des annonces sur des formations éligibles au CPF, lisez aussi [comment faire de la publicité pour un organisme de formation éligible au CPF ?](/blog/publicite-organisme-formation-cpf) 

[[diagnostic]] Vous ne savez pas quelles formations vos demandes concernent, ni d'où elles viennent ? En 30 minutes, nous regardons vos formulaires, vos sources et ce qu'il faudrait mesurer. Le diagnostic est offert : réservez-le depuis [la page dédiée aux organismes de formation](/organismes-de-formation).

Je suis [consultant Google Ads](/consultant-google-ads), formé au media buying (Ades Bootcamp), et je travaille en organisme de formation depuis plus de 5 ans. La mise en place des campagnes inclut le suivi des demandes (devis, information, pré-inscription, appel), vérifié avant la première diffusion. Le suivi mensuel reprend ce tableau chaque mois. Le budget publicitaire est distinct de mes honoraires : vous le payez directement à Google. Je ne promets ni nombre d'inscrits ni coût par inscrit : cela dépend de vos formations, de votre public et de votre budget. Les tarifs sont sur [la page organismes de formation](/organismes-de-formation).

## Questions fréquentes

**Comment savoir si une demande vient d'un assistant IA ?**
En partie seulement. Analytics montre les visites venues d'un site d'assistant conversationnel, dans le rapport des sources. Mais beaucoup de personnes lisent la réponse puis cherchent votre nom sur Google : la visite apparaît alors comme une recherche. Une question « Comment nous avez-vous connus ? » dans le formulaire rattrape une partie de ces cas.

**Pourquoi Google Ads compte-t-il moins de demandes que ma boîte mail ?**
D'abord à cause du consentement. Le suivi des conversions publicitaires attend l'accord du visiteur, et une partie des visiteurs refuse. Avec le mode Consentement avancé, Google modélise une partie des conversions manquantes. Ensuite, beaucoup de demandes ne viennent pas des annonces : Google naturel, plateformes, salons, bouche-à-oreille. Votre tableur reste la référence.

**Combien de temps avant de voir les premières données ?**
Dans Analytics, un événement marqué comme événement clé apparaît dans les rapports standards en 24 heures au plus, d'après Google. Pour juger une formation, il faut plus longtemps : un mois complet donne une première lecture, plusieurs mois une tendance. Les formations à faible volume demandent plus de patience avant toute conclusion.

## Sources

- [Aide Google Analytics : marquer des événements comme événements clés](https://support.google.com/analytics/answer/13128484?hl=fr)
- [Aide Google Analytics : collecter des données sur les campagnes avec des URL personnalisées](https://support.google.com/analytics/answer/10917952?hl=fr)
- [Google for Developers : événements recommandés GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag)
- [Aide Google Ads : à propos de la mesure des conversions](https://support.google.com/google-ads/answer/1722022?hl=fr)
- [Aide Google Ads : mesurer les appels à partir d'annonces](https://support.google.com/google-ads/answer/6095882?hl=fr)
- [Aide Google Ads : taggage automatique](https://support.google.com/google-ads/answer/1752125?hl=fr)
- [Aide Google Ads : à propos du mode Consentement](https://support.google.com/google-ads/answer/10000067?hl=fr)
- [CNIL : cookies et traceurs, que dit la loi ?](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/que-dit-la-loi)
- [CNIL : cookies, solutions pour les outils de mesure d'audience](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience)

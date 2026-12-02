---
slug: "/blog/suivi-conversions-google-ads"
title: "Comment vérifier le suivi des conversions Google Ads ?"
meta-description: "État du suivi, Tag Assistant, actions principales, appels, consentement : la liste de contrôle pour savoir si Google Ads compte les bonnes demandes."
date: "2026-12-02"
---

# Comment vérifier le suivi des conversions Google Ads ?

> **En bref :** ouvrez la synthèse des conversions dans le menu Objectifs et lisez l'état de chaque action. Testez ensuite chaque action avec Tag Assistant, en remplissant vous-même le formulaire ou en cliquant sur le numéro. Vérifiez enfin trois réglages : action principale ou secondaire, comptabilisation « une » ou « toutes », et respect du consentement aux cookies.

Un compte Google Ads peut dépenser pendant des mois sur de mauvais chiffres. Il compte une visite de page comme une demande, compte deux fois le même formulaire, ou ne compte rien du tout. Les enchères automatiques apprennent alors sur des données fausses. C'est pourquoi je vérifie le suivi avant toute diffusion, et c'est la première chose que je regarde sur un compte existant.

## Qu'est-ce qu'une conversion dans Google Ads ?

Une conversion est une action que vous choisissez de suivre parce qu'elle a de la valeur pour votre entreprise ([Aide Google Ads](https://support.google.com/google-ads/answer/1722022?hl=fr)). Google en distingue plusieurs familles : les actions sur votre site (formulaire envoyé, achat, inscription), les appels téléphoniques, les actions dans une application et les conversions importées, par exemple des ventes conclues hors ligne (même source).

Pour une PME locale, les conversions utiles sont presque toujours : un **formulaire de contact envoyé**, un **appel** et, si elle existe, une **prise de rendez-vous**. Un clic sur une annonce n'est pas une demande. Une visite de la page contact non plus.

## Comment lire l'état du suivi ?

Dans la synthèse des conversions, chaque action affiche un état. Google en décrit plusieurs ([Aide Google Ads](https://support.google.com/google-ads/answer/1722021?hl=fr)) :

| État | Ce que cela veut dire | Que faire ? |
|---|---|---|
| Actif | Le suivi fonctionne comme prévu | Contrôler quand même les réglages ci-dessous |
| Attention requise | Une action est nécessaire, l'enregistrement n'est pas totalement interrompu | Lire le détail du message et corriger |
| Mauvaise configuration | Les conversions ne sont plus enregistrées du tout | Corriger la balise ou le paramétrage avant de diffuser |
| En attente de conversions | Aucune conversion depuis 7 jours | Normal si l'action a moins de 48 heures, si les campagnes sont en veille ou si le trafic est faible. Sinon, tester l'action |
| Supprimée | Action retirée ou archivée à la main | Vérifier qu'elle n'était pas utile |

Un état vert ne suffit pas. Il dit que la balise envoie des données, pas qu'elle compte la bonne action.

## Comment tester une action avec Tag Assistant ?

En déclenchant vous-même la conversion pendant que Tag Assistant observe le site. Google décrit la marche à suivre ([Aide Google Ads](https://support.google.com/google-ads/answer/10989978?hl=fr)) :

1. Dans le menu **Objectifs**, ouvrez la **Synthèse**, puis cliquez sur **Afficher toutes les actions de conversion**.
2. Repérez une action à l'état « Non validé », « Balise inactive » ou « Attention requise ». Pointez sur l'état, puis cliquez sur **Résoudre le problème**, puis **Continuer**.
3. Dans la fenêtre Tag Assistant, saisissez l'adresse d'une page d'arrivée ou de l'accueil, puis cliquez sur **Connexion**. Votre site s'ouvre dans un nouvel onglet.
4. Faites l'action pour de vrai : envoyez le formulaire, cliquez sur le numéro, prenez un rendez-vous de test. Puis cliquez sur **Terminer**.
5. Lisez la page des résultats de dépannage, fermez Tag Assistant et actualisez la page des conversions.

Une fois l'action validée, son état passe à « Aucune conversion récente », puis à « Enregistrement de conversions » quand de vraies conversions arrivent (même source).

Mon conseil : prévenez la personne qui reçoit les formulaires. Une demande de test au nom de « Test suivi Google Ads » évite une réponse commerciale inutile.

## Quels réglages vérifier sur chaque action ?

Trois réglages faussent souvent les chiffres sans déclencher d'alerte.

**Action principale ou secondaire.** Les actions principales sont comptées dans la colonne « Conversions » et servent aux enchères. Les actions secondaires n'apparaissent que dans « Toutes les conversions », à titre d'observation ([Aide Google Ads](https://support.google.com/google-ads/answer/11461796?hl=fr)). Une visite de page en action principale fait enchérir Google sur de simples visites. Gardez en principales les vraies demandes.

**Comptabilisation « une » ou « toutes ».** Google recommande « Toutes les conversions » pour suivre des ventes, et « Une seule conversion » pour des prospects : un seul prospect est alors compté par clic sur une annonce ([Aide Google Ads](https://support.google.com/google-ads/answer/3438531?hl=fr)). Pour une PME qui reçoit des demandes de devis, « une » est presque toujours le bon choix. Avec « toutes », une personne qui envoie deux fois le formulaire compte double.

**Appels.** Les composants Appel ajoutent votre numéro aux annonces. Avec le suivi des appels, qui utilise des numéros de transfert Google et ne fonctionne que sur le Réseau de Recherche, les appels peuvent être comptés comme conversions ; Google crée alors par défaut une action « Appel à partir d'une annonce » ([Aide Google Ads](https://support.google.com/google-ads/answer/2453991?hl=fr)). Vérifiez qu'elle existe et qu'elle est bien principale si les appels sont votre première source de demandes.

## Le consentement aux cookies change-t-il les chiffres ?

Oui. Le mode Consentement transmet à Google le choix fait par le visiteur dans votre bandeau de cookies ; il ne remplace pas ce bandeau ([Aide Google Ads](https://support.google.com/google-ads/answer/10000067?hl=fr)). Quand le visiteur refuse, les balises ne déposent pas de cookies. Dans la mise en œuvre de base, aucune donnée n'est envoyée. Dans la mise en œuvre avancée, des signaux sans cookie servent à modéliser une partie des conversions manquantes (même source).

Deux contrôles à faire :

- refusez les cookies dans votre bandeau, puis vérifiez avec Tag Assistant que les balises respectent ce refus ;
- acceptez-les, puis vérifiez que la conversion remonte bien.

Attendez-vous donc à moins de conversions dans Google Ads que de demandes réelles. C'est normal. Comparez de temps en temps avec votre boîte mail ou votre agenda.

## Et si vous importez les conversions depuis Google Analytics 4 ?

Prévoyez un délai. Google indique qu'après l'association des comptes ou le marquage d'un événement comme événement clé, la prise en compte peut demander 24 à 48 heures ([Aide Google Ads](https://support.google.com/google-ads/answer/1722022?hl=fr)). Ne concluez pas à une panne le jour même. Vérifiez aussi que la même demande n'est pas comptée deux fois, une fois par la balise Google Ads et une fois par l'import Analytics, toutes deux en action principale.

## La liste de contrôle

1. Chaque vraie demande (formulaire, appel, rendez-vous) a son action de conversion.
2. Aucune action n'est en « Mauvaise configuration » ni en « Attention requise » non traitée.
3. Chaque action a été testée avec Tag Assistant, en déclenchant la conversion pour de vrai.
4. Seules les vraies demandes sont en actions principales.
5. Les demandes de contact sont comptées « une » fois par clic.
6. Le suivi des appels est actif si vous affichez votre numéro dans les annonces.
7. Les balises respectent le refus des cookies.
8. Une même demande n'est pas comptée deux fois (balise Google Ads et import Analytics).

Une fois ce suivi fiable, le budget se pilote sur des demandes, et plus sur des clics. Le budget lui-même se calcule ainsi : [quel budget minimum pour une campagne Google Ads ?](/reponses/budget-minimum-google-ads) Pour savoir si la publicité est le bon point de départ : [Google Ads ou SEO : par quoi commencer ?](/blog/google-ads-ou-seo)

[[diagnostic]] Vous voulez savoir si votre compte compte les bonnes demandes ? En 30 minutes, nous ouvrons ensemble votre synthèse des conversions.

Ce contrôle fait partie de la mise en place que je propose comme [consultant Google Ads](/consultant-google-ads) : le suivi des conversions est vérifié avant la première diffusion, puis consigné dans le document remis. La mise en place est offerte avec au moins 3 mois de suivi, sinon 290 €. Le suivi coûte 290 € par mois jusqu'à 1 500 € de budget publicitaire par mois. Le budget publicitaire est à part : vous le payez directement à Google. TVA non applicable, article 293 B du CGI. Je démarre à temps plein en 2027 : ces tarifs de lancement valent pour mes 10 premiers clients ou jusqu'au 31 mars 2027.

## Questions fréquentes

**Combien de temps après le test la conversion apparaît-elle ?**
Cela dépend de la source. Après un test avec Tag Assistant, l'état de l'action passe à « Aucune conversion récente » une fois la balise validée, puis à « Enregistrement de conversions » quand de vraies conversions arrivent. Pour les conversions importées depuis Google Analytics, Google indique un délai de 24 à 48 heures après l'association ou le marquage de l'événement clé.

**Pourquoi Google Ads compte-t-il moins de demandes que ma boîte mail ?**
Le plus souvent à cause du consentement. Quand un visiteur refuse les cookies, les balises n'en déposent pas, et une partie des conversions n'est pas mesurée directement. Avec le mode Consentement avancé, Google modélise une partie des conversions manquantes. D'autres causes existent : une action mal configurée, ou une demande venue d'une recherche naturelle et non d'une annonce.

**Faut-il compter une conversion ou toutes les conversions ?**
Pour des demandes de contact, Google recommande « Une seule conversion » : un seul prospect est compté par clic sur une annonce. « Toutes les conversions » est recommandé pour des ventes, où chaque achat compte. Pour une PME qui reçoit des demandes de devis ou des appels, « une » donne des chiffres plus proches de la réalité.

**Une visite de la page de remerciement est-elle une bonne conversion ?**
Oui, si cette page ne s'affiche qu'après l'envoi du formulaire et ne peut pas être visitée autrement. Vérifiez qu'elle n'est pas liée depuis le menu ni indexée par Google. Une visite de la page contact, elle, n'est pas une demande : la mettre en action principale fait enchérir Google sur de simples visites.

**Puis-je vérifier le suivi moi-même ?**
Oui. Les étapes de cette page suivent l'aide Google Ads : lire l'état de chaque action, la tester avec Tag Assistant, puis contrôler les réglages. Si une action reste en erreur ou si les chiffres ne correspondent pas à vos demandes réelles, le diagnostic offert de 30 minutes permet de regarder le compte ensemble.

## Sources

- [Aide Google Ads : à propos du suivi des conversions](https://support.google.com/google-ads/answer/1722022?hl=fr)
- [Aide Google Ads : état du suivi des conversions](https://support.google.com/google-ads/answer/1722021?hl=fr)
- [Aide Google Ads : utiliser Tag Assistant pour les actions de conversion non validées ou inactives](https://support.google.com/google-ads/answer/10989978?hl=fr)
- [Aide Google Ads : actions de conversion principales et secondaires](https://support.google.com/google-ads/answer/11461796?hl=fr)
- [Aide Google Ads : options de comptabilisation des conversions](https://support.google.com/google-ads/answer/3438531?hl=fr)
- [Aide Google Ads : composants Appel](https://support.google.com/google-ads/answer/2453991?hl=fr)
- [Aide Google Ads : mode Consentement](https://support.google.com/google-ads/answer/10000067?hl=fr)

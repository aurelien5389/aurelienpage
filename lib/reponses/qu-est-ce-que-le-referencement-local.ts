import type { Lien, Reponse } from './types'
import { S } from './sources'

// Sources propres à cette réponse (aide Google Business Profile, ouvertes et vérifiées le 02/12/2026)
const GBP_CLASSEMENT: Lien = {
  href: 'https://support.google.com/business/answer/7091?hl=fr',
  label: 'Aide Google Business Profile : améliorer son classement local',
}
const GBP_CONSIGNES: Lien = {
  href: 'https://support.google.com/business/answer/3038177?hl=fr',
  label: 'Aide Google Business Profile : consignes de représentation de votre établissement',
}

const r: Reponse = {
  slug: 'qu-est-ce-que-le-referencement-local',
  question: "Qu'est-ce que le référencement local ?",
  theme: 'Référencement local',
  titre: 'Référencement local : définition et critères de Google',
  metaDescription:
    "Le référencement local fait apparaître une entreprise quand on cherche son métier près de chez soi. Définition, les 3 critères de Google (pertinence, distance, proéminence) et par où commencer.",
  reponse:
    "Le **référencement local** est le travail qui fait apparaître une entreprise quand un client cherche son métier près de chez lui, dans Google Maps, dans le bloc de fiches de Google et dans les résultats classiques. Google classe ces résultats selon **trois critères** : la pertinence de la fiche, la distance avec la personne qui cherche et la proéminence de l'établissement.",
  sections: [
    {
      h2: 'À qui sert le référencement local ?',
      corps: `À toute entreprise dont les clients viennent d'une zone précise : un artisan, un commerce, un cabinet, une PME de services. Le client tape « électricien Laval » ou « expert-comptable près de moi », et choisit parmi les premières réponses.

Deux cas se présentent :

- **Vous recevez des clients** (boutique, cabinet, atelier) : votre adresse apparaît sur la fiche et sur la carte.
- **Vous vous déplacez chez eux** (artisan, dépannage, services à domicile) : vous masquez votre adresse et vous déclarez une zone desservie, que Google limite en général à deux heures de trajet ([aide Google Business Profile](${GBP_CONSIGNES.href})).

Le référencement local ne remplace pas le référencement classique. Il le complète sur les recherches qui contiennent une ville, un quartier ou « près de moi ».`,
    },
    {
      h2: 'Quels sont les trois critères de Google ?',
      corps: `La pertinence, la distance et la proéminence. Google les décrit dans l'aide de Google Business Profile ([Google](${GBP_CLASSEMENT.href})) :

1. **La pertinence** : la fiche correspond-elle à la recherche ? Une catégorie juste, des services décrits et des informations complètes aident Google à comprendre ce que vous faites.
2. **La distance** : l'éloignement entre l'établissement et la personne qui cherche. Si elle ne partage pas sa position, Google utilise ce qu'il sait de la recherche.
3. **La proéminence** : l'établissement est-il connu ? Google indique qu'elle tient compte des sites qui parlent de l'entreprise et des avis reçus.

Google précise aussi qu'on ne peut pas payer pour un meilleur classement local. La publicité existe, mais elle est affichée à part et signalée comme telle.`,
    },
    {
      h2: 'Par où commencer quand on est une petite entreprise ?',
      corps: `Par la fiche Google Business Profile, gratuite, puis par votre site. Trois étapes, dans cet ordre :

1. **Une fiche complète et exacte** : vrai nom, catégorie principale, adresse ou zone, horaires, description, photos. Le détail champ par champ est dans [comment optimiser sa fiche Google Business Profile ?](/blog/optimiser-fiche-google-business-profile)
2. **Un site qui dit où vous travaillez**, en texte : la ville, la zone, les services, avec les mêmes coordonnées que la fiche. Google rappelle que des pages utiles, écrites pour les lecteurs, l'aident à comprendre un site ([Google Search Central](${S.googleStarter.href})).
3. **Des avis et des mentions** : demandez un avis à chaque client, sans contrepartie, et faites-vous citer par les sites de votre ville (chambre de commerce, réseaux, presse locale).

Les mêmes signaux comptent quand un client pose la question à une IA. Google indique que ses fonctions d'IA s'appuient sur son index, sans exigence technique supplémentaire ([Google Search Central](${S.googleIa.href})). Le lien entre fiche, site, annuaires et réponses des IA est détaillé dans [comment être trouvé sur Google Maps et cité par les IA ?](/blog/entreprise-locale-recommandee-par-ia)`,
    },
  ],
  tableau: {
    titre: 'Les trois critères du classement local, et ce que vous pouvez faire',
    colonnes: ['Critère', 'Ce que Google regarde', 'Ce que vous pouvez faire'],
    lignes: [
      ['Pertinence', 'La fiche correspond-elle à la recherche ?', 'Catégorie juste, services décrits, fiche complète'],
      ['Distance', "Éloignement entre l'établissement et la personne qui cherche", 'Adresse exacte ou zone desservie réelle'],
      ['Proéminence', "Notoriété : sites qui parlent de l'entreprise, avis", 'Avis demandés sans contrepartie, mentions locales'],
      ['Paiement', 'Aucun effet sur le classement local', 'Méfiez-vous de qui promet la première place'],
    ],
  },
  sources: [GBP_CLASSEMENT, GBP_CONSIGNES, S.googleStarter, S.googleIa],
  fiche: {
    href: '/consultant-seo-rennes',
    label: 'Consultant SEO à Rennes',
    texte:
      "Votre entreprise est à Rennes, à Laval ou autour ? Je suis consultant SEO et GEO, basé entre les deux villes, siège à Laval : voir aussi [consultant SEO et GEO à Laval (Mayenne)](/consultant-seo-laval). Pour savoir où vous en êtes, réservez le **diagnostic offert de 30 minutes**.",
  },
  faq: [
    {
      q: 'Quelle différence entre référencement local et référencement naturel ?',
      a: "Le référencement naturel (SEO) vise toutes les recherches qui concernent votre activité. Le référencement local vise celles qui ont une intention de proximité : une ville, un quartier, « près de moi ». Il ajoute la fiche Google Business Profile, la carte et les avis. Les deux se complètent : la fiche renvoie vers le site, et le site confirme ce que dit la fiche.",
    },
    {
      q: 'Faut-il une adresse physique pour faire du référencement local ?',
      a: "Il faut un établissement réel, mais l'adresse peut être masquée. Une entreprise qui se déplace chez ses clients déclare une zone desservie. Google refuse en revanche les bureaux virtuels et les boîtes postales comme adresse. Sans adresse, la distance se calcule à partir de la zone que vous déclarez.",
    },
    {
      q: 'Combien de temps faut-il pour voir un effet ?',
      a: "Les corrections de la fiche s'affichent une fois examinées par Google. La proéminence, elle, se construit sur des mois : avis, mentions, liens. Personne ne peut garantir une position. Les délais du référencement en général sont détaillés dans [combien de temps faut-il pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)",
    },
  ],
  publie: '2026-12-02',
}

export default r

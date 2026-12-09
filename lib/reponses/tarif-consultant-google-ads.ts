import type { Lien, Reponse } from './types'
import { S } from './sources'
import { LANCEMENT, TVA } from '@/lib/fiche-commun'

// Refonte 2027, refonte/cocons-2027.md partie 4, page n° 6 (dossier « Publicité Google Ads »).
// Règles : aucune promesse de résultat, budget publicitaire distinct des honoraires.
// Relevé Balise du 08/12/2026 : H1 aligné sur la question posée aux IA. Prix : grille de /cout-prestation-seo.
// Aucun chiffre de marché sans source primaire (fourchettes Codeur.com et relevé rennais retirés le 09/12/2026).
const ADS_TIERS: Lien = {
  href: 'https://support.google.com/adspolicy/answer/6086450?hl=fr',
  label: 'Règles Google Ads : règlement relatif aux partenaires tiers',
}
const ADS_CONVERSIONS: Lien = {
  href: 'https://support.google.com/google-ads/answer/1722022?hl=fr',
  label: 'Aide Google Ads : à propos de la mesure des conversions',
}

const r: Reponse = {
  slug: 'tarif-consultant-google-ads',
  question: 'Combien coûte la gestion de Google Ads pour une PME ?',
  theme: 'Google Ads',
  titre: "Tarif d'un consultant Google Ads : ce que vous payez",
  metaDescription:
    "Mise en place offerte avec 3 mois de suivi, sinon 290 €, puis 290 € ou 450 € par mois. Le budget publicitaire est à part, payé directement à Google.",
  reponse:
    "Pour une PME, ma **gestion Google Ads coûte 290 € par mois** jusqu'à 1 500 € de budget publicitaire, **450 € par mois** de 1 500 à 4 000 €. La **mise en place est offerte** avec au moins 3 mois de suivi, sinon 290 €. Le **budget publicitaire se paie à Google**, sur votre compte. TVA non applicable, article 293 B du CGI.",
  sections: [
    {
      h2: 'Que payez-vous exactement, et à qui ?',
      corps: `Deux choses distinctes : mes honoraires, payés à moi, et votre budget publicitaire, payé à Google.

- **Mise en place** : offerte si vous gardez le suivi au moins 3 mois, sinon **290 €**, une fois. Structure du compte, mots-clés et exclusions, annonces, suivi des conversions vérifié avant la diffusion, tableau de bord Looker Studio et document écrit qui reste à vous.
- **Suivi** : **290 € par mois** pour un budget publicitaire jusqu'à 1 500 € par mois, **450 € par mois** de 1 500 à 4 000 €. Optimisations chaque semaine, rapport mensuel et appel de 30 minutes.
- **Budget publicitaire** : à part. Vous le payez directement à Google, sur un compte à votre nom. Il ne transite jamais par moi.

Sans durée minimale, préavis d'un mois. ${TVA} ${LANCEMENT}`,
    },
    {
      h2: 'Forfait ou pourcentage du budget : quelle différence ?',
      corps: `Un forfait ne bouge pas quand votre budget monte ; un pourcentage, si. Ce que j'observe dans les offres publiées : des forfaits mensuels fixes, et des honoraires calculés en pourcentage de la dépense publicitaire.

Je travaille au forfait. Un pourcentage pousse à dépenser plus, puisque le prestataire gagne davantage quand votre budget augmente. Avec un forfait, si une campagne doit baisser parce qu'elle ne rapporte pas assez de demandes, je vous le dis sans y perdre.

Dans tous les cas, Google demande aux partenaires tiers qui gèrent des comptes de dire à leurs clients s'ils facturent des frais de gestion distincts des frais Google Ads, d'en indiquer le montant sur leurs factures et de fournir des rapports avec les coûts, les clics et les impressions ([Règles Google Ads](${ADS_TIERS.href})). Exigez cette séparation, quel que soit le prestataire.`,
    },
    {
      h2: 'Que fait la gestion mensuelle, concrètement ?',
      corps: `Je règle le compte chaque semaine et je vous rends des comptes chaque mois. Le suivi comprend :

1. **Les mots-clés** : ajout des recherches qui amènent des demandes, exclusion de celles qui dépensent sans résultat.
2. **Les annonces** : textes testés et remplacés quand ils attirent moins de clics.
3. **Le suivi des conversions** : appels, formulaires et demandes de devis comptés et vérifiés. Google indique que cette mesure sert à repérer les mots-clés, les annonces et les campagnes qui incitent le plus vos clients à agir ([Aide Google Ads](${ADS_CONVERSIONS.href})).
4. **Le compte rendu** : un rapport mensuel et un appel de 30 minutes, avec les coûts, les clics et les demandes reçues.

Comparez ce contenu d'une offre à l'autre : nombre de comptes suivis, fréquence des réglages, conversions vérifiées, compte à votre nom. Le détail de la prestation est sur la page [consultant Google Ads](/consultant-google-ads). Pour être trouvé sans payer chaque clic, voyez aussi le [référencement naturel et GEO](/prestations/consultant-seo-geo).`,
    },
    {
      h2: 'Quel budget publicitaire prévoir en plus ?',
      corps: `Google n'impose pas de minimum : vous fixez un budget quotidien moyen par campagne, qui peut être dépassé jusqu'à deux fois un jour donné, dans la limite de 30,4 fois sur le mois ([Aide Google Ads](${S.googleAdsBudget.href})).

Pour une activité locale, je conseille au moins 500 € par mois de budget publicitaire. En dessous, il y a souvent trop peu de clics pour savoir ce qui marche, et mes 290 € d'honoraires pèsent trop lourd face à la dépense. C'est un repère de terrain, pas une règle de Google. Le calcul pas à pas : [quel budget minimum pour une campagne Google Ads ?](/reponses/budget-minimum-google-ads)

Je ne promets ni nombre de contacts ni coût par contact : personne ne peut le faire honnêtement avant d'avoir vu votre marché.`,
    },
  ],
  tableau: {
    titre: 'Honoraires et budget publicitaire : qui paie quoi ?',
    colonnes: ['Poste', 'Prix', 'Payé à'],
    lignes: [
      ['Mise en place', 'Offerte avec au moins 3 mois de suivi, sinon 290 € une fois', 'Aurélien Page'],
      ["Suivi, budget jusqu'à 1 500 € par mois", '290 € par mois', 'Aurélien Page'],
      ['Suivi, budget de 1 500 à 4 000 € par mois', '450 € par mois', 'Aurélien Page'],
      ['Budget publicitaire', 'Fixé par vous, au moins 500 € par mois conseillé', 'Google, sur votre compte'],
    ],
  },
  sources: [S.googleAdsBudget, ADS_TIERS, ADS_CONVERSIONS],
  fiche: {
    href: '/consultant-google-ads',
    label: 'Consultant Google Ads',
    texte:
      "Mise en place offerte avec 3 mois de suivi, suivi dès 290 € par mois, budget publicitaire payé à Google. Pour savoir si Google Ads vous convient, réservez le **diagnostic offert de 30 minutes**.",
  },
  faq: [
    {
      q: 'Le budget publicitaire est-il compris dans les honoraires ?',
      a: "Non. Le budget publicitaire est payé directement à Google par votre entreprise, sur votre propre compte. Mes honoraires sont à part : mise en place offerte avec au moins 3 mois de suivi (sinon 290 €), puis 290 € ou 450 € par mois selon le budget. Je ne prends aucun pourcentage sur vos dépenses.",
    },
    {
      q: "Que se passe-t-il si j'arrête avant 3 mois ?",
      a: "La mise en place vous est alors facturée 290 €, une fois. Le compte Google Ads, le compte Google Analytics et le tableau de bord restent à votre nom, avec leur historique. Je retire mon accès de gestionnaire et vous gardez le document de mise en place.",
    },
    {
      q: 'Combien coûtent ensemble le SEO et Google Ads ?',
      a: "Les deux suivis s'additionnent au prix affiché, sans remise : par exemple 390 € pour le suivi SEO d'un site vitrine local et 290 € pour Google Ads, soit 680 € par mois d'honoraires, budget publicitaire en plus. Les autres prix sont sur la page [tarif d'un consultant SEO](/cout-prestation-seo).",
    },
    {
      q: 'Un consultant Google Ads peut-il garantir des résultats ?',
      a: "Non. Le coût d'un clic et le nombre de demandes dépendent de votre marché, de vos concurrents et de votre site. Un consultant peut garantir le travail fait : structure du compte, suivi des conversions vérifié, optimisations chaque semaine, rapport. Méfiez-vous d'une offre qui promet un coût par contact avant d'avoir vu votre compte.",
    },
  ],
  voirAussi: ['budget-minimum-google-ads', 'combien-coute-un-suivi-seo', 'combien-coute-un-audit-seo'],
  publie: '2026-12-02',
}

export default r

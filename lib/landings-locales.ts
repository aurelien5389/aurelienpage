// Contenus des pages d'atterrissage Google Ads de la campagne « SEO Local Laval Rennes St-Malo » (décembre 2026).
// Faits repris des pages /consultant-seo-laval, /consultant-seo-rennes, /consultant-seo-saint-malo,
// /consultant-seo-dinard et /audit-geo-ia : prix, zones sans frais de déplacement, déroulé.
import type { LandingLocaleData } from '@/components/LandingLocale'

const NBSP = ' '
const q = (s: string) => s.replace(/ \?$/, `${NBSP}?`)

const PRIX =
  'Le diagnostic de 30 minutes est offert. Le relevé de visibilité coûte 190 €, l’audit SEO et GEO 790 €, prix fermes. Le suivi mensuel coûte 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé. TVA non applicable, article 293 B du CGI.'

const GARANTIE =
  'Non. Personne ne peut garantir une position sur Google ni une citation dans une IA. Je vous dis ce qui vous freine, quoi corriger d’abord, et je mesure chaque mois si les actions ont porté. Méfiez-vous d’une offre qui promet la première place.'

const AGENCE =
  'Une agence réunit plusieurs personnes. Je travaille seul : c’est moi qui audite, recommande et suis vos résultats. Si vous avez déjà une agence web, je travaille avec elle et je lui remets des recommandations prêtes à appliquer.'

const DELAI =
  'Une fiche Google corrigée ou une page débloquée peut agir vite. Une page réécrite se juge après quelques semaines. Personne ne peut garantir un délai.'

const SITUATIONS_COMMUNES = [
  {
    titre: 'Vos concurrents sortent avant vous',
    texte: 'Un client tape votre métier et votre ville sur Google. Il trouve trois concurrents. Vous êtes en deuxième page, ou absent.',
  },
  {
    titre: 'Votre site ne vous amène pas de demandes',
    texte: 'Vous avez payé un site. Il est joli. Mais le téléphone ne sonne pas plus qu’avant, et vous ne savez pas pourquoi.',
  },
  {
    titre: 'Les IA citent les autres',
    texte: 'Vous demandez à ChatGPT ou à Perplexity quel prestataire choisir près de chez vous. Il cite des concurrents. Pas vous.',
  },
]

export const LANDING_LAVAL: LandingLocaleData = {
  surtitre: 'Laval et Mayenne · dans vos locaux ou en visio',
  h1: 'Consultant SEO à Laval : soyez trouvé par vos clients sur Google et dans les IA',
  resume:
    'Mon siège est à Laval. J’aide les entreprises lavalloises et mayennaises à sortir sur Google, sur Google Maps et dans les réponses de ChatGPT. Je viens dans vos locaux, sans frais de déplacement. Premier échange : un diagnostic offert de 30 minutes.',
  preuves: ['Siège à Laval, aucun frais de déplacement', 'Consultant SEO depuis 2020', 'Prix affichés, sans engagement', 'Un seul interlocuteur'],
  situations: SITUATIONS_COMMUNES,
  zone: {
    titre: 'Où j’interviens autour de Laval',
    paragraphes: [
      'Laval et son agglomération : Changé, Saint-Berthevin, Bonchamp-lès-Laval, L’Huisserie. Le reste de la Mayenne aussi : Mayenne, Château-Gontier, Évron, Ernée. Sans frais de déplacement.',
      'Si vous vendez en Mayenne, la priorité est souvent votre fiche Google et une page par service. Si vous vendez loin de Laval, comme beaucoup d’industriels et d’entreprises du numérique, la priorité est votre site : une page par produit, par procédé ou par marché.',
      'Un détail que je vérifie toujours : Google confond parfois Laval en Mayenne et Laval au Québec. Écrire « Laval (Mayenne) » au bon endroit aide Google et les IA à vous situer.',
    ],
  },
  etapes: [
    { titre: 'Diagnostic offert', duree: '30 minutes, en visio ou par téléphone', texte: 'Nous regardons votre site, vos clients et vos concurrents. Vous repartez avec 2 ou 3 actions prioritaires.' },
    { titre: 'Relevé ou audit', duree: 'prix ferme, annoncé avant de commencer', texte: 'Je relève vos positions, votre fiche Google et les réponses des IA. Pour l’audit, je contrôle aussi la technique et les contenus.' },
    { titre: 'Restitution à Laval', duree: 'dans vos locaux', texte: 'Je vous présente le plan d’action. Vous l’appliquez seul, avec votre prestataire, ou avec moi en suivi mensuel.' },
  ],
  faq: [
    { q: q('Combien coûte un consultant SEO à Laval ?'), a: PRIX + ' Aucun frais de déplacement à Laval et en Mayenne.' },
    { q: q('Consultant SEO ou agence SEO à Laval ?'), a: AGENCE },
    { q: q('Pouvez-vous garantir la première place sur Google ?'), a: GARANTIE },
    { q: q('Combien de temps avant de voir des résultats ?'), a: DELAI },
  ],
  chapeauFinal: 'Un échange offert pour voir ce que Google et les IA disent de votre entreprise aujourd’hui, et par quoi commencer.',
}

export const LANDING_RENNES: LandingLocaleData = {
  surtitre: 'Rennes et Ille-et-Vilaine · dans vos locaux ou en visio',
  h1: 'Consultant SEO à Rennes : plus de demandes depuis Google et les IA',
  resume:
    'Je travaille entre Rennes et Laval. J’aide les entreprises rennaises à sortir quand un client tape leur métier et « Rennes » sur Google, ou pose la question à une IA. Rendez-vous dans vos locaux, sans frais de déplacement. Premier échange : un diagnostic offert de 30 minutes.',
  preuves: ['Rendez-vous sur place à Rennes, sans frais', 'Consultant SEO depuis 2020', 'Prix affichés, sans engagement', 'Un seul interlocuteur'],
  situations: SITUATIONS_COMMUNES,
  zone: {
    titre: 'Pour quelles entreprises de Rennes ?',
    paragraphes: [
      'PME et sociétés de services de Rennes Métropole, cabinets et professions libérales, artisans du bâtiment, commerces qui reçoivent du public. Toutes celles qui ont déjà un site et veulent en tirer des demandes, pas seulement des visites.',
      'Vos clients ne tapent pas « référencement ». Ils tapent un besoin et une ville : « expert-comptable Cesson-Sévigné », « menuisier près de Saint-Grégoire ». Ou ils demandent à ChatGPT quel cabinet choisir à Rennes. Je construis cette liste de recherches avec vous pendant le diagnostic.',
      'Je me déplace sans frais à Rennes et dans toute l’Ille-et-Vilaine.',
    ],
  },
  etapes: [
    { titre: 'Diagnostic offert', duree: '30 minutes, en visio ou par téléphone', texte: 'Nous regardons votre site, vos clients et vos concurrents rennais. Vous repartez avec 2 ou 3 actions prioritaires.' },
    { titre: 'Relevé ou audit', duree: 'prix ferme, annoncé avant de commencer', texte: 'Je relève vos positions sur vos recherches rennaises, votre fiche Google et les réponses des IA. Pour l’audit, je contrôle aussi la technique et les contenus.' },
    { titre: 'Restitution à Rennes', duree: 'dans vos locaux ou en visio', texte: 'Je vous présente le plan d’action. Vous l’appliquez seul, avec votre prestataire, ou avec moi en suivi mensuel.' },
  ],
  faq: [
    { q: q('Combien coûte un consultant SEO à Rennes ?'), a: PRIX + ' Le rendez-vous à Rennes ne coûte rien de plus.' },
    { q: q('Consultant SEO ou agence SEO à Rennes ?'), a: AGENCE },
    { q: q('Pouvez-vous garantir la première place sur Google ?'), a: GARANTIE },
    { q: q('Combien de temps avant de voir des résultats ?'), a: DELAI },
  ],
  chapeauFinal: 'Un échange offert pour voir qui sort à votre place sur vos recherches rennaises, et par quoi commencer.',
}

export const LANDING_SAINT_MALO: LandingLocaleData = {
  surtitre: 'Saint-Malo, Dinard et Côte d’Émeraude · sur place ou en visio',
  h1: 'Consultant SEO à Saint-Malo et Dinard : soyez trouvé par vos clients sur Google',
  resume:
    'J’aide hôtels, gîtes, restaurants, commerces, artisans et entreprises de services de la Côte d’Émeraude à sortir sur Google, sur Google Maps et dans les réponses des IA. Je me déplace sans frais à Saint-Malo et à Dinard. Premier échange : un diagnostic offert de 30 minutes.',
  preuves: ['Déplacement sans frais sur la Côte d’Émeraude', 'Consultant SEO depuis 2020', 'Prix affichés, sans engagement', 'Un seul interlocuteur'],
  situations: [
    {
      titre: 'Les plateformes passent avant vous',
      texte: 'Un vacancier cherche un hôtel ou un restaurant à Saint-Malo. Il tombe sur les plateformes et les comparateurs, rarement sur votre site.',
    },
    SITUATIONS_COMMUNES[0],
    SITUATIONS_COMMUNES[2],
  ],
  zone: {
    titre: 'Où j’interviens sur la Côte d’Émeraude',
    paragraphes: [
      'Saint-Malo, Dinard et la Côte d’Émeraude, sans frais de déplacement. Mon siège est à Laval et je travaille aussi depuis Rennes.',
      'Une partie de vos clients ne sont pas de la région. Ils cherchent avant de venir, sur Google Maps ou en demandant à une IA où dormir et manger. Votre fiche Google, vos avis et une page claire par offre pèsent autant que votre site.',
      'Si vous recevez du public, je fais la restitution hors de vos heures de service.',
    ],
  },
  etapes: [
    { titre: 'Diagnostic offert', duree: '30 minutes, en visio ou par téléphone', texte: 'Nous regardons votre site, votre fiche Google et vos concurrents. Vous repartez avec 2 ou 3 actions prioritaires.' },
    { titre: 'Relevé ou audit', duree: 'prix ferme, annoncé avant de commencer', texte: 'Je relève vos positions, votre fiche Google et les réponses des IA. Pour l’audit, je contrôle aussi la technique et les contenus.' },
    { titre: 'Restitution sur place', duree: 'à Saint-Malo ou à Dinard', texte: 'Je vous présente le plan d’action. Vous l’appliquez seul, avec votre prestataire, ou avec moi en suivi mensuel.' },
  ],
  faq: [
    { q: q('Combien coûte un consultant SEO à Saint-Malo ?'), a: PRIX + ' Aucun frais de déplacement à Saint-Malo, Dinard et sur la Côte d’Émeraude.' },
    { q: q('Consultant SEO ou agence SEO ?'), a: AGENCE },
    { q: q('Pouvez-vous garantir la première place sur Google ?'), a: GARANTIE },
    { q: q('Combien de temps avant de voir des résultats ?'), a: DELAI },
  ],
  chapeauFinal: 'Un échange offert pour voir comment vos clients vous trouvent aujourd’hui, et par quoi commencer avant la saison.',
}

export const LANDING_LOCAL: LandingLocaleData = {
  surtitre: 'Rennes, Laval, Saint-Malo · dans vos locaux ou en visio',
  h1: 'Consultant SEO freelance : plus de clients depuis Google et les IA',
  resume:
    'Consultant SEO et GEO indépendant, je travaille entre Rennes et Laval. J’aide les entreprises à sortir sur Google, sur Google Maps et dans les réponses de ChatGPT. Un seul interlocuteur, des prix affichés, des rendez-vous dans vos locaux. Premier échange : un diagnostic offert de 30 minutes.',
  preuves: ['Basé entre Rennes et Laval', 'Consultant SEO depuis 2020', 'Prix affichés, sans engagement', 'Un seul interlocuteur'],
  situations: SITUATIONS_COMMUNES,
  zone: {
    titre: 'Où j’interviens',
    paragraphes: [
      'Mon siège est à Laval et je travaille aussi depuis Rennes. Je me déplace sans frais à Rennes et en Ille-et-Vilaine, à Laval et en Mayenne, à Saint-Malo, Dinard et sur la Côte d’Émeraude.',
      'Freelance ne veut pas dire seul face à tout. Je travaille avec votre agence web ou votre développeur, et je leur remets des recommandations prêtes à appliquer, classées par priorité.',
    ],
  },
  etapes: [
    { titre: 'Diagnostic offert', duree: '30 minutes, en visio ou par téléphone', texte: 'Nous regardons votre site, vos clients et vos concurrents. Vous repartez avec 2 ou 3 actions prioritaires.' },
    { titre: 'Relevé ou audit', duree: 'prix ferme, annoncé avant de commencer', texte: 'Je relève vos positions, votre fiche Google et les réponses des IA. Pour l’audit, je contrôle aussi la technique et les contenus.' },
    { titre: 'Restitution', duree: 'dans vos locaux ou en visio', texte: 'Je vous présente le plan d’action. Vous l’appliquez seul, avec votre prestataire, ou avec moi en suivi mensuel.' },
  ],
  faq: [
    { q: q('Combien coûte un consultant SEO freelance ?'), a: PRIX },
    { q: q('Pourquoi un consultant plutôt qu’une agence ?'), a: AGENCE },
    { q: q('Pouvez-vous garantir la première place sur Google ?'), a: GARANTIE },
    { q: q('Combien de temps avant de voir des résultats ?'), a: DELAI },
  ],
  chapeauFinal: 'Un échange offert pour voir ce que Google et les IA disent de votre entreprise aujourd’hui, et par quoi commencer.',
}

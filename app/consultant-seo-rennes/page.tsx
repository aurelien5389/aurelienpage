import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC, offrePrix, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'
import { S } from '@/lib/reponses/sources'
import { rennesNode } from '@/lib/schema'

// Page protégée (lien suivi de jesuisnumerique.fr) : même adresse, même sujet.
// Textes : refonte/textes-lot-1.md, partie 2.

const PATH = '/consultant-seo-rennes'
const URL = `https://aurelienpage.fr${PATH}`
// Title sans prix : les tarifs de lancement expirent le 31/03/2027 (revue SEO du lot 2).
const TITLE = 'Consultant SEO freelance à Rennes, prix affichés'
const DESCRIPTION =
  'Consultant SEO à Rennes : audit SEO et GEO à 790 €, suivi dès 390 € par mois, rendez-vous sur place. Prix affichés, diagnostic offert de 30 minutes.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const data: OffreData = {
  path: PATH,
  parent: { name: 'Consultant SEO', path: '/prestations/consultant-seo-geo' },
  nom: 'Rennes',
  etiquette: 'Référencement · Google et IA',
  h1: 'Consultant SEO freelance à Rennes',
  resume:
    "Consultant SEO à Rennes, je réalise l'audit SEO et GEO de votre site pour 790 €, puis un suivi à 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé si vous le souhaitez. Le but : sortir quand un client tape votre métier et « Rennes » sur Google, ou pose la question à une IA. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' },
  presence:
    'Basé entre Rennes et Laval (siège à Laval, Mayenne). Rendez-vous dans vos locaux à Rennes et en Ille-et-Vilaine, sans frais de déplacement.',
  carte: {
    titre: 'Mes prix à Rennes',
    groupes: [
      {
        lignes: [
          { label: 'Relevé de visibilité', prix: '190 €', detail: "déduit de l'audit commandé sous 30 jours" },
          { label: 'Audit SEO et GEO', prix: '790 €', vedette: true },
          { label: 'Suivi local, site vitrine local', prix: '390 €', detail: 'par mois' },
          { label: 'Suivi complet, site plus grand ou marché plus disputé', prix: '790 €', detail: 'par mois' },
        ],
      },
    ],
  },
  blocs: [
    {
      type: 'section',
      id: 'prix',
      titre: 'Combien coûte un consultant SEO à Rennes ?',
      chapeau: 'Les mêmes prix pour tous, affichés avant le premier appel. Le rendez-vous à Rennes ne coûte rien de plus.',
      tableau: {
        colonnes: ['Offre', 'Ce que vous recevez', 'Délai', 'Prix'],
        lignes: [
          ['Diagnostic', '30 minutes en visio ou par téléphone, 2 ou 3 actions prioritaires', 'sous 48 h ouvrées après votre demande', 'Offert'],
          [
            '[Relevé de visibilité](/prestations/consultant-seo-geo#releve)',
            "Positions sur 20 recherches locales, fiche Google, réponses de 3 IA sur 10 questions, comparaison avec 3 concurrents, 5 actions classées. PDF et appel de 30 minutes. Déduit de l'audit commandé sous 30 jours",
            '5 jours ouvrés',
            '190 €',
          ],
          [
            '[Audit SEO et GEO](/prestations/consultant-seo-geo)',
            "Technique, contenus, mots-clés, présence locale, citations dans les IA, plan d'action classé. Restitution dans vos locaux ou en visio",
            'annoncé pendant le diagnostic offert, avant tout engagement',
            '790 €',
          ],
          [
            '[Accompagnement SEO mensuel](/accompagnement-seo)',
            'Mise en œuvre, contenus, fiche Google, relevé des IA, rapport et appel chaque mois',
            "chaque mois, préavis d'un mois",
            '390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé',
          ],
        ],
      },
      suite: [
        "**Ce qui n'est pas compris** : la création ou la refonte de votre site, l'achat de liens, la publicité.",
        'TVA non applicable, article 293 B du CGI.',
        '[Ce qui fait varier le prix d\'une prestation SEO, et les repères du marché](/cout-prestation-seo)',
      ],
      scene: {
        illustration: {
          nom: 'releve-visibilite',
          alt: "Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA. Par la fenêtre, des maisons à colombages de Rennes.",
        },
        titre: 'Pas prêt pour un audit ? Commencez par le relevé à 190 €.',
        texte:
          "En 5 jours ouvrés : vos positions sur 20 recherches rennaises, votre fiche Google, les réponses de 3 IA et 5 actions classées. Déduit de l'audit commandé sous 30 jours.",
        lien: { href: '/contact?besoin=releve#ecrire', label: 'Commander le relevé à 190 €' },
      },
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: "Pour quelles entreprises de Rennes et d'Ille-et-Vilaine ?",
      chapeau: 'Pour celles qui ont déjà un site et veulent en tirer des demandes, pas seulement des visites.',
      liste: [
        '**PME et sociétés de services** de Rennes Métropole, qui veulent sortir quand un client cherche leur métier suivi de « Rennes ».',
        "**Cabinets et professions libérales** (comptables, avocats, conseils), dont les clients comparent longtemps avant d'appeler.",
        '**Artisans du bâtiment**, pour qui la fiche Google pèse autant que le site.',
        '**Commerces et établissements qui reçoivent du public**, avec une zone de clientèle autour de Rennes.',
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients rennais ?',
      paragraphes: [
        'Vos clients ne tapent pas « référencement ». Ils tapent un besoin et une ville. Voici le type de recherches et de questions que je relève pour une entreprise rennaise :',
      ],
      liste: [
        '« plombier Rennes », « expert-comptable Cesson-Sévigné », « menuisier près de Saint-Grégoire » sur Google ;',
        "« Quel cabinet d'avocats en droit du travail me conseilles-tu à Rennes ? » posée à ChatGPT ;",
        '« Quelle entreprise de rénovation choisir à Bruz ? » posée à Perplexity ou dans les AI Overviews de Google.',
      ],
      suite: ['Ce sont des exemples de questions, pas des clients. Pour votre activité, je construis la liste avec vous pendant le diagnostic.'],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant ou agence à Rennes ?',
      chapeau: "Rennes compte des consultants SEO et des agences SEO. Le bon choix dépend de votre besoin, pas d'une règle.",
      liste: [
        "**Un consultant SEO** : vous parlez à la personne qui fait l'audit, écrit les recommandations et suit les résultats. C'est adapté quand vous avez une équipe ou un prestataire web pour appliquer, ou quand vous voulez comprendre ce qui est fait.",
        "**Une agence SEO** : plusieurs métiers réunis (développement, rédaction, graphisme) et plus de capacité de production. C'est adapté aux gros volumes de contenus, ou quand tout doit passer par un seul prestataire.",
      ],
      suite: [
        'Je travaille seul, et je le dis. Si votre projet demande dix rédacteurs ou une refonte complète, une agence répondra mieux. Pour comparer deux propositions, demandez ce qui est fait chaque mois, par qui, et ce que vous recevez. La méthode complète : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Vous voulez savoir où vous en êtes à Rennes ? 30 minutes suffisent pour le voir.' },
    {
      type: 'section',
      id: 'resultats',
      titre: 'Quels résultats attendre, et dans quel délai ?',
      paragraphes: [
        `Je ne promets ni position ni délai. Google indique que certaines modifications agissent en quelques heures et d'autres en plusieurs mois, et conseille d'attendre quelques semaines avant de juger un changement ([Google Search Central](${S.googleStarter.href})).`,
        `Sur une recherche locale, par exemple un métier suivi de « Rennes », Google classe les établissements selon trois critères : la pertinence, la distance et la notoriété ([aide Google Business Profile](${SRC.gbpLocal.href})). Le référencement naturel à Rennes se travaille donc sur deux fronts : le site, et la présence locale de l'entreprise.`,
        'Pendant la mission, je mesure quatre choses : les impressions et les clics par page dans la Search Console, les positions sur vos recherches, les demandes reçues, et les citations de votre site dans les réponses des IA. Le détail : [Combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)',
      ],
    },
    {
      type: 'deroule',
      id: 'deroule',
      titre: 'Déroulé de la mission à Rennes',
      etapes: [
        {
          titre: 'Diagnostic offert',
          duree: '30 minutes',
          livrable: '2 ou 3 actions prioritaires',
          texte: 'En visio ou par téléphone. Votre site, vos concurrents rennais, ce que vous visez. Je vous dis si un relevé ou un audit vous serait utile.',
        },
        {
          titre: 'Audit SEO et GEO',
          duree: 'délai annoncé pendant le diagnostic offert',
          livrable: 'rapport, carte des recherches, relevé des IA',
          texte:
            'Exploration du site, indexation, vitesse, accès des robots de Google, de Bing et des IA ; recherches locales (« à Rennes », « en Ille-et-Vilaine ») ; fiche Google ; qui est cité par ChatGPT, Perplexity, Gemini et Google sur les questions de vos clients.',
        },
        {
          titre: 'Restitution',
          duree: 'une réunion, dans vos locaux à Rennes ou en visio',
          livrable: "plan d'action classé par effet et par effort",
          texte: 'Je présente les résultats et les actions. Vous les appliquez seul, avec votre équipe ou avec moi.',
        },
        {
          titre: 'Suivi mensuel (si vous le souhaitez)',
          duree: "chaque mois, préavis d'un mois",
          livrable: 'compte rendu écrit et appel ou rendez-vous',
          texte: 'Fiche Google tenue à jour, une page de service ou de ville par mois, contrôle technique, suivi des positions et des citations dans les IA. Détail des deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        },
      ],
    },
    {
      type: 'qui-repond',
      texte:
        "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. J'ai fait mes études à Rennes (IEP de Rennes et Université Rennes 1) et j'y interviens sans frais de déplacement, avec mon siège à Laval (Mayenne). Chaque recommandation s'appuie sur une source officielle ou sur une mesure faite sur votre site. Pour mesurer les citations dans les IA, j'utilise Balise, un outil que j'ai construit.",
    },
    // Bloc « Ce que d'autres en disent » masqué tant qu'aucune preuve n'existe.
    // À fournir : avis Google de la fiche Google Business Profile, deux ou trois avis nommés.
    // À fournir : cas mesuré sur un site d'Aurélien, captures Search Console datées avant et après.
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens autour de Rennes ?",
      chapeau:
        "Sans frais de déplacement dans toute l'Ille-et-Vilaine. Plus loin, à distance ou sur place avec frais de déplacement au réel, annoncés avant le rendez-vous.",
      liste: [
        '**Rennes Métropole** : Cesson-Sévigné, Saint-Grégoire, Bruz, Chantepie, Pacé, Saint-Jacques-de-la-Lande. Rendez-vous dans vos locaux, sans frais.',
        '**Vitré** : sur la route entre Rennes et Laval, sans frais. Les entreprises vitréennes ont la même question que les rennaises : sortir sur « métier + Vitré » et dans les réponses des IA. Voir [consultant SEO à Vitré](/consultant-seo-vitre).',
        "**Fougères** : dans le nord de l'Ille-et-Vilaine, sans frais. Audit et restitution sur place, suivi à distance. Voir [consultant SEO à Fougères](/consultant-seo-fougeres).",
        '**Nantes** : à distance, ou sur place avec frais de déplacement. Même offre, mêmes prix.',
        '**Saint-Nazaire et La Baule** : à distance, avec un rendez-vous sur place quand il est utile, frais de déplacement en plus.',
      ],
      suite: [
        '[Consultant SEO et GEO à Laval (Mayenne)](/consultant-seo-laval) · [Consultant GEO à Rennes](/consultant-geo-rennes) · [Consultant SEO à Saint-Malo](/consultant-seo-saint-malo) · [Consultant SEO à Dinard](/consultant-seo-dinard) · [Consultant SEO en Bretagne](/consultant-seo-bretagne) · [Consultant SEO à distance, partout en France](/consultant-seo-a-distance)',
      ],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Rennes ?',
      a: "Chez moi, l'audit SEO et GEO coûte 790 € et le suivi mensuel 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé, sans engagement. Le relevé de visibilité, à 190 €, permet de commencer plus petit. Les rendez-vous à Rennes et en Ille-et-Vilaine sont sans frais de déplacement. TVA non applicable, article 293 B du CGI. Ces prix sont les mêmes partout.",
    },
    {
      q: 'Quelle différence entre un consultant SEO et une agence SEO à Rennes ?',
      a: "Avec un consultant SEO, vous parlez à la personne qui audite, recommande et mesure. Une agence SEO réunit plusieurs métiers, comme le développement, la rédaction et le graphisme, et produit davantage. Un consultant convient quand vous avez de quoi appliquer les recommandations. Une agence convient aux gros volumes de contenus ou quand tout doit passer par un seul prestataire.",
    },
    {
      q: 'Proposez-vous un audit SEO gratuit à Rennes ?',
      a: "Le premier échange est gratuit : un diagnostic de 30 minutes, en visio ou par téléphone, où je vous donne 2 ou 3 actions prioritaires. Ce n'est pas un audit. Le relevé de visibilité coûte 190 €. L'audit SEO et GEO complet, avec rapport, plan d'action et restitution dans vos locaux à Rennes, coûte 790 €.",
    },
    {
      q: 'Vous déplacez-vous dans nos locaux à Rennes ?',
      a: "Oui, sans frais de déplacement à Rennes et dans toute l'Ille-et-Vilaine, de Vitré à Fougères. Je viens pour la restitution de l'audit et les réunions importantes. Le travail courant se fait à distance, avec un accès à vos outils et un appel mensuel. Pour Nantes, Saint-Nazaire ou La Baule, je travaille à distance ou viens avec des frais au réel.",
    },
    {
      q: 'Travaillez-vous le SEO local et la fiche Google ?',
      a: "Oui. Sur une recherche comme « métier + Rennes », Google classe les établissements selon la pertinence, la distance et la notoriété. Je vérifie donc votre fiche Google Business Profile, la cohérence de vos coordonnées sur les annuaires, vos pages locales et vos avis. Le relevé à 190 € et l'audit à 790 € couvrent ce volet quand votre activité en dépend.",
    },
    {
      q: 'Faites-vous aussi le GEO à Rennes ?',
      a: "Oui. Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Je pose aux IA les questions de vos clients rennais et je relève qui est cité, à quelle fréquence, et pourquoi. Ce relevé fait partie de l'audit SEO et GEO à 790 € et du relevé de visibilité à 190 €.",
    },
    {
      q: 'Combien de temps avant de voir des résultats ?',
      a: "Cela dépend de l'action. Google indique qu'une modification peut agir en quelques heures ou en plusieurs mois, et conseille d'attendre quelques semaines avant de juger. Une correction technique peut agir rapidement ; une page réécrite se juge après quelques semaines ; la notoriété locale se construit sur des mois. Je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.",
    },
  ],
  liens: [
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : dès 390 € par mois' },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes : être cité par ChatGPT et les IA' },
  ],
  renvoi: 'Besoin de demandes plus vite ? La publicité Google Ads a sa page : [consultant Google Ads](/consultant-google-ads).',
  schema: {
    '@type': 'Service',
    name: 'Consultant SEO à Rennes',
    serviceType: 'Audit et accompagnement SEO et GEO',
    areaServed: [
      { '@type': 'City', name: 'Rennes' },
      { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
    ],
    offers: [
      offrePrix('Relevé de visibilité', 190),
      offrePrix('Audit SEO et GEO', 790),
      offreMensuelle('Suivi SEO local, site vitrine local', 390, SUIVI_LOCAL_DESCRIPTION),
      offreMensuelle('Suivi SEO complet, site plus grand ou marché plus disputé', 790, SUIVI_COMPLET_DESCRIPTION),
    ],
  },
  noeuds: [rennesNode],
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

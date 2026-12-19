import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC, PROVIDER_AREA, offrePrix, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'

// Page protégée : même adresse, même sujet. Porte la section #releve (relevé de visibilité à 49 €).
// Textes : refonte/textes-lot-1.md, partie 4.

const PATH = '/prestations/consultant-seo-geo'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Consultant SEO et GEO : audit 290 €, suivi dès 149 €'
const DESCRIPTION =
  'Audit SEO et GEO à 290 €, suivi mensuel dès 149 € par mois. Être trouvé sur Google et cité par ChatGPT, à Laval, Rennes ou à distance.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Consultant SEO et GEO',
  etiquette: 'Référencement · Google et IA',
  h1: 'Consultant SEO et GEO',
  resume:
    'Mon audit SEO et GEO coûte 290 €. Je cherche ce qui empêche Google de trouver votre site, et ce qui empêche ChatGPT, Perplexity, Gemini ou les AI Overviews de vous citer (on parle de GEO). Vous recevez un plan d\'action classé par priorité. Basé entre Rennes et Laval, je travaille sur place ou à distance.',
  secondaire: { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' },
  carte: {
    titre: 'Consultant SEO et GEO',
    groupes: [
      {
        lignes: [
          { label: 'Audit SEO et GEO', prix: '290 €', detail: 'prix ferme' },
          { label: 'Relevé de visibilité', prix: '49 €', detail: "déduit de l'audit commandé dans les 30 jours" },
          { label: 'Suivi local, site vitrine local', prix: '149 €', detail: 'par mois' },
          { label: 'Suivi complet, site plus grand ou marché plus disputé', prix: '290 €', detail: 'par mois' },
        ],
      },
    ],
  },
  blocs: [
    // Prix ferme sans plafond de pages (décision d'Aurélien du 02/12). À confirmer : délai de livraison de l'audit.
    {
      type: 'section',
      id: 'audit',
      titre: "L'audit SEO et GEO : 290 €, ce qu'il contient",
      tableau: {
        lignes: [
          ['Prix', '290 €, prix ferme'],
          [
            'Ce qui est compris',
            "Exploration et indexation du site ; vitesse et version mobile ; accès des robots de Google, de Bing et des IA ; recherches qui comptent pour votre activité et pages qui y répondent ; contenus manquants et maillage interne ; fiche Google et présence locale ; relevé des réponses de ChatGPT, Perplexity, Gemini et Google sur les questions de vos clients ; comparaison avec vos concurrents",
          ],
          [
            "Ce qui n'est pas compris",
            "Les corrections elles-mêmes (vous les faites, votre prestataire, ou moi en suivi mensuel) ; la rédaction de nouvelles pages ; l'achat de liens",
          ],
          ['Délai', 'Annoncé pendant le diagnostic offert, avant tout engagement'],
          [
            'Livrable',
            "Rapport écrit, plan d'action classé par effet et par effort, relevé de visibilité dans les IA (questions posées, sites cités), restitution en réunion dans vos locaux ou en visio",
          ],
          ['Ensuite', 'Suivi mensuel si vous le souhaitez : suivi local à 149 € par mois pour un site vitrine local, suivi complet à 290 € par mois pour un site plus grand ou un marché plus disputé, sans engagement, préavis d\'un mois ([accompagnement SEO mensuel](/accompagnement-seo))'],
        ],
      },
      tva: true,
    },
    {
      type: 'section',
      id: 'releve',
      titre: 'Le relevé de visibilité à 49 €',
      chapeau:
        'Le relevé de visibilité coûte 49 €. Je vérifie vos positions sur 20 recherches locales, votre fiche Google, et ce que 3 IA répondent sur 10 questions de vos clients. Je vous compare à 3 concurrents. Vous recevez un PDF, 5 actions classées par priorité et un appel de 30 minutes, sous 5 jours ouvrés.',
      // À confirmer : contenu exact du relevé, délai de 5 jours ouvrés, paiement à la commande.
      coches: true,
      groupes: [
        {
          titre: 'Ce que vous recevez',
          liste: [
            'vos positions sur 20 recherches locales, choisies avec vous (par exemple « votre métier + Rennes ») ;',
            "l'état de votre fiche Google Business Profile ;",
            'les réponses de 3 IA à 10 questions de vos clients, avec les sites qu\'elles citent ;',
            'la comparaison avec 3 concurrents ;',
            '5 actions classées par priorité ;',
            'un PDF et un appel de 30 minutes pour le commenter.',
          ],
        },
      ],
      suite: [
        '**Délai** : 5 jours ouvrés après le paiement et la liste des recherches validée.',
        "**Déduction** : si vous commandez l'audit SEO et GEO dans les 30 jours, les 49 € sont déduits. L'audit vous coûte alors 241 € de plus.",
        '**Pour qui** : une entreprise qui veut une mesure avant de s\'engager sur un audit.',
        '**Différence avec le diagnostic** : le diagnostic offert est un échange de 30 minutes ; le relevé est une mesure écrite.',
      ],
      tva: true,
      scene: {
        illustration: {
          nom: 'releve-visibilite',
          alt: "Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA. Par la fenêtre, des maisons à colombages.",
        },
        titre: 'Une mesure écrite, avant de vous engager',
        texte:
          "Vous savez où vous sortez sur Google et dans les IA, face à 3 concurrents, et par quoi commencer. Écrivez-moi en deux lignes : je vous réponds sous 48 h ouvrées.",
        lien: { href: '/contact?besoin=releve#ecrire', label: 'Commander le relevé à 49 €' },
      },
    },
    { type: 'bandeau', texte: 'Audit ou relevé ? On le décide ensemble en 30 minutes.' },
    {
      type: 'section',
      id: 'pourquoi',
      titre: 'Pourquoi un audit SEO et GEO ?',
      paragraphes: [
        'Je vois souvent des sites bien placés sur Google et absents des réponses de ChatGPT ou de Perplexity. Le client pose sa question à une IA, lit une réponse qui cite trois concurrents, et ne visite jamais votre site.',
        `Le point de départ reste le SEO. Google l'écrit : pour apparaître dans ses fonctionnalités d'IA (AI Overviews, AI Mode), une page doit être indexée et éligible à un extrait dans la recherche, sans exigence technique supplémentaire ([Google Search Central](${SRC.googleIa.href})). Côté ChatGPT, OpenAI précise que les sites qui bloquent son robot OAI-SearchBot n'apparaissent pas dans les réponses de recherche ([documentation OpenAI](${SRC.openai.href})).`,
        "L'audit croise donc les deux : ce qui empêche Google d'explorer et de comprendre vos pages, et ce qui empêche les IA de vous citer.",
      ],
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises ?',
      liste: [
        'Les PME et sociétés de services de Rennes, de Laval et du Grand Ouest qui ont un site mais peu de demandes.',
        'Les cabinets, artisans et commerces qui veulent sortir sur « métier + ville » et dans les réponses des IA.',
        "Les entreprises qui sortent d'une refonte et veulent vérifier que rien ne s'est perdu.",
      ],
      suite: [
        "**Pas pour** : un site qui n'est pas encore en ligne, ou un besoin de résultat garanti. Personne ne peut garantir une position ni une citation.",
      ],
    },
    {
      type: 'deroule',
      id: 'deroule',
      titre: 'Déroulé de la mission',
      etapes: [
        {
          titre: 'Diagnostic offert',
          duree: '30 minutes',
          livrable: "2 ou 3 actions prioritaires, périmètre de l'audit",
          texte: "Nous regardons votre site, vos objectifs et vos concurrents. Je vous dis si l'audit est utile, ou si le relevé suffit.",
        },
        {
          titre: 'Audit technique',
          duree: "compris dans le délai de l'audit",
          livrable: 'blocages classés par priorité',
          texte: 'Exploration, indexation, vitesse, adresses, données structurées, accès des robots de Google, de Bing et des IA.',
        },
        {
          titre: 'Contenus et recherches',
          duree: "compris dans le délai de l'audit",
          livrable: 'carte des recherches et des pages à créer ou reprendre',
          texte: 'Recherches qui comptent pour votre activité, pages qui y répondent, contenus manquants, maillage interne.',
        },
        {
          titre: 'Relevé dans les IA',
          duree: "compris dans le délai de l'audit",
          livrable: 'questions posées, sites cités',
          texte: "Je pose à ChatGPT, Perplexity, Gemini et Google les questions de vos clients. Je relève qui est cité et j'analyse les pages qui gagnent.",
        },
        {
          titre: 'Restitution',
          duree: 'une réunion',
          livrable: "plan d'action classé par effet et par effort",
          texte: 'Dans vos locaux ou en visio. Vous appliquez seul, avec votre équipe ou avec moi.',
        },
        {
          titre: 'Suivi mensuel (si vous le souhaitez)',
          duree: "chaque mois, préavis d'un mois",
          livrable: 'compte rendu écrit chaque mois',
          texte: 'Fiche Google, pages, contrôle technique, suivi des positions et des citations dans les IA. Détail des deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        },
      ],
    },
    {
      type: 'qui-repond',
      texte:
        "Aurélien Page, consultant SEO depuis 2020. Avant cela, journaliste web et rédacteur de 2012 à 2019 : écrire des pages que l'on lit et que l'on reprend, c'est mon premier métier. Pour mesurer la visibilité dans les IA, j'utilise Balise, un outil que j'ai construit : il relève les réponses des IA sur une liste de questions, les croise avec la Search Console et suit leur évolution d'un mois sur l'autre.",
    },
    // Bloc de preuves masqué tant que rien n'est fourni.
    // À fournir : extrait anonymisé d'un rapport d'audit, ou audit d'un site d'Aurélien, avec dates.
    // À fournir : avis Google.
    {
      "type": "section",
      "id": "seo-et-geo-differences",
      "titre": "SEO et GEO : deux moteurs, une même stratégie",
      "paragraphes": [
        "Le SEO, ou référencement naturel, travaille votre visibilité dans les moteurs de recherche comme Google et Bing. Le GEO, pour Generative Engine Optimization, travaille votre présence dans les réponses des IA génératives : ChatGPT, Perplexity, Gemini, Claude et les AI Overviews de Google. Ces outils s'appuient sur des modèles de langage, les LLM, qui citent les sources qu'ils jugent fiables.",
        "Un consultant SEO et GEO mène les deux de front, car ils reposent sur les mêmes fondations : un site technique sain, un contenu clair et une marque citée par d'autres sites. Ma stratégie de marketing digital part de là, avant toute dépense publicitaire."
      ],
      "liste": [
        "**Optimisation technique** : indexation, vitesse, accès des robots des IA, données structurées.",
        "**Contenu et sémantique** : des pages qui répondent aux questions de vos clients, avec le vocabulaire qu'ils emploient.",
        "**Netlinking et marque** : des liens et des mentions sur les sites que lisent Google et les IA.",
        "**Mesure** : vos positions sur Google et votre part de citations dans les IA, relevées dans le temps."
      ]
    },
    {
      "type": "section",
      "id": "consultant-seo-freelance-ou-agence",
      "titre": "Un consultant SEO freelance plutôt qu'une agence",
      "paragraphes": [
        "Je suis consultant SEO freelance, installé entre Rennes et Laval. Je travaille seul, sans commercial ni chef de projet : la personne qui fait l'audit est celle qui vous présente les résultats. Une agence SEO reste un bon choix pour les gros volumes de contenu ; pour une PME, un expert indépendant apporte la même méthode à un prix plus bas, affiché sur cette page."
      ]
    },
    {
      "type": "section",
      "id": "pourquoi-consultant-seo-geo-freelance",
      "titre": "Pourquoi choisir un consultant SEO et GEO freelance ?",
      "paragraphes": [
        "Un consultant SEO freelance suit votre référencement de bout en bout : l'analyse des mots-clés, la stratégie de contenu, l'optimisation technique et le netlinking. Un consultant SEO et GEO ajoute la visibilité dans les moteurs génératifs, devenue une partie du marketing digital des PME.",
        "Les consultants SEO n'ont pas tous la même méthode. Demandez toujours trois choses avant de choisir : ce que le consultant fera, ce qu'il mesurera, et ce que vous paierez. Sur cette page, les trois réponses sont écrites."
      ],
      "liste": [
        "**Mots-clés et sémantique** : les requêtes de vos clients, regroupées par intention, et le vocabulaire à employer dans chaque contenu.",
        "**Stratégie SEO** : les pages à reprendre, à créer ou à fusionner, classées par effet attendu.",
        "**Référencement et GEO** : les mêmes pages, écrites pour être bien classées sur Google et citées par ChatGPT, Gemini ou Perplexity.",
        "**Un expert, un interlocuteur** : le consultant freelance qui fait l'audit présente les résultats et répond à vos questions."
      ]
    },
  ],
  faq: [
    {
      "q": "Combien coûte un consultant SEO freelance ?",
      "a": "Chez moi, l'audit SEO et GEO coûte 290 € et le suivi mensuel 149 € ou 290 € par mois, sans engagement. TVA non applicable, article 293 B du CGI. Ces prix sont affichés sur chaque page d'offre."
    },
    {
      "q": "Qu'est-ce qu'un consultant SEO et GEO ?",
      "a": "C'est un spécialiste du référencement naturel qui travaille aussi la visibilité dans les IA génératives. Il optimise votre site pour Google et vérifie ce que ChatGPT, Perplexity ou Gemini disent de votre marque, puis adapte votre contenu pour être cité."
    },
    {
      q: 'Combien coûte un audit SEO et GEO ?',
      a: 'Mon audit SEO et GEO coûte 290 €, prix ferme, TVA non applicable (article 293 B du CGI). Il comprend la technique, les contenus, les recherches, la présence locale, un relevé des réponses des IA et une restitution en réunion. Pour commencer plus petit, le relevé de visibilité coûte 49 €, déduit de l\'audit commandé dans les 30 jours.',
    },
    {
      q: "Qu'est-ce qu'un relevé de visibilité ?",
      a: 'Le relevé de visibilité est une mesure écrite, vendue 49 €. Je vérifie vos positions sur 20 recherches locales, votre fiche Google et les réponses de 3 IA à 10 questions de vos clients, puis je vous compare à 3 concurrents. Vous recevez un PDF, 5 actions classées et un appel de 30 minutes, sous 5 jours ouvrés.',
    },
    {
      q: 'Quelle différence entre un audit SEO et un audit GEO ?',
      a: "L'audit SEO regarde comment Google explore, comprend et classe vos pages. L'audit GEO regarde si les IA, comme ChatGPT ou Perplexity, vous citent quand on leur pose les questions de vos clients, et qui elles citent à votre place. Dans mon offre, les deux sont réunis dans un seul audit SEO et GEO, à 290 €.",
    },
    {
      q: 'Pouvez-vous garantir que ChatGPT citera mon entreprise ?',
      a: 'Non, et personne ne le peut : les IA choisissent leurs sources elles-mêmes. Je peux vérifier que leurs robots accèdent à votre site, que vos pages répondent clairement aux questions de vos clients et que vos informations sont cohérentes ailleurs sur le web. Ensuite, je mesure vos citations question par question, d\'un mois sur l\'autre, pour voir ce qui change.',
    },
    {
      q: 'Qui peut réaliser un audit GEO de mon site ?',
      a: "Un consultant qui maîtrise le SEO technique et qui sait mesurer les réponses des IA. Le GEO repose sur les bases du SEO : une page doit d'abord être indexée par Google ou Bing pour être reprise. Je réalise l'audit GEO dans l'audit SEO et GEO : questions posées, sites cités, analyse des pages qui gagnent, plan d'action.",
    },
  ],
  liens: [
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
  ],
  renvoi:
    '**Pages de lieu** : [Rennes](/consultant-seo-rennes) · [Laval (Mayenne)](/consultant-seo-laval) · [Consultant GEO à Rennes](/consultant-geo-rennes). La publicité Google Ads a sa page : [consultant Google Ads](/consultant-google-ads).',
  schema: {
    '@type': 'Service',
    name: 'Consultant SEO et GEO',
    serviceType: 'Audit et accompagnement SEO et GEO',
    areaServed: PROVIDER_AREA,
    offers: [
      offrePrix('Relevé de visibilité', 49),
      offrePrix('Audit SEO et GEO', 290),
      offreMensuelle('Suivi SEO local, site vitrine local', 149, SUIVI_LOCAL_DESCRIPTION),
      offreMensuelle('Suivi SEO complet, site plus grand ou marché plus disputé', 290, SUIVI_COMPLET_DESCRIPTION),
    ],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC, LANCEMENT, PROVIDER_AREA, offrePrix } from '@/lib/fiche-commun'

// Textes : refonte/textes-lot-2a.md, partie 4.
// À confirmer : les 3 IA du relevé (ChatGPT, Perplexity et Gemini ?) ; nombre de questions de l'audit complet.

const PATH = '/prestations/audit-geo'
const URL = `https://aurelienpage.fr${PATH}`
// Title et meta sans prix (prix susceptibles d'évoluer).
const TITLE = 'Audit GEO : votre entreprise est-elle citée par les IA ?'
const DESCRIPTION =
  'ChatGPT, Perplexity et Gemini citent-ils votre entreprise ? Audit GEO : 10 questions aux IA, recherches locales, concurrents et actions classées.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Audit GEO',
  etiquette: 'Référencement · Google et IA',
  h1: 'Audit GEO : votre entreprise est-elle citée par les IA ?',
  resume:
    "Un audit GEO (Generative Engine Optimization) mesure si ChatGPT, Perplexity ou Gemini citent votre entreprise, et qui passe devant vous. Je le réalise moi-même, sans passer par une agence. Il commence par un relevé de visibilité à 49 € : 10 questions de vos clients posées à 3 IA, 20 recherches locales, votre fiche Google et 3 concurrents. Vous recevez un PDF, 5 actions classées et un appel de 30 minutes. L'audit SEO et GEO complet coûte 290 €.",
  // La page vend l'audit : le formulaire s'ouvre sur « seo-geo » (le relevé garde son propre lien plus bas)
  secondaire: { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' },
  carte: {
    titre: 'Audit GEO',
    groupes: [
      {
        lignes: [
          { label: 'Relevé de visibilité', prix: '49 €', detail: "déduit de l'audit commandé dans les 30 jours" },
          { label: 'Audit SEO et GEO', prix: '290 €', detail: 'audit GEO compris' },
        ],
      },
    ],
    releve: false,
  },
  blocs: [
    {
      type: 'section',
      id: 'releve-ou-audit',
      titre: 'Relevé ou audit complet : ce que contient chacun',
      tableau: {
        colonnes: ['', 'Relevé de visibilité', 'Audit SEO et GEO'],
        lignes: [
          ['Prix', '**49 €**', '**290 €**, audit GEO compris'],
          [
            'Pour qui',
            'Vous voulez savoir où vous en êtes avant de vous engager',
            'Vous voulez savoir ce qui bloque, sur Google et dans les IA, et quoi faire d\'abord',
          ],
          [
            'Côté IA',
            '10 questions de vos clients posées à 3 IA, sites cités relevés',
            'Les questions de vos clients posées à ChatGPT, Perplexity, Gemini, Claude et Google, part de voix, analyse des pages citées à votre place',
          ],
          [
            'Côté Google',
            'Positions sur 20 recherches locales, fiche Google',
            'Exploration, indexation, vitesse, accès des robots, recherches, contenus, maillage, fiche Google',
          ],
          ['Concurrents', '3 concurrents comparés', 'Comparaison avec vos concurrents sur les mêmes questions'],
          [
            'Livrable',
            'PDF, 5 actions classées, appel de 30 minutes',
            "Rapport, plan d'action classé par effet et par effort, restitution en réunion",
          ],
          [
            'Délai',
            '5 jours ouvrés après paiement et validation des recherches',
            'annoncé pendant le diagnostic offert, avant tout engagement',
          ],
        ],
      },
      suite: [
        "**Déduction** : si vous commandez l'audit dans les 30 jours, les 49 € du relevé sont déduits. L'audit vous coûte alors 241 € de plus.",
        LANCEMENT,
      ],
      lien: { href: '/contact?besoin=releve#ecrire', label: 'Commander le relevé à 49 €' },
      tva: true,
      scene: {
        illustration: {
          nom: 'releve-visibilite',
          alt: "Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA.",
        },
        titre: 'Une mesure écrite, avant de vous engager',
        texte:
          'Vous savez où vous sortez sur Google et dans les IA, face à 3 concurrents, et par quoi commencer. PDF et appel de 30 minutes, sous 5 jours ouvrés.',
      },
    },
    {
      type: 'section',
      id: 'definition',
      titre: "Qu'est-ce qu'un audit GEO ?",
      paragraphes: [
        "Un audit GEO mesure si les moteurs d'IA citent votre site quand on leur pose les questions de vos clients, et qui ils citent à votre place. Il vérifie que leurs robots accèdent à vos pages, que ces pages répondent clairement, et que votre entreprise est présente sur les sites qu'ils recoupent. Il part des réponses des IA, là où l'audit SEO part de votre site.",
      ],
    },
    {
      type: 'section',
      id: 'pourquoi',
      titre: 'Pourquoi un audit GEO ?',
      paragraphes: [
        "Vos clients ne tapent plus seulement des mots-clés dans Google. Ils demandent à une IA quel prestataire choisir, combien cela coûte, ce qu'il faut savoir avant de se lancer. Si la réponse cite trois concurrents, vous n'y êtes pas, et la Search Console ne vous dira pas qui est cité à votre place.",
        `Certaines causes sont techniques. OpenAI précise qu'un site qui bloque son robot OAI-SearchBot n'apparaît pas dans les réponses de recherche de ChatGPT ([OpenAI](${SRC.openai.href})). Anthropic et Perplexity documentent aussi leurs robots de recherche ([Anthropic](${SRC.anthropic.href}), [Perplexity](${SRC.perplexity.href})). Côté Google, une page doit être indexée et éligible à un extrait pour apparaître dans les AI Overviews ([Google Search Central](${SRC.googleIa.href})).`,
        `Les autres causes tiennent aux contenus : pas de réponse directe, pas de source, pas d'auteur identifié, ou des concurrents mieux cités ailleurs. L'article de recherche qui a donné son nom au GEO a mesuré l'effet de ces choix sur son banc d'essai : citer des sources et ajouter des chiffres y améliorait la visibilité des pages, le bourrage de mots-clés presque pas ([Aggarwal et al., arXiv](${SRC.arxivGeo.href})). C'est ce que l'audit vérifie page par page.`,
      ],
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises ?',
      liste: [
        'Les PME et sociétés de services de Rennes, de Laval et du Grand Ouest dont le site sort sur Google, mais pas dans les réponses des IA.',
        'Les cabinets, artisans et commerces qui veulent savoir ce que ChatGPT répond quand on demande « quel [métier] choisir à [ville] ? ».',
        'Les entreprises qui ont bloqué des robots sans le savoir, après une refonte ou un changement d\'hébergeur.',
      ],
      suite: [
        "**Pas pour** : un site qui n'est pas encore en ligne, ou un besoin de citation garantie. Personne ne peut garantir qu'une IA citera votre entreprise.",
      ],
    },
    { type: 'bandeau', texte: 'Relevé ou audit complet ? Nous le décidons ensemble en 30 minutes.' },
    {
      type: 'deroule',
      id: 'methode',
      titre: "Méthode de l'audit GEO",
      etapes: [
        {
          titre: 'Liste de questions',
          duree: 'début de mission',
          livrable: 'questions validées avec vous',
          texte: "Les questions que vos clients posent aux IA : choix d'un prestataire, prix, comparaisons, définitions. Construites avec vous à partir de vos offres.",
        },
        {
          titre: 'Accès des robots',
          duree: 'en parallèle',
          livrable: 'état des accès, robot par robot',
          texte: 'Contrôle du robots.txt, du pare-feu et du rendu des pages pour les robots de Google, Bing, OpenAI, Anthropic et Perplexity.',
        },
        {
          titre: 'Relevé des réponses',
          duree: 'selon le nombre de questions',
          livrable: 'relevé question par question',
          texte: 'Chaque question est posée aux IA. Je note les entreprises et les sites cités.',
        },
        {
          titre: 'Part de voix',
          duree: 'après le relevé',
          livrable: 'part de voix par IA, liste des sites cités à votre place',
          texte: "La part de voix, c'est la proportion de réponses où vous êtes cité. Elle se compare à celle de vos concurrents.",
        },
        {
          titre: 'Pages qui gagnent',
          duree: 'après le relevé',
          livrable: "ce que ces pages ont et que vous n'avez pas",
          texte: 'Réponse directe, sources, fraîcheur, auteur, présence sur d\'autres sites.',
        },
        {
          titre: "Plan d'action",
          duree: 'restitution',
          livrable: 'plan classé par effet et par effort',
          texte: "Pages à créer ou à reprendre, corrections techniques, sites tiers où être présent. Le suivi peut se faire dans l'[accompagnement SEO mensuel](/accompagnement-seo).",
        },
      ],
    },
    {
      type: 'qui-repond',
      texte:
        "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. Pour mesurer la visibilité dans les IA, j'utilise Balise, un outil que j'ai construit : il pose la même liste de questions aux IA, enregistre les réponses et les sources citées, et suit leur évolution d'un mois sur l'autre. Je ne promets aucune citation ; je mesure.",
    },
    // Bloc de preuves masqué tant que rien n'est fourni.
    // À fournir : relevé type anonymisé, ou relevé du site aurelienpage.fr fait avec Balise, daté.
    // À fournir : avis Google.
  ],
  faq: [
    {
      q: 'Combien coûte un audit GEO ?',
      a: "Chez moi, l'audit GEO est compris dans l'audit SEO et GEO, à 290 €, prix ferme. Pour un premier regard, le relevé de visibilité coûte 49 € : 10 questions posées à 3 IA, 20 recherches locales, votre fiche Google, 3 concurrents et 5 actions classées. Il est déduit de l'audit commandé dans les 30 jours. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: 'Existe-t-il un audit GEO gratuit ?',
      a: "Le premier échange est gratuit : un diagnostic de 30 minutes, en visio ou par téléphone, où je vous donne 2 ou 3 actions prioritaires. Ce n'est pas un audit. Vous pouvez aussi faire un test vous-même : posez à une IA la question que poserait votre client, et regardez qui elle cite. Le relevé écrit coûte 49 €.",
    },
    {
      q: 'Quelle différence entre un audit SEO et un audit GEO ?',
      a: "L'audit SEO regarde comment Google explore, comprend et classe vos pages. L'audit GEO regarde si les IA vous citent sur les questions de vos clients, et quels sites elles citent à votre place. Les deux se complètent : une page doit d'abord être indexée par Google ou Bing pour être reprise. Je les réunis dans un seul audit, à 290 €.",
    },
    {
      q: 'Comment être visible sur ChatGPT ?',
      a: "D'abord, laisser passer son robot de recherche, OAI-SearchBot : OpenAI précise qu'un site qui le bloque n'apparaît pas dans les réponses de recherche. Ensuite, être indexé par Bing et Google, répondre directement aux questions de vos clients, citer vos sources et être présent sur les sites que les IA recoupent. Puis mesurer, question par question.",
    },
    {
      q: "Qu'est-ce que la part de voix dans les IA ?",
      a: "C'est la proportion de réponses, sur une liste fixe de questions, où votre entreprise ou votre site est cité. Elle se mesure IA par IA et se compare à celle de vos concurrents. Mesurée chaque mois sur les mêmes questions, elle dit si vos actions ont un effet, ce qu'une position Google ne dit pas.",
    },
    {
      q: "L'audit GEO garantit-il d'être cité ?",
      a: "Non. Les IA choisissent leurs sources elles-mêmes, et aucun prestataire ne peut garantir une citation. L'audit montre où vous en êtes, ce qui vous manque et dans quel ordre agir. La mesure suivante, sur les mêmes questions, dit si les actions ont porté. Méfiez-vous de toute offre qui promet une place dans les réponses de ChatGPT.",
    },
  ],
  liens: [
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment savoir si ChatGPT cite votre entreprise ?' },
    { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
  ],
  renvoi: 'Page de lieu : [Consultant GEO à Rennes](/consultant-geo-rennes)',
  schema: {
    '@type': 'Service',
    name: 'Audit GEO',
    serviceType: 'Audit de visibilité dans les moteurs de réponse IA',
    areaServed: PROVIDER_AREA,
    isRelatedTo: { '@type': 'Service', '@id': 'https://aurelienpage.fr/prestations/consultant-seo-geo#offre' },
    offers: [offrePrix('Relevé de visibilité', 49), offrePrix('Audit SEO et GEO (audit GEO compris)', 290)],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

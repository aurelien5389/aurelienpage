import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC } from '@/lib/fiche-commun'
import { rennesNode } from '@/lib/schema'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, RESULTATS_P3, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville, zone,
} from '@/lib/lieu-commun'

// Page de lieu : être cité par les IA à Rennes (refonte/textes-lot-2b.md, partie B.8).
// Passe de BlogPostLayout (brouillon _drafts/consultant-geo-rennes.md, plus lu) au gabarit des pages de lieu.

const PATH = '/consultant-geo-rennes'

export const metadata = lieuMetadata(
  PATH,
  'Consultant GEO à Rennes : être cité par ChatGPT et les IA',
  'Consultant GEO à Rennes, plutôt qu\'une agence GEO : je relève ce que ChatGPT, Perplexity et Gemini disent de vous, puis je vous dis quoi changer.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'GEO à Rennes',
  etiquette: 'Rennes · Ille-et-Vilaine · être cité par les IA',
  h1: 'Consultant GEO à Rennes : quel consultant choisir pour être cité par ChatGPT ?',
  resume:
    "Vous cherchez une agence GEO à Rennes ? Je fais ce travail seul, en direct avec vous, à prix affiché. Consultant GEO à Rennes, je relève ce que ChatGPT, Perplexity, Gemini et Google répondent aux questions de vos clients pour 49 €, puis je vous dis quoi changer pour y être cité. L'audit SEO et GEO complet coûte 290 €. Rendez-vous à Rennes sans frais. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Présent à Rennes, siège à Laval (Mayenne). Rendez-vous dans vos locaux à Rennes et en Ille-et-Vilaine, sans frais de déplacement.',
  carte: carteLieu('Mes prix pour le GEO', 'releve'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant GEO à Rennes ?',
      chapeau:
        "Je ne vends pas de GEO séparé du SEO : une IA cite des pages que les moteurs ont déjà trouvées. Le GEO est compris dans chaque offre, du relevé à 49 € à l'audit à 290 €.",
      scene: {
        illustration: {
          nom: 'releve-visibilite',
          alt: "Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA. Par la fenêtre, des maisons à colombages de Rennes.",
        },
        titre: 'Savoir si les IA vous citent : le relevé à 49 €.',
        texte:
          "En 5 jours ouvrés, je pose 10 questions de vos clients rennais à 3 IA, je note qui est cité, et je compare avec 3 concurrents. Vous recevez 5 actions classées par priorité. Déduit de l'audit commandé sous 30 jours.",
        lien: { href: '/contact?besoin=releve#ecrire', label: 'Commander le relevé à 49 €' },
      },
    }),
    {
      type: 'section',
      id: 'que-fait',
      titre: 'Que fait un consultant GEO ?',
      chapeau: "Trois choses, dans cet ordre : vérifier l'accès, revoir les pages, mesurer.",
      numerotee: true,
      liste: [
        `**Vérifier que les robots des IA accèdent au site.** OpenAI précise qu'un site qui bloque son robot de recherche, OAI-SearchBot, n'apparaît pas dans les réponses de recherche de ChatGPT ([OpenAI](${SRC.openai.href})). Perplexity documente son robot PerplexityBot ([Perplexity](${SRC.perplexity.href})). Je contrôle le fichier robots.txt, le pare-feu de l'hébergeur et le rendu des pages, robot par robot.`,
        `**Revoir les pages que les IA pourraient citer.** Une IA reprend un passage, pas une page entière. La réponse doit arriver tout de suite, chaque section doit se comprendre seule, les affirmations doivent être sourcées et signées. L'étude qui a donné son nom au GEO a mesuré qu'ajouter des sources, des citations et des chiffres améliorait la visibilité d'une page jusqu'à 40 % sur son banc d'essai ([Aggarwal et al., arXiv](${SRC.arxivGeo.href})).`,
        "**Mesurer qui est cité.** Il n'existe pas de Search Console pour ChatGPT. Je pose aux IA une liste de questions de vos clients, je relève qui est cité et j'en tire une part de voix, IA par IA, avec Balise, un outil que j'ai construit.",
      ],
      suite: [
        `Les fondations restent celles du SEO. Google écrit qu'aucune optimisation spéciale n'est nécessaire pour ses fonctionnalités d'IA. Une page doit être indexée et éligible à un extrait : c'est la condition pour apparaître, sans garantie d'affichage ([Google Search Central](${SRC.googleIa.href})).`,
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles questions vos clients rennais posent-ils aux IA ?',
      chapeau: 'Une IA ne reçoit pas des mots-clés. Elle reçoit des questions entières, et cite trois ou quatre sources dans sa réponse.',
      tableau: {
        colonnes: ['Votre activité', 'Question que pose votre client'],
        lignes: [
          ['Cabinet, profession de conseil', '« Quel expert-comptable à Rennes pour une société qui démarre ? »'],
          ['Société du numérique, éditeur de logiciel', '« Quel logiciel de gestion pour une PME, avec un support en France ? »'],
          ['Commerce, restaurant, artisan', '« Quel couvreur de confiance à Cesson-Sévigné ? »'],
          ['Industrie, agroalimentaire', '« Quel fournisseur breton de plats cuisinés pour la grande distribution ? »'],
          ['Services aux entreprises', '« Quel cabinet de recrutement à Rennes pour une PME industrielle ? »'],
        ],
      },
      suite: [
        'Ce sont des exemples de questions, pas des clients. D\'autres exemples : [questions à suivre dans les IA, secteur par secteur](/ressources/questions-geo-par-secteur).',
      ],
    },
    {
      type: 'section',
      id: 'volet-geo',
      titre: "Que contient le volet GEO de l'audit ?",
      coches: true,
      liste: [
        '**Accès des robots** : robots.txt, pare-feu, rendu des pages, pour OAI-SearchBot, PerplexityBot, Claude-SearchBot, Googlebot et Bingbot.',
        '**Relevé des réponses des IA** sur une liste de questions établie avec vous, IA par IA.',
        '**Part de voix** : la part des réponses qui vous citent, comparée à celle de vos concurrents.',
        '**Sources citées à votre place** : comparatifs, annuaires, médias, sites d\'avis où il serait utile de figurer.',
        '**Pages à reprendre**, avec pour chacune ce qui manque : réponse directe, source, auteur, données à jour.',
        "**Plan d'action** classé par effet et par effort.",
      ],
      suite: [
        'Le détail du volet mesure : [audit GEO](/prestations/audit-geo). La liste de contrôle : [checklist GEO en 25 points](/ressources/checklist-geo).',
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant GEO ou agence GEO à Rennes ?',
      chapeau:
        'Une agence GEO à Rennes ou un consultant : je travaille seul, et je le dis. Des agences ajoutent le GEO à leur offre ; le choix se fait sur les mêmes critères que pour le SEO.',
      tableau: {
        colonnes: ['', 'Consultant GEO', 'Agence GEO'],
        lignes: [
          ['Interlocuteur', 'La personne qui fait les relevés et écrit les recommandations', 'Un chef de projet, puis une équipe'],
          ['Adapté à', "Un site dont l'équipe ou le prestataire web applique les actions", 'Beaucoup de contenus à produire, ou une refonte à mener'],
          ['Mesure', 'À demander : la liste des questions suivies et la méthode de relevé', 'À demander aussi'],
        ],
      },
      suite: [
        "Dans les deux cas, méfiez-vous d'une promesse de citation : personne ne peut en garantir une. Les positions officielles des éditeurs d'IA : [ce que disent Google, OpenAI et Anthropic sur le GEO](/ressources/positions-officielles-ia).",
      ],
    },
    { type: 'bandeau', texte: 'Votre entreprise est-elle citée quand un Rennais pose la question à ChatGPT ? 30 minutes pour le vérifier ensemble.' },
    {
      type: 'section',
      id: 'resultats',
      titre: "Peut-on garantir d'être cité par les IA ?",
      paragraphes: [
        "Non. Les IA choisissent leurs sources elles-mêmes, et leurs réponses changent d'un jour à l'autre. Je ne promets ni citation ni position.",
        "Ce qui se mesure : l'accès des robots ; vos pages reprises ou non dans les réponses ; votre part de voix sur une liste de questions fixe, relevée chaque mois. C'est ce suivi qui montre si le travail porte, au lieu de le supposer.",
        RESULTATS_P3,
      ],
    },
    derouleLieu('Déroulé de la mission GEO à Rennes', {
      diagnostic: {
        texte: 'En visio, par téléphone ou à Rennes. Votre site, vos concurrents rennais, les questions que vos clients posent aux IA.',
        duree: '30 minutes',
        livrable: 'les questions à suivre en premier',
      },
      audit: {
        texte: 'Accès des robots des IA, relevé des réponses sur votre liste de questions, part de voix face à vos concurrents rennais, pages à reprendre pour être cité. Le volet SEO classique est compris.',
        duree: 'délai fixé pendant le diagnostic',
        livrable: 'rapport, relevé IA par IA, part de voix',
      },
      restitution: {
        texte: 'Dans vos locaux à Rennes ou en visio. Pour chaque page à reprendre, le passage à réécrire et la source à ajouter.',
        duree: 'une réunion',
        livrable: 'pages à reprendre, classées par effet',
      },
      suivi: {
        texte: 'La même liste de questions posée chaque mois aux IA, la part de voix suivie dans le temps, une page reprise par mois. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        duree: "chaque mois, préavis d'un mois",
        livrable: 'relevé mensuel des citations et appel',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. Je travaille depuis Rennes, avec mon siège à Laval. Chaque affirmation de mes rapports renvoie à une source officielle ou à une mesure faite sur votre site.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (relevé GEO anonymisé, avis Google : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens pour le GEO ?",
      chapeau: 'Le GEO se mesure en ligne, d\'où que l\'on soit. Je viens sur place quand la présence change quelque chose.',
      liste: [
        "**Rennes Métropole et l'Ille-et-Vilaine**, dont Vitré et Fougères : sans frais de déplacement. Voir [consultant SEO à Vitré](/consultant-seo-vitre) et [consultant SEO à Fougères](/consultant-seo-fougeres).",
        '**Nantes** : à distance, ou sur place avec des frais de déplacement facturés en plus, au réel. Même offre, mêmes prix.',
        '**Laval et la Mayenne** : sans frais. Voir le GEO à Laval sur la page [consultant SEO et GEO à Laval](/consultant-seo-laval).',
      ],
      suite: ['[Consultant SEO à Rennes](/consultant-seo-rennes) · [Consultant SEO et GEO à Laval (Mayenne)](/consultant-seo-laval) · [Consultant SEO à distance](/consultant-seo-a-distance)'],
    },
    {
      "type": "section",
      "id": "geo-generative-engine-optimization",
      "titre": "Generative Engine Optimization : le GEO expliqué simplement",
      "paragraphes": [
        "Le GEO, pour Generative Engine Optimization, désigne l'optimisation de votre visibilité dans les moteurs génératifs : ChatGPT, Perplexity, Gemini, Claude et les AI Overviews de Google. Ces outils s'appuient sur des modèles de langage, les LLM, qui rédigent une réponse à partir de sources qu'ils jugent fiables.",
        "Le travail d'un consultant GEO prolonge celui d'un consultant SEO. Les IA génératives citent surtout des pages déjà bien référencées, claires et à jour. Le GEO ajoute une analyse de ce que les IA disent de votre marque, des sources qu'elles citent et des questions où vous êtes absent."
      ],
      "liste": [
        "**Analyse** : les questions de vos clients posées aux IA, et les marques citées à votre place.",
        "**Contenu** : des réponses courtes et sourcées, faciles à reprendre par un moteur génératif.",
        "**Technique** : l'accès des robots des IA à votre site et les données structurées.",
        "**Marque** : votre présence sur les sites que les IA lisent, comme les annuaires, la presse ou Wikidata.",
        "**Outils de mesure** : un relevé répété dans le temps, avec [Balise](/ressources), pour suivre l'évolution."
      ],
      "suite": [
        "En freelance, je mène cet accompagnement GEO seul, de l'analyse à la stratégie de contenu. Avant de signer avec un consultant GEO, demandez toujours comment la visibilité dans les IA est mesurée."
      ]
    },
    {
      "type": "section",
      "id": "consultant-geo-ou-seo",
      "titre": "Consultant GEO ou consultant SEO : faut-il choisir ?",
      "paragraphes": [
        "Un consultant GEO et un consultant SEO travaillent sur la même matière : vos pages, votre marque et la façon dont les moteurs les comprennent. Le consultant SEO vise le classement dans Google ; le consultant GEO vise la citation dans les réponses de l'IA générative. Les deux se complètent, et je les mène ensemble dans un même accompagnement.",
        "Les modèles de langage (LLM) qui alimentent ChatGPT, Gemini ou Perplexity s'appuient souvent sur des pages déjà visibles dans les moteurs de recherche. Une stratégie GEO sans base SEO reste fragile. À l'inverse, un bon référencement ne garantit pas d'être cité par l'IA : la marque, les sources et le contenu comptent aussi."
      ]
    },
  ],
  faq: [
    {
      "q": "Un consultant GEO freelance suffit-il pour une PME ?",
      "a": "Oui, dans la plupart des cas. Le GEO demande surtout de l'analyse, des contenus précis et un suivi régulier. Un consultant GEO freelance mène ce travail seul, à un prix plus bas qu'une agence, avec un seul interlocuteur."
    },
    {
      "q": "Le GEO remplace-t-il le SEO ?",
      "a": "Non. Les moteurs génératifs puisent largement dans les pages bien référencées par les moteurs de recherche classiques. Le GEO complète le référencement naturel : il vérifie ce que les IA disent de votre marque et adapte vos contenus pour qu'elles puissent les citer."
    },
    {
      q: 'Combien coûte un consultant GEO à Rennes ?',
      a: "Le GEO est compris dans mes offres de référencement. Le relevé de visibilité coûte 49 € : 10 questions posées à 3 IA, 20 recherches locales, 5 actions. L'audit SEO et GEO coûte 290 €. Le suivi mensuel, qui mesure vos citations chaque mois, coûte 149 € ou 290 € par mois. TVA non applicable, article 293 B du CGI. Ce sont des prix bas, assumés, sans date limite. Rendez-vous à Rennes sans frais.",
    },
    {
      q: 'Quelle différence entre un consultant GEO et une agence GEO ?',
      a: 'Avec un consultant GEO, vous parlez à la personne qui pose les questions aux IA, lit les réponses et écrit les recommandations. Une agence GEO réunit plusieurs métiers et produit davantage de contenus. Dans les deux cas, demandez la liste des questions suivies et la méthode de relevé. Méfiez-vous de toute promesse de citation : personne ne peut la tenir.',
    },
    {
      q: 'Le GEO remplace-t-il le SEO ?',
      a: "Non. Une IA cite des pages qu'elle trouve, et une page mal indexée n'est citée ni par Google ni par les IA. Google écrit qu'aucune optimisation spéciale n'est nécessaire pour ses fonctionnalités d'IA. Une page doit être indexée et éligible à un extrait : c'est la condition pour apparaître, sans garantie d'affichage ([Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)). Le GEO s'ajoute au SEO : accès des robots des IA, passages faciles à citer, mesure des citations.",
    },
    {
      q: "Peut-on garantir d'être cité par ChatGPT ?",
      a: "Non. Les IA choisissent leurs sources elles-mêmes, et leurs réponses changent d'une question à l'autre et d'un jour à l'autre. Un consultant peut lever les blocages, rendre vos pages faciles à citer et mesurer l'évolution. Si quelqu'un vous garantit une citation dans ChatGPT, demandez-lui comment il la mesure et ce qu'il fait si elle n'arrive pas.",
    },
    {
      q: 'Comment mesurer les résultats du GEO ?',
      a: "En posant chaque mois la même liste de questions aux IA et en notant qui est cité. La part des réponses qui vous citent s'appelle la part de voix. On la suit dans le temps et on la compare à celle de vos concurrents. Je fais ces relevés avec Balise, un outil que j'ai construit, en plus des données de la Search Console.",
    },
    {
      q: 'Intervenez-vous à Nantes pour le GEO ?',
      a: "Oui, à distance. Le relevé des réponses des IA et l'audit se font en ligne, d'où que l'on soit. La restitution se fait en visio, ou sur place à Nantes avec des frais de déplacement facturés en plus, au réel, annoncés avant. À Rennes et dans toute l'Ille-et-Vilaine, je viens sans frais de déplacement.",
    },
    {
      q: 'Proposez-vous une formation GEO à Rennes ?',
      a: "Oui, dans la formation SEO et GEO : une journée dans vos locaux, sur votre propre site, pour un groupe jusqu'à 6 personnes. Au programme : les robots des IA, l'écriture de pages faciles à citer et la mesure de vos citations. Elle coûte 490 € la journée pour le groupe. TVA non applicable, article 293 B du CGI. Prix bas, assumés, sans date limite.",
    },
  ],
  liens: [
    { href: '/prestations/audit-geo', label: 'Audit GEO : ce que contient le volet IA' },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { ville: 'Rennes', departement: 'Ille-et-Vilaine' },
  schema: schemaLieu('Consultant GEO à Rennes', [ville('Rennes'), zone('Ille-et-Vilaine')]),
  noeuds: [rennesNode],
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

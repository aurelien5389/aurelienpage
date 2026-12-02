import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData, type OffreSection } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { LANCEMENT, offrePrix } from '@/lib/fiche-commun'

// Page protégée (liens achetés) : même adresse, même sujet (formation SEO).
// Textes : refonte/textes-lot-2a.md, partie 2. Trois ateliers pour une même journée à 890 € (décision d'Aurélien du 02/12).
// À confirmer : durée pendant laquelle les questions par e-mail restent ouvertes après la journée ; délai d'envoi du support.
// Bloc de preuves masqué tant que rien n'est fourni.
// À fournir : avis d'un participant ou d'un dirigeant, avec accord écrit de publication.
// À fournir : programme et extrait de support d'une journée réellement donnée, sans nom d'entreprise si besoin.

const PATH = '/formation-seo'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Formation SEO à Rennes et Laval, 890 € la journée'
const DESCRIPTION =
  "Formation SEO et GEO d'une journée dans vos locaux, sur votre propre site, pour un groupe jusqu'à 6 personnes. 890 € le groupe, à Rennes, Laval ou plus loin."

const L6316 = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048600506'
const L6323 = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054337187'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const COLONNES_PROGRAMME = ['Séquence', 'Durée', 'Ce que nous faisons sur votre site']

// Un atelier = une section : pour qui, programme, ce que vous emportez (dessin et texte court)
const ateliers: OffreSection[] = [
  {
    type: 'section',
    id: 'atelier-seo-geo',
    titre: 'Atelier SEO et GEO',
    chapeau: '**Pour qui** : une équipe qui débute, ou qui veut enfin comprendre ce que fait son prestataire.',
    tableau: {
      colonnes: COLONNES_PROGRAMME,
      lignes: [
        ['Comment Google trouve et classe vos pages', '1 h 30', 'Exploration, index, classement. Lecture de votre Search Console'],
        ['La technique utile', '1 h 30', 'Indexation, vitesse, redirections, données structurées, robots.txt'],
        ['Les recherches de vos clients', '1 h 30', 'Intention de recherche, pages à créer ou à reprendre, liens internes'],
        ['Être cité par les IA', '1 h 30', 'Robots des IA, réponse directe, sources, première mesure'],
        ['Piloter', '1 h', 'Les indicateurs qui comptent, le compte rendu mensuel, juger un prestataire'],
      ],
    },
    scene: {
      illustration: {
        nom: 'atelier-seo-geo',
        alt: 'Dessin : Aurélien Page anime un atelier au tableau, où est dessinée une page de résultats, devant cinq participants. Par la fenêtre, le château de Laval.',
      },
      titre: 'Vous repartez avec',
      texte: 'Une liste d\'actions classées par effet et par effort, sur votre site.',
    },
  },
  {
    type: 'section',
    id: 'atelier-geo',
    titre: 'Atelier GEO',
    chapeau:
      '**Pour qui** : une équipe dont le site sort déjà sur Google, et qui veut savoir pourquoi ChatGPT, Perplexity ou Gemini citent ses concurrents.',
    tableau: {
      colonnes: COLONNES_PROGRAMME,
      lignes: [
        ['Comment les IA cherchent et citent', '1 h 30', 'AI Overviews, ChatGPT, Perplexity, Gemini : ce que disent leurs éditeurs'],
        ["L'accès des robots", '1 h', 'robots.txt, pare-feu, indexation par Bing et par Google'],
        ['Les questions de vos clients', '1 h 30', 'Une liste de 10 à 20 questions, posées en direct aux IA'],
        ['Une page que les IA reprennent', '2 h', 'Réponse en tête, sources, auteur, données à jour. Une page reprise ensemble'],
        ['Mesurer', '1 h', 'Part de voix, relevé mensuel, trafic venu des IA dans Google Analytics 4'],
      ],
    },
    scene: {
      illustration: {
        nom: 'atelier-geo',
        alt: "Dessin : Aurélien Page anime un atelier devant un écran qui affiche une réponse d'IA, face à quatre participants.",
      },
      titre: 'Vous repartez avec',
      texte: 'Votre liste de questions, un premier relevé des réponses et une page reprise.',
    },
  },
  {
    type: 'section',
    id: 'atelier-seo-geo-ia',
    titre: "Atelier SEO, GEO et moteurs d'IA",
    chapeau:
      "**Pour qui** : l'équipe qui écrit les contenus (marketing, communication, rédaction) et doit plaire à Google comme aux assistants d'IA.",
    tableau: {
      colonnes: COLONNES_PROGRAMME,
      lignes: [
        ['Une question, deux moteurs', '1 h 30', "Les questions de vos clients posées à Google et aux assistants d'IA : qui est cité, et pourquoi"],
        ['Ce que chacun lit', '1 h', 'Index de Google et de Bing, robots des IA, pages bloquées sans le savoir'],
        ['Écrire une page que les deux reprennent', '2 h', 'Structure, réponse en tête, sources, intertitres en questions. Une page écrite ensemble'],
        ['Votre présence hors du site', '1 h', 'Fiche Google, avis, annuaires, mentions : ce que les IA recoupent'],
        ['Plan et mesure', '1 h 30', "Les pages à écrire dans les trois mois, et comment suivre l'effet"],
      ],
    },
    suite: [
      "Cet atelier apprend à être trouvé par les IA, pas à se servir de l'IA pour écrire ou automatiser. Pour cela, voyez Audiaa ([audiaa.fr](https://www.audiaa.fr)), mon autre activité.",
    ],
    scene: {
      illustration: {
        nom: 'atelier-seo-geo-ia',
        alt: "Dessin : Aurélien Page aide deux participants qui comparent, sur deux écrans, une page de résultats Google et la réponse d'un assistant d'IA.",
      },
      titre: 'Vous repartez avec',
      texte: "Une page écrite pendant l'atelier, prête à publier, et un plan de contenus sur trois mois.",
    },
  },
]

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Formation SEO et GEO',
  etiquette: 'Formation · dans vos locaux, sur votre site',
  h1: 'Formation SEO et GEO à Rennes et Laval (Mayenne)',
  resume:
    "Ma formation SEO et GEO coûte 890 € la journée, pour un groupe jusqu'à 6 personnes. Je viens dans vos locaux et nous travaillons sur votre propre site : comment Google le trouve, comment les IA choisissent leurs sources, quoi corriger d'abord. Vous repartez avec une liste d'actions classées. La formation se paie sur le budget de l'entreprise.",
  secondaire: { href: '/contact?besoin=formation#ecrire', label: 'Écrire en deux lignes' },
  carte: {
    titre: 'Formation SEO et GEO',
    groupes: [
      {
        lignes: [
          { label: "La journée, groupe jusqu'à 6 personnes", prix: '890 €', detail: 'préparation comprise' },
        ],
      },
    ],
    releve: false,
  },
  blocs: [
    {
      type: 'section',
      id: 'prix',
      titre: 'La journée de formation : 890 €, ce qu\'elle comprend',
      tableau: {
        lignes: [
          ['Prix', '890 € la journée, pour le groupe, préparation comprise'],
          ['Groupe', "Jusqu'à 6 personnes. Le prix ne change pas avec le nombre de participants"],
          ['Durée', '7 heures, sur une journée'],
          [
            'Lieu',
            'Dans vos locaux. Sans frais de déplacement en Ille-et-Vilaine et en Mayenne ; plus loin, frais au réel annoncés avant la date',
          ],
          ['Pour qui', 'Dirigeants de PME, responsables marketing, chargés de communication, rédacteurs, équipes qui gèrent le site'],
          ['Prérequis', 'Aucun. Le niveau se cale pendant le diagnostic offert'],
          [
            'Ce qui est compris',
            "Préparation sur votre site, la journée, le support (diaporama, listes de contrôle), la liste d'actions classées pour votre site, vos questions par e-mail après la journée",
          ],
          [
            "Ce qui n'est pas compris",
            'La salle et le vidéoprojecteur (chez vous), les frais de déplacement hors Ille-et-Vilaine et Mayenne, la mise en œuvre des actions',
          ],
          [
            'Financement',
            `Non finançable par le CPF, un OPCO, France Travail, l'État ou la région : ces financements exigent la certification qualité Qualiopi, que je n'ai pas à ce jour ([article L6316-1 du Code du travail](${L6316})). L'entreprise paie la formation sur son propre budget`,
          ],
        ],
      },
      suite: [LANCEMENT],
      tva: true,
    },
    {
      type: 'section',
      id: 'ateliers',
      titre: 'Quel atelier pour votre équipe ?',
      chapeau:
        'La journée a toujours le même prix et le même format. Son programme change selon ce que votre équipe sait déjà et ce qu\'elle fera ensuite. Nous le choisissons ensemble pendant le diagnostic offert.',
      liste: [
        '[Atelier SEO et GEO](#atelier-seo-geo) : une équipe qui débute, ou qui veut enfin comprendre ce que fait son prestataire.',
        '[Atelier GEO](#atelier-geo) : une équipe dont le site sort déjà sur Google, et qui veut savoir pourquoi ChatGPT, Perplexity ou Gemini citent ses concurrents.',
        "[Atelier SEO, GEO et moteurs d'IA](#atelier-seo-geo-ia) : l'équipe qui écrit les contenus et doit plaire à Google comme aux assistants d'IA.",
      ],
    },
    ...ateliers,
    {
      type: 'section',
      id: 'pourquoi',
      titre: 'Pourquoi former votre équipe au SEO ?',
      paragraphes: [
        'Une équipe qui comprend le SEO juge le travail de son prestataire, pose les bonnes questions aux développeurs et évite les erreurs qui coûtent des mois de trafic, comme une refonte sans redirections.',
        'Les ressources gratuites expliquent le SEO en général. En formation, nous travaillons sur votre site, vos recherches et vos concurrents. Le lendemain, vous savez quoi faire et dans quel ordre.',
      ],
    },
    {
      type: 'section',
      id: 'definition',
      titre: "Qu'est-ce que le SEO, et peut-on l'apprendre en une journée ?",
      paragraphes: [
        'Le SEO, ou référencement naturel, consiste à aider les moteurs de recherche à comprendre votre contenu, et à aider les internautes à trouver votre site puis à décider de le visiter ([Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). Le GEO applique la même logique aux réponses des IA : être cité comme source par ChatGPT, Perplexity, Gemini ou les AI Overviews de Google.',
        'Une journée suffit pour les bases : lire la Search Console, comprendre comment Google explore et classe, choisir les recherches à viser, écrire une page claire. Le reste vient avec la pratique, page après page.',
      ],
    },
    {
      type: 'section',
      id: 'financement',
      titre: 'Une formation SEO est-elle finançable par le CPF ou un OPCO ?',
      paragraphes: [
        `**Le CPF** finance une formation seulement si elle mène à une certification enregistrée dans un répertoire national ([article L6323-6 du Code du travail](${L6323})). Une formation SEO « maison », même bonne, n'y donne pas droit.`,
        `**Un OPCO**, comme le CPF, France Travail, l'État ou la région, ne finance que des organismes qui ont la certification qualité Qualiopi ([article L6316-1 du Code du travail](${L6316})).`,
        "**Mes formations** ne remplissent pas ces conditions : je n'ai pas la certification Qualiopi à ce jour. L'entreprise les paie sur son propre budget, comme un achat de prestation. Une journée sur votre site peut coûter moins que le temps passé à monter un dossier : comparez le coût total, pas seulement le reste à charge.",
      ],
      encart: {
        titre: 'Avant de compter sur un financement, ailleurs',
        paragraphes: [
          '1. Demandez le certificat Qualiopi de l\'organisme et sa date de validité.',
          "2. Demandez l'intitulé et le numéro de la certification préparée, pour le CPF.",
          '3. Interrogez votre OPCO : il fixe ses propres règles de prise en charge.',
        ],
      },
    },
    { type: 'bandeau', texte: 'Quel atelier pour votre équipe ? On le choisit ensemble en 30 minutes.' },
    {
      type: 'deroule',
      id: 'deroule',
      titre: 'Comment se passe la formation ?',
      etapes: [
        {
          titre: 'Diagnostic offert',
          duree: '30 minutes',
          livrable: "choix de l'atelier, date",
          texte: 'Votre équipe, son niveau, ce qu\'elle fera ensuite. Je vous dis quel atelier convient.',
        },
        {
          titre: 'Questionnaire',
          duree: 'avant la journée',
          livrable: 'objectifs de chaque participant',
          texte: 'Un questionnaire court, et un accès en lecture à votre Search Console si vous l\'avez.',
        },
        {
          titre: 'Préparation',
          duree: 'comprise',
          livrable: 'programme adapté à votre site',
          texte: 'Je regarde votre site, vos recherches et vos concurrents, pour que les exemples soient les vôtres.',
        },
        {
          titre: 'La journée',
          duree: '7 heures, dans vos locaux',
          livrable: 'exercices sur votre site',
          texte: 'Une séquence, un exercice sur votre site, une question. Et ainsi de suite.',
        },
        {
          titre: 'Après',
          duree: 'après la journée',
          livrable: "support et liste d'actions classées",
          texte: "Vous recevez le support et la liste d'actions. Si vous voulez de l'aide pour la suite, l'[accompagnement SEO mensuel](/accompagnement-seo) prend le relais.",
        },
      ],
    },
    {
      type: 'section',
      id: 'qui-forme',
      titre: 'Qui forme ?',
      paragraphes: [
        'Aurélien Page, consultant SEO depuis 2020. Avant cela, journaliste web et rédacteur de 2012 à 2019, avec une équipe de rédacteurs à encadrer : expliquer le SEO à des non-spécialistes fait partie de mon métier depuis longtemps. Je forme avec mes outils et sur votre site, pas avec un programme générique.',
      ],
      lien: { href: '/a-propos', label: 'Mon parcours' },
    },
  ],
  faq: [
    {
      q: 'Combien coûte une formation SEO ?',
      a: "Ma formation SEO et GEO coûte 890 € la journée de 7 heures, pour un groupe jusqu'à 6 personnes. Le prix est le même quel que soit le nombre de participants, et la préparation sur votre site est comprise. Les déplacements sont sans frais en Ille-et-Vilaine et en Mayenne. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: 'Une formation SEO est-elle finançable par le CPF ou un OPCO ?',
      a: "Pas les miennes. Le CPF exige une formation qui mène à une certification enregistrée, et un OPCO ne finance que des organismes qui ont la certification qualité Qualiopi (articles L6323-6 et L6316-1 du Code du travail). Je n'ai pas cette certification à ce jour. L'entreprise paie la formation sur son propre budget, comme une prestation.",
    },
    {
      q: 'Une formation GEO peut-elle être financée ?',
      a: "Aux mêmes conditions qu'une formation SEO : une certification enregistrée pour le CPF, un organisme qui a la certification Qualiopi pour un OPCO. Les formations GEO sont récentes, et peu préparent à une certification enregistrée. Mon atelier GEO se paie sur le budget de l'entreprise, au prix de la journée : 890 € pour un groupe jusqu'à 6 personnes.",
    },
    {
      q: 'Quelle formation SEO suivre à Rennes ou à Laval ?',
      a: "Une formation qui travaille sur votre propre site, avec un formateur qui pratique le SEO. Je viens dans vos locaux à Rennes, à Laval ou ailleurs en Ille-et-Vilaine et en Mayenne, sans frais de déplacement. La journée coûte 890 € pour un groupe jusqu'à 6 personnes, et vous repartez avec une liste d'actions classées pour votre site.",
    },
    {
      q: 'Quel atelier choisir ?',
      a: "L'atelier SEO et GEO convient à une équipe qui débute. L'atelier GEO convient à une équipe dont le site sort déjà sur Google, mais que les IA ne citent pas. L'atelier SEO, GEO et moteurs d'IA convient à l'équipe qui écrit les contenus. Les trois durent une journée et coûtent 890 €. Nous choisissons pendant le diagnostic offert.",
    },
    {
      q: 'Faut-il un niveau pour suivre la formation ?',
      a: 'Non. Je cale le contenu sur le niveau du groupe pendant le diagnostic offert et grâce à un questionnaire envoyé avant la journée. Un dirigeant qui découvre le sujet et une chargée de communication qui publie déjà des pages peuvent suivre la même journée : les exercices se font sur votre site, chacun à son niveau.',
    },
    {
      q: 'En combien de temps devient-on autonome en SEO ?',
      a: "Une journée suffit pour démarrer : lire la Search Console, choisir les recherches à viser, corriger les erreurs simples, écrire une page claire. L'autonomie complète vient avec la pratique, sur plusieurs mois. Si vous voulez un regard extérieur pendant ce temps, le suivi mensuel prend le relais, sans engagement, avec un préavis d'un mois.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: 'Audit SEO et GEO : ce qui bloque, et quoi faire d\'abord' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/ressources/checklist-geo', label: 'Checklist GEO : 25 points pour être cité par les IA' },
  ],
  schema: {
    '@type': 'Course',
    name: 'Formation SEO et GEO',
    inLanguage: 'fr-FR',
    educationalLevel: 'Débutant à intermédiaire',
    hasCourseInstance: ['Atelier SEO et GEO', 'Atelier GEO', "Atelier SEO, GEO et moteurs d'IA"].map((name) => ({
      '@type': 'CourseInstance',
      name,
      courseMode: 'onsite',
      courseWorkload: 'PT7H',
      location: 'Dans les locaux du client',
    })),
    offers: { ...offrePrix("Formation SEO et GEO, la journée, groupe jusqu'à 6 personnes", 890), category: 'Paid' },
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

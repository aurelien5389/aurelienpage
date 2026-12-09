import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData, type OffreSection } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { LANCEMENT, offrePrix } from '@/lib/fiche-commun'

// Page protégée (liens achetés) : même adresse, même sujet (formation SEO).
// Textes : refonte/textes-lot-2a.md, partie 2, raccourcis après la revue du lot 2 (cible 8 000 px à 375 px). Trois ateliers pour une même journée à 890 € (décision d'Aurélien du 02/12).
// À confirmer : durée pendant laquelle les questions par e-mail restent ouvertes après la journée ; délai d'envoi du support.
// Bloc de preuves masqué tant que rien n'est fourni.
// À fournir : avis d'un participant ou d'un dirigeant, avec accord écrit de publication.
// À fournir : programme et extrait de support d'une journée réellement donnée, sans nom d'entreprise si besoin.

const PATH = '/formation-seo'
const URL = `https://aurelienpage.fr${PATH}`
// Title et meta sans prix : les tarifs de lancement expirent le 31/03/2027 (règle de lib/lieu-commun.ts).
const TITLE = 'Formation SEO et GEO à Rennes et Laval, dans vos locaux'
const DESCRIPTION =
  "Formation SEO et GEO d'une journée dans vos locaux, sur votre propre site, pour un groupe jusqu'à 6 personnes. Trois ateliers au choix, à Rennes, Laval ou plus loin."

const L6316 = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048600506'
const L6323 = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054337187'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

// Un atelier = une section : pour qui, programme en liste (plus court qu'un tableau à 375 px), ce que vous emportez.
// Deux dessins au plus (03-design.md, §3.6) : atelier SEO et GEO (château de Laval) et atelier moteurs d'IA.
// L'atelier GEO garde un encadré texte, sans dessin. Chaque encadré a son propre titre (revue design du lot 2, constat 5).
const ateliers: OffreSection[] = [
  {
    type: 'section',
    id: 'atelier-seo-geo',
    titre: 'Atelier SEO et GEO',
    chapeau: '**Pour qui** : une équipe qui débute, ou qui veut enfin comprendre ce que fait son prestataire.',
    liste: [
      '**Comment Google trouve et classe vos pages** (1 h 30) : exploration, index, classement, lecture de votre Search Console.',
      '**La technique utile** (1 h 30) : indexation, vitesse, redirections, données structurées, robots.txt.',
      '**Les recherches de vos clients** (1 h 30) : intention de recherche, pages à créer ou à reprendre, liens internes.',
      '**Être cité par les IA** (1 h 30) : robots des IA, réponse directe, sources, première mesure.',
      '**Piloter** (1 h) : les indicateurs qui comptent, le compte rendu mensuel, juger un prestataire.',
    ],
    scene: {
      illustration: {
        nom: 'atelier-seo-geo',
        alt: 'Dessin : Aurélien Page anime un atelier au tableau, où est dessinée une page de résultats, devant cinq participants. Par la fenêtre, le château de Laval.',
      },
      titre: "Après l'atelier SEO et GEO",
      texte: "Une liste d'actions classées par effet et par effort, sur votre site.",
    },
  },
  {
    type: 'section',
    id: 'atelier-geo',
    titre: 'Atelier GEO',
    chapeau:
      '**Pour qui** : une équipe dont le site sort déjà sur Google, et qui veut savoir pourquoi ChatGPT, Perplexity ou Gemini citent ses concurrents.',
    liste: [
      '**Comment les IA cherchent et citent** (1 h 30) : AI Overviews, ChatGPT, Perplexity, Gemini, ce que disent leurs éditeurs.',
      "**L'accès des robots** (1 h) : robots.txt, pare-feu, indexation par Bing et par Google.",
      '**Les questions de vos clients** (1 h 30) : une liste de 10 à 20 questions, posées en direct aux IA.',
      '**Une page que les IA reprennent** (2 h) : réponse en tête, sources, auteur, données à jour. Une page reprise ensemble.',
      '**Mesurer** (1 h) : part de voix, relevé mensuel, trafic venu des IA dans Google Analytics 4.',
    ],
    encart: {
      titre: "Après l'atelier GEO",
      paragraphes: ['Votre liste de questions, un premier relevé des réponses et une page reprise.'],
    },
  },
  {
    type: 'section',
    id: 'atelier-seo-geo-ia',
    titre: "Atelier SEO, GEO et moteurs d'IA",
    chapeau:
      "**Pour qui** : l'équipe qui écrit les contenus (marketing, communication, rédaction) et doit plaire à Google comme aux assistants d'IA.",
    liste: [
      "**Une question, deux moteurs** (1 h 30) : les questions de vos clients posées à Google et aux assistants d'IA, qui est cité et pourquoi.",
      '**Ce que chacun lit** (1 h) : index de Google et de Bing, robots des IA, pages bloquées sans le savoir.',
      '**Écrire une page que les deux reprennent** (2 h) : structure, réponse en tête, sources, intertitres en questions. Une page écrite ensemble.',
      '**Votre présence hors du site** (1 h) : fiche Google, avis, annuaires, mentions, ce que les IA recoupent.',
      "**Plan et mesure** (1 h 30) : les pages à écrire dans les trois mois, et comment suivre l'effet.",
    ],
    suite: [
      "Cet atelier apprend à être trouvé par les IA, pas à se servir de l'IA pour écrire ou automatiser. Pour cela, voyez Audiaa ([audiaa.fr](https://www.audiaa.fr)), mon autre activité.",
    ],
    scene: {
      illustration: {
        nom: 'atelier-seo-geo-ia',
        alt: "Dessin : Aurélien Page aide deux participants qui comparent, sur deux écrans, une page de résultats Google et la réponse d'un assistant d'IA.",
      },
      titre: "Après l'atelier moteurs d'IA",
      texte: "Une page écrite pendant l'atelier, prête à publier, et un plan de contenus sur trois mois.",
    },
  },
]

// Prochaines dates : à remplir par Aurélien (format libre, ex. « Jeudi 14 janvier 2027, à Rennes »).
// Tant que la liste est vide, le bloc ne s'affiche qu'en développement, avec un repère, jamais en production.
const PROCHAINES_DATES: string[] = []
const BLOC_DATES: OffreSection[] =
  PROCHAINES_DATES.length > 0 || process.env.NODE_ENV !== 'production'
    ? [
        {
          type: 'section',
          id: 'prochaines-dates',
          titre: 'Prochaines dates',
          liste: PROCHAINES_DATES.length > 0 ? PROCHAINES_DATES : ['[À COMPLÉTER : deux ou trois dates]'],
        },
      ]
    : []

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Formation SEO et GEO',
  etiquette: 'Formation · dans vos locaux, sur votre site',
  h1: 'Formation SEO et GEO à Rennes et Laval : quelle formation pour une équipe en entreprise ?',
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
    ...BLOC_DATES,
    {
      type: 'section',
      id: 'prix',
      titre: 'La journée de formation : 890 €, ce qu\'elle comprend',
      tableau: {
        lignes: [
          ['Prix', "890 € la journée de 7 heures, pour le groupe jusqu'à 6 personnes, préparation comprise"],
          [
            'Lieu',
            'Dans vos locaux. Sans frais de déplacement en Ille-et-Vilaine et en Mayenne ; plus loin, frais au réel annoncés avant la date',
          ],
          [
            'Ce qui est compris',
            "Préparation sur votre site, la journée, le support, la liste d'actions classées, vos questions par e-mail après la journée",
          ],
          [
            "Ce qui n'est pas compris",
            'La salle et le vidéoprojecteur (chez vous), la mise en œuvre des actions',
          ],
          ['Financement', "Sur le budget de l'entreprise : pas de CPF ni d'OPCO ([détail ci-dessous](#financement))"],
        ],
      },
      suite: [LANCEMENT],
      tva: true,
    },
    ...ateliers,
    {
      type: 'section',
      id: 'definition',
      titre: "Qu'est-ce que le SEO, et peut-on l'apprendre en une journée ?",
      paragraphes: [
        'Le SEO, ou référencement naturel, consiste à aider les moteurs de recherche à comprendre votre contenu, et à aider les internautes à trouver votre site puis à décider de le visiter ([Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). Le GEO applique la même logique aux réponses des IA : être cité comme source par ChatGPT, Perplexity, Gemini ou les AI Overviews de Google.',
        "Une journée suffit pour les bases : lire la Search Console, choisir les recherches à viser, écrire une page claire. Une équipe formée juge aussi le travail de son prestataire et évite les erreurs qui coûtent des mois de trafic, comme une refonte sans redirections. Le reste vient avec la pratique, page après page.",
      ],
    },
    {
      type: 'section',
      id: 'financement',
      titre: 'Une formation SEO est-elle finançable par le CPF ou un OPCO ?',
      paragraphes: [
        `**Le CPF** finance une formation seulement si elle mène à une certification enregistrée dans un répertoire national ([article L6323-6 du Code du travail](${L6323})). **Un OPCO**, tout comme le CPF, France Travail, l'État ou la région, ne finance que des organismes qui ont la certification qualité Qualiopi ([article L6316-1 du Code du travail](${L6316})).`,
        "**Mes formations** ne remplissent pas ces conditions : je n'ai pas la certification Qualiopi à ce jour. L'entreprise les paie sur son propre budget, comme un achat de prestation. Ailleurs, demandez le certificat Qualiopi de l'organisme avant de compter sur un financement.",
      ],
    },
    { type: 'bandeau', texte: 'Quel atelier pour votre équipe ? Nous le choisissons ensemble en 30 minutes.' },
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
          titre: 'Préparation',
          duree: 'avant la journée, comprise',
          livrable: 'programme adapté à votre site',
          texte: 'Un questionnaire court pour chaque participant. Je regarde votre site, vos recherches et vos concurrents, pour que les exemples soient les vôtres.',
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
          texte: "Si vous voulez de l'aide pour la suite, l'[accompagnement SEO mensuel](/accompagnement-seo) prend le relais.",
        },
      ],
    },
    {
      type: 'qui-repond',
      titre: 'Qui forme ?',
      texte:
        'Aurélien Page, consultant SEO depuis 2020. Avant cela, journaliste web et rédacteur de 2012 à 2019, avec une équipe de rédacteurs à encadrer : expliquer le SEO à des non-spécialistes fait partie de mon métier depuis longtemps. Je forme sur votre site, pas avec un programme générique.',
    },
  ],
  faq: [
    {
      q: 'Combien coûte une formation SEO ?',
      a: "Ma formation SEO et GEO coûte 890 € la journée de 7 heures, pour un groupe jusqu'à 6 personnes. Le prix est le même quel que soit le nombre de participants, et la préparation sur votre site est comprise. Les déplacements sont sans frais en Ille-et-Vilaine et en Mayenne. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: 'Une formation SEO ou GEO est-elle finançable par le CPF ou un OPCO ?',
      a: "Pas les miennes. Le CPF exige une formation qui mène à une certification enregistrée, et un OPCO ne finance que des organismes qui ont la certification qualité Qualiopi (articles L6323-6 et L6316-1 du Code du travail). Je n'ai pas cette certification à ce jour. L'entreprise paie la formation sur son propre budget, comme une prestation.",
    },
    {
      q: 'Comment vérifier une formation avant de compter sur un financement ?',
      a: "Posez trois questions à l'organisme, et demandez des preuves écrites. Est-il certifié Qualiopi ? Demandez le certificat et sa date de validité : sans lui, ni OPCO ni CPF. La formation prépare-t-elle à une certification enregistrée ? Demandez son intitulé et son numéro au répertoire : sans elle, pas de CPF. Enfin, interrogez votre OPCO : chacun fixe ses propres règles de prise en charge (montants, publics, durées). Faites ces vérifications avant de signer : un refus après la formation laisse la facture à l'entreprise.",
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
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: 'Audit SEO et GEO : ce qui bloque, et quoi faire d\'abord' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/ressources/checklist-geo', label: 'Checklist GEO : 25 points pour être cité par les IA' },
  ],
  renvoi:
    'Vous êtes un organisme de formation et vous voulez être trouvé sur vos propres formations ? [SEO, GEO et Google Ads pour les organismes de formation](/organismes-de-formation).',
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

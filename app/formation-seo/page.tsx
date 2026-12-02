import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import FicheLayout, { type FicheData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC, PARCOURS, DEMARRAGE, FINANCEMENT_FORMATION, LANCEMENT, TVA, offrePrix } from '@/lib/fiche-commun'

const PATH = '/formation-seo'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Formation SEO à Rennes et Laval, 890 € la journée'
const DESCRIPTION =
  "Une journée de formation SEO et GEO dans vos locaux, sur votre propre site, pour un groupe jusqu'à 6 personnes. 890 € le groupe, support remis."

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const data: FicheData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Formation SEO',
  h1: 'Formation SEO',
  resume:
    "**Formation SEO et GEO** d'une journée, dans vos locaux, à Rennes, à Laval ou plus loin, pour un groupe jusqu'à 6 personnes. Elle s'appelle « Atelier SEO, GEO et moteurs d'IA » : fondamentaux, SEO technique, mots-clés et contenus, visibilité dans les IA, reporting, le tout sur votre propre site. **890 € la journée pour le groupe**, préparation sur votre site comprise. TVA non applicable, article 293 B du CGI. Non finançable par le CPF ni par un OPCO.",
  identite: [
    {
      label: 'Public',
      valeur: 'Dirigeants de PME, responsables marketing, chargés de communication, rédacteurs, équipes techniques',
    },
    { label: 'Prérequis', valeur: 'Aucun. Le niveau est calé lors d\'un échange préalable de 15 minutes' },
    { label: 'Durée', valeur: "Une journée de 7 heures : l'Atelier SEO, GEO et moteurs d'IA" },
    {
      label: 'Format',
      valeur:
        "En groupe, jusqu'à 6 personnes, dans vos locaux, sur votre propre site. Rennes, Laval et alentours ; plus loin, frais de déplacement en plus",
    },
    {
      label: 'Prix',
      valeur: `**890 € la journée (7 heures)**, prix par groupe jusqu'à 6 personnes, préparation sur votre site comprise. ${TVA} ${LANCEMENT}`,
    },
    { label: 'Financement', valeur: FINANCEMENT_FORMATION },
    { label: 'Livrables', valeur: "Supports (diaporama, ressources, listes de contrôle) envoyés après la journée, liste d'actions prioritaires sur votre site" },
  ],
  pourquoiTitre: 'Pourquoi se former au SEO ?',
  pourquoi: [
    "Comprendre le SEO vous rend autonome. Vous savez évaluer le travail de votre prestataire, poser les bonnes questions à vos développeurs, prendre de meilleures décisions éditoriales. Et si vous gérez le SEO en interne, vous évitez les erreurs qui coûtent des mois de trafic.",
    "Les ressources gratuites expliquent le SEO en général. En formation, nous travaillons sur votre site, vos requêtes et vos concurrents : vous repartez avec un plan d'action applicable le lendemain.",
  ],
  derouleTitre: 'Programme de la journée',
  deroule: [
    {
      titre: 'Fondamentaux SEO',
      duree: '1 h 30',
      livrable: "supports et liste d'actions sur votre site",
      texte:
        'Fonctionnement des moteurs de recherche : exploration, index, classement. Les trois piliers : technique, contenu, popularité. Lecture de la Google Search Console.',
    },
    {
      titre: 'SEO technique',
      duree: '1 h 30',
      livrable: "supports et liste d'actions sur votre site",
      texte:
        'Core Web Vitals (LCP, INP, CLS), exploration et indexation, redirections et codes HTTP, données structurées Schema.org, robots.txt et balises meta robots.',
    },
    {
      titre: 'Stratégie de mots-clés et de contenu',
      duree: '1 h 30',
      livrable: "supports et liste d'actions sur votre site",
      texte:
        "Requêtes à fort potentiel pour votre marché, intention de recherche, cocon sémantique, briefs de contenus SEO, optimisation des pages existantes.",
    },
    {
      titre: "GEO et moteurs d'IA",
      duree: '1 h 30',
      livrable: "supports et liste d'actions sur votre site",
      texte:
        "Comprendre le GEO, structurer ses contenus pour les AI Overviews et Perplexity, renforcer ses signaux de confiance, mesurer sa visibilité dans les réponses des IA.",
    },
    {
      titre: 'Reporting et pilotage SEO',
      duree: '1 heure',
      livrable: "supports et liste d'actions sur votre site",
      texte:
        "Les indicateurs qui comptent, lecture de la Search Console et d'Analytics, évaluation d'un prestataire SEO, construction d'un reporting mensuel exploitable.",
    },
  ],
  pourquoiMoi: [
    PARCOURS,
    "Je forme avec mes outils et mes cas de travail, pas avec un programme générique. J'ai aussi encadré une équipe de rédacteurs (brief, relecture, validation) : expliquer le SEO à des non-spécialistes fait partie de mon quotidien.",
    "La journée part de votre situation et se termine par une liste d'actions classées par impact et par facilité. Après la formation, vous pouvez me poser vos questions.",
  ],
  outils: ['Google Search Console', 'Google Analytics 4', 'Screaming Frog', 'Semrush', 'Looker Studio', 'Balise'],
  modalites: [
    'Premier contact : un **échange préalable de 15 minutes** pour caler le niveau et les objectifs.',
    "Programme construit en amont à partir d'un questionnaire, puis adapté à votre site.",
    "Prix ferme : 890 € la journée pour le groupe, jusqu'à 6 personnes. TVA non applicable, article 293 B du CGI.",
    DEMARRAGE,
  ],
  faq: [
    {
      q: 'Quelle formation SEO suivre à Rennes ou à Laval ?',
      a: "Je propose une journée de formation SEO et GEO dans vos locaux, à Rennes, à Laval ou plus loin avec frais de déplacement. Elle se fait sur votre propre site : fondamentaux, technique, mots-clés et contenus, visibilité dans les IA, reporting. Le prix est de 890 € la journée pour un groupe jusqu'à 6 personnes. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: 'Qui peut former une équipe marketing au SEO en intra-entreprise ?',
      a: "Je forme des groupes jusqu'à 6 personnes, dans vos locaux. Le programme est construit en amont à partir d'un questionnaire, puis adapté à vos outils et à votre site. Le prix est le même quel que soit le nombre de participants : 890 € la journée.",
    },
    {
      q: 'Une formation SEO est-elle finançable par le CPF ou l\'OPCO ?',
      a: `Pas les miennes. L'article L6316-1 du Code du travail réserve les financements des OPCO, du CPF, de France Travail, de l'État et des régions aux organismes certifiés sur des critères qualité (certification Qualiopi). Je ne suis pas certifié à ce jour : la formation se finance sur le budget propre de l'entreprise ([Légifrance](${SRC.l6316.href})).`,
    },
    {
      q: 'Quel niveau faut-il pour suivre la formation ?',
      a: "Aucun prérequis. J'adapte le contenu au niveau de départ, du débutant au profil marketing qui veut approfondir, lors d'un échange préalable de 15 minutes.",
    },
    {
      q: 'En combien de temps devient-on autonome en SEO ?',
      a: "Sur les fondamentaux (Search Console, optimisations de base, choix des mots-clés), une journée de formation suffit en général pour démarrer. Sur l'ensemble du SEO, c'est un apprentissage continu : la formation donne la méthode, la pratique fait le reste.",
    },
  ],
  liens: [
    { href: '/reponses/formation-seo-cpf-opco', label: "Une formation SEO est-elle finançable par le CPF ou l'OPCO ?" },
    { href: '/reponses/combien-de-mots-article-seo', label: 'Combien de mots doit contenir un article pour le SEO ?' },
    { href: '/blog/reporting-seo-kpis', label: 'Reporting SEO : les indicateurs qui comptent' },
  ],
  sources: [SRC.l6316],
  schema: {
    '@type': 'Course',
    name: 'Formation SEO et GEO',
    inLanguage: 'fr-FR',
    educationalLevel: 'Débutant à intermédiaire',
    hasCourseInstance: [
      { '@type': 'CourseInstance', courseMode: 'onsite', location: 'Dans les locaux du client', courseWorkload: 'PT7H' },
    ],
    offers: { ...offrePrix("Formation SEO et GEO, la journée, groupe jusqu'à 6 personnes", 890), category: 'Paid' },
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <FicheLayout data={data} />
}

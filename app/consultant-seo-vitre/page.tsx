import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC } from '@/lib/fiche-commun'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, encartReleve, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville,
} from '@/lib/lieu-commun'

// Page de lieu : PME industrielles et agroalimentaires qui cherchent clients et candidats (refonte/textes-lot-2b.md, partie B.4).
// Fait local vérifié le 02/12/2026 sur insee.fr (Insee Analyses Bretagne n° 94) : Vitré figure parmi les
// cinq zones d'emploi bretonnes spécialisées dans l'industrie ; l'agroalimentaire y pèse près de la moitié de l'emploi industriel.

const PATH = '/consultant-seo-vitre'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO à Vitré, entre Rennes et Laval',
  'Consultant SEO et GEO à Vitré, entre Rennes et Laval : être trouvé par vos acheteurs et vos candidats, sur Google et dans les IA. Rendez-vous sans frais.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Vitré',
  etiquette: 'Vitré · Ille-et-Vilaine · entre mes deux bases, sans frais',
  h1: 'Consultant SEO et GEO à Vitré',
  resume:
    "Consultant SEO à Vitré, je réalise l'audit SEO et GEO de votre site pour 790 €, puis un suivi à 390 € ou 790 € par mois si vous le souhaitez. Le but : qu'un acheteur ou un candidat vous trouve sur Google et dans les réponses des IA. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Vitré est entre Rennes et Laval, mes deux bases. Rendez-vous dans vos locaux à Vitré et dans Vitré Communauté, sans frais de déplacement.',
  carte: carteLieu('Mes prix à Vitré'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Vitré ?',
      chapeau:
        "Pour une PME industrielle de Vitré, l'audit complet à 790 € est en général le bon départ : il traite les pages métiers et les pages recrutement dans le même plan. Un commerce de la ville peut commencer par le relevé à 190 €.",
      encart: encartReleve(
        'Un commerce ou un artisan à Vitré ? Le relevé suffit pour commencer.',
        "Vous voyez en 5 jours ouvrés où vous sortez sur 20 recherches autour de Vitré, l'état de votre fiche Google, ce que 3 IA répondent à 10 questions de vos clients et où en sont 3 concurrents. Vous recevez un PDF, un appel de 30 minutes et 5 actions classées, pour 190 €, déduits de l'audit commandé sous 30 jours.",
      ),
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises de Vitré ?',
      chapeau:
        "L'INSEE classe la zone d'emploi de Vitré parmi les cinq zones bretonnes spécialisées dans l'industrie, où l'agroalimentaire tient une grande place ([INSEE](https://www.insee.fr/fr/statistiques/4656783)).",
      liste: [
        "**PME industrielles et sous-traitants**, qu'un acheteur cherche par procédé ou par capacité.",
        '**Entreprises agroalimentaires**, qui vendent à des marques ou à la grande distribution loin de Vitré.',
        '**Entreprises qui recrutent**, et dont le site doit aussi convaincre un candidat.',
        "**Commerces et artisans de Vitré**, que l'on cherche sur la carte de Google.",
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients et de vos candidats ?',
      tableau: {
        colonnes: ['Votre activité', 'Question posée'],
        lignes: [
          ['Industrie, sous-traitance', '« Quel sous-traitant en chaudronnerie près de Rennes ? »'],
          ['Agroalimentaire', '« Quels fabricants de biscuits en Bretagne travaillent pour les marques de distributeur ? »'],
          ['Recrutement', '« Quelles entreprises recrutent des techniciens de maintenance à Vitré ? »'],
          ['Commerce, artisan', '« Quel couvreur de confiance à Vitré ? »'],
        ],
      },
      suite: ["Ces questions sont des exemples, ni des clients ni des candidats réels. Posez celle de votre secteur à ChatGPT et à Google : si une autre entreprise sort à votre place, l'audit dira pourquoi."],
    },
    {
      type: 'section',
      id: 'acheteurs-candidats',
      titre: 'Un même site pour les acheteurs et les candidats ?',
      paragraphes: [
        'Oui, mais pas les mêmes pages. Pour un acheteur : une page par métier ou par capacité, qui dit ce que vous produisez, pour quels secteurs, avec quels délais et quelles certifications. Pour un candidat : une page « travailler chez nous » précise, avec les postes, les horaires, le lieu et ce que vous offrez.',
        "Une IA interrogée sur « les entreprises de ce secteur près de Rennes » reprend ces pages quand elles existent, et seulement elles. Les sites industriels sont aussi souvent anciens, parfois fermés aux robots des IA sans que personne le sache : l'audit le vérifie, robot par robot.",
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO ou agence pour une PME de Vitré ?',
      paragraphes: [
        'Une agence de communication ou une agence web peut refaire votre site et vos supports. Un consultant SEO vérifie ce que ce site donne sur Google et dans les IA, et dit quelles pages manquent. Je travaille seul, avec votre direction, votre service commercial ou RH et la personne qui tient le site. Si une agence gère déjà votre site, je lui remets des recommandations prêtes à appliquer. Pour aller plus loin : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Que répond une IA quand on lui demande une entreprise de votre secteur près de Vitré ? 30 minutes pour le vérifier.' },
    sectionResultats(
      "Vos deux publics ne se jugent pas sur la même durée. Une page carrières vise des candidats du bassin de Vitré : la concurrence se joue entre les employeurs de la zone. Les pages métiers visent des acheteurs qui cherchent dans toute la France : comptez plusieurs mois.",
    ),
    derouleLieu('Déroulé de la mission à Vitré', {
      diagnostic: {
        texte: 'Dans vos locaux à Vitré, en visio ou par téléphone. Vos marchés, vos recrutements en cours, ce que Google et les IA disent de vous.',
        duree: '30 minutes',
        livrable: '2 ou 3 priorités, acheteurs ou candidats',
      },
      audit: {
        texte: "Pages métiers et page carrières passées au crible d'un acheteur et d'un candidat ; accès des robots de Google, de Bing et des IA, souvent bloqués sur les sites industriels anciens ; réponses des IA sur votre secteur.",
        duree: 'délai donné au diagnostic',
        livrable: 'rapport, carte des recherches, relevé des IA',
      },
      restitution: {
        texte: 'Dans vos locaux à Vitré, avec la direction et la personne qui tient le site, ou en visio. Les actions pour les acheteurs et pour les candidats sont classées dans le même plan.',
        duree: 'une réunion',
        livrable: "plan d'action classé par effet et par effort",
      },
      suivi: {
        texte: 'Le suivi peut se caler sur vos temps forts : salons, campagnes de recrutement, lancements. Une page par mois, positions, citations dans les IA. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        duree: "chaque mois, préavis d'un mois",
        livrable: 'compte rendu écrit et point avec vous',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020. Vitré est entre Laval, où est mon siège, et Rennes, où je travaille aussi : je viens chez vous sans frais. Ancien journaliste web, je sais qu'une page métier ou une page carrières est d'abord un texte clair.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens autour de Vitré ?",
      chapeau: 'Sans frais de déplacement dans Vitré Communauté et entre Rennes et Laval.',
      liste: [
        '**Vitré** : rendez-vous dans vos locaux.',
        '**Châteaubourg et La Guerche-de-Bretagne** : sans frais.',
        '**Fougères** : sans frais. Voir [consultant SEO à Fougères](/consultant-seo-fougeres).',
      ],
      suite: ['[Consultant SEO à Rennes](/consultant-seo-rennes) · [Consultant SEO et GEO à Laval (Mayenne)](/consultant-seo-laval) · [Consultant SEO à Fougères](/consultant-seo-fougeres)'],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Vitré ?',
      a: "Chez moi, l'audit SEO et GEO coûte 790 €, pages métiers et page carrières comprises. Le suivi mensuel coûte 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé, et le relevé de visibilité 190 €. Vitré est entre mes deux bases : aucun frais de déplacement. TVA non applicable, article 293 B du CGI. Ce sont des tarifs de lancement, valables pour mes 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: 'Une PME industrielle a-t-elle besoin du GEO ?',
      a: `Oui, si ses clients ou ses candidats posent des questions de choix à une IA. L'audit vérifie d'abord que les robots des IA peuvent lire votre site : [OpenAI](${SRC.openai.href}) précise qu'un site qui bloque son robot OAI-SearchBot n'apparaît pas dans les réponses de recherche de ChatGPT. Il vérifie ensuite que vos pages métiers disent clairement ce que vous faites.`,
    },
    {
      q: 'Le SEO sert-il aussi à recruter ?',
      a: "Oui. Un candidat cherche l'entreprise sur Google et demande parfois à une IA ce qu'elle sait d'elle. Une page carrières claire et à jour, avec les postes, le lieu, les horaires et ce que vous offrez, fait partie du travail pour une PME qui recrute. L'audit la traite dans le même plan que les pages destinées aux acheteurs.",
    },
    {
      q: 'Faut-il un site en anglais pour les acheteurs étrangers ?',
      a: "Seulement si vous les visez. Dans ce cas, chaque page métier existe dans les deux langues, avec un balisage qui indique la langue à Google ; l'audit vérifie ce point. Une traduction automatique non relue fait plus de mal que l'absence de version anglaise, parce qu'elle donne une mauvaise image à l'acheteur qui la lit.",
    },
    {
      q: 'Intervenez-vous à Châteaubourg et à La Guerche-de-Bretagne ?',
      a: "Oui, sans frais de déplacement, comme à Vitré et partout entre Rennes et Laval. Une visite de l'usine ou de l'atelier aide à écrire les pages métiers : je la propose au moment de l'audit. Le reste se fait en visio et dans vos outils, avec les accès que vous me donnez.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient" },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/consultant-seo-laval', label: 'Consultant SEO et GEO à Laval' },
  ],
  renvoi: RENVOI_ADS,
  schema: schemaLieu('Consultant SEO et GEO à Vitré', [ville('Vitré'), ville('Châteaubourg'), ville('La Guerche-de-Bretagne')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

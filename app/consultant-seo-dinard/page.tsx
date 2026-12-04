import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, encartReleve, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville, GBP_CRITERES,
} from '@/lib/lieu-commun'

// Page de lieu : la station balnéaire et sa saison (refonte/textes-lot-2b.md, partie B.7).
// Fait local vérifié le 02/12/2026 sur tourismebretagne.com (Festival du film britannique, chaque automne à Dinard).

const PATH = '/consultant-seo-dinard'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO à Dinard, Saint-Lunaire et Saint-Briac',
  'Consultant SEO à Dinard : hôtels, restaurants, immobilier et commerces trouvés sur Google, Google Maps et dans les IA. Prix affichés, rendez-vous sans frais.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Dinard',
  etiquette: "Dinard · Côte d'Émeraude · rendez-vous sans frais, hors saison de préférence",
  h1: 'Consultant SEO à Dinard',
  resume:
    "Consultant SEO à Dinard, je réalise l'audit SEO et GEO de votre site et de votre fiche Google pour 790 €, puis un suivi à 390 € ou 790 € par mois, calé sur votre saison. Le but : que le client qui prépare son séjour de loin vous trouve, sur Google ou auprès d'une IA. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence: 'Siège à Laval, présent à Rennes. Rendez-vous à Dinard, Saint-Lunaire et Saint-Briac-sur-Mer sans frais de déplacement.',
  carte: carteLieu('Mes prix à Dinard'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Dinard ?',
      chapeau:
        "Audit à 790 €, suivi à 390 € ou 790 € par mois. Le suivi s'arrête avec un préavis d'un mois : un hôtel ou un restaurant de Dinard peut le limiter aux mois qui précèdent la saison.",
      encart: encartReleve(
        'Avant la saison, un relevé à 190 €.',
        "Ce qu'un visiteur voit quand il prépare son séjour : 20 recherches sur Dinard et la côte, votre fiche Google, les réponses de 3 IA à 10 questions, et 3 établissements comparables. 5 actions classées, un PDF sous 5 jours ouvrés et un appel de 30 minutes. Déduit de l'audit commandé dans les 30 jours.",
      ),
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises de Dinard ?',
      chapeau: 'Dinard attire une clientèle qui compare avant de choisir, souvent de loin.',
      liste: [
        '**Hôtels, villas et locations saisonnières**, réservés des semaines à l\'avance.',
        '**Restaurants et traiteurs**, choisis pour une occasion.',
        '**Agences immobilières**, sollicitées par des acheteurs qui ne vivent pas sur place.',
        "**Lieux de séminaires et d'événements**, que les entreprises cherchent par capacité et par accès.",
        "**Artisans et services**, pour l'entretien des maisons et des jardins.",
      ],
      suite: [
        'Dinard accueille chaque automne le Festival du film britannique ([Tourisme Bretagne](https://www.tourismebretagne.com/selon-mes-envies/culture-et-patrimoine-de-bretagne/les-grands-evenements/festival-du-film-britannique/)).',
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles questions vos clients posent-ils avant de venir à Dinard ?',
      tableau: {
        colonnes: ['Votre activité', 'Question que pose votre client'],
        lignes: [
          ['Hôtel, location saisonnière', '« Quel hôtel de charme à Dinard près de la plage ? »'],
          ['Restaurant', '« Quel restaurant à Dinard pour un anniversaire ? »'],
          ['Immobilier', '« Quelle agence pour vendre une villa à Dinard ? »'],
          ['Séminaire', '« Où organiser un séminaire de 30 personnes à Dinard ? »'],
          ['Artisan, services', '« Quel paysagiste pour une villa à Saint-Briac-sur-Mer ? »'],
        ],
      },
      suite: ["Ces questions sont des exemples, pas des réservations réelles. Posez la vôtre à ChatGPT comme le ferait un visiteur parisien ou anglais : si votre établissement n'est pas cité, le relevé dira pourquoi."],
    },
    {
      type: 'section',
      id: 'saison',
      titre: 'Que change la saison pour votre visibilité ?',
      chapeau: 'À Dinard, la demande suit la saison et se décide souvent à distance. Trois points comptent.',
      liste: [
        `**La fiche Google Business Profile.** C'est elle qui s'affiche sur la carte quand un visiteur cherche un hôtel ou une table. Catégories, horaires de saison, photos, réponses aux avis. ${GBP_CRITERES}.`,
        "**Les pages qui répondent avant la réservation.** Tarifs, accès, stationnement, distance de la plage, capacité d'une salle : ce sont les informations qu'un client compare, et celles qu'une IA reprend quand elle recommande un établissement.",
        "**Ce que les autres sites disent de vous.** Guides, sites d'avis, office de tourisme, presse : les IA s'appuient aussi sur eux. L'audit relève qui est cité sur vos questions, et sur quelles sources.",
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO ou agence SEO à Dinard ?',
      paragraphes: [
        "Vous cherchez une agence SEO à Dinard ? Je travaille seul : la personne qui audite votre site est celle qui vous rend compte. Une agence web de la Côte d'Émeraude construit votre site ; si elle l'a fait, je travaille avec elle. Pour une refonte complète ou un site en plusieurs langues à produire, une agence répondra mieux, et je vous le dirai pendant le diagnostic.",
      ],
    },
    { type: 'bandeau', texte: 'Votre établissement sort-il quand un visiteur prépare son séjour à Dinard ? 30 minutes pour le voir.' },
    sectionResultats(
      "Sur la côte, le calendrier compte autant que le délai. Une page réécrite se juge après quelques semaines : mieux vaut corriger le site et la fiche Google à l'automne et en hiver, pour être prêt quand les recherches reprennent.",
    ),
    derouleLieu('Déroulé de la mission à Dinard', {
      diagnostic: {
        texte: 'Dans votre établissement, en visio ou par téléphone. Votre site, votre fiche Google, vos concurrents à Dinard.',
        duree: '30 minutes',
        livrable: 'ce qui compte avant la saison',
      },
      audit: {
        texte: "Ce que trouve un client qui prépare son séjour de loin : votre fiche Google, vos pages de tarifs, d'accès et de services, les plateformes qui sortent à votre place, les sources que citent les IA.",
        duree: "fixée avant l'accord",
        livrable: 'rapport et relevé des réponses des IA',
      },
      restitution: {
        texte: "Dans votre établissement, hors des heures de service, ou en visio. Le plan suit votre calendrier : ce qui doit être prêt avant l'ouverture de la saison passe en tête.",
        duree: 'une réunion, hors saison de préférence',
        livrable: 'plan daté, avant la saison',
      },
      suivi: {
        texte: 'Un point avant chaque saison si vous le souhaitez, et un suivi qui peut se limiter aux mois de préparation. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        duree: "au mois, préavis d'un mois",
        livrable: 'compte rendu et appel en visio',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020. Je travaille depuis Rennes et Laval, et je viens à Dinard, Saint-Lunaire et Saint-Briac sans frais de déplacement. Ancien journaliste web, je relis vos pages comme un visiteur qui ne connaît pas la côte.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens autour de Dinard ?",
      chapeau: 'Sans frais de déplacement dans toutes les communes ci-dessous.',
      liste: [
        '**Dinard** : rendez-vous dans votre établissement, hors saison de préférence.',
        '**Saint-Lunaire et Saint-Briac-sur-Mer** : sans frais.',
        '**Saint-Malo** : sans frais. Voir [consultant SEO à Saint-Malo](/consultant-seo-saint-malo).',
      ],
      suite: ['[Consultant SEO à Saint-Malo](/consultant-seo-saint-malo) · [Consultant SEO à Rennes](/consultant-seo-rennes) · [Consultant SEO en Bretagne](/consultant-seo-bretagne)'],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Dinard ?',
      a: "Chez moi, le relevé de visibilité coûte 190 € et l'audit SEO et GEO 790 €. Le suivi coûte 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé, et peut se limiter aux mois qui précèdent la saison. Pas de frais de déplacement à Dinard, Saint-Lunaire et Saint-Briac-sur-Mer. TVA non applicable, article 293 B du CGI. Ce sont des tarifs de lancement, valables pour mes 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: 'Une clientèle internationale change-t-elle quelque chose ?',
      a: "Oui. Elle cherche depuis l'étranger, souvent dans sa langue, et compare davantage. Vos pages doivent répondre précisément sur les prix, l'accès, les services et les disponibilités pour être reprises par Google et par les IA. Pendant l'audit, on regarde ensemble quelles langues valent la peine d'être travaillées, et dans quel ordre.",
    },
    {
      q: 'Les plateformes de réservation suffisent-elles ?',
      a: "Elles apportent des clients, et elles prennent une commission sur chacun. Un site et une fiche Google bien tenus servent à recevoir aussi des demandes en direct. L'audit montre sur quelles recherches votre établissement sort lui-même, et sur lesquelles seules les plateformes apparaissent. Vous décidez ensuite où mettre vos efforts et votre budget.",
    },
    {
      q: 'Quand commencer pour être visible en saison ?',
      a: "Avant la saison, pas pendant. Une page réécrite se juge après quelques semaines, et la notoriété locale se construit sur des mois. L'automne et l'hiver sont le bon moment pour corriger le site, compléter la fiche Google et écrire les pages qui manquent. Au printemps, il reste à mesurer ce qui sort et à ajuster.",
    },
    {
      q: 'Intervenez-vous à Saint-Lunaire et à Saint-Briac-sur-Mer ?',
      a: "Oui, sans frais de déplacement, comme à Dinard et à Saint-Malo. Je préfère venir hors saison, quand vous avez le temps de regarder le plan d'action. Pendant la saison, le suivi se fait à distance et ne vous prend qu'un appel par mois.",
    },
  ],
  liens: [
    { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/consultant-seo-saint-malo', label: 'Consultant SEO et GEO à Saint-Malo' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { ville: 'Dinard', departement: 'Ille-et-Vilaine' },
  schema: schemaLieu('Consultant SEO à Dinard', [ville('Dinard'), ville('Saint-Lunaire'), ville('Saint-Briac-sur-Mer')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

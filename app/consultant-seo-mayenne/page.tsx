import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, encartReleve, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville,
} from '@/lib/lieu-commun'

// Page de lieu : la ville de Mayenne et le nord du département (refonte/textes-lot-2b.md, partie B.2).
// Les dispositifs de la Ville et de Mayenne Communauté cités par le brouillon n'ont pas été confirmés
// par une source officielle le 02/12/2026 : retirés.

const PATH = '/consultant-seo-mayenne'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO à Mayenne et dans le nord de la Mayenne',
  'Consultant SEO et GEO à Mayenne, la ville, et dans le nord du département : fiche Google, pages locales, IA. Prix affichés, sans frais de déplacement.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Mayenne',
  etiquette: 'Mayenne · nord du département · rendez-vous sans frais',
  h1: 'Consultant SEO et GEO à Mayenne',
  resume:
    "Consultant SEO pour les entreprises de Mayenne et du nord du département, je vous propose de commencer par le relevé de visibilité à 49 €, puis l'audit SEO et GEO à 290 € si votre site le demande. Le but : sortir quand un habitant cherche votre métier près de chez lui, sur Google ou auprès d'une IA. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Siège à Laval, présent à Rennes. Rendez-vous dans vos locaux à Mayenne et dans tout le nord du département, sans frais de déplacement.',
  carte: carteLieu('Mes prix à Mayenne'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Mayenne ?',
      chapeau:
        "Pour un commerce ou un artisan de Mayenne, le relevé à 49 € peut suffire pour savoir quoi corriger ; l'audit à 290 € sert quand le site lui-même pose question. On le décide pendant le diagnostic.",
      encart: encartReleve(
        'Une boutique, un atelier, un cabinet ? Le relevé à 49 € peut suffire.',
        "Il dit ce que voit un habitant d'Ernée ou de Lassay-les-Châteaux qui cherche votre métier : 20 recherches locales, votre fiche Google, les réponses de 3 IA sur 10 questions, 3 concurrents. Livré en PDF sous 5 jours ouvrés, avec un appel de 30 minutes et 5 actions classées. Si vous commandez l'audit dans les 30 jours, ces 49 € en sont déduits.",
      ),
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises de Mayenne et du nord du département ?',
      chapeau: 'Pour celles qui vivent de leur zone, et dont les clients cherchent en ligne avant de pousser la porte.',
      liste: [
        '**Commerces du centre-ville**, que l\'on cherche sur la carte de Google avant de se déplacer.',
        '**Artisans du bâtiment et dépanneurs**, appelés depuis une recherche « près de moi ».',
        "**Services à la personne**, dont la zone desservie doit être claire, d'Ernée à Villaines-la-Juhel.",
        "**PME de Mayenne Communauté** qui vendent à d'autres entreprises de la région.",
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients, à Mayenne ?',
      tableau: {
        colonnes: ['Votre activité', 'Question que pose votre client'],
        lignes: [
          ['Commerce de centre-ville', '« Où acheter un vélo électrique à Mayenne ? »'],
          ['Artisan, bâtiment', '« Quel électricien de confiance à Mayenne ? »'],
          ['Services à la personne', '« Quelle aide à domicile dans le nord de la Mayenne ? »'],
          ['Loisirs, tourisme', '« Que visiter à Mayenne avec des enfants ? »'],
          ['PME, services aux entreprises', '« Quel prestataire informatique pour une PME près de Mayenne ? »'],
        ],
      },
      suite: ["Des questions d'exemple, pas des clients. Tapez-les sur Google et posez-les à ChatGPT avec votre métier : si votre nom ne sort pas, le relevé en donne la raison."],
    },
    {
      type: 'section',
      id: 'ville-ou-departement',
      titre: 'Mayenne la ville, ou la Mayenne le département ?',
      paragraphes: [
        'Cette page parle de la ville de Mayenne, au nord du département, et de son bassin : Ernée, Ambrières-les-Vallées, Lassay-les-Châteaux, Villaines-la-Juhel. Pour vos clients aussi, le mot est ambigu. Une fiche Google ou une page qui dit « en Mayenne » ne dit pas où vous êtes.',
        "Écrivez le nom de la ville et votre zone desservie, commune par commune, sur votre fiche Google et sur vos pages. C'est ce que Google compare à la recherche, et ce qu'une IA reprend quand elle recommande une entreprise proche. Pour Laval et son agglomération, voir [consultant SEO et GEO à Laval](/consultant-seo-laval).",
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO ou agence pour une entreprise de Mayenne ?',
      paragraphes: [
        "Pour un commerce ou un artisan, une agence SEO est souvent trop grande : elle produit du volume dont vous n'avez pas besoin. Une agence web vous sert si votre site est à refaire. Un consultant vous dit ce qui manque sur votre fiche Google et sur vos pages, et vous aide à le corriger. Je travaille seul, et je vous dis pendant le diagnostic si mon offre vous convient. Les critères pour trancher : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)",
        "En Mayenne, les agences web et de communication créent des sites vitrines, mènent des refontes, gèrent les réseaux sociaux et parfois des campagnes SEA. Je travaille sur le référencement : audit, fiche Google, pages locales, contenus, Google Ads et visibilité dans les IA, pour les artisans, commerçants et PME mayennais, de Mayenne à Ernée et Évron. Votre site actuel peut rester tel quel, sur WordPress ou ailleurs. Si vous partez de zéro, mon [site clé en main](/site-cle-en-main) sert de base.",
      ],
    },
    { type: 'bandeau', texte: 'Que montre Google quand on cherche votre métier à Mayenne ? On le regarde ensemble en 30 minutes.' },
    sectionResultats(
      "Pour une entreprise de proximité, la fiche Google est souvent le premier levier : catégorie exacte, zone desservie écrite commune par commune, horaires justes. La notoriété, faite d'avis et de mentions locales, se construit sur des mois.",
    ),
    derouleLieu('Déroulé de la mission à Mayenne', {
      diagnostic: {
        texte: "Dans vos locaux à Mayenne, en visio ou par téléphone. On regarde ensemble ce que Google Maps et les IA disent de vous aujourd'hui.",
        duree: '30 minutes',
        livrable: 'les 2 ou 3 corrections à faire en premier',
      },
      audit: {
        texte: "Votre fiche Google, vos pages et votre zone desservie, commune par commune ; ce que les IA répondent quand on leur demande votre métier dans le nord de la Mayenne ; les blocages techniques, s'il y en a.",
        duree: 'fixée pendant le diagnostic',
        livrable: 'rapport et relevé des réponses des IA',
      },
      restitution: {
        texte: "Chez vous, hors des heures d'ouverture si vous recevez du public, ou en visio. Chaque action est notée avec son effort, pour que vous sachiez ce que vous pouvez faire seul.",
        duree: 'une réunion',
        livrable: 'actions classées, la plus utile en tête',
      },
      suivi: {
        texte: "Le suivi local est pensé pour une entreprise de proximité : fiche Google, une page par mois, positions et réponses des IA. Il peut se limiter à votre saison. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).",
        duree: "au mois, préavis d'un mois",
        livrable: 'compte rendu écrit et appel de 30 minutes',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020. Mon siège est à Laval : je viens dans le nord du département sans frais de déplacement. Ancien journaliste web, j'écris des recommandations que l'on peut appliquer sans jargon.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens dans le nord de la Mayenne ?",
      chapeau: 'Sans frais de déplacement dans toutes les communes ci-dessous, et dans le reste du département.',
      liste: [
        '**Mayenne et Mayenne Communauté** : rendez-vous dans vos locaux.',
        '**Ernée** : sans frais.',
        '**Ambrières-les-Vallées, Lassay-les-Châteaux, Villaines-la-Juhel** : sans frais. Diagnostic et restitution chez vous, suivi à distance.',
        "**Fougères** : de l'autre côté de la limite avec l'Ille-et-Vilaine, sans frais. Voir [consultant SEO à Fougères](/consultant-seo-fougeres).",
      ],
      suite: ['[Consultant SEO et GEO à Laval (Mayenne)](/consultant-seo-laval) · [Consultant SEO à Château-Gontier](/consultant-seo-chateau-gontier) · [Consultant SEO à Fougères](/consultant-seo-fougeres)'],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Mayenne ?',
      a: "Chez moi, le relevé de visibilité coûte 49 € et l'audit SEO et GEO 290 €. Si vous voulez de l'aide chaque mois, le suivi coûte 149 € par mois pour un site vitrine local, 290 € pour un site plus grand. Pour un commerce ou un artisan, le relevé peut suffire pour commencer. Aucun frais de déplacement à Mayenne. TVA non applicable, article 293 B du CGI. Ce sont des prix bas, assumés, sans date limite.",
    },
    {
      q: 'Je suis à Ernée, Ambrières-les-Vallées ou Villaines-la-Juhel : vous déplacez-vous ?',
      a: "Oui, sans frais de déplacement, dans tout le nord du département et dans le reste de la Mayenne. Le diagnostic et la restitution de l'audit peuvent se faire chez vous, hors des heures d'ouverture si vous recevez du public. Le reste du travail se fait à distance, avec un appel chaque mois si vous prenez le suivi.",
    },
    {
      q: 'Ma fiche Google suffit-elle, sans site ?',
      a: 'Pour la carte de Google, elle fait beaucoup : catégorie exacte, zone desservie, horaires, photos, avis. Pour les IA, non. Elles s\'appuient sur des pages, et une fiche seule leur donne peu de matière. Un site court, qui dit ce que vous faites, où, à quel prix et comment vous joindre, reste un atout pour être recommandé.',
    },
    {
      q: 'Mon activité est saisonnière : quand commencer ?',
      a: "Avant la saison, pas pendant. Google conseille d'attendre quelques semaines avant de juger un changement, et les pages comme la notoriété se construisent sur des mois. Pour une activité de printemps ou d'été, l'hiver est le bon moment pour faire le relevé, corriger la fiche et écrire les pages qui manquent. Le suivi peut ensuite se limiter à la saison.",
    },
    {
      q: 'Intervenez-vous dans tout le département de la Mayenne ?',
      a: 'Oui, sans frais de déplacement : Mayenne et le nord, Laval et son agglomération, Évron, Château-Gontier-sur-Mayenne et le sud. Les conditions et les prix sont les mêmes partout. Mon siège est à Laval, et je travaille aussi depuis Rennes : je peux venir dans vos locaux quand une rencontre est utile.',
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo#releve', label: "Le relevé de visibilité : ce qu'il contient" },
    { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
    { href: '/consultant-seo-laval', label: 'Consultant SEO et GEO à Laval' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { ville: 'Mayenne', departement: 'Mayenne' },
  schema: schemaLieu('Consultant SEO et GEO à Mayenne', [ville('Mayenne'), ville('Ernée'), ville('Lassay-les-Châteaux')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

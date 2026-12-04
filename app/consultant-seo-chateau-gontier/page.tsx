import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, encartReleve, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville, zone, GBP_CRITERES,
} from '@/lib/lieu-commun'

// Page de lieu : le sud de la Mayenne, industrie et commerce (refonte/textes-lot-2b.md, partie B.3).
// Fait local vérifié le 02/12/2026 sur paysdechateaugontier.fr (plus de 25 % des emplois salariés dans l'industrie).
// Craon et Sablé-sur-Sarthe sont absentes de lib/zones.ts : aucune modalité affirmée pour elles.

const PATH = '/consultant-seo-chateau-gontier'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO à Château-Gontier-sur-Mayenne',
  'Consultant SEO et GEO à Château-Gontier-sur-Mayenne : être trouvé par vos clients et vos acheteurs sur Google et dans les IA. Rendez-vous sans frais.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Château-Gontier',
  etiquette: 'Château-Gontier-sur-Mayenne · sud Mayenne · rendez-vous sans frais',
  h1: 'Consultant SEO et GEO à Château-Gontier-sur-Mayenne',
  resume:
    "Consultant SEO pour les entreprises du Pays de Château-Gontier, je réalise l'audit SEO et GEO de votre site pour 790 €, ou le relevé de visibilité pour 190 € si vous voulez commencer petit. PME qui vend loin ou commerce du centre : deux publics, deux façons de chercher, un seul plan d'action. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Siège à Laval, présent à Rennes. Rendez-vous dans vos locaux à Château-Gontier-sur-Mayenne et dans le sud de la Mayenne, sans frais de déplacement.',
  carte: carteLieu('Mes prix à Château-Gontier'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Château-Gontier ?',
      chapeau:
        "Pour un commerce du centre, le relevé à 190 € est souvent un bon départ. Pour une PME des zones d'activités qui vend à des acheteurs éloignés, l'audit à 790 €, parce qu'il faut revoir les pages métiers. On le décide pendant le diagnostic.",
      encart: encartReleve(
        'Vous tenez un commerce du centre ? Commencez par le relevé.',
        "Pour 190 €, sous 5 jours ouvrés : 20 recherches de vos clients du sud de la Mayenne, votre fiche Google, horaires de marché compris, les réponses de 3 IA à 10 questions, 3 concurrents et 5 actions classées. PDF et appel de 30 minutes. Montant déduit de l'audit commandé dans les 30 jours.",
      ),
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises du Pays de Château-Gontier ?',
      liste: [
        "**PME industrielles des zones d'activités**, qui vendent à des acheteurs éloignés et doivent être trouvées par capacité : ce qu'elles fabriquent, pour quels secteurs, avec quels délais.",
        '**Commerces et services du centre**, dont les clients sont proches et cherchent sur la carte de Google.',
        '**Exploitations et entreprises agroalimentaires** qui vendent en direct, au marché ou en ligne.',
      ],
      suite: [
        "Selon le Pays de Château-Gontier, le secteur industriel représente plus de 25 % des emplois salariés du territoire, réparti sur plusieurs zones d'activités dont Bellitourne et Bazouges ([Pays de Château-Gontier](https://www.paysdechateaugontier.fr/entreprendre/tissu-economique/)).",
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients, dans le sud de la Mayenne ?',
      tableau: {
        colonnes: ['Votre activité', 'Question que pose votre client'],
        lignes: [
          ['Industrie, métallerie', '« Quel métallier pour une pièce sur mesure en Mayenne ? »'],
          ['Sous-traitance', '« Quel sous-traitant industriel entre Laval et Angers ? »'],
          ['Vente directe', '« Où acheter de la viande en direct du producteur près de Château-Gontier ? »'],
          ['Commerce, artisan', '« Quel plombier à Château-Gontier-sur-Mayenne ? »'],
        ],
      },
      suite: ['Ces questions illustrent la méthode ; aucune ne vient d\'un client. Les vôtres, on les écrit ensemble pendant le diagnostic, côté acheteurs comme côté clients du centre.'],
    },
    {
      type: 'section',
      id: 'deux-publics',
      titre: 'Deux publics, deux jeux de pages ?',
      paragraphes: [
        "Oui, et l'audit les traite séparément. L'acheteur d'une PME industrielle est souvent loin : il cherche un fournisseur par procédé ou par capacité, et il lui faut des pages métiers précises. Le client d'un commerce est à quelques kilomètres : il cherche sur la carte de Google, ou demande à une IA « qui, près de chez moi ».",
        `Pour un commerce, la fiche Google fait l'essentiel : catégorie exacte, horaires, y compris les jours de marché, photos, réponses aux avis. ${GBP_CRITERES}.`,
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO ou agence à Château-Gontier ?',
      paragraphes: [
        "Une agence web conçoit votre site ; c'est elle qu'il vous faut s'il est à refaire. Une agence SEO produit des contenus en volume. Un consultant audite, recommande et suit les résultats, et travaille avec votre prestataire web. Je travaille seul : vous parlez à la personne qui fait le travail. Avant de choisir, lisez [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)",
      ],
    },
    { type: 'bandeau', texte: 'Un acheteur vous trouve-t-il quand il cherche votre procédé ? 30 minutes pour le voir.' },
    sectionResultats(
      "Les deux publics n'avancent pas au même rythme. Pour un commerce, la concurrence se joue à l'échelle du Pays de Château-Gontier, sur la carte de Google. Pour une PME qui vise des acheteurs dans toute la France, les pages métiers se jugent sur plusieurs mois, parce que la concurrence n'est plus locale.",
    ),
    derouleLieu('Déroulé de la mission à Château-Gontier', {
      diagnostic: {
        texte: "Dans vos locaux, en visio ou par téléphone. Vos clients, d'où ils viennent, ce que Google Maps et les IA disent de vous.",
        duree: '30 minutes',
        livrable: 'ce qui compte en premier, pour vos deux publics',
      },
      audit: {
        texte: "Deux volets dans le même rapport : les pages métiers, vues par un acheteur éloigné et par les IA ; la fiche Google et les pages locales, vues par un client du sud de la Mayenne.",
        duree: 'annoncé avant de commencer',
        livrable: 'rapport en deux volets, relevé des IA',
      },
      restitution: {
        texte: "Une réunion dans vos locaux à Château-Gontier ou en visio, avec la personne qui tient le site. Les actions sont rangées par public, puis par effet attendu.",
        duree: 'une réunion',
        livrable: "un plan d'action unique, par public",
      },
      suivi: {
        texte: "Chaque mois, une page métier ou une page locale, la fiche Google tenue à jour, vos positions et vos citations dans les IA. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).",
        duree: "mensuel, préavis d'un mois",
        livrable: 'compte rendu et appel ou rendez-vous',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020, siège à Laval. Je viens dans le sud de la Mayenne sans frais de déplacement. Je m'appuie sur des sources officielles et sur ce que je mesure sur votre site, pas sur des recettes.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens dans le sud de la Mayenne ?",
      chapeau: 'Sans frais de déplacement dans tout le département. Au-delà, frais de déplacement facturés en plus, au réel, annoncés avant.',
      liste: [
        '**Château-Gontier-sur-Mayenne et le Pays de Château-Gontier** : sans frais.',
        '**Laval et le reste de la Mayenne** : sans frais. Voir [consultant SEO et GEO à Laval](/consultant-seo-laval).',
        '**Angers et au-delà de la Mayenne** : à distance, ou sur place avec frais de déplacement facturés en plus, au réel.',
      ],
      suite: ['[Consultant SEO et GEO à Laval (Mayenne)](/consultant-seo-laval) · [Consultant SEO à Mayenne](/consultant-seo-mayenne) · [Consultant SEO à Vitré](/consultant-seo-vitre)'],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Château-Gontier ?',
      a: "Chez moi, un commerce peut commencer par le relevé de visibilité à 190 € ; une PME industrielle, par l'audit SEO et GEO à 790 €. Le suivi mensuel coûte ensuite 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé. Aucun frais de déplacement dans le sud du département. TVA non applicable, article 293 B du CGI. Ce sont des tarifs de lancement, valables pour mes 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: 'Mon marché est national : une page locale sert-elle à quelque chose ?',
      a: "Elle sert à la carte de Google et aux acheteurs qui cherchent un fournisseur dans la région. Pour le marché national, ce sont vos pages métiers qui travaillent, et c'est là que va l'essentiel de l'effort. L'audit traite les deux dans le même plan d'action, classé par effet attendu et par effort.",
    },
    {
      q: "Comment tenir la fiche Google d'un commerce les jours de marché ?",
      a: "Indiquez des horaires exacts pour chaque jour, y compris les jours de marché s'ils changent vos heures d'ouverture. Ajoutez des horaires exceptionnels pour les jours fériés. Une fiche juste évite qu'un client trouve porte close, et Google tient compte de la qualité des informations. Je vérifie ce point dans le relevé de visibilité et dans l'audit.",
    },
    {
      q: 'Intervenez-vous hors de la Mayenne, vers Angers ?',
      a: "Oui. Hors de la Mayenne, je travaille à distance, ou je viens sur place avec des frais de déplacement facturés en plus, au réel, annoncés avant le rendez-vous. Le diagnostic, l'audit et le suivi se font très bien en visio. Les prix des offres restent les mêmes.",
    },
    {
      q: 'Combien de temps avant de voir un effet ?',
      a: "Je ne promets ni position ni délai. Google indique qu'une modification peut agir en quelques heures comme en plusieurs mois. Pour une PME qui vise des acheteurs dans toute la France, comptez plusieurs mois, car la concurrence n'est plus locale. Je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient" },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/consultant-seo-laval', label: 'Consultant SEO et GEO à Laval' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { ville: 'Château-Gontier-sur-Mayenne', departement: 'Mayenne' },
  schema: schemaLieu('Consultant SEO et GEO à Château-Gontier-sur-Mayenne', [ville('Château-Gontier-sur-Mayenne'), zone('Mayenne')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

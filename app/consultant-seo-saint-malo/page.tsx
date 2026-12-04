import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville, GBP_CRITERES,
} from '@/lib/lieu-commun'

// Page de lieu : Saint-Malo, du tourisme aux entreprises qui n'en vivent pas (refonte/textes-lot-2b.md, partie B.6).
// Reçoit déjà les 301 de Dinan et Cancale. Dinard a sa propre page.

const PATH = '/consultant-seo-saint-malo'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO et GEO à Saint-Malo',
  "Consultant SEO et GEO à Saint-Malo : être trouvé sur Google, Google Maps et dans les IA, de l'intra-muros au port. Prix affichés, rendez-vous sans frais.",
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Saint-Malo',
  etiquette: 'Saint-Malo · Ille-et-Vilaine · rendez-vous sans frais',
  h1: 'Consultant SEO et GEO à Saint-Malo',
  resume:
    "Consultant SEO à Saint-Malo, je réalise l'audit SEO et GEO de votre site et de votre fiche Google pour 790 €, puis un suivi à 390 € ou 790 € par mois si vous le souhaitez. Le but : sortir quand un client cherche votre métier à Saint-Malo, sur Google ou auprès d'une IA. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence: 'Siège à Laval, présent à Rennes. Rendez-vous à Saint-Malo, Cancale et Dinan sans frais de déplacement.',
  carte: carteLieu('Mes prix à Saint-Malo'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Saint-Malo ?',
      chapeau:
        "Un hôtel de l'intra-muros et un chantier naval du port paient le même prix : 790 € pour l'audit, 390 € ou 790 € par mois pour le suivi. Venir vous voir à Saint-Malo, à Cancale ou à Dinan ne coûte rien de plus.",
      scene: {
        illustration: {
          nom: 'suivi-mensuel',
          alt: 'Dessin : Aurélien Page fait le point du mois avec une petite équipe autour d\'une table, un rapport ouvert devant eux.',
        },
        titre: 'Un suivi qui tient votre fiche et vos pages à jour.',
        texte:
          'Le suivi local à 390 € par mois tient votre fiche Google à jour, crée ou réécrit une page par mois et suit 15 recherches Google et 5 questions aux IA. Compte rendu écrit et appel de 30 minutes chaque mois.',
        lien: { href: '/accompagnement-seo', label: "Voir l'accompagnement" },
      },
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises de Saint-Malo ?',
      liste: [
        "**Hôtels, chambres d'hôtes, restaurants et commerces de l'intra-muros**, dont une partie des clients ne connaît pas la ville.",
        '**Artisans et services aux particuliers**, pour les résidents comme pour les propriétaires de maisons secondaires.',
        '**Entreprises qui ne vivent pas du tourisme** : nautisme, négoce, industrie, services aux entreprises du pays de Saint-Malo. Leurs clients cherchent un fournisseur, pas une chambre. Le travail porte alors sur les pages de produits et de services plus que sur la fiche Google.',
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients malouins ?',
      tableau: {
        colonnes: ['Votre activité', 'Question que pose votre client'],
        lignes: [
          ["Hôtel, chambre d'hôtes", "« Où dormir à Saint-Malo près de l'intra-muros ? »"],
          ['Restaurant', '« Quel restaurant de fruits de mer à Saint-Malo ? »'],
          ['Artisan du bâtiment', '« Quel couvreur de confiance à Saint-Malo ? »'],
          ['Nautisme', "« Quel chantier pour l'entretien d'un voilier près de Saint-Malo ? »"],
          ['Services aux entreprises', '« Quel cabinet comptable à Saint-Malo pour une SARL ? »'],
        ],
      },
      suite: ["Questions inventées pour l'exemple, pas des demandes de clients. Faites l'essai avec la vôtre, en plein mois d'août comme en novembre : si un concurrent sort à votre place, le relevé ou l'audit dira pourquoi."],
    },
    {
      type: 'section',
      id: 'recommandee',
      titre: "Qu'est-ce qui fait qu'une entreprise malouine est recommandée ?",
      paragraphes: [
        `Deux choses : votre fiche Google Business Profile, et ce que le web dit de vous. ${GBP_CRITERES}.`,
        'Les IA, elles, citent des pages : votre site, mais aussi les guides, les sites d\'avis et les articles qui parlent de vous. Un établissement bien décrit sur son propre site, avec des informations précises (prix, horaires, accès, spécialités), donne aux IA une source exacte à reprendre. La méthode : [comment être trouvé sur Google Maps et cité par les IA ?](/blog/entreprise-locale-recommandee-par-ia)',
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO ou agence à Saint-Malo ?',
      liste: [
        '**Une agence web malouine** : conception du site, graphisme, mises à jour. Il vous la faut si vous n\'avez pas de site ou s\'il faut le refaire.',
        '**Une agence SEO** : plusieurs métiers et plus de production, pour les gros volumes de contenus.',
        '**Un consultant SEO** : sur quelles recherches votre site sort, ce que montre la carte de Google, ce que répondent les IA, et quoi changer.',
      ],
      suite: [
        'Je travaille seul. Si une agence a fait votre site, je travaille avec elle et je lui remets des recommandations prêtes à appliquer. Les critères de choix : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Votre entreprise sort-elle quand on cherche votre métier à Saint-Malo ? 30 minutes pour le voir.' },
    sectionResultats(
      "Sur une recherche locale comme un métier suivi de « Saint-Malo », la fiche Google et les avis comptent autant que le site. À Saint-Malo, les recherches touristiques varient fortement avec la saison : je compare donc chaque mois au même mois de l'année précédente, quand la Search Console le permet. La notoriété se construit sur des mois.",
    ),
    derouleLieu('Déroulé de la mission à Saint-Malo', {
      diagnostic: {
        texte: 'Dans vos locaux, en visio ou par téléphone. Votre site, votre fiche Google, vos concurrents malouins. Je vous dis si un relevé ou un audit vous serait utile.',
        duree: '30 minutes',
        livrable: 'vos 2 ou 3 priorités',
      },
      audit: {
        texte: "Votre fiche Google et vos avis, vos pages, et ce que disent de vous les guides, les sites d'avis et les IA quand un visiteur prépare son séjour. Pour une entreprise qui ne vit pas du tourisme : vos pages de produits et de services.",
        duree: 'délai annoncé pendant le diagnostic',
        livrable: 'rapport, relevé des IA et des sources qui vous citent',
      },
      restitution: {
        texte: 'Dans vos locaux, hors des heures de service si vous recevez du public, ou en visio. Les actions sont classées pour être faites avant la saison.',
        duree: 'une réunion',
        livrable: "plan d'action classé par effet et par effort",
      },
      suivi: {
        texte: 'Le suivi local tient votre fiche Google à jour, écrit ou réécrit une page par mois et suit vos recherches et vos citations dans les IA. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        duree: "chaque mois, préavis d'un mois",
        livrable: 'compte rendu écrit et appel de 30 minutes',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. Je travaille depuis Rennes et Laval, et je viens à Saint-Malo sans frais de déplacement, de l'intra-muros à Cancale.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens autour de Saint-Malo ?",
      chapeau: 'Sans frais de déplacement dans toutes les communes ci-dessous.',
      liste: [
        '**Saint-Malo** : intra-muros, Paramé, Saint-Servan, et les communes du pays de Saint-Malo.',
        '**Cancale** : restaurants, hébergements et commerces du port et du bourg.',
        '**Dinan** : sans frais, de l\'autre côté de la Rance.',
        '**Dinard** : sans frais. Voir [consultant SEO à Dinard](/consultant-seo-dinard).',
      ],
      suite: ['[Consultant SEO à Dinard](/consultant-seo-dinard) · [Consultant SEO à Rennes](/consultant-seo-rennes) · [Consultant SEO en Bretagne](/consultant-seo-bretagne)'],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Saint-Malo ?',
      a: "Chez moi, un restaurant ou une chambre d'hôtes peut commencer par le relevé de visibilité à 190 €. L'audit SEO et GEO coûte 790 €, le suivi mensuel 390 € par mois pour un site vitrine local et 790 € par mois pour un site plus grand ou un marché plus disputé. Pas de frais de déplacement à Saint-Malo, Cancale et Dinan. TVA non applicable, article 293 B du CGI. Ce sont des tarifs de lancement, valables pour mes 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: 'Vous déplacez-vous à Saint-Malo ?',
      a: "Oui, sans frais de déplacement à Saint-Malo, Cancale, Dinan et Dinard. Pour un hôtel ou un restaurant, je cale le rendez-vous en dehors du service, et de préférence hors saison. Entre deux rendez-vous, on échange par e-mail et en visio.",
    },
    {
      q: 'Ma fiche Google suffit-elle, sans site web ?',
      a: "Elle peut suffire pour apparaître sur la carte de Google. Mais les IA s'appuient sur des pages : sans site, elles n'ont que ce que les guides, les sites d'avis et les plateformes disent de vous. Un site simple, avec vos prix, vos horaires, votre accès et vos spécialités, donne aux IA une source exacte à citer.",
    },
    {
      q: 'Faut-il répondre aux avis négatifs ?',
      a: 'Oui, calmement et sur les faits. Le client mécontent lira votre réponse, mais surtout les clients suivants, qui comparent avant de choisir. Une réponse courte, qui reconnaît le problème et dit ce que vous avez changé, rassure plus qu\'un silence. Je vérifie vos avis et vos réponses dans le relevé de visibilité et dans l\'audit.',
    },
    {
      q: 'Mon entreprise ne vit pas du tourisme : est-ce utile ?',
      a: "Oui, mais le travail change. Un chantier naval, un négociant ou un cabinet de services aux entreprises est cherché par des clients professionnels, souvent loin de Saint-Malo. Le travail porte alors sur les pages de produits et de services, plus que sur la fiche Google. L'audit dit quelles pages manquent et lesquelles Google ne trouve pas.",
    },
  ],
  liens: [
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
    { href: '/consultant-seo-dinard', label: 'Consultant SEO à Dinard' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { ville: 'Saint-Malo', departement: 'Ille-et-Vilaine' },
  schema: schemaLieu('Consultant SEO et GEO à Saint-Malo', [ville('Saint-Malo'), ville('Cancale'), ville('Dinan')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

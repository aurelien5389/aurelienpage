import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, encartReleve, sectionResultats, derouleDistance, quiRepond, RENVOI_ADS, schemaLieu, ville, GBP_CRITERES,
} from '@/lib/lieu-commun'

// Lien entrant de Digital 64 (échange conclu) : même adresse, même sujet (refonte/textes-lot-2b.md, partie B.10).
// Réécriture complète : chiffres non sourcés, promesses et liens vers des pages redirigées retirés.
// Le brouillon _drafts/consultant-seo-bordeaux.md n'est plus lu.

const PATH = '/consultant-seo-bordeaux'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO à Bordeaux, à distance',
  'Consultant SEO et GEO pour les entreprises de Bordeaux, à distance : audit, suivi mensuel et échanges en visio, prix affichés. Diagnostic offert de 30 minutes.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Bordeaux',
  etiquette: 'Bordeaux · à distance · visio et documents partagés',
  h1: 'Consultant SEO à Bordeaux, à distance',
  resume:
    "Consultant SEO et GEO, je réalise à distance l'audit SEO et GEO de votre site bordelais pour 790 €, puis un suivi à 390 € ou 790 € par mois si vous le souhaitez. Je ne suis pas installé à Bordeaux, et je le dis d'emblée : tout se fait en visio, avec les mêmes livrables que sur place. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Basé entre Rennes et Laval (siège à Laval, Mayenne). Pour Bordeaux, je travaille à distance. Un déplacement reste possible : frais facturés en plus, au réel, annoncés avant.',
  carte: carteLieu('Mes prix pour Bordeaux'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO pour une entreprise bordelaise ?',
      chapeau: "Les mêmes prix qu'à Rennes. À distance, il n'y a aucun frais de déplacement à ajouter.",
      restitution: 'en visio',
      encart: encartReleve('bordelaises'),
    }),
    {
      type: 'section',
      id: 'a-distance',
      titre: 'Un consultant SEO à distance pour Bordeaux, est-ce efficace ?',
      paragraphes: [
        "Oui, pour l'essentiel du travail. Tout ce qu'un audit examine est en ligne : l'exploration du site, l'indexation dans la Search Console et dans Bing Webmaster Tools, la vitesse des pages, les contenus, votre fiche Google. Le relevé des IA consiste à poser les questions de vos clients à ChatGPT, Perplexity, Gemini et Google : il se fait d'où que l'on soit.",
        'Ce que la distance change : je ne connais pas Bordeaux comme je connais Rennes ou Laval. Je compense par la méthode. Je construis avec vous la liste des recherches de vos clients, commune par commune, et je mesure ce qui sort au lieu de le supposer.',
      ],
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises de Bordeaux ?',
      liste: [
        '**PME et sociétés de services de Bordeaux Métropole**, qui veulent sortir quand un client cherche leur métier suivi de « Bordeaux », « Mérignac » ou « Pessac ».',
        '**Entreprises qui ont déjà un prestataire web** et veulent un regard SEO indépendant, avec des recommandations prêtes à appliquer.',
        '**Entreprises qui vendent dans toute la France** depuis Bordeaux, et que leurs clients cherchent par produit plutôt que par ville.',
        "**Dirigeants qui veulent savoir ce que les IA disent de leur entreprise**, avant d'engager un budget.",
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients bordelais ?',
      paragraphes: ['Voici le type de recherches et de questions que je relève pour une entreprise bordelaise :'],
      liste: [
        '« expert-comptable Bordeaux », « plombier Mérignac », « architecte Pessac » sur Google ;',
        '« Quel cabinet de recrutement à Bordeaux pour une PME ? » posée à ChatGPT ;',
        '« Quel traiteur pour un séminaire à Bordeaux ? » posée à Perplexity ou dans les AI Overviews de Google.',
      ],
      suite: ['Ce sont des exemples de questions, pas des clients. Pour votre activité, je construis la liste avec vous pendant le diagnostic.'],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant à distance ou agence SEO à Bordeaux ?',
      chapeau: "Bordeaux compte de nombreuses agences SEO. Elles ont un avantage que je n'ai pas : elles sont sur place.",
      liste: [
        '**Une agence SEO bordelaise** : plusieurs métiers, plus de production, et des réunions dans vos locaux quand vous le voulez. Adaptée si vous avez besoin d\'une présence régulière ou de gros volumes de contenus.',
        "**Un consultant à distance** : vous parlez à la personne qui fait l'audit, écrit les recommandations et suit les résultats. Les prix sont fixés d'avance. Adapté si votre équipe ou votre prestataire web applique les actions.",
      ],
      suite: [
        'Si vous voulez quelqu\'un dans vos locaux chaque mois, une agence ou un consultant bordelais vous servira mieux, et je vous le dirai pendant le diagnostic. Pour comparer : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Vous voulez savoir où votre entreprise bordelaise en est sur Google et dans les IA ? 30 minutes en visio suffisent.' },
    sectionResultats(
      `Sur une recherche locale, par exemple un métier suivi de « Bordeaux », ${GBP_CRITERES}. Sur les recherches où beaucoup d'entreprises bordelaises se disputent les premières places, la notoriété se construit sur des mois.`,
    ),
    derouleDistance('Déroulé de la mission, à distance', 'vos concurrents bordelais', 'recherches bordelaises'),
    quiRepond('Je suis basé entre Rennes et Laval, et je travaille à distance avec les entreprises plus éloignées.'),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "D'autres villes, même méthode ?",
      paragraphes: [
        'Oui. Je travaille à distance partout en France, et sur place autour de Rennes et de Laval. Voir [consultant SEO à distance](/consultant-seo-a-distance) et [consultant SEO freelance](/consultant-seo-freelance).',
      ],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Bordeaux ?',
      a: "Chez moi, l'audit SEO et GEO coûte 790 € et le suivi mensuel 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé. Le relevé de visibilité coûte 190 €. Tout se fait à distance : aucun frais de déplacement à ajouter. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: "Pourquoi choisir un consultant SEO qui n'est pas à Bordeaux ?",
      a: 'Pour la méthode et le prix, pas pour la proximité. Un audit SEO et GEO se fait sur vos données : votre site, la Search Console, votre fiche Google, les réponses des IA. La distance n\'y change rien. Si vous voulez quelqu\'un dans vos locaux chaque mois, une agence ou un consultant bordelais vous servira mieux, et je vous le dirai.',
    },
    {
      q: "Pouvez-vous travailler le SEO local d'une entreprise bordelaise à distance ?",
      a: 'Oui. Google classe les résultats locaux selon la pertinence, la distance et la notoriété, à Bordeaux comme ailleurs. Je vérifie votre fiche Google Business Profile, vos coordonnées sur les annuaires, vos pages locales et vos avis. Je construis avec vous la liste des recherches de vos clients, commune par commune, puis je mesure ce qui sort.',
    },
    {
      q: 'Vous déplacez-vous à Bordeaux ?',
      a: 'Rarement, et seulement si vous le demandez. Un déplacement peut servir pour une restitution devant un comité de direction ou une formation dans vos locaux. Les frais sont alors facturés en plus, au réel, et annoncés avant. Le reste se fait en visio, avec des documents partagés et un appel chaque mois.',
    },
    {
      q: 'Combien de temps avant de voir des résultats ?',
      a: "Cela dépend de l'action et de votre point de départ. Google indique qu'une modification peut agir en quelques heures ou en plusieurs mois. Une correction technique se voit vite. Une page réécrite se juge après quelques semaines. Sur une recherche très disputée, la notoriété se construit sur des mois. Je ne promets ni position ni délai.",
    },
  ],
  liens: [
    { href: '/consultant-seo-a-distance', label: 'Consultant SEO à distance, partout en France' },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance' },
  ],
  renvoi: RENVOI_ADS,
  schema: schemaLieu('Consultant SEO à Bordeaux, à distance', [ville('Bordeaux')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

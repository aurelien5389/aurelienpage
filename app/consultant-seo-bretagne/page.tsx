import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { REGIONS } from '@/lib/zones'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville, zone, GBP_CRITERES,
} from '@/lib/lieu-commun'

// Page régionale (refonte/textes-lot-2b.md, partie B.9). Page cible des échanges de liens en attente : adresse inchangée.

const PATH = '/consultant-seo-bretagne'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO en Bretagne : Brest, Vannes, Saint-Brieuc',
  'Consultant SEO et GEO présent à Rennes, en déplacement dans toute la Bretagne. Mêmes prix partout, affichés. Diagnostic offert de 30 minutes en visio.',
)

const BRETAGNE = REGIONS.find((r) => r.id === 'bretagne')
// Toutes les villes desservies, y compris celles dont la page est redirigée ici (Brest, Vannes…)
const villesBretagne = [...(BRETAGNE?.villes ?? []).map((v) => v.nom), ...(BRETAGNE?.villesSansPage ?? [])].map((nom) => ville(nom))

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Bretagne',
  etiquette: 'Bretagne · de Rennes à Brest · sur place ou à distance',
  h1: 'Consultant SEO en Bretagne',
  resume:
    "Consultant SEO et GEO présent à Rennes, je réalise l'audit SEO et GEO de votre site pour 790 €, partout en Bretagne, puis un suivi à 390 € ou 790 € par mois si vous le souhaitez. Le prix est le même à Brest qu'à Rennes. Premier échange : un diagnostic offert de 30 minutes, en visio ou par téléphone.",
  secondaire: LIEU_ECRIRE,
  presence:
    "Présent à Rennes, siège à Laval. Sans frais de déplacement en Ille-et-Vilaine, à Dinard et à Dinan. À Saint-Brieuc, Lannion, Vannes, Lorient, Quimper et Brest : frais de déplacement facturés en plus, au réel, annoncés avant.",
  carte: carteLieu('Mes prix en Bretagne'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO en Bretagne ?',
      chapeau:
        "L'audit coûte 790 € à Brest comme à Saint-Brieuc, et le suivi 390 € ou 790 € par mois. Seuls les frais de déplacement changent, et seulement si vous voulez me voir sur place hors de la zone sans frais.",
      scene: {
        illustration: {
          nom: 'a-propos',
          alt: 'Dessin : Aurélien Page à son bureau, devant une carte où deux repères sont reliés.',
        },
        titre: 'Brest, Quimper ou Vannes ? On commence en visio.',
        texte:
          'Le diagnostic offert de 30 minutes se fait en visio ou par téléphone, où que vous soyez en Bretagne. Je ne me déplace que pour les moments où la présence change quelque chose : la restitution de l\'audit ou un atelier.',
        lien: LIEU_ECRIRE,
      },
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises bretonnes ?',
      chapeau: 'Pour celles qui ont un site et veulent qu\'il leur amène des demandes, de Rennes au Finistère.',
      liste: [
        '**PME et sociétés de services**, qui veulent sortir quand un client cherche leur métier suivi de leur ville.',
        "**Cabinets et professions libérales**, dont les clients comparent avant d'appeler.",
        '**Artisans du bâtiment**, pour qui la fiche Google pèse autant que le site.',
        '**Commerces, hébergements et restaurants de la côte**, dont une partie des clients vient de loin.',
        '**Industriels et entreprises agroalimentaires** qui vendent hors de Bretagne.',
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients bretons ?',
      paragraphes: ['Vos clients tapent un besoin et une ville, ou posent la question à une IA. Voici le type de recherches que je relève :'],
      liste: [
        '« expert-comptable Vannes », « menuisier Brest », « plombier Saint-Brieuc » sur Google ;',
        '« Quel architecte à Lorient pour une extension de maison ? » posée à ChatGPT ;',
        '« Quel paysagiste près de Quimper ? » posée à Perplexity ou dans les AI Overviews de Google.',
      ],
      suite: ['Ce sont des recherches types, pas celles de clients. Les vôtres dépendent de votre ville et de votre métier : on les écrit ensemble pendant le diagnostic, ville par ville.'],
    },
    {
      type: 'section',
      id: 'consultant-breton',
      titre: 'Faut-il un consultant breton pour le SEO local en Bretagne ?',
      paragraphes: [
        `Non, mais il faut connaître vos recherches. Sur une recherche locale, ${GBP_CRITERES}. Ces critères sont les mêmes à Brest et à Rennes.`,
        "Ce qui change d'une ville à l'autre, ce sont les recherches de vos clients, les annuaires et les médias locaux où il est utile de figurer. Les IA s'en servent aussi : quand on demande à ChatGPT un prestataire à Lorient, il cite votre site, votre fiche, des annuaires, des articles.",
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO ou agence SEO en Bretagne ?',
      chapeau: 'Vous cherchez une agence SEO à Brest, à Vannes ou à Rennes ? Partez de votre besoin, pas de la distance.',
      liste: [
        '**Un consultant SEO** : vous parlez à la personne qui audite, recommande et mesure. Adapté quand vous avez une équipe ou un prestataire web pour appliquer.',
        '**Une agence SEO** : plusieurs métiers et plus de capacité de production. Adaptée aux gros volumes de contenus ou aux refontes complètes.',
      ],
      suite: [
        "Une agence installée à Brest peut aussi venir dans vos locaux plus souvent que moi. Si vous avez besoin d'une présence chaque semaine dans le Finistère, choisissez un prestataire sur place. Si vous voulez un audit et un suivi à prix fixe, avec une restitution en visio, comparez. Les critères : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)",
      ],
    },
    { type: 'bandeau', texte: 'Vous êtes à Brest, à Vannes ou à Saint-Brieuc ? Le diagnostic se fait en visio, en 30 minutes.' },
    sectionResultats(
      'Le délai ne dépend pas de la distance : un audit restitué en visio produit les mêmes corrections qu\'un audit restitué sur place. Il dépend de votre point de départ et de la concurrence sur vos recherches, ville par ville.',
    ),
    derouleLieu('Déroulé de la mission en Bretagne', {
      diagnostic: {
        texte: 'En visio ou par téléphone, où que vous soyez en Bretagne. Votre site, vos concurrents, ce que vous visez.',
        duree: '30 minutes',
        livrable: '2 ou 3 actions prioritaires',
      },
      audit: {
        texte: "Les recherches de vos clients dans votre ville, pas à Rennes : positions, carte de Google, annuaires et médias locaux, réponses des IA. La méthode est la même à Brest qu'en Ille-et-Vilaine.",
        duree: 'délai annoncé pendant le diagnostic',
        livrable: 'rapport, recherches de votre ville, relevé des IA',
      },
      restitution: {
        texte: 'En visio, ou dans vos locaux avec des frais de déplacement au réel hors de la zone sans frais. Vous choisissez avant de commencer.',
        duree: 'une réunion',
        livrable: "plan d'action classé par effet et par effort",
      },
      suivi: {
        texte: 'À distance, partout en Bretagne : fiche Google, pages, positions et citations dans les IA, avec un appel chaque mois. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        duree: "chaque mois, préavis d'un mois",
        livrable: 'compte rendu écrit et appel en visio',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. J'ai fait mes études à Rennes et j'y travaille aujourd'hui, avec mon siège à Laval. Pour le reste de la Bretagne, je travaille en visio et je me déplace quand la rencontre change quelque chose.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens en Bretagne ?",
      chapeau:
        'Partout en Bretagne, sur place ou à distance. Les frais de déplacement, quand il y en a, sont facturés en plus, au réel, et annoncés avant le rendez-vous.',
      liste: [
        "**Sans frais de déplacement** : Rennes et l'Ille-et-Vilaine, Vitré, Fougères, Saint-Malo, Dinard, Cancale, Dinan.",
        '**Brest et Quimper** : diagnostic, audit et suivi à distance ; restitution ou atelier sur place avec frais au réel.',
        '**Vannes et Lorient** : mêmes conditions.',
        '**Saint-Brieuc et Lannion** : mêmes conditions.',
      ],
      suite: [
        '[Consultant SEO à Rennes](/consultant-seo-rennes) · [Consultant SEO à Vitré](/consultant-seo-vitre) · [Consultant SEO à Fougères](/consultant-seo-fougeres) · [Consultant SEO à Saint-Malo](/consultant-seo-saint-malo) · [Consultant SEO à Dinard](/consultant-seo-dinard) · [Consultant GEO à Rennes](/consultant-geo-rennes) · [Consultant SEO à distance](/consultant-seo-a-distance)',
      ],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO en Bretagne ?',
      a: "Chez moi, le prix est le même partout en Bretagne : audit SEO et GEO à 790 €, suivi mensuel à 390 € ou 790 € par mois, relevé de visibilité à 190 €. TVA non applicable, article 293 B du CGI. Ce sont des tarifs de lancement, valables pour mes 10 premiers clients ou jusqu'au 31 mars 2027. Seuls les frais de déplacement s'ajoutent, au réel, si vous voulez me voir sur place à Brest, Quimper, Lorient, Vannes, Saint-Brieuc ou Lannion.",
    },
    {
      q: 'Vous déplacez-vous à Brest ou à Quimper ?',
      a: "Oui, pour les moments où la présence compte : la restitution de l'audit devant votre équipe, ou un atelier. Les frais de déplacement sont facturés en plus, au réel, et annoncés avant le rendez-vous. Le diagnostic, l'audit et le suivi se font à distance, en visio, avec les mêmes livrables écrits que sur place.",
    },
    {
      q: 'Faut-il un consultant breton pour travailler le SEO local en Bretagne ?',
      a: "Non, mais il faut connaître vos recherches locales. Google classe les résultats locaux selon les mêmes critères partout : pertinence, distance et notoriété. Ce qui change d'une ville à l'autre, ce sont les recherches de vos clients, les annuaires et les médias locaux qui comptent. Je construis cette liste avec vous pendant le diagnostic, puis je la mesure pendant l'audit.",
    },
    {
      q: 'Quelle différence entre un consultant SEO et une agence SEO à Brest ?',
      a: 'Avec un consultant SEO, vous parlez à la personne qui audite, recommande et mesure. Une agence SEO réunit plusieurs métiers et produit davantage. Une agence installée à Brest peut aussi venir dans vos locaux plus souvent. Si vous avez besoin d\'une présence chaque semaine, choisissez-la. Si vous voulez un audit et un suivi à prix fixe, comparez les deux.',
    },
    {
      q: 'Peut-on faire tout le travail à distance ?',
      a: "Oui. Ce qu'un audit examine est en ligne : votre site, la Search Console, votre fiche Google, les réponses des IA. La restitution se fait très bien en visio, avec les personnes qui appliqueront les actions. Le déplacement sert surtout quand votre équipe préfère une réunion en face à face. Vous choisissez, et les frais éventuels sont annoncés avant.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient" },
    { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { departement: 'Bretagne', zone: 'Toute la Bretagne, sur place ou à distance : déplacement sans frais en Ille-et-Vilaine et à Dinan, frais au réel ailleurs' },
  schema: schemaLieu('Consultant SEO en Bretagne', [zone('Bretagne'), ...villesBretagne]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

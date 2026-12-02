import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, sectionResultats, derouleDistance, quiRepond, RENVOI_ADS, schemaLieu,
} from '@/lib/lieu-commun'

// Page « où je travaille » : à distance partout en France, sur place autour de Rennes et de Laval
// (refonte/textes-lot-2b.md, partie B.11). Reçoit les 301 des grandes villes (config/redirections-seo.json).

const PATH = '/consultant-seo-a-distance'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO à distance, partout en France',
  'Audit et suivi SEO et GEO à distance, partout en France, et sur place autour de Rennes et de Laval. Prix affichés, diagnostic offert de 30 minutes en visio.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'À distance',
  etiquette: 'Partout en France · visio · sur place autour de Rennes et de Laval',
  h1: 'Consultant SEO à distance, partout en France',
  resume:
    "Consultant SEO et GEO, je réalise à distance l'audit SEO et GEO de votre site pour 790 €, puis un suivi à 390 € ou 790 € par mois, où que soit votre entreprise. Les livrables sont les mêmes que sur place. Premier échange : un diagnostic offert de 30 minutes, en visio ou par téléphone.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Siège à Laval, présent à Rennes. Sur place sans frais autour de ces deux villes ; ailleurs, à distance, avec un déplacement possible, frais facturés en plus, au réel.',
  carte: carteLieu('Mes prix, à distance ou sur place'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à distance ?',
      chapeau:
        "Le même prix que sur place : 790 € l'audit, 390 € ou 790 € par mois le suivi, que votre entreprise soit à Lille ou à Toulouse. À distance, rien ne s'ajoute.",
      scene: {
        illustration: {
          nom: 'diagnostic-offert',
          alt: 'Dessin : Aurélien Page en appel visio avec une commerçante, un carnet ouvert devant lui.',
        },
        titre: 'Tout commence par 30 minutes en visio.',
        texte:
          'Écran partagé, votre site ouvert, vos concurrents à côté. En 30 minutes, je vous dis où vous en êtes sur Google et dans les IA, et les deux ou trois actions qui comptent d\'abord.',
      },
    }),
    {
      type: 'section',
      id: 'pourquoi-distance',
      titre: 'Pourquoi le SEO et le GEO se travaillent bien à distance ?',
      paragraphes: [
        "Tout ce qu'un audit examine est en ligne : l'exploration du site, l'indexation dans la Search Console et dans Bing Webmaster Tools, la vitesse des pages, les contenus, les liens. Le relevé des IA consiste à poser les questions de vos clients à ChatGPT, Perplexity, Gemini et Google : il se fait d'où que l'on soit.",
        "Une mission à distance réussit grâce à l'organisation : un interlocuteur de votre côté, des accès donnés dès le départ, une réunion de restitution où l'on décide, puis un point chaque mois. Les livrables sont écrits, pour que votre équipe avance sans moi entre deux réunions.",
      ],
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises ?',
      liste: [
        '**PME hors du Grand Ouest**, à Paris, Lyon, Lille, Toulouse, Bordeaux ou ailleurs, qui veulent un consultant joignable et des prix connus d\'avance.',
        "**Entreprises à plusieurs sites**, qui ont besoin d'une page et d'une fiche Google solides par ville.",
        '**Équipes marketing internes** qui appliquent elles-mêmes et cherchent un regard extérieur, chaque mois.',
      ],
    },
    {
      type: 'section',
      id: 'ou-je-travaille',
      titre: 'Où je travaille, et à quelles conditions ?',
      tableau: {
        colonnes: ['Modalité', 'Où', 'Conditions'],
        lignes: [
          [
            'Sur place, sans frais',
            "[Consultant SEO et GEO à Laval](/consultant-seo-laval), [Consultant SEO à Mayenne](/consultant-seo-mayenne), [Consultant SEO à Château-Gontier](/consultant-seo-chateau-gontier) et toute la Mayenne ; [Consultant SEO à Rennes](/consultant-seo-rennes), [Consultant SEO à Vitré](/consultant-seo-vitre), [Consultant SEO à Fougères](/consultant-seo-fougeres) et l'Ille-et-Vilaine ; [Consultant SEO à Saint-Malo](/consultant-seo-saint-malo), [Consultant SEO à Dinard](/consultant-seo-dinard), Cancale, Dinan",
            'Diagnostic, restitution et réunions importantes dans vos locaux',
          ],
          [
            'Sur place, avec frais',
            'Reste de la Bretagne ([Consultant SEO en Bretagne](/consultant-seo-bretagne) : Brest, Quimper, Lorient, Vannes, Saint-Brieuc, Lannion), Nantes, Angers, Le Mans',
            'Travail courant à distance ; frais de déplacement facturés en plus, au réel, annoncés avant',
          ],
          [
            'À distance',
            'Paris, Lyon, Lille, Toulouse, [Consultant SEO à Bordeaux](/consultant-seo-bordeaux), Strasbourg, Marseille, Nice, Montpellier, Caen, et partout en France',
            'Visio, documents partagés, accès à vos outils ; déplacement ponctuel possible, frais en plus, au réel',
          ],
        ],
      },
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant à distance ou agence de votre ville ?',
      paragraphes: [
        "Une agence de votre ville peut venir dans vos locaux chaque semaine et produire beaucoup de contenus. Un consultant à distance vous donne un seul interlocuteur, qui fait le travail lui-même, à prix fixé d'avance. Si la présence régulière compte pour vous, choisissez une agence proche. Sinon, comparez ce qui est fait chaque mois, par qui, et ce que vous recevez : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)",
      ],
    },
    { type: 'bandeau', texte: 'Où que vous soyez, 30 minutes en visio suffisent pour savoir où vous en êtes.' },
    sectionResultats(
      "La distance ne change pas le délai : il dépend de votre point de départ et de la concurrence sur vos recherches. Ce qu'elle change, c'est la façon de suivre : un compte rendu écrit chaque mois, avec les mêmes indicateurs d'un mois sur l'autre, pour que vous jugiez sans m'avoir en face.",
    ),
    derouleDistance('Déroulé de la mission, à distance', {
      diagnostic: {
        texte: 'Écran partagé, votre site ouvert, vos concurrents à côté. Je vous dis où vous en êtes et par quoi commencer.',
        duree: '30 minutes',
        livrable: 'les premières actions, par écrit si vous le souhaitez',
      },
      acces: {
        texte: "Accès en lecture à la Search Console et à votre outil d'audience ; en écriture au site seulement si j'interviens dessus. Une marche à suivre pour chaque outil.",
        duree: 'première semaine',
        livrable: 'accès vérifiés',
      },
      audit: {
        texte: 'Tout ce qui se mesure en ligne : exploration, indexation, vitesse, robots des IA, positions sur les recherches de vos clients dans leur ville, fiche Google, réponses des IA.',
        duree: 'annoncé avant de commencer',
        livrable: 'rapport écrit et relevé des IA',
      },
      restitution: {
        texte: "Une visio avec un interlocuteur de votre côté et les personnes qui appliqueront les actions. On y décide qui fait quoi.",
        duree: 'une visio',
        livrable: 'plan écrit, avec qui fait quoi',
      },
      suivi: {
        texte: 'Documents partagés, échanges par e-mail, un point mensuel en visio. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        duree: "au mois, préavis d'un mois",
        livrable: 'compte rendu mensuel écrit',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. Je suis basé entre Rennes et Laval ; pour les entreprises plus éloignées, je travaille à distance, avec des livrables écrits que votre équipe peut reprendre sans moi.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
  ],
  faq: [
    {
      q: 'Peut-on faire un audit SEO entièrement à distance ?',
      a: "Oui. Les données viennent de votre site, de la Search Console, de Bing Webmaster Tools, de votre fiche Google et des réponses des IA. Une rencontre n'apporte rien à l'analyse. Elle sert surtout à la restitution, qui se fait très bien en visio, avec les personnes qui appliqueront les actions. Vous recevez les mêmes livrables écrits que sur place.",
    },
    {
      q: 'Combien coûte un consultant SEO à distance ?',
      a: "Le même prix que sur place : audit SEO et GEO à 790 €, suivi mensuel à 390 € par mois pour un site vitrine local ou 790 € par mois pour un site plus grand, relevé de visibilité à 190 €. TVA non applicable, article 293 B du CGI. Ce sont des tarifs de lancement, valables pour mes 10 premiers clients ou jusqu'au 31 mars 2027. À distance, il n'y a aucun frais de déplacement à ajouter.",
    },
    {
      q: 'Vous déplacez-vous à Paris ou à Lyon ?',
      a: 'Ponctuellement, si vous le demandez : pour une restitution devant un comité ou une formation dans vos locaux. Les frais de déplacement sont alors facturés en plus, au réel, et annoncés avant. La plupart des missions se font entièrement à distance. Autour de Rennes et de Laval, je me déplace sans frais.',
    },
    {
      q: 'Comment travaille-t-on au quotidien avec un consultant à distance ?',
      a: 'Par une réunion de lancement, des documents partagés, des échanges par e-mail et un point mensuel en visio. Vous me donnez des accès en lecture à vos outils, et en écriture seulement si j\'interviens sur le site. Les recommandations sont écrites et classées par priorité, pour que votre équipe avance entre deux réunions.',
    },
    {
      q: "Pouvez-vous travailler le SEO local d'une ville que vous ne connaissez pas ?",
      a: 'Oui, avec une méthode plutôt qu\'une impression. Je construis avec vous la liste des recherches de vos clients, je relève qui sort sur Google, sur la carte et dans les IA, puis je compare avec vos pages et votre fiche Google. Vous connaissez votre ville ; je mesure ce que les moteurs en montrent.',
    },
  ],
  liens: [
    { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance' },
    { href: '/consultant-seo-bordeaux', label: 'Consultant SEO à Bordeaux, à distance' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
  ],
  renvoi: RENVOI_ADS,
  schema: schemaLieu('Consultant SEO à distance', [{ '@type': 'Country', name: 'France' }]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

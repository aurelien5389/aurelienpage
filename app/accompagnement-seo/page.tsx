import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { PROVIDER_AREA, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'
import { S } from '@/lib/reponses/sources'

// Page protégée (lien payé newp.fr) : même adresse, même sujet.
// Textes : refonte/textes-lot-1.md, partie 3.

const PATH = '/accompagnement-seo'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Accompagnement SEO mensuel : suivi SEO dès 149 € par mois'
const DESCRIPTION =
  'Suivi mensuel SEO et GEO sans engagement : positions, fiche Google, pages, citations dans les IA, compte rendu. Dès 149 €, Laval, Rennes ou à distance.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Accompagnement SEO mensuel',
  h1: 'Accompagnement SEO mensuel',
  resume:
    'Mon accompagnement SEO mensuel coûte 149 € par mois pour un site vitrine local (suivi local), 290 € pour un site plus grand ou un marché plus disputé (suivi complet), sans engagement. Ce suivi mensuel SEO suit une stratégie écrite avec vous : je travaille sur votre site, vos contenus et votre fiche Google, je relève ce que les IA disent de vous, puis je vous rends compte. Un seul interlocuteur, avec l\'expérience d\'un consultant SEO depuis 2020, depuis Rennes et Laval ou à distance.',
  etiquette: 'Référencement · Google et IA',
  secondaire: { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' },
  carte: {
    titre: 'Accompagnement SEO mensuel',
    groupes: [
      {
        lignes: [
          { label: 'Site vitrine local', prix: '149 €', detail: 'par mois' },
          { label: 'Site plus grand ou marché plus disputé', prix: '290 €', detail: 'par mois' },
        ],
      },
    ],
  },
  blocs: [
    // Contenu des deux niveaux : refonte/benchmark-suivi-mensuel.md (« on fait pareil », Aurélien, 02/12/2026).
    {
      type: 'section',
      id: 'niveaux',
      titre: 'Deux niveaux de suivi, deux prix',
      chapeau:
        "Le suivi local convient à un site vitrine qui vise sa ville. Le suivi complet convient à un site plus grand ou à un marché plus disputé. Je vous dis lequel au diagnostic, et vous pouvez changer de niveau d'un mois sur l'autre.",
      tableau: {
        colonnes: ['', 'Suivi local', 'Suivi complet'],
        lignes: [
          ['Prix', '**149 € par mois**', '**290 € par mois**'],
          [
            'Pour qui',
            'Site vitrine local (une ville, un département)',
            'Site plus grand ou marché plus disputé',
          ],
          [
            'Fiche Google',
            'Tenue à jour : 2 publications par mois, photos, réponses aux avis',
            'Comprise, comme dans le suivi local',
          ],
          [
            'Contenus',
            'Une page de service ou de ville créée ou réécrite chaque mois',
            'La page du suivi local, plus 2 contenus nouveaux et 2 pages existantes améliorées chaque mois',
          ],
          [
            'Technique',
            'Contrôle technique mensuel et corrections simples',
            'Le même contrôle, plus 3 heures de travail technique par mois',
          ],
          [
            'Suivi des positions et des IA',
            '15 recherches Google et 5 questions posées aux IA',
            '40 recherches Google et 15 questions posées aux IA, avec la part de voix',
          ],
          [
            'Liens',
            'Non compris',
            'Démarches pour obtenir des liens locaux (annuaires, partenaires, presse locale)',
          ],
          ['Concurrents', 'Non compris', 'Un point sur 3 concurrents chaque trimestre'],
          [
            'Compte rendu',
            'Compte rendu écrit chaque mois et appel de 30 minutes',
            'Compte rendu écrit chaque mois, rendez-vous mensuel de 45 minutes et tableau de bord',
          ],
        ],
      },
      suite: [
        "**Ce qui n'est compris dans aucun des deux** : la refonte du site, la publicité, les outils payants à votre nom.",
        "**Achat de liens** : aucun des deux suivis n'inclut d'achat de liens ou d'articles. Pour acheter des liens et des citations pour les IA sur les plateformes de netlinking, voir [netlinking : achat de liens et de citations](/netlinking-relations-presse).",
        "**Rédaction** : j'écris les pages et contenus du mois à partir de vos informations, et vous les validez avant publication. La méthode : [rédaction web SEO](/redaction-web).",
        '**Point de départ** : un audit SEO et GEO à 290 €, ou au moins le relevé de visibilité à 49 € pour un site vitrine local. Le premier mois sert à fixer le plan avec vous.',
        "**Engagement** : sans engagement, préavis d'un mois. Je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.",
      ],
      tva: true,
    },
    {
      type: 'section',
      id: 'definition',
      titre: "Qu'est-ce qu'un accompagnement SEO mensuel ?",
      paragraphes: [
        "Un accompagnement SEO mensuel est une mission de référencement naturel menée dans la durée. Chaque mois, le consultant applique ou fait appliquer les actions prévues, mesure leurs effets et ajuste le plan. Il fait suite à un audit, qui a dit quoi corriger et dans quel ordre.",
        "On parle aussi de suivi SEO mensuel. La différence avec un audit tient en une phrase : l'audit décrit, l'accompagnement fait.",
      ],
    },
    {
      type: 'section',
      id: 'abonnement',
      titre: 'Abonnement SEO, forfait ou accompagnement : quelle différence ?',
      paragraphes: [
        "Les trois mots désignent une mensualité fixe pour un travail de référencement continu. Ce qui change, c'est le contenu. Un abonnement SEO peut se limiter à un outil et à un rapport automatique. Un accompagnement comprend le travail lui-même : corrections, contenus, mentions, pilotage. Avant de comparer deux prix, demandez ce qui est fait chaque mois, et par qui.",
        "Mon accompagnement fonctionne comme un abonnement SEO mensuel sans engagement : 149 € par mois pour un site vitrine local, 290 € par mois pour un site plus grand ou un marché plus disputé, préavis d'un mois.",
      ],
    },
    {
      type: 'section',
      id: 'rapport',
      titre: 'Que contient le rapport SEO mensuel ?',
      chapeau: 'Quelques pages, lisibles sans connaître le SEO.',
      liste: [
        "**Impressions et clics par page**, relevés dans la Search Console, comparés au mois précédent et, dès qu'il y a un an d'historique, au même mois de l'année d'avant. Les recherches sur votre nom sont séparées des autres : elles suivent votre notoriété, pas le travail de référencement.",
        '**Positions** sur les recherches choisies ensemble au départ.',
        '**Demandes reçues** (formulaires, appels) relevées dans Google Analytics 4, quand votre site les mesure.',
        '**Citations dans les IA**, mesurées sur la même liste de questions chaque mois.',
        '**Actions menées**, datées, pour relier une évolution à sa cause.',
        '**Plan du mois suivant.**',
      ],
      scene: {
        illustration: {
          nom: 'suivi-mensuel',
          alt: "Dessin : Aurélien Page fait le point du mois avec deux personnes d'une petite entreprise, autour d'une table couverte d'un planning coché et d'un graphique. Par la fenêtre, les remparts de Saint-Malo et la mer.",
        },
        titre: 'Le point du mois, chez vous ou en visio',
        texte:
          'Nous lisons le rapport ensemble et fixons le mois suivant. En visio, ou dans vos locaux à Rennes, à [Laval](/consultant-seo-laval) et alentour.',
        lien: { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
      },
    },
    {
      type: 'section',
      id: 'delais',
      titre: 'Combien de temps pour des résultats ?',
      paragraphes: [
        `Je ne promets ni position ni délai. Google indique que certaines modifications agissent en quelques heures et d'autres en plusieurs mois, et conseille d'attendre quelques semaines avant de juger un changement ([Google Search Central](${S.googleStarter.href})).`,
        'En pratique : une erreur technique corrigée se voit dès le passage du robot ; une page reprise se juge après quelques semaines ; la notoriété locale et les citations dans les IA se construisent sur des mois. C\'est pourquoi je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.',
        'Le détail : [Combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Quel niveau de suivi pour votre site ? On le décide ensemble en 30 minutes.' },
    {
      type: 'deroule',
      id: 'deroule',
      titre: 'Suivi mensuel SEO : ce que je fais chaque mois',
      etapes: [
        {
          titre: 'Point de départ',
          duree: "selon l'offre choisie",
          livrable: 'audit (290 €) ou relevé (49 €)',
          texte: "Ce qui bloque, ce qui compte, dans quel ordre. Voir l'[audit SEO et GEO](/prestations/consultant-seo-geo) et la réponse à [Combien coûte un audit SEO ?](/reponses/combien-coute-un-audit-seo)",
        },
        {
          titre: 'Plan',
          duree: 'premier mois',
          livrable: "plan d'action sur 6 mois, validé avec vous",
          texte: 'Recherches visées, pages à créer ou reprendre, corrections techniques prioritaires, questions à suivre dans les IA.',
        },
        {
          titre: 'Travail du mois',
          duree: 'chaque mois',
          livrable: 'corrections, contenus, fiche Google',
          texte: 'Je fais le travail prévu, ou je prépare des consignes prêtes à appliquer pour votre équipe. Nous le décidons au départ.',
        },
        {
          titre: 'Rapport et ajustement',
          duree: 'fin de chaque mois',
          livrable: 'rapport et appel',
          texte: 'Ce qui a bougé, ce qui a été fait, ce qui vient. Le plan suit les données.',
        },
      ],
    },
    {
      type: 'qui-repond',
      texte:
        "Vous avez un seul interlocuteur. Aurélien Page, consultant SEO depuis 2020, ancien journaliste web : la personne qui audite est celle qui fait le travail et vous rend compte, sans commercial ni chef de projet entre nous. Chaque recommandation s'appuie sur une source officielle ou une mesure faite sur votre site.",
    },
    // Bloc de preuves masqué tant que rien n'est fourni.
    // À fournir : exemple de rapport mensuel anonymisé, ou rapport réel d'un site d'Aurélien, avec dates.
    // À fournir : avis Google.
    {
      "type": "section",
      "id": "accompagnement-seo-agence-consultant",
      "titre": "Accompagnement SEO : agence ou consultant ?",
      "paragraphes": [
        "Une agence SEO et un consultant proposent tous deux un accompagnement SEO mensuel. La différence tient à l'organisation. L'agence répartit le travail entre un chef de projet, des rédacteurs et des techniciens ; le consultant fait lui-même l'analyse, les recommandations et une partie de l'optimisation.",
        "Pour une PME, l'accompagnement d'un consultant SEO coûte moins cher, car il n'y a ni commercial ni locaux à financer. En contrepartie, il produit moins de contenus qu'une agence. Si vous avez besoin de dizaines de pages par mois, une agence sera plus adaptée. Si vous voulez une stratégie claire et un interlocuteur unique, le consultant suffit."
      ]
    },
    {
      "type": "section",
      "id": "strategie-objectifs-resultats",
      "titre": "Stratégie, objectifs, résultats : comment se construit l'accompagnement",
      "paragraphes": [
        "Un accompagnement de référencement naturel commence par des objectifs écrits : quelles pages doivent remonter, sur quels mots-clés, pour quels clients. La stratégie en découle. Chaque mois, j'agis sur les leviers qui comptent le plus pour votre visibilité dans les moteurs de recherche et dans les réponses des IA."
      ],
      "liste": [
        "**Analyse** des positions, du trafic et des performances de vos pages.",
        "**Optimisation** des pages existantes : titres, contenu, maillage interne.",
        "**Positionnement** sur de nouveaux mots-clés, avec les pages à créer.",
        "**Backlinks** : quelques liens choisis, quand votre budget le permet.",
        "**Conversions** : les demandes de devis et les appels venus du site, mesurés avec vos outils.",
        "**Recommandations** classées, que vous pouvez appliquer vous-même ou me confier."
      ],
      "suite": [
        "Les résultats d'un accompagnement SEO se mesurent en clients, pas seulement en positions. C'est pourquoi le rapport mensuel suit aussi les conversions."
      ]
    },
    {
      "type": "section",
      "id": "accompagnement-seo-pme",
      "titre": "Un accompagnement SEO pour les PME, sans agence",
      "paragraphes": [
        "Beaucoup de PME pensent qu'un accompagnement SEO passe forcément par une agence. Une agence SEO propose des équipes et du volume ; un consultant apporte une stratégie de référencement naturel et un suivi personnel. Pour un site de quelques dizaines de pages, c'est souvent suffisant pour gagner en visibilité dans les moteurs de recherche.",
        "L'accompagnement fixe des objectifs clairs : trafic qualifié, positionnement sur les mots-clés de vos clients, demandes de contact. Les résultats se lisent chaque mois dans le rapport, avec les outils que vous avez déjà, comme la Search Console et Google Analytics."
      ]
    },
  ],
  faq: [
    {
      "q": "Quelle différence entre un accompagnement SEO et un audit ?",
      "a": "L'audit est un état des lieux ponctuel, avec un plan d'action. L'accompagnement SEO applique ce plan dans la durée : optimisation des pages, nouveaux contenus, liens, mesure des résultats. Beaucoup de clients commencent par l'audit, puis choisissent de continuer avec un accompagnement mensuel."
    },
    {
      "q": "Faut-il passer par une agence pour un accompagnement SEO ?",
      "a": "Pas forcément. Une agence convient aux gros volumes de contenus. Pour un site de PME, un consultant SEO apporte la même stratégie à un budget plus bas, avec un seul interlocuteur."
    },
    {
      q: 'Combien coûte un accompagnement SEO mensuel ?',
      a: 'Mon accompagnement SEO mensuel coûte 149 € par mois pour un site vitrine local, 290 € par mois pour un site plus grand ou un marché plus disputé. Il n\'y a pas d\'engagement : préavis d\'un mois. TVA non applicable, article 293 B du CGI.',
    },
    {
      q: 'Quelle différence entre les deux niveaux de suivi ?',
      a: 'Le suivi local, à 149 € par mois, convient à un site vitrine local : fiche Google tenue à jour (2 publications par mois, photos, réponses aux avis), une page de service ou de ville créée ou réécrite chaque mois, contrôle technique mensuel et corrections simples, suivi de 15 recherches Google et de 5 questions posées aux IA, compte rendu écrit et appel de 30 minutes. Le suivi complet, à 290 € par mois, convient à un site plus grand ou à un marché plus disputé. Il reprend tout le suivi local et ajoute 2 contenus nouveaux et 2 pages existantes améliorées par mois, 3 heures de travail technique, le suivi de 40 recherches Google et de 15 questions aux IA avec la part de voix, des démarches pour obtenir des liens locaux (annuaires, partenaires, presse locale), un point sur 3 concurrents chaque trimestre, un rendez-vous mensuel de 45 minutes et un tableau de bord.',
    },
    {
      q: 'Combien coûte un suivi SEO mensuel ?',
      a: "Chez moi, le suivi SEO mensuel coûte 149 € par mois (suivi local) ou 290 € par mois (suivi complet), sans engagement. Ailleurs, les prix varient beaucoup selon ce qui est compris chaque mois : le détail et les repères sont dans la réponse [Combien coûte un suivi SEO ?](/reponses/combien-coute-un-suivi-seo).",
    },
    {
      q: 'Y a-t-il un engagement de durée ?',
      a: "Non. L'accompagnement SEO se résilie avec un préavis d'un mois, sans pénalité, et vous pouvez passer d'un niveau à l'autre d'un mois sur l'autre. Je vous conseille tout de même 3 mois de suivi pour juger des premiers effets, parce que Google et les IA mettent du temps à prendre en compte les changements faits sur un site.",
    },
    {
      q: 'Quelle différence entre un audit SEO et un accompagnement SEO ?',
      a: "L'audit est ponctuel : il mesure le site et classe les actions à mener, pour 290 €. L'accompagnement est mensuel : il applique ces actions, mesure leurs effets et ajuste le plan, pour 149 € par mois (suivi local, site vitrine local) ou 290 € par mois (suivi complet, site plus grand ou marché plus disputé). Le premier précède le second. Pour un petit site local, le relevé de visibilité à 49 € peut suffire comme point de départ.",
    },
    {
      q: 'Que contient le rapport SEO mensuel ?',
      a: 'Quelques pages lisibles sans connaître le SEO : impressions et clics par page dans la Search Console, positions sur les recherches choisies au départ, demandes reçues quand votre site les mesure, citations dans les IA sur une liste fixe de questions, actions menées avec leur date, et plan du mois suivant. Je le commente pendant l\'appel ou le rendez-vous mensuel.',
    },
    {
      q: 'Quels indicateurs SEO suivre chaque mois ?',
      a: "Quatre suffisent : les impressions et les clics de la Search Console, les positions sur les recherches choisies au départ, les demandes reçues (formulaires, appels) et les citations dans les IA. Je compare chaque mois au précédent, et au même mois de l'année d'avant quand l'historique existe, car beaucoup d'activités ont des saisons. Les scores d'autorité ou le nombre total de mots-clés classés n'aident pas à décider : je ne les mets pas dans le rapport.",
    },
    {
      q: "Comment juger le compte rendu d'un prestataire SEO ?",
      a: "Posez quatre questions. Les indicateurs suivis sont-ils ceux fixés au départ, sur vos recherches prioritaires ? Le prestataire explique-t-il les baisses comme les hausses : saison, mise à jour de Google, problème technique ? Les actions du mois suivent-elles le plan de l'audit ? Les demandes reçues progressent-elles avec le reste ? Un rapport rempli de chiffres qui montent pendant que vos demandes stagnent ne vous dit rien d'utile.",
    },
    {
      q: 'Intervenez-vous directement sur mon site ?',
      a: 'Les deux sont possibles. Pour un site plus grand ou un marché plus disputé, j\'interviens directement avec un accès à votre outil de gestion de contenu. Pour un site vitrine local, je corrige quand j\'ai l\'accès, sinon je prépare des consignes prêtes à appliquer pour votre prestataire web. Nous le décidons au départ, et vous gardez la main sur ce qui est publié.',
    },
  ],
  liens: [
    { href: '/reponses/combien-de-temps-resultats-seo', label: 'Combien de temps pour voir les résultats du SEO ?' },
    { href: '/prestations/consultant-seo-geo', label: 'Audit SEO et GEO : le point de départ' },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/reponses/combien-coute-un-suivi-seo', label: 'Combien coûte un suivi SEO ?' },
    { href: '/redaction-web', label: 'Rédaction web SEO : pages de service et articles' },
  ],
  renvoi:
    'Vous voulez aussi des demandes rapides ? Le suivi Google Ads, dès 149 € par mois, s\'ajoute au prix affiché, sans remise (par exemple 149 € + 149 € = 298 € par mois, ou 290 € + 149 € = 439 € par mois) : [consultant Google Ads](/consultant-google-ads).',
  schema: {
    '@type': 'Service',
    name: 'Accompagnement SEO mensuel',
    serviceType: 'Accompagnement SEO et GEO mensuel',
    areaServed: PROVIDER_AREA,
    offers: [
      offreMensuelle('Suivi SEO local, site vitrine local', 149, SUIVI_LOCAL_DESCRIPTION),
      offreMensuelle('Suivi SEO complet, site plus grand ou marché plus disputé', 290, SUIVI_COMPLET_DESCRIPTION),
    ],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

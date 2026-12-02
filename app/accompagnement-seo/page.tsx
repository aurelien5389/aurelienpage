import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { PROVIDER_AREA, offreMensuelle } from '@/lib/fiche-commun'
import { S } from '@/lib/reponses/sources'

// Page protégée (lien payé newp.fr) : même adresse, même sujet.
// Textes : refonte/textes-lot-1.md, partie 3.

const PATH = '/accompagnement-seo'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Accompagnement SEO mensuel : dès 650 € par mois'
const DESCRIPTION =
  'Suivi SEO et GEO au mois, sans engagement annuel : optimisations, contenus, positions et citations dans les IA, rapport mensuel. Laval, Rennes ou à distance.'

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
    'Mon accompagnement SEO mensuel coûte 650 € par mois pour un site vitrine local, 1 200 € par mois pour un site plus grand ou un marché plus disputé, sans engagement annuel. Chaque mois, je travaille sur votre site, vos contenus et votre fiche Google, je relève ce que les IA disent de vous, puis je vous rends compte. Un seul interlocuteur, depuis Rennes et Laval ou à distance.',
  etiquette: 'Référencement · Google et IA',
  secondaire: { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' },
  carte: {
    titre: 'Accompagnement SEO mensuel',
    groupes: [
      {
        lignes: [
          { label: 'Site vitrine local', prix: '650 €', detail: 'par mois' },
          { label: 'Site plus grand ou marché plus disputé', prix: '1 200 €', detail: 'par mois' },
        ],
      },
    ],
  },
  blocs: [
    // À confirmer : contenu des deux niveaux (temps, nombre de pages, nombre de questions, démarches de mentions),
    // point de départ exigé. Pas de plafond de pages (décision d'Aurélien du 02/12).
    {
      type: 'section',
      id: 'niveaux',
      titre: 'Deux niveaux de suivi, deux prix',
      chapeau:
        "Le premier niveau convient à un site vitrine local, qui vise sa ville. Le second convient à un site plus grand ou à un marché plus disputé. Je vous dis lequel au diagnostic, et vous pouvez changer de niveau d'un mois sur l'autre.",
      tableau: {
        colonnes: ['', 'Site vitrine local', 'Site plus grand ou marché plus disputé'],
        lignes: [
          ['Prix', '**650 € par mois**', '**1 200 € par mois**'],
          [
            'Pour qui',
            'Site vitrine de PME, clientèle locale (une ville, un département)',
            'Site plus grand, plusieurs services ou plusieurs villes, concurrence forte',
          ],
          [
            'Technique',
            "Surveillance de la Search Console, erreurs d'exploration et d'indexation corrigées ou signalées à votre prestataire",
            'La même surveillance, plus les corrections faites directement sur le site (accès à votre outil de gestion), vitesse et données structurées',
          ],
          ['Contenus', 'Une page reprise ou créée chaque mois', 'Deux pages créées et deux pages reprises chaque mois'],
          [
            'Présence locale',
            'Fiche Google Business Profile tenue à jour, conseils pour obtenir des avis',
            'La même chose, plus la cohérence de vos coordonnées sur les annuaires',
          ],
          [
            'Mentions et liens',
            'Non compris',
            'Deux démarches par mois auprès de sites locaux ou de votre secteur (annuaires professionnels, partenaires, presse locale)',
          ],
          ['Visibilité dans les IA', '10 questions relevées chaque mois sur 3 IA', '20 questions relevées chaque mois sur 3 IA, comparées à 3 concurrents'],
          ['Rapport', 'Rapport mensuel et appel de 30 minutes', "Rapport mensuel et réunion d'une heure, en visio ou sur place"],
        ],
      },
      suite: [
        "**Ce qui n'est compris dans aucun des deux** : l'achat de liens, la refonte du site, la publicité.",
        '**Point de départ** : un audit SEO et GEO à 1 500 €, ou au moins le relevé de visibilité à 390 € pour un site vitrine local. Le premier mois sert à fixer le plan avec vous.',
        "**Engagement** : sans engagement annuel, préavis d'un mois, sans pénalité.",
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
        "Mon accompagnement fonctionne comme un abonnement SEO mensuel sans engagement annuel : 650 € par mois pour un site vitrine local, 1 200 € par mois pour un site plus grand ou un marché plus disputé, préavis d'un mois.",
      ],
    },
    {
      type: 'section',
      id: 'rapport',
      titre: 'Que contient le rapport SEO mensuel ?',
      chapeau: 'Quelques pages, lisibles sans connaître le SEO.',
      liste: [
        '**Impressions et clics par page**, relevés dans la Search Console, comparés au mois précédent.',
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
        'En pratique : une erreur technique corrigée se voit dès le passage du robot ; une page reprise se juge après quelques semaines ; la notoriété locale et les citations dans les IA se construisent sur des mois. C\'est pourquoi je conseille six mois de suivi avant de conclure, sans vous y obliger.',
        'Le détail : [Combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Quel niveau de suivi pour votre site ? On le décide ensemble en 30 minutes.' },
    {
      type: 'deroule',
      id: 'deroule',
      titre: "Déroulé de l'accompagnement",
      etapes: [
        {
          titre: 'Point de départ',
          duree: "selon l'offre choisie",
          livrable: 'audit (1 500 €) ou relevé (390 €)',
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
  ],
  faq: [
    {
      q: 'Combien coûte un accompagnement SEO mensuel ?',
      a: 'Mon accompagnement SEO mensuel coûte 650 € par mois pour un site vitrine local, 1 200 € par mois pour un site plus grand ou un marché plus disputé. Il n\'y a pas d\'engagement annuel. TVA non applicable, article 293 B du CGI.',
    },
    {
      q: 'Quelle différence entre les deux niveaux de suivi ?',
      a: 'Le suivi d\'un site vitrine local, à 650 € par mois, couvre la surveillance technique, une page reprise ou créée par mois, la fiche Google et 10 questions suivies dans les IA. Le suivi d\'un site plus grand ou d\'un marché plus disputé, à 1 200 € par mois, va plus loin : deux pages créées et deux reprises, des démarches de mentions locales, 20 questions suivies et une réunion mensuelle d\'une heure.',
    },
    {
      q: 'Y a-t-il un engagement de durée ?',
      a: "Non. L'accompagnement SEO se résilie avec un préavis d'un mois, sans pénalité, et vous pouvez passer d'un niveau à l'autre d'un mois sur l'autre. Je conseille tout de même six mois de suivi avant de juger les résultats, parce que Google et les IA mettent du temps à prendre en compte les changements faits sur un site.",
    },
    {
      q: 'Quelle différence entre un audit SEO et un accompagnement SEO ?',
      a: "L'audit est ponctuel : il mesure le site et classe les actions à mener, pour 1 500 €. L'accompagnement est mensuel : il applique ces actions, mesure leurs effets et ajuste le plan, pour 650 € par mois (site vitrine local) ou 1 200 € par mois (site plus grand ou marché plus disputé). Le premier précède le second. Pour un petit site local, le relevé de visibilité à 390 € peut suffire comme point de départ.",
    },
    {
      q: 'Que contient le rapport SEO mensuel ?',
      a: 'Quelques pages lisibles sans connaître le SEO : impressions et clics par page dans la Search Console, positions sur les recherches choisies au départ, demandes reçues quand votre site les mesure, citations dans les IA sur une liste fixe de questions, actions menées avec leur date, et plan du mois suivant. Je le commente pendant l\'appel ou la réunion mensuelle.',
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
  ],
  renvoi:
    'Vous voulez aussi des demandes rapides ? Le suivi Google Ads s\'ajoute au prix affiché, sans remise : [consultant Google Ads](/consultant-google-ads).',
  schema: {
    '@type': 'Service',
    name: 'Accompagnement SEO mensuel',
    serviceType: 'Accompagnement SEO et GEO mensuel',
    areaServed: PROVIDER_AREA,
    offers: [offreMensuelle('Suivi SEO mensuel, site vitrine local', 650), offreMensuelle('Suivi SEO mensuel, site plus grand ou marché plus disputé', 1200)],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

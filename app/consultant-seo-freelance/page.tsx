import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { PROVIDER_AREA } from '@/lib/fiche-commun'
import {
  LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, sectionResultats, derouleLieu, quiRepond, schemaLieu,
} from '@/lib/lieu-commun'

// Pas une page de lieu, mais rangée dans le même gabarit (refonte/textes-lot-2b.md, partie B.12).
// Reçoit la 301 de /blog/consultant-seo-freelance.
// Poste salarié au passé, comme sur /consultant-google-ads (revue du lot 2).

const PATH = '/consultant-seo-freelance'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO freelance : prix, déroulé, à distance',
  'Consultant SEO freelance : audit SEO et GEO et suivi mensuel à prix affichés, sans engagement annuel. Un seul interlocuteur, sur place ou à distance.',
)

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Consultant SEO freelance',
  etiquette: 'Freelance · Rennes, Laval et à distance',
  h1: 'Consultant SEO freelance',
  resume:
    "Consultant SEO freelance, je réalise l'audit SEO et GEO de votre site pour 290 €, puis un suivi à 149 € ou 290 € par mois, sans engagement annuel. Vous parlez à la personne qui fait le travail, du premier appel au compte rendu mensuel. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Basé entre Rennes et Laval (siège à Laval, Mayenne). Sur place sans frais autour de ces deux villes, à distance partout ailleurs.',
  carte: carteLieu('Mes prix'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO freelance ?',
      chapeau: 'Des prix fermes, au projet ou au mois. Pas de taux journalier à multiplier par un nombre de jours inconnu.',
      encart: {
        titre: 'Pourquoi des prix fixes ?',
        paragraphes: [
          'Parce que vous comparez mieux. Un taux journalier ne dit pas combien de jours il faudra. Un prix par offre, avec ce qu\'elle contient, si. Les repères du marché, freelances et agences, sont sur la page des [tarifs](/cout-prestation-seo).',
        ],
      },
    }),
    {
      type: 'section',
      id: 'freelance-ou-agence',
      titre: "Freelance ou agence SEO : qu'est-ce qui change pour vous ?",
      liste: [
        '**Un seul interlocuteur.** La personne qui audite votre site écrit les recommandations, les applique ou les explique à votre équipe, et vous rend compte chaque mois.',
        "**Le temps d'un consultant, pas celui d'une structure.** Vous payez le travail fait sur votre site.",
        "**Un périmètre à votre main.** Un audit seul, un suivi de quelques mois, une formation pour reprendre le SEO en interne : chaque format a son prix, et un suivi s'arrête avec un préavis d'un mois.",
      ],
      suite: [
        "Ce qu'un freelance ne fait pas aussi bien : produire beaucoup de contenus en peu de temps, ou mener une refonte complète. Pour cela, une agence est mieux armée, et je vous le dirai.",
      ],
    },
    {
      type: 'section',
      id: 'ce-que-je-fais',
      titre: 'Ce que je fais, et ce que je ne fais pas',
      groupes: [
        {
          titre: 'Je fais',
          liste: [
            "l'audit SEO et GEO de votre site ;",
            'les recommandations écrites, classées par priorité ;',
            'la fiche Google, les pages de service, le contrôle technique ;',
            'la mesure de vos positions et de vos citations dans les IA ;',
            'la formation de votre équipe.',
          ],
        },
        {
          titre: 'Je ne fais pas',
          liste: [
            'la création ou la refonte de site ;',
            "l'achat de liens ;",
            "la promesse d'une position ou d'un délai ;",
            'les contrats de 12 mois.',
          ],
        },
      ],
    },
    {
      type: 'section',
      id: 'competences',
      titre: 'Mes compétences de consultant SEO freelance',
      chapeau: "Le référencement naturel couvre plusieurs métiers. Voici ceux que j'exerce moi-même, pour les clients de mes missions.",
      liste: [
        "**SEO technique** : exploration, indexation, vitesse, données structurées, avec la Search Console et Google Analytics.",
        '**Stratégie de mots-clés et sémantique** : les recherches de vos clients, relevées dans Semrush, Ahrefs ou Ranxplorer, puis rangées par intention.',
        '**Contenus et maillage interne** : pages de service, articles, liens entre les pages, rédigés ou relus par un ancien journaliste web.',
        '**SEO local** : fiche Google, pages par ville, avis, pour les entreprises qui cherchent des clients près de chez elles.',
        '**GEO** : la visibilité dans les réponses de ChatGPT, Perplexity et Gemini, mesurée avec Balise, l\'outil que j\'ai construit.',
        '**Analyse du netlinking** : les liens qui pointent vers votre site et vers vos concurrents, lus dans la Search Console et dans Ahrefs.',
        '**Google Ads** : des campagnes payantes, quand il faut des demandes plus vite que le référencement naturel.',
      ],
      suite: [
        "Je travaille sur WordPress, Shopify et les sites sur mesure. Comme consultant indépendant, je facture des prix fermes plutôt qu'un TJM : vous savez ce que coûte la mission avant de commencer.",
      ],
    },
    {
      type: 'section',
      id: 'questions-a-poser',
      titre: 'Quelles questions poser à un consultant SEO freelance avant de signer ?',
      chapeau: 'Trois questions suffisent à comparer deux freelances, ou un freelance et une agence. Mes réponses sont sur cette page.',
      liste: [
        "Qu'est-ce qui est fait chaque mois, et par qui ?",
        "Qu'est-ce que je reçois par écrit, et quand ?",
        "Comment j'arrête, et avec quel préavis ?",
      ],
      suite: [
        "Mes réponses : l'audit, la fiche Google, les pages et la mesure, faits par moi ; un compte rendu écrit chaque mois ; un préavis d'un mois pour arrêter le suivi.",
      ],
    },
    { type: 'bandeau', texte: 'Vous voulez voir comment je travaille avant de vous engager ? 30 minutes offertes, sur votre site.' },
    sectionResultats(
      "Avec un freelance, vous savez qui mesure : la personne qui a fait l'audit relève aussi les impressions, les clics, les positions et les citations dans les IA, chaque mois, avec les mêmes indicateurs.",
    ),
    derouleLieu('Déroulé de la mission', {
      diagnostic: {
        texte: "En visio, par téléphone ou dans vos locaux autour de Rennes et de Laval. C'est déjà moi qui regarde votre site : pas de commercial avant le consultant.",
        duree: '30 minutes',
        livrable: '2 ou 3 actions prioritaires',
      },
      audit: {
        texte: "Technique, contenus, recherches de vos clients, fiche Google, réponses des IA. Le prix est ferme, sans nombre de jours à deviner.",
        duree: 'délai annoncé avant de signer',
        livrable: 'rapport écrit et relevé des IA',
      },
      restitution: {
        texte: "Dans vos locaux ou en visio. Vous gardez le plan, et vous choisissez qui l'applique : vous, votre équipe, votre prestataire web ou moi.",
        duree: 'une réunion',
        livrable: "plan d'action classé par effet et par effort",
      },
      suivi: {
        texte: "Sans engagement annuel : un préavis d'un mois suffit pour arrêter. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).",
        duree: 'au mois',
        livrable: 'compte rendu écrit et appel',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web, freelance à temps plein. J'ai géré des campagnes Google Ads, avec un budget réel chaque mois, dans un poste salarié de chargé de web marketing.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'ou',
      titre: 'Sur place ou à distance ?',
      paragraphes: [
        'Sur place sans frais autour de Rennes et de Laval, à distance partout ailleurs, avec un déplacement possible, frais facturés en plus, au réel. Le détail : [où je travaille](/consultant-seo-a-distance).',
      ],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO freelance ?',
      a: "Chez moi, l'audit SEO et GEO coûte 290 € et le suivi mensuel 149 € par mois pour un site vitrine local, 290 € par mois pour un site plus grand ou un marché plus disputé. Le relevé de visibilité coûte 49 €. TVA non applicable, article 293 B du CGI. Ce sont des prix bas, assumés, sans date limite. Ce sont mes prix, pas une moyenne du marché : les repères sont sur la page des tarifs.",
    },
    {
      q: 'Facturez-vous à la journée ou au projet ?',
      a: "Au projet pour le relevé et l'audit, au mois pour le suivi, à la journée pour la seule formation : 490 € la journée pour un groupe jusqu'à 6 personnes. Chaque offre a un prix ferme, affiché sur le site avant le premier appel. Vous savez ce que vous payez avant de commencer, sans nombre de jours à deviner.",
    },
    {
      q: "Y a-t-il une durée minimale d'engagement ?",
      a: 'Non. Le suivi mensuel se résilie avec un préavis d\'un mois, sans pénalité. Le relevé et l\'audit sont payés une fois. Je vous conseille tout de même 3 mois de suivi pour juger des premiers effets, sans vous y obliger, parce que Google met du temps à prendre en compte les changements d\'un site.',
    },
    {
      q: 'Que se passe-t-il si vous êtes absent ou malade ?',
      a: "Vos accès, vos données et vos documents restent chez vous : je travaille dans vos outils et je vous remets des livrables écrits. Le délai de l'audit est annoncé avant de commencer. En suivi, le compte rendu mensuel dit ce qui a été fait et ce qui reste à faire. Si je ne peux pas tenir un délai, je vous préviens avant.",
    },
    {
      q: "Pourquoi un consultant SEO freelance plutôt qu'une agence ?",
      a: 'Avec un freelance, la personne qui audite votre site est celle qui écrit les recommandations et vous rend compte. Rien ne se perd entre un commercial et un chef de projet. Une agence SEO réunit plus de métiers et produit davantage. Elle convient aux gros volumes de contenus ou aux refontes complètes, où un freelance seul ne suffit pas.',
    },
    {
      q: 'Proposez-vous aussi Google Ads ?',
      a: "Oui, sur une page à part : [consultant Google Ads](/consultant-google-ads). La mise en place est offerte si vous prenez au moins 3 mois de suivi, sinon elle coûte 149 €. Le suivi coûte 149 € par mois jusqu'à 1 500 € de budget publicitaire, 249 € par mois de 1 500 à 4 000 €. Le budget publicitaire est en plus, payé directement à Google. TVA non applicable, article 293 B du CGI. Prix bas, assumés, sans date limite.",
    },
  ],
  liens: [
    { href: '/cout-prestation-seo', label: 'Combien coûte une prestation SEO ? Mes prix et ceux du marché' },
    { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence : comment choisir ?' },
    { href: '/consultant-seo-a-distance', label: 'Consultant SEO à distance, partout en France' },
  ],
  schema: schemaLieu('Consultant SEO freelance', [PROVIDER_AREA], true),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { LANCEMENT, PROVIDER_AREA, offreMensuelle, offrePrix } from '@/lib/fiche-commun'
import { S } from '@/lib/reponses/sources'

// Offre liens et presse (refonte 2027). Textes : refonte/textes-netlinking.md.
// Étude et sources : refonte/benchmark-netlinking.md. Option B validée par Aurélien le 02/12/2026 :
// articles sponsorisés possibles, risque expliqué avant toute commande, choix écrit du client,
// frais extérieurs payés directement par le client, sans marge. Aucune promesse de position, d'article ni de citation.
// Absorbe l'ancien article /blog/netlinking-backlinks-pagerank (301 vers cette page).

const PATH = '/netlinking-relations-presse'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Netlinking et relations presse à Rennes et Laval'
const DESCRIPTION =
  'Des liens et des articles de presse qui comptent pour Google et les IA : un plan écrit, puis une campagne au mois, frais extérieurs à part. Rennes et Laval.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

// Sources externes (benchmark-netlinking.md, partie 5, consultées le 02/12/2026)
const MUCK_RACK = 'https://media.muckrack.com/static/reports/2025/MuckRack-GenerativePulse2025-1.pdf'
const AHREFS_MENTIONS = 'https://ahrefs.com/blog/ai-overview-brand-correlation/'
const AHREFS_FR = 'https://ahrefs.com/blog/fr/medias-a-cibler-pour-apparaitre-dans-chatgpt'
const GOOGLE_IA_GUIDE = 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide'
const GOOGLE_LINK_SPAM = 'https://developers.google.com/search/blog/2021/07/link-tagging-and-link-spam-update'

const PLAN_DESCRIPTION =
  'Vos liens comparés à ceux de 3 concurrents, sources citées par les IA sur 10 questions, liste de 30 sources à démarcher, 3 sujets presse rédigés, plan sur 6 mois, document écrit et appel de 30 minutes.'
const CAMPAGNE_DESCRIPTION =
  "Démarches personnalisées auprès de 5 sources par mois, un sujet presse par trimestre envoyé à 15 à 25 journalistes, contrôle de chaque lien, compte rendu mensuel. Frais extérieurs (articles sponsorisés, diffusion de communiqué) payés directement par le client, sans marge."

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Netlinking et relations presse',
  h1: 'Netlinking et relations presse : des liens et des mentions pour Google et les IA',
  resume:
    "Je prépare votre plan liens et presse pour 390 €, une fois, puis je mène la campagne pour 390 € par mois, sans engagement. Les frais extérieurs, comme un article sponsorisé ou la diffusion d'un communiqué, s'ajoutent : vous les payez directement. Des liens pour Google, des mentions dans la presse de Bretagne et de la Mayenne pour les IA.",
  etiquette: 'Référencement · Liens et presse',
  carte: {
    titre: 'Netlinking et relations presse',
    groupes: [
      {
        lignes: [
          { label: 'Plan liens et presse', prix: '390 €', detail: 'une fois, document écrit' },
          { label: 'Campagne liens et presse', prix: '390 €', detail: 'par mois, sans engagement' },
        ],
      },
      {
        titre: 'Frais extérieurs',
        lignes: [{ label: 'Articles sponsorisés, diffusion de communiqué', prix: 'À part', detail: 'payés directement par vous, sans marge' }],
      },
    ],
    releve: false,
  },
  blocs: [
    {
      type: 'section',
      id: 'prix',
      titre: 'Deux offres, deux prix',
      chapeau:
        "Le plan dit où chercher des liens et quoi proposer aux journalistes. La campagne fait le travail, chaque mois. Vous pouvez prendre le plan seul et l'appliquer vous-même.",
      tableau: {
        colonnes: ['', 'Plan liens et presse', 'Campagne liens et presse'],
        lignes: [
          ['Prix', '**390 €, une fois**', '**390 € par mois**'],
          ['Pour qui', 'Vous voulez savoir par où commencer', 'Vous voulez que quelqu\'un fasse les démarches'],
          [
            'Contenu',
            'Vos liens face à 3 concurrents, sources citées par les IA, 30 sources à démarcher, 3 sujets presse, plan sur 6 mois',
            '5 démarches par mois, un sujet presse par trimestre, contrôle des liens, compte rendu mensuel',
          ],
          ['Livrable', 'Document écrit et appel de 30 minutes', 'Compte rendu écrit chaque mois'],
          ['Durée', 'Une fois', "Sans engagement, préavis d'un mois"],
          ['Frais extérieurs', 'Aucun', 'En plus, payés directement par vous, sans marge'],
        ],
      },
      suite: [
        "**Mes honoraires couvrent mon travail. Les frais extérieurs sont en plus et vous les payez directement**, comme le budget publicitaire de Google Ads : achat d'un article sponsorisé, diffusion payante d'un communiqué, adhésion à un annuaire ou à un club payant. Je vous les annonce avant, vous décidez du montant, et je ne prends aucune marge.",
        LANCEMENT,
      ],
      tva: true,
    },
    {
      type: 'section',
      id: 'definition',
      titre: "Qu'est-ce que le netlinking, et pourquoi y ajouter la presse ?",
      paragraphes: [
        "Le netlinking consiste à obtenir des liens vers votre site depuis d'autres sites. Google s'en sert pour juger la confiance qu'il peut accorder à vos pages. Les relations presse consistent à obtenir que des médias parlent de vous. Les deux se rejoignent : un article dans la presse locale vous apporte souvent un lien, et toujours une mention.",
        `Les IA citent surtout des sources qu'elles n'ont pas payées. Sur plus d'un million de liens cités par ChatGPT, Claude, Gemini et Perplexity, environ 94 % viennent de médias non payants, et environ un quart de sources journalistiques ([Muck Rack, décembre 2025](${MUCK_RACK})). Sur 75 000 marques, Ahrefs trouve que les mentions d'une marque sur le web sont le facteur le plus lié à sa présence dans les AI Overviews de Google, devant le nombre de liens ([Ahrefs, mai 2025](${AHREFS_MENTIONS})). En France, Ouest-France est le premier titre régional parmi les médias les plus cités par ChatGPT ([Ahrefs, octobre 2026](${AHREFS_FR})).`,
        `Ce sont des corrélations, mesurées surtout sur de grandes marques. Google prévient aussi que chercher des mentions artificielles sert moins qu'on ne le croit ([Google Search Central](${GOOGLE_IA_GUIDE})). Une mention gagnée augmente vos chances d'être cité. Rien ne le garantit.`,
      ],
    },
    {
      type: 'section',
      id: 'plan',
      titre: 'Le plan liens et presse : 390 €, une fois',
      chapeau: 'Un document écrit, qui classe les démarches par effet attendu.',
      coches: true,
      liste: [
        'Vos liens actuels comparés à ceux de 3 concurrents qui sortent devant vous.',
        'Les sources que ChatGPT, Perplexity et Gemini citent sur 10 questions de vos clients.',
        'Une liste de 30 sources à démarcher : annuaires sérieux, partenaires, clubs et réseaux d\'entreprises, presse locale et spécialisée, podcasts.',
        '3 sujets presse rédigés en angle : ce qui, chez vous, peut intéresser un journaliste.',
        'Un plan sur 6 mois, avec le montant des frais extérieurs s\'il y en a.',
        'Un appel de 30 minutes pour le présenter.',
      ],
      suite: ['Vous appliquez le plan seul, avec votre équipe ou avec moi dans la campagne.'],
      scene: {
        illustration: {
          nom: 'releve-visibilite',
          alt: "Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA.",
        },
        titre: 'Un plan écrit, pas une promesse',
        texte:
          'Je relève vos liens, ceux de vos concurrents et les sources que citent les IA, puis je vous dis quelles portes frapper en premier.',
      },
    },
    {
      type: 'section',
      id: 'campagne',
      titre: 'La campagne liens et presse : 390 € par mois',
      chapeau: "Environ 6 heures de travail par mois, sans engagement, préavis d'un mois.",
      coches: true,
      liste: [
        'Démarches personnalisées auprès de 5 sources par mois : partenaires, annuaires, clubs, sites spécialisés.',
        'Un sujet presse par trimestre : communiqué ou proposition de sujet, envoyé à 15 à 25 journalistes de la presse locale et spécialisée, avec relances.',
        'Les mentions de votre entreprise sans lien, et les liens qui pointent vers une page disparue : je demande le lien ou je le récupère par une redirection.',
        'Si vous le choisissez par écrit, des articles sponsorisés achetés sur des plateformes (voir plus bas).',
        'Contrôle de chaque lien obtenu : en ligne, sur la bonne page, suivi ou signalé.',
        'Compte rendu mensuel : démarches, réponses, liens et mentions obtenus, réponses des IA sur 10 questions.',
      ],
      suite: [
        "Je vous conseille 6 mois : un sujet presse met du temps à aboutir. Vous restez libre d'arrêter avant.",
        '**Aucun résultat garanti** : un journaliste ou un éditeur de site décide seul de publier.',
      ],
    },
    {
      type: 'section',
      id: 'presse',
      titre: 'Les relations presse locales, en Bretagne et en Mayenne',
      paragraphes: [
        "La presse locale parle de ce qui se passe près de chez elle : une embauche, un nouveau service, un savoir-faire rare, un chiffre sur votre métier dans le département. Mon travail consiste à trouver ce sujet chez vous, à l'écrire comme une rédaction l'attend, et à l'envoyer à la bonne personne.",
        "J'ai été journaliste web de 2012 à 2019. Je sais comment une rédaction trie les propositions qu'elle reçoit : un sujet clair, local, daté, avec un interlocuteur joignable.",
      ],
      liste: [
        'Presse quotidienne régionale et hebdomadaires de Bretagne et de la Mayenne.',
        'Presse économique locale et presse spécialisée de votre métier.',
        'Communiqués de presse envoyés un par un à une liste choisie. Une diffusion payante reste possible, à vos frais.',
        "Annuaires professionnels, chambres consulaires, clubs d'entreprises et partenaires locaux.",
      ],
    },
    {
      type: 'section',
      id: 'sponsorises',
      titre: 'Articles sponsorisés : ce que je vous dis avant toute commande',
      paragraphes: [
        "La campagne peut inclure des articles sponsorisés, achetés sur des plateformes qui mettent en relation des annonceurs et des sites. C'est une option, pas un passage obligé.",
        `**Le risque.** Google classe comme spam les liens achetés pour peser sur le classement, sauf s'ils portent l'attribut rel="sponsored" ou rel="nofollow" ([Google Search Central](${S.googleSpam.href})). Google peut aussi agir contre les sites qui obtiennent trop d'articles sponsorisés sans ce signalement ([Google Search Central, 2021](${GOOGLE_LINK_SPAM})). Un lien acheté non signalé peut donc perdre sa valeur, ou exposer votre site.`,
        "**Votre choix, par écrit.** Avant toute commande, je vous explique ce risque. Vous choisissez entre un article signalé (sans effet direct sur le classement Google, utile pour les lecteurs et la mention) et un lien non signalé (plus d'effet possible, avec le risque décrit). Rien n'est acheté sans votre accord écrit, site par site. Je choisis des sites qui ont de vrais lecteurs, sans pouvoir supprimer le risque.",
        "**Le prix.** Vous payez l'article directement à la plateforme ou au site, à son prix, en plus de mes honoraires. Je ne prends aucune marge et aucun budget ne passe par moi.",
      ],
    },
    {
      type: 'section',
      id: 'bon-lien',
      titre: "Qu'est-ce qu'un bon lien pour une PME locale ?",
      chapeau:
        "Pour une PME locale, quelques liens de partenaires, de clubs et de la presse locale pèsent souvent plus qu'une centaine d'annuaires sans lecteurs.",
      groupes: [
        {
          titre: 'Ce que je cherche',
          liste: [
            "Un site qui a de vrais lecteurs, pas seulement un bon score dans un outil.",
            'Un site de votre ville, de votre département ou de votre métier.',
            'Un lien placé dans le texte, sur une page qui parle de vous.',
            "Des ancres variées : surtout votre nom et votre adresse, quelques mots descriptifs, rarement le mot-clé exact.",
          ],
        },
        {
          titre: 'Ce que je refuse',
          liste: [
            'Les packs de liens vendus au volume.',
            'Les réseaux de sites créés pour vendre des liens, et les échanges de liens en masse.',
            'Les liens « réalisé par » dans le pied de page de dizaines de sites.',
            'Les ancres qui répètent toutes le même mot-clé.',
            "Les promesses de parution, de position ou de citation par les IA.",
          ],
        },
      ],
      suite: [
        `Google classe ces pratiques comme spam de liens ([Google Search Central](${S.googleSpam.href})). Pour vérifier vos liens actuels : [la méthode d'audit des liens entrants](/blog/audit-seo).`,
      ],
    },
    {
      type: 'section',
      id: 'agence',
      titre: 'Consultant ou agence de netlinking ?',
      paragraphes: [
        "On entend souvent que le netlinking est une affaire d'agence. Obtenir un lien ou un article, c'est trouver un sujet, l'écrire, contacter la bonne personne et relancer. Un consultant indépendant peut le faire.",
        "Une agence apporte du volume et des fichiers de contacts, utiles à un site national qui vise beaucoup de liens. Pour une PME locale, ce qui compte, c'est que la même personne écrive le sujet, connaisse votre site et mesure le résultat dans la Search Console et dans les IA. Pour aller plus loin : [consultant SEO ou agence, comment choisir ?](/pourquoi-consultant-seo)",
      ],
    },
    { type: 'bandeau', texte: 'Quels liens et quels sujets presse pour votre entreprise ? On en parle 30 minutes.' },
    {
      type: 'section',
      id: 'mesure',
      titre: 'Comment je mesure le travail ?',
      liste: [
        '**Chaque lien obtenu** : adresse, page visée, ancre, suivi ou signalé, toujours en ligne ou non.',
        '**Chaque mention dans la presse**, avec ou sans lien.',
        '**Les réponses des IA** sur les 10 mêmes questions chaque mois, relevées avec Balise, mon outil de mesure.',
        '**Les liens que Google connaît**, dans le rapport « Liens » de la Search Console.',
      ],
      suite: [
        "Je ne promets ni nombre de liens, ni article, ni position, ni citation par les IA. Je vous montre ce qui a été fait et ce qui a bougé.",
      ],
    },
    {
      type: 'qui-repond',
      texte:
        "Vous avez un seul interlocuteur. Aurélien Page, consultant SEO depuis 2020, journaliste web de 2012 à 2019 : la personne qui trouve le sujet est celle qui l'écrit, contacte les sites et les journalistes, puis vous rend compte. Sans commercial ni chef de projet entre nous.",
    },
    // Bloc de preuves masqué tant que rien n'est fourni.
    // À fournir : un premier sujet presse obtenu (pour un client avec son accord écrit, ou pour aurelienpage.fr), avec date et lien.
  ],
  faq: [
    {
      q: 'Combien coûte une campagne de netlinking ?',
      a: "Chez moi, le plan liens et presse coûte 390 €, une fois, et la campagne 390 € par mois, sans engagement. Les frais extérieurs s'ajoutent et vous les payez directement, sans marge de ma part : articles sponsorisés, diffusion payante d'un communiqué. Je vous les annonce avant. TVA non applicable, article 293 B du CGI. Tarifs de lancement : 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: 'Combien de liens obtiendrez-vous par mois ?',
      a: "Je ne promets pas de nombre. Je m'engage sur le travail : 5 démarches personnalisées par mois et un sujet presse par trimestre, envoyé à 15 à 25 journalistes. Un site, un club ou un journaliste décide seul de publier. Pour une PME locale, quelques liens de partenaires, de clubs et de la presse locale pèsent souvent plus qu'une centaine d'annuaires sans lecteurs.",
    },
    {
      q: 'Pouvez-vous garantir un article dans Ouest-France ?',
      a: "Non. Personne ne peut garantir un article, seulement vendre un espace publicitaire, qui n'en est pas un. Je propose des sujets écrits comme une rédaction les attend à la presse quotidienne régionale, aux hebdomadaires et à la presse spécialisée. Journaliste web de 2012 à 2019, je sais comment ces propositions sont triées. La décision de publier reste celle du journaliste.",
    },
    {
      q: 'Faut-il acheter des liens ?',
      a: "Pas forcément. Google classe comme spam les liens achetés pour peser sur le classement quand ils ne portent pas l'attribut rel=\"sponsored\" ou rel=\"nofollow\". La campagne peut inclure des articles sponsorisés achetés sur des plateformes. Avant toute commande, je vous explique ce risque et vous choisissez par écrit. Vous payez l'article directement, sans marge de ma part.",
    },
    {
      q: "Qu'est-ce qu'un lien sponsorisé ?",
      a: "C'est un lien payé, signalé à Google par l'attribut rel=\"sponsored\". Google l'accepte : il le traite comme de la publicité et ne lui donne pas de poids pour le classement. Un article sponsorisé signalé peut quand même vous apporter des lecteurs et une mention de votre entreprise. Un lien payé non signalé, lui, enfreint les règles de Google sur le spam.",
    },
    {
      q: 'Les relations presse aident-elles à être cité par ChatGPT ?',
      a: "Elles augmentent vos chances, sans rien garantir. Sur plus d'un million de liens cités par les IA, Muck Rack trouve environ 94 % de sources non payantes et environ un quart de sources journalistiques (décembre 2025). Ahrefs relève que les mentions d'une marque sur le web sont le facteur le plus lié à sa présence dans les AI Overviews de Google. Ce sont des corrélations, pas des preuves.",
    },
    {
      q: "La campagne est-elle comprise dans l'accompagnement SEO ?",
      a: "Non. Le suivi local à 390 € par mois ne comprend pas de travail sur les liens. Le suivi complet à 790 € par mois comprend des démarches pour obtenir des liens locaux, sans achat de liens. La campagne ajoute un volume fixé de démarches, un sujet presse par trimestre et, si vous le choisissez, des articles sponsorisés. Les prix s'additionnent, sans remise.",
    },
  ],
  liens: [
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode, liens entrants compris' },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT et Perplexity ?' },
    { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence : comment choisir ?' },
  ],
  renvoi:
    "Vous voulez d'abord savoir où en est tout votre site ? L'[audit SEO et GEO à 790 €](/prestations/consultant-seo-geo) comprend l'analyse de vos liens entrants.",
  schema: {
    '@type': 'Service',
    name: 'Netlinking et relations presse',
    serviceType: 'Netlinking et relations presse',
    areaServed: PROVIDER_AREA,
    offers: [
      { ...offrePrix('Plan liens et presse', 390), description: PLAN_DESCRIPTION },
      offreMensuelle('Campagne liens et presse', 390, CAMPAGNE_DESCRIPTION),
    ],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

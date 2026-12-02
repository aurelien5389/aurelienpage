import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { LANCEMENT, PROVIDER_AREA, offreMensuelle, offrePrix } from '@/lib/fiche-commun'
import { S } from '@/lib/reponses/sources'

// Offre netlinking (refonte 2027). Textes : refonte/textes-netlinking.md.
// Réorientation demandée par Aurélien le 02/12/2026 : « vendre ici l'achat de liens et de citations pour les IA
// sur les meilleures plateformes de netlinking en fonction de votre thématique ».
// Prix inchangés (390 € une fois, 390 € par mois). Articles payés directement par le client, sans marge.
// Risque Google expliqué avant toute commande, choix écrit du client. Aucune promesse de position ni de citation.
// Aurélien n'est présenté comme partenaire d'aucune plateforme.
// Absorbe l'ancien article /blog/netlinking-backlinks-pagerank (301 vers cette page).

const PATH = '/netlinking-relations-presse'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Netlinking : achat de liens et de citations pour les IA'
const DESCRIPTION =
  "Achat d'articles sponsorisés et de mentions de marque sur les plateformes de netlinking françaises, choisis selon votre thématique, pour Google et les IA."

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

// Sources externes (benchmark-netlinking.md, partie 5, et relevé des plateformes du 02/12/2026)
const MUCK_RACK = 'https://media.muckrack.com/static/reports/2025/MuckRack-GenerativePulse2025-1.pdf'
const AHREFS_MENTIONS = 'https://ahrefs.com/blog/ai-overview-brand-correlation/'
const AHREFS_FR = 'https://ahrefs.com/blog/fr/medias-a-cibler-pour-apparaitre-dans-chatgpt'
const GOOGLE_IA_GUIDE = 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide'
const GOOGLE_LINK_SPAM = 'https://developers.google.com/search/blog/2021/07/link-tagging-and-link-spam-update'
const LINKAVISTA = 'https://www.linkavista.com/fr'
const COMPARATIF_PRIX = 'https://www.dixmilleheures.fr/comparateur/plateformes-netlinking'

const PLAN_DESCRIPTION =
  'Analyse de votre thématique et des liens de 3 concurrents, sources citées par les IA sur 10 questions, 30 sites sélectionnés sur plusieurs plateformes avec leur prix, pages cibles et ancres, plan sur 6 mois avec budget d\'articles, document écrit et appel de 30 minutes.'
const CAMPAGNE_DESCRIPTION =
  "Chaque mois : sites proposés avec leur prix, commande après accord du client, rédaction ou relecture des articles, choix des ancres, suivi de la publication et de l'indexation, contrôle des liens, réponses des IA sur 10 questions, compte rendu mensuel. Prix des articles payé directement par le client à la plateforme ou au site, sans marge."

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Netlinking : liens et citations pour les IA',
  h1: 'Netlinking : achat de liens et de citations pour les IA, sur les plateformes qui correspondent à votre thématique',
  resume:
    "Je choisis pour vous les articles sponsorisés et les mentions de marque à acheter sur les plateformes de netlinking françaises, selon votre thématique. Le plan coûte 390 €, une fois. La campagne coûte 390 € par mois, sans engagement. Le prix des articles s'ajoute : vous le payez directement à la plateforme ou au site, sans marge de ma part.",
  etiquette: 'Référencement · Netlinking',
  carte: {
    titre: 'Netlinking : liens et citations',
    groupes: [
      {
        lignes: [
          { label: 'Plan liens et citations', prix: '390 €', detail: 'une fois, document écrit' },
          { label: 'Campagne liens et citations', prix: '390 €', detail: 'par mois, sans engagement' },
        ],
      },
      {
        titre: 'Prix des articles',
        lignes: [{ label: 'Articles sponsorisés, mentions', prix: 'À part', detail: 'payés directement par vous, sans marge' }],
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
        'Le plan dit quels sites acheter, sur quelle plateforme et à quel prix. La campagne passe les commandes et les suit, chaque mois. Vous pouvez prendre le plan seul et commander vous-même.',
      tableau: {
        colonnes: ['', 'Plan liens et citations', 'Campagne liens et citations'],
        lignes: [
          ['Prix', '**390 €, une fois**', '**390 € par mois**'],
          ['Pour qui', 'Vous voulez savoir quoi acheter, et où', 'Vous voulez que quelqu\'un choisisse, commande et contrôle'],
          [
            'Contenu',
            'Thématique et concurrents, sources citées par les IA, 30 sites sélectionnés avec leur prix, ancres, plan sur 6 mois',
            'Sites proposés chaque mois, articles rédigés ou relus, suivi de publication et d\'indexation, compte rendu',
          ],
          ['Livrable', 'Document écrit et appel de 30 minutes', 'Compte rendu écrit chaque mois'],
          ['Durée', 'Une fois', "Sans engagement, préavis d'un mois"],
          ['Prix des articles', 'Aucun', 'En plus, payé directement par vous, sans marge'],
        ],
      },
      suite: [
        "**Mes honoraires couvrent mon travail. Le prix des articles est en plus et vous le payez directement** à la plateforme ou au site, comme le budget publicitaire de Google Ads. Je vous montre chaque site et son prix avant la commande. Vous fixez le budget. Je ne prends aucune marge.",
        LANCEMENT,
      ],
      tva: true,
    },
    {
      type: 'section',
      id: 'prix-articles',
      titre: 'Combien coûte un article sponsorisé ?',
      paragraphes: [
        `Chaque site fixe son prix. Sur Linkavista, les prix vont de 1 € à plusieurs centaines d'euros pour les sites les plus suivis ([Linkavista, consulté le 02/12/2026](${LINKAVISTA})). Un comparatif de mai 2026 estime un lien de qualité, sur un site qui a du trafic, entre 150 et 400 €, et un lien sur un média de presse nationale à 1 000 € ou plus ([Dix mille heures, mai 2026](${COMPARATIF_PRIX})).`,
        "Le prix le plus bas n'est pas le bon critère. Un site à 20 € sans lecteurs ne vous apporte rien. Je compare le prix d'un même site d'une plateforme à l'autre, et je vous dis quand un site ne vaut pas son prix.",
      ],
    },
    {
      type: 'section',
      id: 'methode',
      titre: 'Comment je choisis les liens et les citations ?',
      numerotee: true,
      liste: [
        '**Votre thématique et vos concurrents.** Je relève les liens des 3 concurrents qui sortent devant vous, et les sites que citent ChatGPT, Perplexity et Gemini sur 10 questions de vos clients.',
        '**La sélection sur plusieurs plateformes.** Je cherche les sites de votre métier et de votre région dans plusieurs catalogues, pas dans un seul.',
        '**Le tri.** Chaque site passe les critères ci-dessous. Je vous envoie la liste retenue, avec le prix de chaque article.',
        '**La rédaction.** J\'écris l\'article ou je relis celui du site. Je choisis la page de votre site à lier et l\'ancre du lien.',
        '**Le suivi.** Je contrôle la publication, le lien, puis l\'indexation de l\'article par Google.',
        '**Le compte rendu mensuel.** Chaque article, son prix, son lien, son état, et les réponses des IA sur les 10 mêmes questions.',
      ],
      scene: {
        illustration: {
          nom: 'releve-visibilite',
          alt: "Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA.",
        },
        titre: 'Un choix site par site',
        texte:
          'Je relève les sites de votre thématique, ceux de vos concurrents et les sources que citent les IA, puis je vous propose les articles qui valent leur prix.',
      },
    },
    {
      type: 'section',
      id: 'plateformes',
      titre: 'Sur quelles plateformes de netlinking ?',
      chapeau:
        'Des plateformes françaises qui vendent des articles sponsorisés. Je choisis la plateforme selon votre thématique et le site visé, pas l\'inverse.',
      liste: [
        '**Paper.club** : une place de marché qui annonce plus de 120 000 médias, classés par thématique.',
        '**Getfluence** : des médias et des sites, dont des titres de presse ; la plateforme annonce plus de 70 000 médias.',
        '**Linkavista** : achat à l\'unité, prix fixés par chaque éditeur.',
        '**Ereferer** : articles sponsorisés sur des sites partenaires, avec beaucoup de blogs à petit prix.',
        '**RocketLinks** : une plateforme d\'achat d\'articles sponsorisés parmi les plus anciennes en France.',
        '**Semjuice** : un réseau de sites partenaires et des campagnes de liens confiées de bout en bout.',
        '**Soumettre** : une plateforme qui annonce plus de 80 000 médias partenaires, avec des offres de liens, de visibilité dans les IA et de relations presse digitales.',
      ],
      suite: [
        "Les chiffres sont ceux que les plateformes annoncent. Le même site est parfois vendu sur plusieurs d'entre elles, à des prix différents : je compare avant de vous proposer une commande.",
      ],
    },
    {
      type: 'section',
      id: 'criteres',
      titre: 'Quels sites je retiens, et lesquels je refuse ?',
      groupes: [
        {
          titre: 'Ce que je retiens',
          liste: [
            'Un site de votre thématique, qui parle déjà de votre métier.',
            'Un trafic réel, vérifié dans les outils, pas seulement un bon score.',
            'De vrais lecteurs : des commentaires, des partages, des articles qui ne sont pas tous sponsorisés.',
            'Un site que les IA citent déjà sur les questions de vos clients.',
            'Un ancrage local quand il compte pour vous : sites et médias de Bretagne et de la Mayenne.',
          ],
        },
        {
          titre: 'Ce que je refuse',
          liste: [
            'Les packs de liens vendus au volume.',
            'Les réseaux de sites créés pour vendre des liens.',
            'Les sites qui publient surtout des articles sponsorisés, sur tous les sujets.',
            'Les ancres qui répètent toutes le même mot-clé.',
            'Les promesses de position ou de citation par les IA.',
          ],
        },
      ],
      suite: [
        "Pour les ancres : surtout votre nom et votre adresse, quelques mots descriptifs, rarement le mot-clé exact. Pour vérifier vos liens actuels : [la méthode d'audit des liens entrants](/blog/audit-netlinking).",
      ],
    },
    {
      type: 'section',
      id: 'citations-ia',
      titre: 'Des citations pour les IA : pourquoi des mentions de marque ?',
      paragraphes: [
        `Les IA s'appuient sur ce que d'autres sites disent de vous. Sur 75 000 marques, Ahrefs trouve que les mentions d'une marque sur le web sont le facteur le plus lié à sa présence dans les AI Overviews de Google, devant le nombre de liens ([Ahrefs, mai 2025](${AHREFS_MENTIONS})). Sur plus d'un million de liens cités par ChatGPT, Claude, Gemini et Perplexity, environ un quart viennent de sources journalistiques ([Muck Rack, décembre 2025](${MUCK_RACK})). En France, Ouest-France arrive au 15e rang des médias les plus cités par ChatGPT, devant les autres titres régionaux du classement ([Ahrefs, octobre 2026](${AHREFS_FR})).`,
        "Je vise donc des articles et des mentions de votre marque sur les sites que les IA reprennent : médias, sites thématiques, sites de votre région. L'article présente votre entreprise, votre métier et votre ville en phrases claires, faciles à reprendre.",
        `Les limites, écrites : ce sont des corrélations, mesurées surtout sur de grandes marques. Muck Rack trouve aussi qu'environ 94 % des liens cités viennent de médias non payants. Google prévient que chercher des mentions artificielles sert moins qu'on ne le croit ([Google Search Central](${GOOGLE_IA_GUIDE})). Un article acheté augmente vos chances d'être cité. Rien ne le garantit.`,
      ],
    },
    { type: 'bandeau', texte: 'Quels sites pour votre thématique, et à quel prix ? On en parle 30 minutes.' },
    {
      type: 'section',
      id: 'campagne',
      titre: 'La campagne liens et citations : 390 € par mois',
      chapeau: "Environ 6 heures de travail par mois, sans engagement, préavis d'un mois.",
      coches: true,
      liste: [
        'Une liste de sites proposée chaque mois, avec le prix de chaque article.',
        'Jusqu\'à 5 articles ou mentions préparés par mois : choix du site, rédaction ou relecture, page cible et ancre.',
        'Commande seulement après votre accord écrit, site par site.',
        'Suivi de la publication, contrôle du lien et de l\'indexation par Google.',
        'Les réponses des IA sur 10 questions, relevées chaque mois avec Balise, mon outil de mesure.',
        'Compte rendu mensuel : articles, prix payés, liens, état, réponses des IA.',
      ],
      suite: [
        "Je vous conseille 6 mois pour juger. Vous restez libre d'arrêter avant.",
        '**Aucun résultat garanti** : je ne promets ni position, ni trafic, ni citation par une IA.',
      ],
    },
    {
      type: 'section',
      id: 'plan',
      titre: 'Le plan liens et citations : 390 €, une fois',
      chapeau: 'Un document écrit, que vous pouvez appliquer seul.',
      coches: true,
      liste: [
        'Votre thématique et les liens de 3 concurrents qui sortent devant vous.',
        'Les sources que ChatGPT, Perplexity et Gemini citent sur 10 questions de vos clients.',
        '30 sites sélectionnés sur plusieurs plateformes, avec leur prix et la plateforme la moins chère pour chacun.',
        'Les pages de votre site à pousser et les ancres à utiliser.',
        'Un plan sur 6 mois, avec le budget d\'articles à prévoir.',
        'Un appel de 30 minutes pour le présenter.',
      ],
    },
    {
      type: 'section',
      id: 'risque',
      titre: 'Le risque, expliqué avant toute commande',
      paragraphes: [
        `Google peut considérer les liens achetés non signalés comme contraires à ses règles. Il demande qu'un lien payé porte l'attribut rel="sponsored" ou rel="nofollow" ([Google Search Central](${S.googleSpam.href})), et peut agir contre les sites qui obtiennent trop d'articles sponsorisés sans ce signalement ([Google Search Central, 2021](${GOOGLE_LINK_SPAM})).`,
        "Je vous l'explique avant toute commande. Vous choisissez par écrit entre un article signalé (utile pour la mention et les lecteurs, sans effet direct sur le classement Google) et un lien non signalé (plus d'effet possible, avec ce risque). Je choisis des sites qui ont de vrais lecteurs, sans pouvoir supprimer le risque.",
      ],
    },
    {
      type: 'section',
      id: 'presse',
      titre: 'En complément : les relations presse locales',
      paragraphes: [
        "Un article gagné dans la presse locale ne s'achète pas, mais il compte pour les IA. Si votre actualité s'y prête (une embauche, un nouveau service, un chiffre sur votre métier), je l'écris comme une rédaction l'attend et je l'envoie à la presse de Bretagne et de la Mayenne. J'ai été journaliste web de 2012 à 2019. La décision de publier reste celle du journaliste.",
      ],
    },
    {
      type: 'section',
      id: 'agence',
      titre: 'Consultant ou agence de netlinking ?',
      paragraphes: [
        "Une agence apporte du volume, utile à un site national qui vise beaucoup de liens. Les plateformes, elles, sont ouvertes à tous : un consultant y achète les mêmes articles. Pour une PME, ce qui compte, c'est que la même personne choisisse les sites, écrive l'article, connaisse votre site et mesure le résultat dans la Search Console et dans les IA. Pour aller plus loin : [consultant SEO ou agence, comment choisir ?](/pourquoi-consultant-seo)",
      ],
    },
    {
      type: 'qui-repond',
      texte:
        "Vous avez un seul interlocuteur. Aurélien Page, consultant SEO depuis 2020, journaliste web de 2012 à 2019 : la personne qui choisit les sites est celle qui écrit les articles, passe les commandes avec votre accord, puis vous rend compte. Sans commercial ni chef de projet entre nous.",
    },
    // Bloc de preuves masqué tant que rien n'est fourni.
    // À fournir : un premier article publié (pour aurelienpage.fr ou pour un client avec son accord écrit), avec date et lien.
  ],
  faq: [
    {
      q: 'Combien coûte un lien ?',
      a: "Chaque site fixe son prix. Sur Linkavista, de 1 € à plusieurs centaines d'euros pour les sites les plus suivis. Un comparatif de mai 2026 estime un lien de qualité entre 150 et 400 €, et un média de presse nationale à 1 000 € ou plus. Vous payez l'article directement, sans marge de ma part. Mon travail coûte 390 € pour le plan, une fois, et 390 € par mois pour la campagne, sans engagement. TVA non applicable, article 293 B du CGI. Tarifs de lancement : 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: 'Sur quelles plateformes achetez-vous les articles ?',
      a: "Sur des plateformes françaises d'articles sponsorisés, par exemple Paper.club, Getfluence, Linkavista, Ereferer, RocketLinks, Semjuice ou Soumettre. Je choisis selon votre thématique et le site visé, et je compare le prix d'un même site d'une plateforme à l'autre. Vous payez la plateforme ou le site directement.",
    },
    {
      q: 'Combien de liens faut-il par mois ?',
      a: "Il n'y a pas de nombre universel. Cela dépend de votre thématique, de vos concurrents et de votre budget. La campagne prépare jusqu'à 5 articles ou mentions par mois. Pour une PME locale, quelques articles sur des sites de son métier et de sa région pèsent souvent plus que des dizaines de liens sans lecteurs.",
    },
    {
      q: "Est-ce risqué d'acheter des liens ?",
      a: "Oui, il y a un risque. Google peut considérer les liens achetés non signalés par rel=\"sponsored\" ou rel=\"nofollow\" comme contraires à ses règles. Je vous l'explique avant toute commande. Vous choisissez par écrit entre un article signalé et un lien non signalé. Rien n'est acheté sans votre accord, site par site.",
    },
    {
      q: 'Les IA lisent-elles ces articles ?',
      a: "Elles lisent le web, y compris les articles sponsorisés, mais elles citent surtout des médias non payants : environ 94 % des liens cités selon Muck Rack (décembre 2025). Ahrefs relève que les mentions d'une marque sur le web sont le facteur le plus lié à sa présence dans les AI Overviews. Je vise donc des sites que les IA citent déjà. Ce sont des corrélations : rien ne garantit qu'une IA vous cite.",
    },
    {
      q: 'Quelle différence avec une agence de netlinking ?',
      a: "Les plateformes sont ouvertes à tous : une agence et un consultant y achètent les mêmes articles. Une agence apporte du volume. Chez moi, la même personne choisit les sites, écrit les articles et mesure le résultat. Le prix des articles est séparé de mes honoraires, sans marge, et vous voyez chaque prix.",
    },
    {
      q: "La campagne est-elle comprise dans l'accompagnement SEO ?",
      a: "Non. Le suivi local à 390 € par mois ne comprend pas de travail sur les liens. Le suivi complet à 790 € par mois comprend des démarches pour obtenir des liens locaux, sans achat de liens. La campagne ajoute l'achat d'articles et de mentions. Les prix s'additionnent, sans remise.",
    },
  ],
  liens: [
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode, liens entrants compris' },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence : comment choisir ?' },
  ],
  renvoi:
    "Vous voulez d'abord savoir où en est tout votre site ? L'[audit SEO et GEO à 790 €](/prestations/consultant-seo-geo) comprend l'analyse de vos liens entrants.",
  schema: {
    '@type': 'Service',
    name: 'Netlinking : achat de liens et de citations pour les IA',
    serviceType: 'Netlinking',
    description: DESCRIPTION,
    areaServed: PROVIDER_AREA,
    offers: [
      { ...offrePrix('Plan liens et citations', 390), description: PLAN_DESCRIPTION },
      offreMensuelle('Campagne liens et citations', 390, CAMPAGNE_DESCRIPTION),
    ],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

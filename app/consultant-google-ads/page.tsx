import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC, offrePrix, offreMensuelle } from '@/lib/fiche-commun'

// Seule page publicité (301 depuis /prestations/traffic-manager-sea). Textes : refonte/textes-lot-1.md, partie 5.
// Règles : aucune promesse de résultat, budget publicitaire distinct des honoraires, Google Ads seulement
// (aucun bloc Facebook, Instagram ou LinkedIn tant qu'aucun budget géré n'est confirmé).

const PATH = '/consultant-google-ads'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Consultant Google Ads à Rennes et Laval (Mayenne)'
const DESCRIPTION =
  'Google Ads : mise en place offerte avec 3 mois de suivi, sinon 149 €. Suivi dès 149 € par mois, budget payé à Google. PME de Rennes et de la Mayenne.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const SRC_ADS_SEARCH_CONSOLE = 'https://support.google.com/google-ads/answer/3097241?hl=en'

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Consultant Google Ads',
  etiquette: 'Publicité Google · Rennes et Laval (Mayenne)',
  accroche: '« Je veux des demandes dès le mois prochain, sans attendre le référencement. »',
  h1: 'Consultant Google Ads pour les PME de Rennes et de Laval (Mayenne)',
  resume:
    "Consultant Google Ads freelance à Rennes et à Laval, je crée et je gère les campagnes des PME d'Ille-et-Vilaine et de Mayenne. La mise en place est offerte avec au moins 3 mois de suivi, sinon elle coûte 149 €. Le suivi coûte 149 € par mois, jusqu'à 1 500 € de budget publicitaire mensuel. Ce budget est à part : vous le payez directement à Google, sur votre propre compte. Sans durée minimale, préavis d'un mois.",
  sousBouton: 'Vous avez déjà un compte ? Nous l\'ouvrons ensemble pendant les 30 minutes.',
  secondaire: { href: '/contact?besoin=google-ads#ecrire', label: 'Écrire en deux lignes' },
  carte: {
    titre: 'Consultant Google Ads',
    groupes: [
      {
        titre: 'Mes honoraires',
        tva: true,
        lignes: [
          { label: 'Mise en place', prix: 'offerte', detail: 'avec au moins 3 mois de suivi, sinon 149 € une fois' },
          { label: 'Suivi', prix: '149 € par mois', detail: "budget publicitaire jusqu'à 1 500 € par mois" },
          { label: 'Suivi, compte plus gros', prix: '249 € par mois', detail: 'budget publicitaire de 1 500 à 4 000 € par mois' },
        ],
      },
      {
        titre: 'Votre budget Google',
        lignes: [{ label: 'Budget publicitaire', prix: 'À part', detail: 'payé directement à Google, sur votre propre compte' }],
      },
    ],
    releve: false,
  },
  blocs: [
    {
      type: 'section',
      id: 'prix',
      titre: 'Combien coûte un consultant Google Ads ?',
      chapeau:
        '**Le budget publicitaire n\'est pas compris dans mes honoraires. Vous le payez directement à Google, sur votre propre compte, qui reste à vous.**',
      tableau: {
        colonnes: ['', 'Prix', "Ce que c'est"],
        lignes: [
          ['Mise en place', '**Offerte** avec au moins 3 mois de suivi, sinon **149 €**, une fois', 'Je crée votre compte ou je reprends celui que vous avez. Vous recevez un document écrit (détail ci-dessous).'],
          ['Suivi', '**149 € par mois**', "Un compte, budget publicitaire jusqu'à 1 500 € par mois."],
          ['Suivi, compte plus gros', '**249 € par mois**', 'Même contenu, budget publicitaire de 1 500 à 4 000 € par mois. Au-delà, je vous oriente vers une équipe dimensionnée pour ce budget.'],
        ],
      },
      coches: true,
      liste: [
        "Sans durée minimale. Préavis d'un mois pour arrêter.",
        'Honoraires fixes, jamais un pourcentage du budget.',
        'Le compte Google Ads, le compte Google Analytics et le tableau de bord sont à votre nom. J\'y ai un accès de gestionnaire, retiré quand nous arrêtons.',
        'Je ne promets ni nombre de contacts ni coût par contact : je ne connais pas encore votre marché.',
      ],
      // À confirmer : paiement de la mise en place (à la commande, ou moitié à la commande et moitié à la mise en ligne).
      tva: true,
    },
    {
      type: 'section',
      id: 'mise-en-place',
      titre: 'Que contient la mise en place ?',
      chapeau: 'Un travail de départ complet, et un document qui reste à vous, même si vous ne prenez pas le suivi.',
      numerotee: true,
      liste: [
        '**Structure du compte** : une à trois campagnes sur le réseau de recherche, des groupes d\'annonces par service, une zone réglée sur votre zone de clientèle.',
        '**Mots-clés** : la liste retenue, la liste des mots-clés exclus, et pourquoi.',
        "**Annonces** : textes rédigés et éléments complémentaires (liens annexes, accroches, numéro d'appel, adresse si vous avez une fiche Google).",
        '**Suivi des conversions vérifié avant la diffusion** : formulaire envoyé, clic sur le téléphone, prise de rendez-vous si elle existe. Dans Google Analytics 4, avec ou sans Google Tag Manager selon votre site. Je contrôle aussi le bandeau de consentement aux cookies.',
        '**Tableau de bord Looker Studio** branché sur Google Ads et Google Analytics 4.',
        '**Document remis** : les choix faits, les réglages, le budget conseillé, ce que je surveille le premier mois.',
      ],
      // À confirmer : délai de mise en ligne (10 jours ouvrés après réception des accès), non affiché en attendant.
      suite: [
        '**Hors périmètre** : création ou refonte de pages de destination (je donne des recommandations), visuels, vidéo, plateformes autres que Google Ads.',
      ],
    },
    {
      type: 'section',
      id: 'suivi',
      titre: 'Que contient le suivi mensuel ?',
      coches: true,
      liste: [
        '**Un compte** Google Ads.',
        '**Optimisations chaque semaine** : recherches réelles qui ont déclenché vos annonces, mots-clés à exclure, enchères, annonces à tester.',
        '**Tableau de bord Looker Studio** consultable à tout moment, compris dans le prix.',
        '**Rapport mensuel et appel de 30 minutes** : ce qui a été dépensé, ce qui a été obtenu en demandes mesurées, ce qui change le mois suivant.',
      ],
      suite: [
        "**Tarif du suivi** : 149 € par mois jusqu'à 1 500 € de budget publicitaire mensuel ; 249 € par mois de 1 500 à 4 000 €. Le tarif ne dépend jamais de ce que vous dépensez au-delà.",
      ],
      tva: true,
      scene: {
        illustration: {
          nom: 'google-ads',
          alt: "Dessin : Aurélien Page et un menuisier, assis à l'établi de son atelier, regardent ensemble un tableau de bord sur un ordinateur portable.",
        },
        titre: 'Le tableau de bord, regardé ensemble',
        texte:
          'Chaque mois, nous ouvrons votre tableau de bord : ce qui a été dépensé, les demandes mesurées, ce qui change ensuite. Le compte reste à votre nom.',
        lien: { href: '#mesure', label: 'Comment je mesure les demandes ?' },
      },
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: "Pour qui, et pour qui ce n'est pas ?",
      groupes: [
        {
          titre: 'Pour vous si',
          liste: [
            'vous êtes une PME, un artisan ou un cabinet de Rennes, de Laval ou des environs, et vos clients cherchent votre service sur Google ;',
            'vous avez besoin de demandes dans les prochaines semaines, sans attendre le référencement ;',
            'vous payez déjà des clics sans savoir ce qu\'ils vous rapportent.',
          ],
        },
        {
          titre: 'Pas pour vous si',
          liste: [
            'votre budget publicitaire est sous 500 € par mois : à ce niveau, mes 149 € d\'honoraires équivalent à 30 % de votre budget publicitaire. Je vous le dis au diagnostic, et je vous oriente peut-être vers le référencement ou le relevé de visibilité ;',
            "vous vendez surtout en ligne un large catalogue de produits : ce n'est pas l'offre que je propose ;",
            'vous attendez un résultat garanti : personne ne peut le promettre honnêtement avant d\'avoir vu votre marché.',
          ],
        },
      ],
    },
    {
      type: 'section',
      id: 'budget',
      titre: 'Quel budget publicitaire prévoir ?',
      paragraphes: [
        `Google n'impose pas de minimum : vous fixez un budget quotidien moyen par campagne ([Aide Google Ads](${SRC.googleAdsBudget.href})). Une campagne peut dépenser jusqu'à deux fois ce budget un jour donné, dans la limite de 30,4 fois ce budget sur un mois (même source).`,
        'Je conseille au moins 500 € par mois pour une activité locale. En dessous, il y a souvent trop peu de clics pour savoir ce qui marche.',
        'Ce budget s\'ajoute à mes honoraires. Il est payé à Google, pas à moi.',
        'Le détail : [Quel budget minimum pour une campagne Google Ads ?](/reponses/budget-minimum-google-ads)',
      ],
    },
    {
      type: 'section',
      id: 'mesure',
      titre: 'Comment je mesure les demandes ?',
      paragraphes: [
        "Avant la première diffusion, je vérifie que Google Ads compte les bonnes actions : un formulaire envoyé, un clic sur votre numéro, un rendez-vous pris. Un clic sur une annonce n'est pas une demande. Je contrôle aussi que votre bandeau de cookies est respecté : sans l'accord du visiteur, rien n'est mesuré. Les décisions du mois se prennent sur ces demandes mesurées.",
      ],
    },
    { type: 'bandeau', texte: 'Vous avez déjà un compte Google Ads ? On l\'ouvre ensemble en 30 minutes.' },
    {
      type: 'section',
      id: 'referencement',
      titre: 'Google Ads et référencement ensemble ?',
      paragraphes: [
        'Les deux suivis s\'additionnent au prix affiché, sans remise : par exemple 149 € (suivi SEO d\'un site vitrine local) et 149 € (Google Ads), soit 298 € par mois ; ou 290 € (suivi SEO complet) et 149 €, soit 439 € par mois.',
        `Ce que vous y gagnez, c'est le travail commun. Je compare chaque mois les recherches où vous sortez déjà en naturel et celles où vous payez des clics ; Google Ads le permet quand la Search Console est reliée au compte ([Aide Google Ads](${SRC_ADS_SEARCH_CONSOLE})). Une page de service reprise pour le référencement sert aussi de page d'arrivée à vos annonces. Et vous avez un seul rapport.`,
        "Voir l'[accompagnement SEO mensuel](/accompagnement-seo).",
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant Google Ads ou agence ?',
      paragraphes: [
        'Une agence Google Ads réunit souvent plusieurs personnes et plusieurs plateformes. Avec un freelance Google Ads comme moi, la personne qui règle votre compte est celle qui vous appelle chaque mois. Mes prix sont affichés, sans durée minimale, et le compte reste à votre nom. Pour plusieurs comptes ou un gros catalogue en ligne, une agence répondra mieux.',
      ],
    },
    {
      type: 'section',
      id: 'parcours',
      titre: 'Quelle expérience de Google Ads ?',
      paragraphes: [
        "J'ai géré des campagnes Google Ads, avec un budget réel chaque mois, dans un poste salarié de chargé de web marketing. Je suis formé au media buying (Ades Bootcamp). Je travaille aussi le référencement depuis 2020 : je sais quelles recherches valent un clic payé et lesquelles se gagnent en naturel.",
        // À fournir : premier cas client en publicité, avec accord écrit de publication.
        '[Mon parcours](/a-propos) · Profil vérifié sur [Pick an Agency](https://www.pickanagency.com/agencies/aurelien-page-consultant-seo-et-google-ads?ref=pa-863c45c9f67c9ec72fadd2a69b9d3441)',
      ],
    },
    {
      "type": "section",
      "id": "leviers-campagnes-google-ads",
      "titre": "Quels types de campagnes Google Ads pour une PME ?",
      "paragraphes": [
        "Google Ads regroupe plusieurs leviers d'acquisition. Un consultant Google Ads choisit les campagnes selon votre activité, vos clients et votre budget, plutôt que d'activer tout ce que la plateforme propose."
      ],
      "liste": [
        "**Campagnes Search** : vos annonces apparaissent sur les mots-clés que tapent vos clients. C'est le levier le plus direct pour générer des leads et des demandes de devis.",
        "**Campagnes Shopping** : vos produits, avec photo et prix, pour un site e-commerce.",
        "**Performance Max** : une campagne automatisée sur tous les espaces de Google, utile quand le suivi des conversions est déjà fiable.",
        "**Campagnes locales** : un ciblage par zone, autour de Rennes, de Laval ou de vos communes d'intervention."
      ],
      "suite": [
        "Pour la plupart des PME que j'accompagne, une campagne Search bien construite suffit au départ. Les autres campagnes viennent ensuite, quand les données montrent ce qui fonctionne."
      ]
    },
    {
      "type": "section",
      "id": "tracking-conversions-performance",
      "titre": "Tracking et suivi des conversions : la base de la performance",
      "paragraphes": [
        "Sans tracking, la gestion d'un compte Google Ads se fait à l'aveugle. Avant de lancer les annonces, je mets en place le suivi des conversions : formulaires envoyés, appels, clics sur l'adresse e-mail. Chaque optimisation s'appuie ensuite sur ces données, et non sur le nombre de clics.",
        "Ce suivi sert aussi votre stratégie SEA dans la durée : il montre quels mots-clés, quelles annonces et quelles zones de ciblage apportent des clients, et lesquels coûtent sans rapporter."
      ]
    },
    {
      "type": "section",
      "id": "audit-compte-google-ads",
      "titre": "Un audit de votre compte Google Ads existant",
      "paragraphes": [
        "Vous avez déjà des campagnes ? Je commence par un audit du compte : structure des campagnes, mots-clés, annonces, ciblage, suivi des conversions. En tant que consultant freelance, je vous dis franchement ce qui peut rester, ce qui doit changer, et si la publicité est rentable pour votre activité."
      ]
    },
    {
      "type": "section",
      "id": "consultant-google-ads-freelance",
      "titre": "Pourquoi un consultant Google Ads freelance ?",
      "paragraphes": [
        "Un consultant Google Ads freelance gère vos campagnes lui-même, de la stratégie à l'optimisation des annonces. Vous parlez à l'expert qui règle les enchères, choisit les mots-clés et lit les conversions. Une agence SEA répartit ce travail entre plusieurs personnes et facture en conséquence.",
        "Pour une PME, les leviers les plus rentables sont souvent simples : une campagne Search sur les mots-clés à forte intention, un ciblage géographique précis, un tracking fiable des leads. La gestion de campagne consiste ensuite à couper ce qui coûte sans rapporter et à renforcer ce qui apporte des clients."
      ]
    },
  ],
  faq: [
    {
      "q": "Faut-il un consultant Google Ads certifié Google Partner ?",
      "a": "Le badge Google Partner est attribué aux agences et aux comptes qui remplissent des critères de dépenses et de certification. Il ne dit rien de vos résultats. Regardez plutôt comment le consultant mesure les conversions et ce qu'il vous montre chaque mois."
    },
    {
      "q": "Quelle différence entre SEA et Google Ads ?",
      "a": "Le SEA (Search Engine Advertising) désigne la publicité sur les moteurs de recherche. Google Ads est la plateforme publicitaire de Google, la plus utilisée en France pour le SEA. Un consultant SEA gère vos campagnes Google Ads, et parfois Microsoft Advertising."
    },
    {
      "q": "Un consultant Google Ads freelance ou une agence ?",
      "a": "Un consultant freelance gère lui-même vos campagnes, du réglage des annonces au suivi des conversions, avec des honoraires plus bas. Une agence apporte plus de volume, utile pour de très gros comptes ou plusieurs pays."
    },
    {
      q: 'Combien coûte un consultant Google Ads ?',
      a: "Chez moi, la mise en place d'un compte Google Ads est offerte si vous prenez au moins 3 mois de suivi ; sinon, elle coûte 149 €, une fois. Dans les deux cas, un document écrit vous est remis. Le suivi coûte ensuite 149 € par mois jusqu'à 1 500 € de budget publicitaire mensuel, ou 249 € par mois de 1 500 à 4 000 €. Le budget publicitaire s'ajoute et se paie directement à Google. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: 'Le budget publicitaire est-il compris dans vos honoraires ?',
      a: 'Non. Le budget publicitaire est payé directement à Google par votre entreprise, sur votre propre compte Google Ads. Mes honoraires sont à part : mise en place offerte avec au moins 3 mois de suivi (sinon 149 €), puis 149 € ou 249 € par mois selon le budget. Je ne prends aucun pourcentage sur vos dépenses publicitaires, et je ne fais jamais transiter votre budget par moi.',
    },
    {
      q: 'Pourquoi la mise en place est-elle payante sans suivi ?',
      a: 'Parce que le travail de départ est le plus lourd : structure du compte, mots-clés et exclusions, annonces, suivi des conversions vérifié avant la diffusion, tableau de bord. Avec au moins 3 mois de suivi, ce travail est offert. Sans ces 3 mois, les 149 € le rémunèrent, et le suivi reste sans durée minimale. Le document remis détaille tous les choix et reste à vous, même si vous arrêtez après la mise en place.',
    },
    {
      q: 'Pourquoi un forfait et pas un pourcentage du budget ?',
      a: 'Un pourcentage pousse à dépenser plus : plus votre budget monte, plus le prestataire gagne. Mon forfait est fixe : 149 € par mois pour un budget publicitaire jusqu\'à 1 500 €, 249 € de 1 500 à 4 000 €. Si une campagne doit baisser son budget parce qu\'elle ne rapporte pas assez de demandes, je vous le dis sans y perdre.',
    },
    {
      q: 'Quel budget Google Ads prévoir pour une PME ?',
      a: "Google n'impose aucun minimum : vous fixez un budget quotidien moyen par campagne. Pour une activité locale, je conseille au moins 500 € par mois de budget publicitaire, payé directement à Google. En dessous, les clics sont souvent trop peu nombreux pour savoir ce qui marche, et les honoraires pèsent trop lourd par rapport à la dépense.",
    },
    {
      q: "Que se passe-t-il si j'arrête ?",
      a: "Vous arrêtez le suivi avec un préavis d'un mois. La mise en place est offerte si vous gardez le suivi au moins 3 mois : si vous arrêtez avant 3 mois, elle vous est facturée 149 €, une fois. Le compte Google Ads, le compte Google Analytics et le tableau de bord Looker Studio sont à votre nom : ils restent à vous, avec tout leur historique. Je retire mon accès de gestionnaire, et vous gardez le document de mise en place.",
    },
    {
      q: 'Quelle expérience avez-vous de Google Ads ?',
      a: "J'ai géré des campagnes Google Ads, avec un budget réel chaque mois, dans un poste salarié de chargé de web marketing. Je suis formé au media buying (Ades Bootcamp). Je travaille aussi le référencement naturel depuis 2020. Je n'affiche pas encore de cas client en publicité : le premier sera publié avec l'accord écrit du client. Le diagnostic offert permet de juger sur votre propre compte.",
    },
    {
      q: 'Faut-il choisir entre Google Ads et le référencement ?',
      a: 'Non. Google Ads apporte des visites dès la mise en ligne des annonces ; le référencement naturel construit une visibilité qui ne se paie pas au clic, mais prend des mois. Je regarde les deux pour éviter de payer des clics sur des recherches où vous sortez déjà bien. Les deux suivis s\'additionnent au prix affiché, sans remise.',
    },
  ],
  liens: [
    { href: '/reponses/budget-minimum-google-ads', label: 'Quel budget minimum pour une campagne Google Ads ?' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : dès 149 € par mois' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  renvoi:
    'Vous dirigez un organisme de formation ? Les mêmes prix, appliqués à vos formations et à vos règles de communication : [Google Ads et référencement pour les organismes de formation](/organismes-de-formation).',
  listeFinale: [
    'Où en est votre compte, ou ce qu\'il faudrait pour le créer',
    'Le budget que je vous conseille, et si Google Ads vous convient',
    'Ce que coûteraient la mise en place et le suivi',
  ],
  schema: {
    '@type': 'Service',
    name: 'Consultant Google Ads',
    serviceType: 'Mise en place et suivi de campagnes Google Ads',
    areaServed: [
      { '@type': 'City', name: 'Rennes' },
      { '@type': 'City', name: 'Laval' },
      { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
      { '@type': 'AdministrativeArea', name: 'Mayenne' },
    ],
    offers: [
      offrePrix('Mise en place Google Ads sans 3 mois de suivi (offerte avec au moins 3 mois de suivi)', 149),
      offreMensuelle("Suivi Google Ads, budget publicitaire jusqu'à 1 500 € par mois", 149),
      offreMensuelle('Suivi Google Ads, budget publicitaire de 1 500 à 4 000 € par mois', 249),
    ],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

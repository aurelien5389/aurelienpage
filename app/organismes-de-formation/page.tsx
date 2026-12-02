import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LANCEMENT,
  PROVIDER_AREA,
  offrePrix,
  offreMensuelle,
  SUIVI_LOCAL_DESCRIPTION,
  SUIVI_COMPLET_DESCRIPTION,
} from '@/lib/fiche-commun'

// Offre pour les organismes de formation (décision d'Aurélien du 02/12/2026 au soir : publiée, indexée, liée).
// Textes : refonte/textes-organismes-formation.md. Nom « Session Complète » autorisé sur cette page seulement.
// Règles : jamais « agence » pour Aurélien, employeur jamais nommé, aucune promesse d'inscrits,
// budget Google Ads distinct des honoraires, formulation prudente sur Google Ads et le démarchage.

const PATH = '/organismes-de-formation'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Organisme de formation : SEO, GEO et Google Ads'
const DESCRIPTION =
  'SEO, GEO et Google Ads pour organismes de formation : vos formations trouvées sur Google et par les IA. Prix affichés, sans engagement, diagnostic offert.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

// Sources officielles, consultées le 02/12/2026
const SRC_L6323_8_1 = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047666673'
const SRC_L6352_12 = 'https://code.travail.gouv.fr/code-du-travail/l6352-12'
const SRC_L6352_13 = 'https://code.travail.gouv.fr/code-du-travail/l6352-13'
const SRC_CGU_MCF =
  "https://of.moncompteformation.gouv.fr/espace-public/sites/of/files/2026-10/Conditions-generales-d'utilisation_V16.pdf"
const SRC_REFERENTIEL = 'https://www.francecompetences.fr/app/uploads/2021/03/guide-lecture-referentiel-qualite.pdf'
const SRC_QUALIOPI = 'https://pays-de-la-loire.dreets.gouv.fr/sites/pays-de-la-loire.dreets.gouv.fr/IMG/pdf/qualiopi.pdf'
const SRC_RAPPORT_AN = 'https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L16B0278.html'
const SRC_TVA_EXONERATION = 'https://entreprendre.service-public.gouv.fr/vosdroits/F32231'
const SRC_L6316_1 = 'https://code.travail.gouv.fr/code-du-travail/l6316-1'

const BUDGET_A_PART =
  '**Le budget publicitaire n\'est pas compris dans mes honoraires. Vous le payez directement à Google, sur votre propre compte.**'

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Organismes de formation',
  etiquette: 'Session Complète, mon offre pour les organismes de formation',
  h1: 'SEO, GEO et Google Ads pour les organismes de formation',
  resume:
    "Quand une entreprise ou un salarié cherche votre formation, sur Google ou auprès d'une IA, votre organisme doit sortir. Je vous dis pourquoi il n'y est pas, pour un prix connu d'avance. Puis je travaille vos formations une par une, en référencement ou en Google Ads selon ce qui rapporte le plus vite.",
  presence:
    "Plus de 5 ans en organisme de formation, au web marketing. Tous les prix affichés, sans « à partir de », suivi sans engagement. Un seul interlocuteur, qui fait lui-même le travail. Partout en France en visio, sur place autour de Laval et Rennes.",
  carte: {
    titre: 'Session Complète',
    groupes: [
      {
        titre: 'Référencement (SEO et GEO)',
        lignes: [
          { label: 'Relevé de visibilité', prix: '190 €', detail: "déduit de l'audit commandé sous 30 jours" },
          { label: 'Audit SEO et GEO', prix: '790 €', detail: "catalogue jusqu'à 30 fiches, dont 10 relues en détail", vedette: true },
          { label: 'Suivi mensuel', prix: '390 € ou 790 €', detail: 'par mois, sans engagement' },
        ],
      },
      {
        titre: 'Google Ads',
        lignes: [
          { label: 'Mise en place', prix: 'offerte', detail: 'avec au moins 3 mois de suivi, sinon 290 €' },
          { label: 'Suivi', prix: '290 € par mois', detail: "budget publicitaire jusqu'à 1 500 € par mois" },
          { label: 'Suivi, budget plus gros', prix: '450 € par mois', detail: 'budget publicitaire de 1 500 à 4 000 € par mois' },
          { label: 'Budget publicitaire', prix: 'À part', detail: 'payé directement à Google' },
        ],
      },
      {
        titre: 'Formation de votre équipe',
        lignes: [{ label: 'Formation SEO et GEO', prix: '890 €', detail: "la journée, groupe jusqu'à 6 personnes" }],
      },
    ],
  },
  blocs: [
    {
      type: 'section',
      id: 'situation',
      titre: 'La session démarre dans trois semaines',
      paragraphes: [
        'La session inter de mars démarre dans trois semaines. Il reste des places. Vous tapez le titre de la formation sur Google, avec votre ville. Vous voyez des comparateurs, Mon Compte Formation, deux concurrents. Pas vous.',
        'Vous demandez ensuite à ChatGPT quel organisme choisir pour cette formation. Il en cite trois. Toujours pas vous.',
        "Votre catalogue est bon. Vos formateurs aussi. Le problème n'est pas l'offre : c'est qu'on ne la trouve pas au moment où quelqu'un la cherche.",
      ],
    },
    {
      type: 'section',
      id: 'douleurs',
      titre: 'Ce qui bloque, le plus souvent',
      chapeau: `La loi interdit de prospecter les titulaires d'un compte CPF par téléphone, message, courriel ou réseaux sociaux ([article L. 6323-8-1 du Code du travail](${SRC_L6323_8_1})). Vos futurs stagiaires doivent donc vous trouver eux-mêmes. Voici ce qui les en empêche, le plus souvent.`,
      liste: [
        "**Des fiches formation qui ne sortent pas.** Elles reprennent le programme, mais pas les mots que tapent vos clients : le métier, le logiciel, la ville, « à distance », « en intra ». Souvent sans prix, sans dates, sans financement.",
        '**Un catalogue qui se fait concurrence à lui-même.** Deux fiches proches visent la même recherche. Google n\'en montre aucune.',
        '**Les plateformes passent devant vous.** Comparateurs, annuaires, Mon Compte Formation : ils captent la recherche, puis la demande.',
        "**Les IA citent d'autres organismes.** Elles s'appuient sur des pages claires et cohérentes d'un site à l'autre. Une fiche floue, ou des informations différentes selon les sites, vous écartent.",
        '**Un compte Google Ads ouvert seul.** Des clics sur « formation gratuite » ou sur des offres d\'emploi. Un budget qui part, sans savoir quelle formation en a profité.',
        "**Des demandes de devis sans origine.** Une demande intra arrive par mail. Personne ne sait si elle vient de Google, d'une annonce, d'une IA ou d'un salon.",
      ],
    },
    {
      type: 'section',
      id: 'prix',
      titre: 'Les offres et leurs prix',
      chapeau:
        'Les mêmes prix que pour toute entreprise, tous affichés. Ce qui change, c\'est le travail : vos formations, vos sessions, vos demandes de devis, vos règles de communication.',
      tableau: {
        colonnes: ['Votre besoin', 'Offre', 'Ce que je fais pour un organisme de formation', 'Prix'],
        lignes: [
          [
            'Savoir où vous en êtes',
            'Relevé de visibilité',
            'Positions sur 20 recherches liées à vos formations et à votre ville, fiche Google, réponses de 3 IA à 10 questions de vos clients, comparaison avec 3 concurrents, 5 actions classées. PDF et appel de 30 minutes, sous 5 jours ouvrés',
            "**190 €**, déduit de l'audit commandé sous 30 jours",
          ],
          [
            'Savoir ce qui bloque et par quoi commencer',
            'Audit SEO et GEO',
            "Technique du site, catalogue jusqu'à 30 fiches formation, dont les 10 qui comptent le plus relues en détail, recherches par formation, fiche Google, citations dans les IA, suivi des demandes, règles de communication repérées. Plan d'action classé, restitution en visio ou sur place",
            '**790 €**',
          ],
          [
            'Être trouvé sur vos formations, mois après mois',
            'Suivi mensuel',
            'Local : fiche Google, une fiche ou une page réécrite par mois, contrôle technique, recherches et questions aux IA suivies, compte rendu. Complet : en plus, 2 contenus nouveaux et 2 fiches améliorées par mois, 3 heures de technique, rendez-vous de 45 minutes',
            '**390 € ou 790 € par mois**, sans engagement',
          ],
          [
            'Des demandes dès le mois prochain',
            'Google Ads',
            'Structure du compte par formation, mots-clés et exclusions, annonces relues au regard des règles de Mon Compte Formation, suivi des conversions vérifié (devis, information, inscription, appel), optimisations chaque semaine, rapport mensuel par formation',
            "Mise en place **offerte** avec au moins 3 mois de suivi, sinon **290 €**. Puis **290 € par mois** jusqu'à 1 500 € de budget, **450 € par mois** de 1 500 à 4 000 €",
          ],
          [
            'Rendre votre équipe autonome',
            'Formation SEO et GEO',
            "Une journée sur votre propre site, pour un groupe jusqu'à 6 personnes. Sur place autour de Laval et Rennes, en visio ailleurs",
            '**890 € la journée**, pour le groupe',
          ],
        ],
      },
      suite: [
        BUDGET_A_PART,
        "**Catalogue de plus de 30 fiches** : l'audit porte sur 30 formations que nous choisissons ensemble. Le reste du catalogue passe au contrôle technique.",
        LANCEMENT,
        `Mes prix ne comportent pas de TVA. Si votre organisme est exonéré de TVA sur ses formations, il ne récupère pas la TVA payée à ses prestataires ([service-public.fr](${SRC_TVA_EXONERATION})). Un prix sans TVA vous coûte donc ce qui est écrit.`,
      ],
      tva: true,
    },
    { type: 'bandeau', texte: 'Une session à remplir, ou un catalogue que personne ne trouve ? On en parle 30 minutes.' },
    {
      type: 'section',
      id: 'methode',
      titre: 'Comment je travaille ?',
      chapeau:
        'Formation par formation, pas page par page. Une demande de devis intra et une demande d\'information ne valent pas la même chose : je les mesure à part.',
      numerotee: true,
      liste: [
        '**Le diagnostic offert, 30 minutes.** Vous me dites quelles formations comptent le plus, et quelles sessions sont à remplir. Je vous donne 2 ou 3 actions prioritaires.',
        '**La mesure.** Relevé ou audit : où vous sortez sur Google, ce que répondent les IA, ce que font vos concurrents, d\'où viennent vos demandes aujourd\'hui.',
        '**Le choix, formation par formation.** Pour chaque formation prioritaire : la fiche à reprendre, les recherches à viser, et ce qui passe par Google Ads ou par le référencement naturel.',
        '**Le travail.** Fiches réécrites, données structurées, contenus, fiche Google, campagnes. Je le fais moi-même.',
        '**Le compte rendu mensuel.** Recherches, réponses des IA aux mêmes questions et demandes reçues, formation par formation. Ce qui a bougé, ce qui n\'a pas bougé, et la suite.',
      ],
      encart: {
        titre: 'Pourquoi mélanger référencement et publicité ?',
        paragraphes: [
          "Le référencement prend des mois, mais il dure. Google Ads affiche une formation dès le premier jour, tant que vous payez. Opposer les deux n'a pas de sens : une session proche qui manque d'inscrits passe par Google Ads, le catalogue se travaille en référencement. Je sais quelles recherches valent un clic payé et lesquelles se gagnent en naturel.",
        ],
      },
      scene: {
        illustration: {
          nom: 'suivi-mensuel',
          alt: "Dessin : Aurélien Page fait le point du mois avec deux personnes, autour d'une table couverte d'un planning coché et d'un graphique.",
        },
        titre: 'Le compte rendu, formation par formation',
        texte: 'Chaque mois, nous regardons ensemble les recherches, les réponses des IA et les demandes reçues. En visio, ou dans vos locaux autour de Laval et Rennes.',
      },
    },
    {
      type: 'section',
      id: 'geo',
      titre: 'Être cité par les IA',
      chapeau:
        'Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Quand un salarié demande à une IA quelle formation suivre, elle nomme quelques organismes. Je relève lesquels, et je travaille pour que le vôtre en fasse partie.',
      liste: [
        'Je pose aux IA les questions de vos clients : « quelle formation en management à Rennes ? », « formation à distance éligible au CPF pour… ».',
        'Je relève qui est cité, et sur quelles sources les IA s\'appuient.',
        'Je rends vos fiches lisibles par les IA : titre clair, public, durée, modalités, prix, lieu, financement possible, mêmes informations partout.',
        'Je vérifie la cohérence entre votre site, votre fiche Google et vos autres présences en ligne, dont votre offre sur Mon Compte Formation.',
      ],
      suite: ['Rien ne garantit une citation. Chaque mois, je repose les mêmes questions et je vous montre les réponses.'],
    },
    {
      type: 'section',
      id: 'regles',
      titre: "Les règles de communication d'un organisme de formation",
      chapeau:
        'Je ne suis pas juriste et je ne prépare pas votre audit Qualiopi. Mais je connais les règles qui touchent votre site et vos annonces. Je les repère, je vous les signale, vous validez.',
      tableau: {
        colonnes: ['Règle', 'Ce qu\'elle touche sur votre site ou vos annonces', 'Source officielle (consultée le 02/12/2026)'],
        lignes: [
          [
            "Interdiction de prospecter les titulaires d'un compte CPF par téléphone, message, courriel ou réseaux sociaux, et de leur offrir un cadeau ou une rétribution pour une inscription",
            'Vos campagnes sortantes, vos messages sur les réseaux sociaux, vos offres promotionnelles liées au CPF',
            `[Code du travail, article L. 6323-8-1](${SRC_L6323_8_1})`,
          ],
          [
            "Si vous citez votre numéro de déclaration d'activité dans une publicité, une formule imposée, qui précise que cet enregistrement ne vaut pas agrément de l'État",
            'Pied de page, fiches, plaquettes, annonces',
            `[Code du travail, article L. 6352-12](${SRC_L6352_12})`,
          ],
          [
            "Aucune mention de nature à induire en erreur sur l'accès, le contenu, les modalités, la sanction ou le financement d'une formation",
            'Titres, promesses, annonces',
            `[Code du travail, article L. 6352-13](${SRC_L6352_13})`,
          ],
          [
            'Pas de formation présentée comme « gratuite » ou « 100 % prise en charge » ; pas de logo Mon Compte Formation, seulement le cartouche fourni, pour les seules formations éligibles',
            "Textes d'annonces, visuels, fiches",
            `[Conditions générales de Mon Compte Formation, version 16 (octobre 2026), articles 7.2 et 14.1.2](${SRC_CGU_MCF})`,
          ],
          [
            'Diffuser des indicateurs de résultats chiffrés, adaptés à vos formations et à vos publics',
            'Où et comment les afficher sur vos fiches',
            `[Référentiel national qualité, indicateur 2 (guide de lecture)](${SRC_REFERENTIEL})`,
          ],
          [
            'Le logo Qualiopi toujours accompagné de la mention des catégories d\'actions couvertes par votre certification',
            'Logo sur le site, les fiches, les supports',
            `[Fiche du ministère du Travail sur la marque Qualiopi](${SRC_QUALIOPI})`,
          ],
        ],
      },
      encart: {
        titre: 'Et une annonce Google ?',
        paragraphes: [
          `Le texte vise la prospection par téléphone, message, courriel ou réseaux sociaux. Lors des débats à l'Assemblée nationale, le rapporteur a précisé que la loi n'entendait pas interdire la promotion des formations sur internet ([rapport n° 278 de l'Assemblée nationale](${SRC_RAPPORT_AN})). Aucun texte ne dit expressément ce qu'il en est d'une annonce sur un moteur de recherche : en cas de doute, votre conseil tranche.`,
        ],
      },
    },
    {
      type: 'section',
      id: 'pourquoi-moi',
      titre: 'Pourquoi moi ?',
      chapeau:
        "J'ai passé plus de 5 ans en organisme de formation, au web marketing. Je connais vos sessions inter et intra, votre catalogue et vos demandes de devis de l'intérieur. J'y ai géré Google Ads avec un vrai budget.",
      coches: true,
      liste: [
        "**Le terrain.** Plus de 5 ans comme chargé de web marketing en organisme de formation. Je sais ce qu'est une session à remplir, une fiche formation à mettre à jour, une demande intra à rappeler vite.",
        "**Le référencement**, SEO et GEO, avec une méthode sourcée et un outil de mesure que j'ai construit.",
        "**L'écriture.** Journaliste web et rédacteur de 2012 à 2019. Une fiche formation, c'est d'abord un texte qu'on comprend.",
        '**Google Ads**, géré avec un vrai budget, et formé au media buying (Ades Bootcamp).',
        "**Des prix affichés**, un suivi sans engagement, un préavis d'un mois.",
        '**Basé entre Rennes et Laval (Mayenne).** Je travaille avec des organismes de toute la France en visio, et je me déplace autour de Laval et Rennes.',
      ],
      // À fournir : premier cas client organisme de formation, avec accord écrit de publication. Avis Google nommés.
    },
    {
      type: 'section',
      id: 'limites',
      titre: 'Ce que je ne fais pas',
      liste: [
        "Je ne promets ni position, ni citation par une IA, ni nombre d'inscrits, ni coût par inscrit.",
        "Je ne prépare pas l'audit Qualiopi et je ne remplace pas votre référent qualité.",
        'Je ne refais pas votre site de A à Z. Je travaille sur le site existant, avec votre prestataire si besoin.',
        'Je ne prospecte pas les titulaires d\'un compte CPF, ni par téléphone, ni par message, ni par courriel.',
        'Je ne paie pas votre budget publicitaire et je ne prends aucune marge dessus.',
      ],
    },
  ],
  faq: [
    {
      q: "Combien coûte le référencement d'un organisme de formation ?",
      a: "Chez moi, les prix sont les mêmes que pour toute entreprise, et ils sont tous affichés. Le relevé de visibilité coûte 190 €, l'audit SEO et GEO 790 € pour un catalogue jusqu'à 30 fiches, et le suivi 390 € ou 790 € par mois, sans engagement. Pour Google Ads, la mise en place est offerte avec au moins 3 mois de suivi, puis le suivi coûte 290 € par mois jusqu'à 1 500 € de budget. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: 'Pourquoi un prix sans TVA compte pour un organisme de formation ?',
      a: 'Un organisme exonéré de TVA sur ses formations ne récupère pas la TVA payée à ses prestataires. Avec un prestataire qui facture la TVA, il paie donc le prix hors taxe plus la TVA. Mes prix ne comportent pas de TVA : ils vous coûtent ce qui est écrit. Si votre organisme est assujetti à la TVA, la différence disparaît.',
    },
    {
      q: 'Google Ads est-il utile pour remplir une session de formation ?',
      a: "Oui, quand le temps presse. Google Ads affiche une formation dès la mise en ligne de la campagne, alors que le référencement demande des mois. C'est utile pour une session proche qui manque d'inscrits, ou pour une formation nouvelle. Je ne promets aucun nombre d'inscrits. Je mesure les demandes de devis, d'information et les appels, formation par formation. Le budget publicitaire est payé directement à Google.",
    },
    {
      q: 'Un organisme de formation peut-il faire de la publicité pour des formations éligibles au CPF ?',
      a: "La loi du 19 décembre 2022 interdit de prospecter les titulaires d'un compte CPF par téléphone, message, courriel ou réseaux sociaux (article L. 6323-8-1 du Code du travail). Lors des débats, le rapporteur a précisé qu'elle n'entendait pas interdire la promotion des formations sur internet. Une annonce ne doit pas non plus présenter une formation comme « gratuite » ou « 100 % prise en charge », selon les conditions de Mon Compte Formation. Pour un doute juridique, votre conseil tranche.",
    },
    {
      q: "Qu'est-ce que le GEO pour un organisme de formation ?",
      a: 'Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Quand un salarié demande à une IA quelle formation suivre dans sa ville, elle nomme quelques organismes. Je pose ces questions, je relève qui est cité et sur quelles sources, puis je travaille vos fiches pour augmenter vos chances. Rien ne garantit une citation.',
    },
    {
      q: 'Vous occupez-vous de Qualiopi ?',
      a: "Non. Je ne prépare pas l'audit Qualiopi et je ne remplace pas votre référent qualité. Je vérifie que votre site affiche clairement ce que vos clients cherchent, et ce que la certification vous demande de publier, comme les indicateurs de résultats. Quand un point relève de l'interprétation du référentiel, je vous le signale et vous le validez avec votre certificateur.",
    },
    {
      q: "Pourquoi un consultant plutôt qu'une agence spécialisée dans les organismes de formation ?",
      a: "Avec moi, la personne du diagnostic est celle qui fait le travail. J'ai passé plus de 5 ans en organisme de formation : je connais les sessions inter et intra, le catalogue, les fiches et les demandes de devis. Mes prix sont tous affichés, le suivi est sans engagement, avec un préavis d'un mois. Une agence peut convenir si vous cherchez aussi une refonte complète du site.",
    },
    {
      q: 'Travaillez-vous avec des organismes hors de Bretagne et de Mayenne ?',
      a: 'Oui. Je travaille en visio avec des organismes de toute la France : diagnostic, restitution d\'audit, rendez-vous de suivi et formation. Autour de Laval et Rennes, je peux aussi venir dans vos locaux.',
    },
    {
      q: 'Combien de temps avant de recevoir des demandes ?',
      a: 'Avec Google Ads, vos annonces s\'affichent dès la mise en ligne de la campagne, après validation par Google. En référencement naturel, comptez plusieurs mois : je conseille 3 mois de suivi au minimum avant un premier bilan. Je ne promets ni position, ni citation, ni nombre d\'inscrits. Chaque mois, je vous montre ce qui a bougé, formation par formation, et ce que nous faisons ensuite.',
    },
    {
      q: 'Pouvez-vous former notre équipe au référencement ?',
      a: `Oui. La formation SEO et GEO dure une journée, sur votre propre site, pour un groupe jusqu'à 6 personnes : sur place autour de Laval et Rennes, en visio ailleurs. Elle coûte 890 € pour le groupe, préparation comprise. Je n'ai pas la certification Qualiopi : elle n'est donc pas prise en charge par un OPCO ([article L. 6316-1 du Code du travail](${SRC_L6316_1})) et se règle sur le budget de votre organisme.`,
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo#releve', label: 'Relevé de visibilité à 190 € : où vous en êtes' },
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient, ce qu'il coûte" },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : suivi local ou complet' },
    { href: '/consultant-google-ads', label: 'Consultant Google Ads : mise en place et suivi' },
    { href: '/formation-seo', label: 'Formation SEO et GEO pour votre équipe' },
  ],
  renvoi: 'Vous préférez commencer petit ? [Commander le relevé à 190 €](/contact?besoin=releve#formulaire).',
  listeFinale: [
    'Où sortent vos formations prioritaires, sur Google et dans les IA',
    "Les deux ou trois actions qui comptent d'abord",
    'Si le référencement ou Google Ads vous sert le plus vite, et à quel prix',
  ],
  schema: {
    '@type': 'Service',
    name: 'Session Complète',
    alternateName: 'SEO, GEO et Google Ads pour les organismes de formation',
    serviceType: 'Référencement (SEO et GEO) et Google Ads pour les organismes de formation',
    areaServed: PROVIDER_AREA,
    audience: { '@type': 'BusinessAudience', audienceType: 'Organismes de formation' },
    offers: [
      offrePrix('Relevé de visibilité', 190),
      {
        ...offrePrix('Audit SEO et GEO', 790),
        description: "Catalogue jusqu'à 30 fiches formation, dont 10 relues en détail ; au-delà, 30 formations choisies avec le client.",
      },
      offreMensuelle('Suivi SEO local', 390, SUIVI_LOCAL_DESCRIPTION),
      offreMensuelle('Suivi SEO complet', 790, SUIVI_COMPLET_DESCRIPTION),
      offrePrix('Mise en place Google Ads sans 3 mois de suivi (offerte avec au moins 3 mois de suivi)', 290),
      offreMensuelle("Suivi Google Ads, budget publicitaire jusqu'à 1 500 € par mois", 290),
      offreMensuelle('Suivi Google Ads, budget publicitaire de 1 500 à 4 000 € par mois', 450),
      offrePrix("Formation SEO et GEO, la journée, groupe jusqu'à 6 personnes", 890),
    ],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

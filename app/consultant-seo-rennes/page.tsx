import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC, offrePrix, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'
import { S } from '@/lib/reponses/sources'
import { rennesNode } from '@/lib/schema'

// Page protégée (lien suivi de jesuisnumerique.fr) : même adresse, même sujet.
// Textes : refonte/textes-lot-1.md, partie 2.

const PATH = '/consultant-seo-rennes'
const URL = `https://aurelienpage.fr${PATH}`
// Title et meta sans prix (prix susceptibles d'évoluer).
const TITLE = 'Consultant SEO à Rennes : freelance, audit, prix affichés'
const DESCRIPTION =
  'Consultant SEO à Rennes : audit SEO et GEO à 290 €, suivi dès 149 € par mois, rendez-vous sur place. Prix affichés, diagnostic offert de 30 minutes.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const data: OffreData = {
  path: PATH,
  parent: { name: 'Consultant SEO', path: '/prestations/consultant-seo-geo' },
  nom: 'Rennes',
  etiquette: 'Référencement · Google et IA',
  h1: 'Consultant SEO freelance à Rennes',
  resume:
    "Vous cherchez un consultant SEO à Rennes pour gagner des clients avec votre site ? Freelance, je travaille en direct avec vous, sans intermédiaire. Je commence par une analyse de votre site, de votre secteur et de la concurrence. Nous fixons ensemble des objectifs mesurables. Je déroule ensuite la stratégie : audit technique, mots-clés, optimisation des contenus, netlinking. Vous gagnez du trafic qualifié depuis Google et les réponses des IA. Audit SEO et GEO à 290 €, suivi dès 149 € par mois.",
  secondaire: { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' },
  presence:
    "Consultant SEO indépendant basé entre Rennes et Laval (siège à Laval, Mayenne), je travaille votre site internet et votre SEO local. Je ne promets pas la première page de Google : je mesure ce qui change. Rendez-vous dans vos locaux à Rennes et en Ille-et-Vilaine, sans frais de déplacement.",
  carte: {
    titre: 'Mes prix à Rennes',
    groupes: [
      {
        lignes: [
          { label: 'Relevé de visibilité', prix: '49 €', detail: "déduit de l'audit commandé sous 30 jours" },
          { label: 'Audit SEO et GEO', prix: '290 €', vedette: true },
          { label: 'Suivi local, site vitrine local', prix: '149 €', detail: 'par mois' },
          { label: 'Suivi complet, site plus grand ou marché plus disputé', prix: '290 €', detail: 'par mois' },
        ],
      },
    ],
  },
  blocs: [
    {
      type: 'section',
      id: 'prix',
      titre: 'Combien coûte un consultant SEO à Rennes ?',
      chapeau: 'Les mêmes prix pour tous, affichés avant tout appel. Le rendez-vous à Rennes ne coûte rien de plus.',
      tableau: {
        colonnes: ['Offre', 'Ce que vous recevez', 'Délai', 'Prix'],
        lignes: [
          ['Diagnostic', '30 minutes en visio ou par téléphone, 2 ou 3 actions prioritaires', 'sous 48 h ouvrées après votre demande', 'Offert'],
          [
            '[Relevé de visibilité](/prestations/consultant-seo-geo#releve)',
            "Positions sur 20 recherches locales, fiche Google, réponses de 3 IA sur 10 questions, comparaison avec 3 concurrents, 5 actions classées. PDF et appel de 30 minutes",
            '5 jours ouvrés',
            '49 €',
          ],
          [
            '[Audit SEO et GEO](/prestations/consultant-seo-geo)',
            "Technique, contenus, mots-clés, présence locale, citations dans les IA, plan d'action classé. Restitution dans vos locaux ou en visio",
            'annoncé pendant le diagnostic offert, avant tout engagement',
            '290 €',
          ],
          [
            '[Accompagnement SEO mensuel](/accompagnement-seo)',
            'Mise en œuvre, contenus, fiche Google, relevé des IA, rapport et appel chaque mois',
            "chaque mois, préavis d'un mois",
            '149 € par mois pour un site vitrine local, 290 € par mois pour un site plus grand ou un marché plus disputé',
          ],
        ],
      },
      suite: [
        "**Ce qui n'est pas compris** : la création ou la refonte de votre site, l'achat de liens, la publicité.",
        'TVA non applicable, article 293 B du CGI.',
        'Le diagnostic offert sert à choisir : je vous dis quelle offre vous serait utile, avant tout engagement.',
        '[Ce qui fait varier le prix d\'une prestation SEO, et les repères du marché](/cout-prestation-seo)',
      ],
      scene: {
        illustration: {
          nom: 'releve-visibilite',
          alt: "Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA. Par la fenêtre, des maisons à colombages de Rennes.",
        },
        titre: 'Pas prêt à vous engager ? Commencez par le relevé à 49 €.',
        texte:
          "En 5 jours ouvrés : vos positions sur 20 recherches rennaises, votre fiche Google, les réponses de 3 IA et 5 actions classées.",
        lien: { href: '/contact?besoin=releve#ecrire', label: 'Commander le relevé à 49 €' },
      },
    },
    {
      type: 'section',
      id: 'services',
      titre: 'Quels services propose un consultant SEO à Rennes ?',
      paragraphes: [
        "Je couvre toute la chaîne du référencement naturel. [L'audit SEO et GEO](/prestations/consultant-seo-geo) (290 €) analyse la technique, les contenus et la concurrence de votre site. [L'accompagnement mensuel](/accompagnement-seo) (dès 149 € par mois) applique le plan : optimisation des pages, nouveaux contenus, [netlinking](/netlinking-relations-presse), suivi du trafic. [La rédaction web](/redaction-web) vous fournit des textes écrits pour vos mots-clés. [Google Ads](/consultant-google-ads) (dès 149 € par mois de suivi) apporte des demandes rapides. [La formation SEO et GEO](/formation-seo) (490 € la journée) rend votre équipe autonome.",
      ],
    },
    {
      type: 'section',
      id: 'outils',
      titre: "Quels outils j'utilise ?",
      paragraphes: [
        "Je lis d'abord vos données réelles dans la Search Console. J'analyse ensuite vos mots-clés et vos concurrents avec des outils professionnels du marché. Pour les IA, j'utilise Balise, un outil que j'ai construit. Il pose les questions de vos clients à ChatGPT, à Perplexity et au mode IA de Google, puis relève qui est cité. Chaque recommandation s'appuie sur une mesure ou sur une source officielle.",
      ],
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: "Pour quelles entreprises de Rennes et d'Ille-et-Vilaine ?",
      chapeau: 'Pour celles qui ont déjà un site et veulent en tirer des demandes, pas seulement du trafic. La stratégie part de là.',
      liste: [
        '**PME et sociétés de services** de Rennes Métropole, qui veulent sortir quand un client cherche leur métier suivi de « Rennes ».',
        "**Cabinets et professions libérales** (comptables, avocats, conseils), dont les clients comparent longtemps avant d'appeler.",
        '**Artisans du bâtiment**, pour qui la fiche Google pèse autant que le site.',
        '**Commerces et établissements qui reçoivent du public**, avec une zone de clientèle autour de Rennes.',
        '**Organismes de formation**, qui recrutent leurs stagiaires sur des recherches nationales autant que locales. Voir [référencement des organismes de formation](/organismes-de-formation).',
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients rennais ?',
      paragraphes: [
        'Vos clients ne tapent pas « référencement » dans les moteurs de recherche. Ils tapent un besoin et une ville. Voici le type de recherches et de questions que je relève pour une entreprise rennaise :',
      ],
      liste: [
        '« plombier Rennes », « expert-comptable Cesson-Sévigné », « menuisier près de Saint-Grégoire » sur Google ;',
        "« Quel cabinet d'avocats en droit du travail me conseilles-tu à Rennes ? » posée à ChatGPT ;",
        '« Quelle entreprise de rénovation choisir à Bruz ? » posée à Perplexity ou dans les AI Overviews de Google.',
      ],
      suite: ['Chaque recherche cache une intention : trouver un prestataire proche, comparer des prix ou obtenir un conseil. La page qui répond doit correspondre à cette intention, sinon elle ne sort pas.', 'Ce sont des exemples de questions, pas des clients. Pour votre activité, je construis la liste des recherches avec vous pendant le diagnostic : elle fonde la stratégie de contenus.'],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant ou agence à Rennes ?',
      chapeau: "Rennes compte des consultants SEO freelance et des agences SEO. Le bon choix dépend de votre besoin, pas d'une règle.",
      liste: [
        "**Un consultant SEO** : vous parlez à la personne qui étudie votre site, écrit les recommandations et suit les résultats. C'est adapté quand vous avez une équipe ou un prestataire web pour appliquer, ou quand vous voulez comprendre ce qui est fait.",
        "**Une agence SEO ou de marketing digital** : plusieurs métiers réunis (développement, rédaction, graphisme) et plus de capacité de production. C'est adapté aux gros volumes de contenus, ou quand tout doit passer par un seul prestataire.",
        "**Un consultant avec votre agence web** : l'agence conçoit et fait évoluer le site web, le consultant dit ce que chaque page doit contenir et vérifie ce qu'elle donne sur Google. Pour une PME qui a déjà un prestataire web, c'est souvent la formule la plus simple.",
      ],
      suite: [
        'Je travaille seul, en freelance, et je le dis. Si votre projet demande dix rédacteurs ou une refonte complète, une agence répondra mieux. Pour comparer deux devis SEO, demandez ce qui est fait chaque mois, par qui, et ce que vous recevez. La méthode complète : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Vous voulez savoir où vous en êtes à Rennes ? 30 minutes suffisent pour le voir.' },
    {
      type: 'section',
      id: 'resultats',
      titre: 'Quels résultats attendre, et dans quel délai ?',
      paragraphes: [
        `Je ne promets ni position ni délai. Google indique que certaines modifications agissent en quelques heures et d'autres en plusieurs mois, et conseille d'attendre quelques semaines avant de juger un changement ([Google Search Central](${S.googleStarter.href})).`,
        `Sur une recherche locale, par exemple un métier suivi de « Rennes », Google classe les établissements selon trois critères : la pertinence, la distance et la notoriété ([aide Google Business Profile](${SRC.gbpLocal.href})). La stratégie SEO à Rennes se travaille donc sur deux fronts : le site, avec sa technique et ses contenus, et la présence locale de l'entreprise.`,
        "Pour les IA, la mesure se fait autrement : je pose chaque mois les mêmes questions à ChatGPT, à Perplexity et au mode IA de Google, et je compare qui est cité d'un mois sur l'autre.",
        'Pendant la mission, je mesure quatre choses : les impressions, les clics et le trafic par page dans la Search Console, les positions sur vos recherches, les demandes reçues, et les citations de votre site dans les réponses des IA. Le détail : [Combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)',
      ],
    },
    {
      type: 'deroule',
      id: 'deroule',
      titre: 'Déroulé de la mission à Rennes',
      etapes: [
        {
          titre: 'Diagnostic offert',
          duree: '30 minutes',
          livrable: '2 ou 3 actions prioritaires',
          texte: 'En visio ou par téléphone. Votre site, vos concurrents rennais, vos objectifs. Je vous dis si un relevé ou un audit vous serait utile.',
        },
        {
          titre: 'Audit SEO et GEO',
          duree: 'délai annoncé pendant le diagnostic offert',
          livrable: 'rapport, carte des recherches, relevé des IA',
          texte:
            'SEO technique : exploration du site, indexation, vitesse, accès des robots de Google, de Bing et des IA ; pages manquantes, maillage interne, pages qui se font concurrence ; recherches locales (« à Rennes », « en Ille-et-Vilaine ») ; fiche Google ; qui est cité par ChatGPT, Perplexity, Gemini et Google sur les questions de vos clients.',
        },
        {
          titre: 'Restitution',
          duree: 'une réunion, dans vos locaux à Rennes ou en visio',
          livrable: "plan d'action classé par effet et par effort",
          texte: 'Je présente les résultats et la stratégie : un plan structuré, avec les actions classées par priorité. Vous les appliquez seul, avec votre équipe ou avec moi.',
        },
        {
          titre: 'Suivi mensuel (si vous le souhaitez)',
          duree: "chaque mois, préavis d'un mois",
          livrable: 'compte rendu écrit et appel ou rendez-vous',
          texte: 'Optimisation de la fiche Google, une page de service ou de ville par mois, contrôle technique, suivi du positionnement et des citations dans les IA. Chaque mois, j\'ajuste la stratégie selon les résultats. Détail des deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        },
      ],
    },
    {
      type: 'section',
      id: 'choisir',
      titre: 'Comment choisir son consultant SEO à Rennes ?',
      paragraphes: [
        "Demandez quatre choses avant de signer. Un prix écrit, sans surprise. Une méthode claire, de l'analyse aux résultats. Un interlocuteur unique, qui fait lui-même le travail. Des objectifs mesurables, suivis chaque mois. Méfiez-vous des promesses de première position garantie : personne ne contrôle Google. Un bon consultant explique ce qu'il fait avec des mots simples et vous laisse la main sur votre site.",
      ],
    },
    {
      type: 'section',
      id: 'secteurs',
      titre: "Les secteurs que j'accompagne à Rennes",
      paragraphes: [
        "J'ai travaillé pour des médias en ligne, une start-up du droit, un e-commerce du cyclisme et un organisme de formation. À Rennes, j'accompagne surtout des TPE et des PME : artisans, commerces, cabinets de conseil, organismes de formation, entreprises du numérique. La stratégie change selon le secteur. Un artisan vise les recherches locales. Un organisme de formation vise des requêtes nationales. Je bâtis le plan à partir de votre marché, pas d'un modèle.",
      ],
    },
    {
      type: 'qui-repond',
      photo: true,
      mention: { texte: "J'ai animé un atelier GEO au Poool, French Tech Rennes Saint-Malo." },
      texte:
        "Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. J'ai fait mes études à Rennes (IEP de Rennes et Université Rennes 1) et j'y interviens sans frais de déplacement, avec mon siège à Laval (Mayenne). Chaque recommandation s'appuie sur une source officielle ou sur une mesure faite sur votre site. Pour mesurer les citations dans les IA, j'utilise Balise, un outil que j'ai construit.",
    },
    // Bloc « Ce que d'autres en disent » masqué tant qu'aucune preuve n'existe.
    // À fournir : avis Google de la fiche Google Business Profile, deux ou trois avis nommés.
    // À fournir : cas mesuré sur un site d'Aurélien, captures Search Console datées avant et après.
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens autour de Rennes ?",
      chapeau:
        "Je me déplace sans frais dans Rennes Métropole et dans toute l'Ille-et-Vilaine. Plus loin, à distance ou sur place avec frais de déplacement au réel, annoncés avant le rendez-vous.",
      liste: [
        '**Rennes Métropole** : Cesson-Sévigné, Saint-Grégoire, Bruz, Chantepie, Pacé, Saint-Jacques-de-la-Lande. Rendez-vous dans vos locaux, sans frais.',
        '**Vitré** : sur la route entre Rennes et Laval, sans frais. Voyez la page [consultant SEO à Vitré](/consultant-seo-vitre).',
        "**Fougères** : dans le nord de l'Ille-et-Vilaine, sans frais. Restitution sur place, suivi à distance. Voir [consultant SEO à Fougères](/consultant-seo-fougeres).",
        '**Nantes** : à distance, ou sur place avec frais de déplacement. Même offre, mêmes prix.',
        '**Saint-Nazaire et La Baule** : à distance, avec un rendez-vous sur place quand il est utile, frais de déplacement en plus.',
      ],
      suite: [
        '[Consultant SEO et GEO à Laval (Mayenne)](/consultant-seo-laval) · [Consultant GEO à Rennes](/consultant-geo-rennes) · [Consultant SEO à Saint-Malo](/consultant-seo-saint-malo) · [Consultant SEO à Dinard](/consultant-seo-dinard) · [Consultant SEO en Bretagne](/consultant-seo-bretagne) · [Consultant SEO à distance, partout en France](/consultant-seo-a-distance)',
      ],
    },
    {
      "type": "section",
      "id": "referencement-naturel-rennes",
      "titre": "Référencement naturel à Rennes : ce que fait un consultant SEO freelance",
      "paragraphes": [
        "Le référencement naturel regroupe tout ce qui aide un site à remonter dans les moteurs de recherche sans payer chaque clic. Un consultant SEO freelance à Rennes travaille trois leviers : la technique du site, le contenu des pages et la popularité, c'est-à-dire les liens et les mentions venus d'autres sites.",
        "Pour une PME rennaise, le référencement local compte autant que le reste. Votre fiche d'établissement, vos avis et vos pages de services décident souvent de qui apparaît quand un client cherche un artisan, un cabinet ou un commerce près de chez lui. C'est aussi ce que reprennent les IA quand elles recommandent une entreprise en Bretagne."
      ],
      "liste": [
        "**Optimisation technique** : vitesse, indexation, structure des pages, erreurs à corriger en priorité.",
        "**Contenu** : une page par service et par besoin, écrite pour les mots que tapent vos clients, et la création des pages qui manquent.",
        "**Popularité** : quelques liens choisis et des citations de votre marque, sans achat massif.",
        "**Marketing digital** : le lien avec vos autres canaux, comme Google Ads, les réseaux sociaux ou l'emailing, pour ne pas payer deux fois le même client."
      ],
      "suite": [
        "Les consultants SEO à Rennes ne travaillent pas tous de la même façon. Je vous donne mes prix avant le premier appel : pas de devis à attendre, pas de surprise. [Le relevé à 49 €](/prestations/consultant-seo-geo#releve) suffit pour commencer."
      ]
    },
  ],
  faq: [
    {
      "q": "Faut-il un consultant SEO local pour une entreprise de Rennes ?",
      "a": "Ce n'est pas obligatoire, mais c'est utile. Un consultant installé à Rennes connaît les recherches locales, les quartiers et les communes de la métropole, et peut venir dans vos locaux sans frais de déplacement. Le travail de référencement naturel reste le même, que le consultant soit à Rennes ou ailleurs en Bretagne."
    },
    {
      q: 'Combien coûte un consultant SEO à Rennes ?',
      a: "Chez moi, l'audit SEO et GEO coûte 290 € et le suivi mensuel 149 € par mois pour un site vitrine local, 290 € par mois pour un site plus grand ou un marché plus disputé, sans engagement. Le relevé de visibilité, à 49 €, permet de commencer plus petit. Les rendez-vous à Rennes et en Ille-et-Vilaine sont sans frais de déplacement. TVA non applicable, article 293 B du CGI. Ces prix sont les mêmes partout.",
    },
    {
      q: 'Quelle différence entre un consultant SEO et une agence SEO à Rennes ?',
      a: "Avec un consultant SEO, vous parlez à la personne qui audite, recommande et mesure. Une agence SEO réunit plusieurs métiers, comme le développement, la rédaction et le graphisme, et produit davantage. Un consultant convient quand vous avez de quoi appliquer les recommandations. Une agence convient aux gros volumes de contenus ou quand tout doit passer par un seul prestataire.",
    },
    {
      q: 'Proposez-vous un audit SEO gratuit à Rennes ?',
      a: "L'échange initial est gratuit : un diagnostic de 30 minutes, en visio ou par téléphone, où je vous donne 2 ou 3 actions prioritaires. Ce n'est pas un audit. Le relevé de visibilité coûte 49 €. L'audit SEO et GEO complet, avec rapport, plan d'action et restitution dans vos locaux à Rennes, coûte 290 €.",
    },
    {
      q: 'Vous déplacez-vous dans nos locaux à Rennes ?',
      a: "Oui, sans frais de déplacement à Rennes et dans toute l'Ille-et-Vilaine, de Vitré à Fougères. Je viens pour la restitution et les réunions importantes. Le travail courant se fait à distance, avec un accès à vos outils et un appel mensuel. Pour Nantes, Saint-Nazaire ou La Baule, je travaille à distance ou viens avec des frais au réel.",
    },
    {
      q: 'Travaillez-vous le SEO local et la fiche Google ?',
      a: "Oui. Sur une recherche comme « métier + Rennes », Google classe les établissements selon la pertinence, la distance et la notoriété. Je vérifie donc votre fiche Google Business Profile, la cohérence de vos coordonnées sur les annuaires, vos pages locales et vos avis. Le relevé à 49 € et l'offre complète à 290 € couvrent ce volet quand votre activité en dépend.",
    },
    {
      q: 'Faites-vous aussi le GEO à Rennes ?',
      a: "Oui. Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Je pose aux IA les questions de vos clients rennais et je relève qui est cité, à quelle fréquence, et pourquoi. Ce relevé fait partie de l'audit SEO et GEO à 290 € et du relevé de visibilité à 49 €.",
    },
    {
      q: 'Combien de temps avant de voir des résultats ?',
      a: "Cela dépend de l'action. Google indique qu'une modification peut agir en quelques heures ou en plusieurs mois, et conseille d'attendre quelques semaines avant de juger. Une correction technique peut agir rapidement ; une page réécrite se juge après quelques semaines ; la notoriété locale se construit sur des mois. Je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.",
    },
    {
      q: "Y a-t-il un engagement de durée ?",
      a: "Sans engagement de durée, avec un préavis d'un mois. Je recommande trois mois de suivi : c'est le temps qu'il faut pour mesurer un premier effet.",
    },
    {
      q: 'Quelle différence entre SEO et Google Ads ?',
      a: 'Le SEO construit une visibilité durable, sans payer chaque clic. Google Ads apporte des demandes dès la première semaine, tant que la campagne tourne. Les deux se complètent.',
    },
    {
      q: 'Travaillez-vous avec notre développeur ou notre agence web ?',
      a: 'Oui. Je transmets des recommandations prêtes à intégrer et je vérifie leur mise en ligne.',
    },
  ],
  liens: [
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : dès 149 € par mois' },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes : être cité par ChatGPT et les IA' },
    { href: '/reponses/comment-choisir-un-consultant-seo-a-rennes', label: 'Comment choisir un consultant SEO à Rennes ?' },
  ],
  renvoi: 'Besoin de demandes plus vite ? La publicité Google Ads a sa page : [consultant Google Ads](/consultant-google-ads).',
  lieu: { ville: 'Rennes', departement: 'Ille-et-Vilaine' },
  schema: {
    '@type': 'Service',
    name: 'Consultant SEO à Rennes',
    serviceType: 'Audit et accompagnement SEO et GEO',
    areaServed: [
      { '@type': 'City', name: 'Rennes' },
      { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
    ],
    offers: [
      offrePrix('Relevé de visibilité', 49),
      offrePrix('Audit SEO et GEO', 290),
      offreMensuelle('Suivi SEO local, site vitrine local', 149, SUIVI_LOCAL_DESCRIPTION),
      offreMensuelle('Suivi SEO complet, site plus grand ou marché plus disputé', 290, SUIVI_COMPLET_DESCRIPTION),
    ],
  },
  noeuds: [rennesNode],
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

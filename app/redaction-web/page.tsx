import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { LANCEMENT, PROVIDER_AREA } from '@/lib/fiche-commun'
import { SITE_URL } from '@/lib/schema'

// Page d'offre sans grille de prix propre : la rédaction est comprise dans le suivi mensuel,
// dont les deux prix sont rappelés dans la section « prix » (revue UX du lot 2, constat 3).
// Textes : refonte/textes-lot-2a.md, partie 5. Reçoit au lot 3 /blog/strategie-contenu-seo
// et /reponses/combien-de-mots-article-seo (sections « longueur » et « sujets »).

const PATH = '/redaction-web'
const URL = `${SITE_URL}${PATH}`
const TITLE = 'Rédaction web SEO à Rennes : pages de service et articles'
const DESCRIPTION =
  'Des pages de service et des articles écrits pour vos clients, pour Google et pour les IA, par un ancien journaliste web. Rennes, Laval ou à distance.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const GOOGLE_CONTENU_UTILE = 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content'

const data: OffreData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Rédaction web SEO',
  etiquette: 'Référencement · Google et IA',
  h1: 'Rédaction web SEO, à Rennes, à Laval ou à distance',
  resume:
    "J'écris des pages de service et des articles pour vos clients, pensés pour être trouvés sur Google et repris par les IA. Ancien journaliste web, je pars de ce que vous savez et de vos sources, jamais d'un texte générique. La rédaction se fait dans le suivi SEO mensuel : une page par mois en suivi local ; en suivi complet, cette page plus 2 contenus nouveaux et 2 pages améliorées par mois.",
  secondaire: { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' },
  blocs: [
    {
      type: 'section',
      id: 'formats',
      titre: 'Que puis-je rédiger pour vous ?',
      chapeau: 'Quatre formats, toujours à partir de vos connaissances et de vos sources.',
      liste: [
        '**Pages de service.** Ce que vous faites, pour qui, comment cela se passe, avec une FAQ tirée des vraies questions de vos clients.',
        '**Articles.** Une question précise, une réponse en tête, des sources, des liens vers vos pages de service. La longueur suit la question.',
        '**Briefs pour vos rédacteurs.** Recherche visée, plan, liens internes, sources à citer, consignes de style. Utile si vous écrivez en interne.',
        "**Reprise de pages existantes.** Une page bien écrite qui ne sort pas : j'ajoute ce qui manque (réponse directe, structure, sources, liens) sans tout réécrire.",
      ],
    },
    {
      type: 'section',
      id: 'prix',
      titre: 'Combien coûte la rédaction ?',
      paragraphes: [
        "Je ne vends pas d'article à l'unité. La rédaction est comprise dans l'[accompagnement SEO mensuel](/accompagnement-seo) : une page de service ou de ville créée ou réécrite chaque mois dans le suivi local ; dans le suivi complet, cette page plus 2 contenus nouveaux et 2 pages améliorées par mois.",
        "**Suivi local : 390 € par mois. Suivi complet : 790 € par mois.** Sans engagement, préavis d'un mois.",
        LANCEMENT,
      ],
      tva: true,
      // À confirmer (Aurélien) : une demande de rédaction seule, sans suivi, reste sans réponse chiffrée.
    },
    {
      type: 'section',
      id: 'definition',
      titre: "Qu'est-ce que la rédaction web SEO ?",
      paragraphes: [
        "C'est écrire un texte qui répond à une question précise, pour un lecteur précis, de façon qu'un moteur puisse le trouver et le comprendre. Google définit le SEO comme le fait d'aider les moteurs à comprendre votre contenu et les internautes à trouver votre site ([Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)).",
        "Trois choses comptent plus que la longueur : l'intention de recherche (« comment choisir un plombier » et « prix plombier » appellent deux pages différentes) ; la structure (un intertitre qui pose une question, une première phrase qui y répond) ; les liens internes (chaque page reçoit des liens des pages voisines et renvoie vers celles qui comptent).",
        'Les IA ajoutent une exigence : elles reprennent des passages, pas des pages. Chaque section doit se comprendre seule. La méthode : [comment rédiger un contenu que les IA reprennent](/blog/structurer-contenu-geo).',
      ],
    },
    {
      type: 'section',
      id: 'longueur',
      titre: 'Combien de mots doit faire un article SEO ?',
      paragraphes: [
        `Aucun nombre fixe. Google le dit dans ses conseils aux rédacteurs : il n'a pas de nombre de mots préféré, et écrire pour atteindre un nombre de mots est un mauvais signe ([Google Search Central](${GOOGLE_CONTENU_UTILE})). Un article doit répondre complètement à sa question, puis s'arrêter. Une définition tient en quelques centaines de mots ; un guide de méthode en demande davantage.`,
        "Pour savoir si un texte est trop court ou trop long, regardez le lecteur, pas le compteur. **Trop court** : la page reçoit des impressions dans la Search Console mais peu de clics, ou il manque un exemple, une étape, une source. **Trop long** : la réponse arrive tard, noyée dans l'introduction. Les IA, elles, reprennent des passages : ce que j'observe sur les sites que je gère, c'est qu'un texte long et dilué est moins cité qu'un texte qui répond net en tête, puis développe.",
      ],
    },
    {
      type: 'section',
      id: 'sujets',
      titre: 'Comment choisir les sujets à écrire ?',
      liste: [
        "**Partir des questions de vos clients** : celles qu'ils posent au téléphone, en rendez-vous, aux IA.",
        "**Couvrir les étapes de la décision** : comprendre (« qu'est-ce que… »), comparer (« quelle différence entre… »), décider (« combien coûte… », « qui choisir à… »). Les pages proches de la décision passent avant les articles de culture générale : ce sont elles qui amènent des demandes.",
        '**Lire la Search Console** : les recherches pour lesquelles votre site apparaît déjà sans être cliqué.',
        '**Une page par intention** : deux pages sur la même recherche se font concurrence.',
        '**Un calendrier tenable** : une page par mois bien faite vaut mieux que quatre pages creuses.',
        '**Reprendre avant de créer** : une page existante qui reçoit des impressions sans clics gagne souvent plus à être reprise (réponse plus nette, exemple, source, date) qu’une page nouvelle sur un sujet voisin.',
      ],
    },
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises ?',
      paragraphes: [
        "Les PME, cabinets, artisans et commerces de Rennes, de Laval et du Grand Ouest qui ont un site, savent leur métier, et n'ont pas le temps de l'écrire. Le cadrage se fait chez vous, sans frais de déplacement en Ille-et-Vilaine et en Mayenne ; l'écriture se fait ensuite à distance.",
        "Écrire juste demande de connaître votre métier. Je pars de vos documents, de vos réponses aux clients et d'un entretien avec la personne qui sait.",
      ],
    },
    { type: 'bandeau', texte: "Quelles pages écrire d'abord ? Nous le voyons ensemble en 30 minutes." },
    {
      type: 'deroule',
      id: 'deroule',
      titre: 'Comment je travaille ?',
      etapes: [
        { titre: 'Cadrage', duree: '', livrable: 'recherche visée, lecteur', texte: "Ce que vous savez sur le sujet et que personne d'autre ne sait." },
        { titre: 'Plan', duree: '', livrable: 'plan validé par vous', texte: 'Envoyé avant la rédaction.' },
        {
          titre: 'Rédaction',
          duree: '',
          livrable: 'texte sourcé',
          texte: "À partir de vos éléments et de sources primaires liées. Sur un sujet réglementé (santé, droit, finance), vous validez le fond : je n'invente aucune règle.",
        },
        { titre: 'Relecture', duree: '', livrable: 'deux tours de corrections', texte: 'Compris.' },
        { titre: 'Livraison', duree: '', livrable: 'document partagé, ou mise en ligne dans votre site', texte: "Selon l'accès que vous me donnez." },
      ],
    },
    {
      type: 'section',
      id: 'auteur',
      titre: 'Qui signe les textes ?',
      paragraphes: [
        `Google demande que l'auteur d'un contenu soit identifiable, et que l'usage de l'automatisation, IA comprise, soit clair pour le lecteur quand il compte ([Google Search Central](${GOOGLE_CONTENU_UTILE})). Les textes sont signés par vous ou votre équipe, avec un auteur réel. Le détail : [le contenu rédigé avec l'IA est-il pénalisé ?](/reponses/contenu-ia-penalise-par-google)`,
      ],
    },
    {
      type: 'qui-repond',
      titre: 'Qui écrit ?',
      texte:
        "Aurélien Page, journaliste web et rédacteur de 2012 à 2019, puis consultant SEO depuis 2020. J'ai encadré une équipe de rédacteurs : briefs, relecture, validation. Écrire des pages que l'on lit et que l'on reprend, c'est mon premier métier.",
    },
    // Bloc de preuves masqué tant que rien n'est fourni.
    // À fournir : deux ou trois exemples de pages écrites (sur aurelienpage.fr ou chez un client, avec son accord écrit).
  ],
  faq: [
    {
      q: 'Quel est votre tarif pour un article de blog ?',
      a: "Je ne vends pas d'article à l'unité. La rédaction est comprise dans l'accompagnement SEO mensuel : une page par mois dans le suivi local, à 390 € par mois ; dans le suivi complet, à 790 € par mois, cette page plus 2 contenus nouveaux et 2 pages améliorées par mois. Sans engagement, préavis d'un mois. TVA non applicable, article 293 B du CGI. Je démarre à temps plein en 2027 : ces tarifs de lancement valent pour mes 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: 'Combien de mots doit faire un article SEO ?',
      a: "Aucun nombre fixe. Google indique qu'il n'a pas de nombre de mots préféré, et qu'écrire pour atteindre un nombre de mots n'aide pas. Un article doit répondre complètement à la question de son lecteur, puis s'arrêter. Une définition tient en quelques centaines de mots ; un guide de méthode en demande davantage.",
    },
    {
      q: "Une page de service doit-elle être aussi longue qu'un article ?",
      a: "Non. Une page de service doit permettre de décider : ce que vous faites, pour qui, où, combien, en combien de temps, et comment démarrer. Un tableau clair et une FAQ tirée des vraies questions de vos clients valent mieux qu'un long texte de présentation. L'article, lui, explique une méthode ou répond à une question en détail.",
    },
    {
      q: 'Faut-il rallonger les anciens articles ?',
      a: "Seulement pour ajouter ce qui manque : une réponse plus claire en tête, un exemple, une source, une mise à jour datée. Rallonger pour rallonger dilue la réponse, pour le lecteur comme pour les IA qui cherchent un passage précis. Commencez par les articles qui reçoivent des impressions dans la Search Console sans être cliqués.",
    },
    {
      q: 'Rédigez-vous sur tous les sujets ?',
      a: "Surtout sur les services aux entreprises, l'artisanat, le commerce local, le digital et le marketing. Sur un sujet réglementé, comme la santé, le droit ou la finance, j'écris à partir de vos éléments et vous validez le fond avant publication. Ma formation en droit du numérique m'aide à lire vos sources, pas à les remplacer.",
    },
    {
      q: "Le contenu rédigé avec l'IA est-il pénalisé par Google ?",
      a: "Google ne sanctionne pas un outil, mais un contenu fait pour manipuler le classement ou publié en masse sans valeur. Ses règles demandent un contenu utile, un auteur identifiable, et de la transparence sur l'automatisation quand elle compte pour le lecteur. Chez moi, chaque texte part de vos sources et d'un entretien, et il est signé par un auteur réel.",
    },
    {
      q: 'La rédaction suffit-elle pour être cité par les IA ?',
      a: "Non. Il faut aussi que les robots des IA accèdent au site, et que vos pages soient indexées par Google et par Bing. C'est l'objet de l'audit SEO et GEO. La rédaction vient ensuite, dans le suivi mensuel, sur les questions où les IA citent vos concurrents plutôt que vous.",
    },
    {
      q: 'Travaillez-vous sur place ou à distance ?',
      a: "Les deux. Je viens chez vous pour le cadrage, sans frais de déplacement en Ille-et-Vilaine et en Mayenne, parce qu'un entretien avec la personne qui sait vaut mieux que dix documents. L'écriture se fait ensuite à distance, avec un document partagé et un appel quand il faut trancher.",
    },
  ],
  liens: [
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  schema: {
    '@type': 'Service',
    name: 'Rédaction web SEO',
    serviceType: "Rédaction de pages de service et d'articles",
    areaServed: PROVIDER_AREA,
    isRelatedTo: { '@id': `${SITE_URL}/accompagnement-seo#offre` },
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC } from '@/lib/fiche-commun'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville, zone, GBP_CRITERES,
} from '@/lib/lieu-commun'

// Page de lieu, ville-siège et GEO (refonte/textes-lot-2b.md, partie B.1). Gabarit : lib/lieu-commun.ts.
// Reçoit la 301 de /consultant-geo-laval (config/redirections-seo.json, revue SEO du lot 2).

const PATH = '/consultant-seo-laval'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO et GEO à Laval (Mayenne)',
  "Consultant SEO et GEO à Laval, où est mon siège : être trouvé sur Google et cité par les IA en Mayenne. Prix affichés, rendez-vous sans frais.",
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Laval',
  etiquette: 'Laval · Mayenne · mon siège, rendez-vous sans frais',
  h1: 'Consultant SEO à Laval (Mayenne)',
  sousTitre: 'SEO et GEO : Google et réponses des IA',
  resume:
    "Vous dirigez une entreprise à Laval ou en Mayenne et votre site n'apporte pas assez de demandes ? Je suis consultant SEO à Laval. J'analyse votre site internet, vos concurrents et les mots-clés que tapent vos clients. Je bâtis ensuite une stratégie de référencement naturel : optimisation technique, contenu, netlinking. Vous gagnez un trafic qualifié sur Google et vous êtes cité par les IA. Audit SEO et GEO à 290 €, suivi mensuel dès 149 €. Premier échange de 30 minutes offert.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Mon siège est à Laval, et je travaille aussi depuis Rennes. Rendez-vous dans vos locaux, ici et dans toute la Mayenne, sans frais de déplacement.',
  carte: carteLieu('Mes prix en Mayenne'),
  blocs: [
    {
      type: 'section',
      id: 'pourquoi',
      titre: 'Pourquoi faire appel à un consultant SEO à Laval ?',
      paragraphes: [
        "À Laval, vos clients cherchent un artisan, un commerce ou un prestataire sur Google avant d'appeler. Si votre site n'apparaît pas, ils appellent un concurrent. Un consultant SEO améliore votre référencement naturel sur ces recherches locales. Je pars de vos objectifs : plus d'appels, plus de devis, plus de visites. J'analyse les requêtes tapées en Mayenne, la concurrence et l'état technique de votre site. Vous recevez un plan d'action classé par priorité. Vous travaillez avec une seule personne, joignable, qui se déplace dans vos locaux.",
      ],
    },
    {
      type: 'section',
      id: 'prestations',
      titre: 'Mes prestations SEO à Laval',
      liste: [
        "[Audit SEO et GEO](/prestations/consultant-seo-geo), 290 € : analyse technique, contenu, concurrence, plan d'action.",
        '[Accompagnement SEO mensuel](/accompagnement-seo), dès 149 € par mois : optimisation des pages, mesure des positions et du trafic.',
        '[Rédaction web](/redaction-web) : des contenus écrits pour vos mots-clés et pour vos clients.',
        "[Netlinking](/netlinking-relations-presse) : j'analyse votre profil de liens, puis je choisis les liens et les citations utiles à votre site. L'achat des liens reste à votre charge.",
        '[Google Ads](/consultant-google-ads), dès 149 € par mois de suivi : des demandes qualifiées pendant que le référencement monte.',
        '[Formation SEO et GEO](/formation-seo), 490 € la journée : votre équipe apprend à tenir le site elle-même.',
      ],
    },
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Laval ?',
      chapeau:
        "L'audit SEO et GEO coûte 290 €, l'accompagnement 149 € ou 290 € par mois, comme à Rennes ou à distance. Mon siège est ici : aucun frais de déplacement en Mayenne.",
      scene: {
        illustration: {
          nom: 'atelier-seo-geo',
          alt: 'Dessin : Aurélien Page anime un atelier devant un tableau où est dessinée une page de résultats, face à cinq participants.',
        },
        titre: 'Votre équipe veut tenir le site elle-même ?',
        texte: "Une journée dans vos locaux, avec votre site comme support : 490 € pour un groupe jusqu'à 6 personnes.",
        lien: { href: '/formation-seo', label: 'Voir la formation SEO et GEO' },
      },
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises de Laval ?',
      chapeau: "La stratégie change selon ce que vous vendez, et à qui. Le but reste le même : améliorer votre présence digitale là où l'on vous cherche.",
      liste: [
        '**Vous vendez autour de Laval** (commerce, artisan, cabinet, profession libérale) : la stratégie part du référencement local. Fiche Google Business Profile complète, avis, coordonnées identiques partout, une page par service.',
        "**Vous vendez loin de la Mayenne** (industrie, sous-traitance, agroalimentaire, numérique) : la priorité est le site. Une page par procédé, par produit ou par marché, avec ce qu'un acheteur vérifie avant d'appeler : capacités, normes qualité, délais, zones livrées.",
      ],
      suite: [
        "Laval accueille aussi Laval Virtual, un salon consacré à la réalité virtuelle et aux technologies immersives ([Laval Virtual](https://www.laval-virtual.com/)). Les acteurs de ce secteur vendent à des acheteurs qui ne les connaissent pas : ils commencent par chercher, sur Google puis auprès d'une IA.",
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients lavallois ?',
      paragraphes: [
        'Vos clients ne tapent pas « référencement ». Leurs mots-clés associent un besoin et une ville, ou ils posent une question entière à une IA. Voici le type de recherches que je relève pour une entreprise lavalloise :',
      ],
      liste: [
        '« plombier Laval », « expert-comptable Changé », « menuisier près de Saint-Berthevin » sur Google ;',
        "« Quel sous-traitant en usinage dans l'Ouest de la France ? » posée à ChatGPT ;",
        '« Quel avocat à Laval pour un litige commercial ? » posée à Perplexity ou dans les AI Overviews de Google.',
      ],
      suite: ['Ces questions servent d\'illustration ; elles ne sont pas tirées d\'un projet réel. La liste des mots-clés de votre activité se construit avec vous pendant le diagnostic.'],
    },
    {
      type: 'section',
      id: 'geo-laval',
      titre: 'Consultant GEO à Laval : être cité par ChatGPT et les IA',
      chapeau:
        'Le GEO consiste à faire citer votre entreprise dans les réponses de ChatGPT, Perplexity, Gemini et des AI Overviews de Google. Je le travaille en trois temps.',
      numerotee: true,
      liste: [
        `**Vérifier que les IA peuvent lire votre site.** OpenAI précise qu'un site qui bloque son robot OAI-SearchBot n'apparaît pas dans les réponses de recherche de ChatGPT ([OpenAI](${SRC.openai.href})). Un pare-feu ou un fichier robots.txt mal réglé suffit à vous rendre invisible.`,
        '**Rendre vos pages faciles à citer.** Une IA reprend un passage : une réponse claire, un prix, un délai, une zone desservie. Les pages qui répondent aux questions de vos clients, avec un auteur et des sources, sont plus faciles à reprendre.',
        '**Mesurer.** Chaque mois, je pose les mêmes questions aux IA et je note dans les résultats qui est cité. C\'est la [part de voix dans les IA](/reponses/part-de-voix-dans-les-ia).',
      ],
      suite: [
        'Je ne vends pas de GEO à part : il fait partie de la même stratégie, car une IA cite des pages que les moteurs ont déjà trouvées. Le GEO fait partie de l\'audit SEO et GEO à 290 € et du relevé de visibilité à 49 €. TVA non applicable, article 293 B du CGI.',
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO, agence SEO ou agence web à Laval ?',
      chapeau: 'Ces trois recherches se confondent souvent. Elles ne mènent pas au même prestataire.',
      tableau: {
        colonnes: ['Vous cherchez', 'Ce que fait ce prestataire', 'Quand le choisir'],
        lignes: [
          ['Une agence web à Laval', 'Elle conçoit et développe le site', "Vous n'avez pas de site, ou il faut le refaire"],
          ['Une agence SEO', 'Elle réunit des experts : référenceurs, rédacteurs et développeurs', 'Votre projet demande beaucoup de pages à produire'],
          ['Un consultant SEO', 'Il audite, recommande, suit les résultats, et travaille avec votre agence web ou votre développeur', 'Vous avez un site, et il ne vous amène pas de demandes'],
        ],
      },
      suite: [
        'Je travaille seul, et je le dis. Si vous avez déjà une agence web en Mayenne, je travaille avec elle : je lui remets une stratégie et des recommandations prêtes à appliquer, classées par priorité. La méthode pour comparer : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Vous voulez savoir ce que Google et les IA disent de votre entreprise lavalloise ? 30 minutes suffisent pour le voir.' },
    sectionResultats(
      `Sur une recherche locale, par exemple un métier et le mot « Laval », ${GBP_CRITERES}. Pour une entreprise basée en Mayenne qui vend sur place, la fiche Google compte donc autant que le site. Si vous vendez dans toute la France, c'est le site qui apporte d'abord le trafic.`,
    ),
    derouleLieu('Déroulé de la mission à Laval', {
      diagnostic: {
        texte: 'Dans vos locaux en Mayenne, en visio ou par téléphone. On fixe vos objectifs, puis on ouvre votre site et la carte de Google sur vos recherches, puis je vous dis si un relevé ou un audit vous serait utile.',
        duree: '30 minutes',
        livrable: '2 ou 3 actions prioritaires',
      },
      audit: {
        texte: 'Je vérifie que Google et les robots des IA lisent votre site, je relève vos positions et votre trafic sur les recherches lavalloises de vos clients et ce que ChatGPT, Perplexity et Gemini répondent sur votre métier.',
        duree: 'délai annoncé au diagnostic, avant tout engagement',
        livrable: 'rapport écrit et relevé des IA',
      },
      restitution: {
        texte: "Une réunion dans vos locaux en Mayenne, ou en visio. Je présente la stratégie et les actions dans l'ordre où les faire ; vous les appliquez seul, avec votre prestataire web ou avec moi.",
        duree: 'une réunion',
        livrable: "plan d'action classé par effet et par effort",
      },
      suivi: {
        texte: 'Fiche Google tenue à jour, une page de service par mois, contrôle technique, positions, trafic et citations dans les IA relevés chaque mois. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
        duree: "chaque mois, préavis d'un mois",
        livrable: 'compte rendu écrit, rendez-vous sur place ou appel',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant expert en SEO depuis 2020, ancien journaliste web. Mon siège est à Laval, et je travaille aussi depuis Rennes. Pour mesurer les résultats dans les IA, j'utilise Balise, un outil que j'ai construit, et je croise ses relevés avec les données de votre Search Console.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe.
    // À fournir : avis Google de la fiche Google Business Profile, deux ou trois avis nommés.
    // À fournir : cas mesuré sur un site d'Aurélien, captures Search Console datées avant et après.
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens autour de Laval ?",
      chapeau:
        'Sans frais de déplacement dans toute la Mayenne. Plus loin, à distance, ou sur place avec des frais de déplacement facturés en plus, au réel, annoncés avant le rendez-vous.',
      liste: [
        "**Laval et son agglomération** : Changé, Saint-Berthevin, Bonchamp-lès-Laval, L'Huisserie. Rendez-vous dans vos locaux, sans frais.",
        "**Évron et l'est du département** : sans frais.",
        '**Mayenne et le nord du département** : sans frais. Voir [consultant SEO à Mayenne](/consultant-seo-mayenne).',
        '**Château-Gontier-sur-Mayenne et le sud** : sans frais. Voir [consultant SEO à Château-Gontier](/consultant-seo-chateau-gontier).',
        '**Vitré** : entre Laval et Rennes, sans frais. Voir [consultant SEO à Vitré](/consultant-seo-vitre).',
        '**Le Mans et Angers** : à distance, ou sur place avec frais de déplacement au réel. Même offre, mêmes prix.',
      ],
      suite: [
        '[Consultant SEO à Rennes](/consultant-seo-rennes) · [Consultant SEO à Mayenne](/consultant-seo-mayenne) · [Consultant SEO à Château-Gontier](/consultant-seo-chateau-gontier) · [Consultant SEO à Vitré](/consultant-seo-vitre) · [Consultant SEO à distance](/consultant-seo-a-distance)',
      ],
    },
    {
      "type": "section",
      "id": "referencement-local-laval",
      "titre": "Référencement local à Laval : être trouvé par les clients lavallois",
      "paragraphes": [
        "Quand un client cherche un plombier, un expert-comptable ou une entreprise de transport à Laval, Google affiche d'abord la carte et les fiches d'établissement, puis les sites. Le référencement local consiste à travailler ces deux résultats en même temps : votre fiche Google et les pages de votre site.",
        "Je suis consultant SEO freelance, avec mon siège à Laval. Je travaille pour les entreprises lavalloises et mayennaises, de l'artisan à la PME industrielle ou agroalimentaire. Le référencement naturel de votre site, vos contenus et vos liens locaux forment une seule stratégie, suivie mois après mois."
      ],
      "liste": [
        "**Fiche Google** : catégories, services, photos, avis et réponses aux avis.",
        "**Pages locales** : une page par service, qui cite les communes que vous desservez, sans pages copiées en série.",
        "**Contenus** : les questions que posent vos clients lavallois, avec des réponses précises.",
        "**Netlinking local** : des liens depuis des sites de la Mayenne, comme des partenaires, des associations ou la presse locale."
      ],
      "suite": [
        "Mes prix sont affichés : pas de devis à attendre pour savoir combien coûte un consultant SEO à Laval. Le premier échange de 30 minutes est offert."
      ]
    },
  ],
  faq: [
    {
      "q": "Combien de temps faut-il pour être visible à Laval ?",
      "a": "Sur des recherches locales peu disputées, les premiers effets d'une fiche Google et de pages bien construites se voient souvent en quelques semaines. Sur des recherches plus concurrentielles en Mayenne, comptez plusieurs mois de référencement naturel. Je ne garantis aucune position : personne ne contrôle le classement de Google."
    },
    {
      q: 'Combien coûte un consultant SEO à Laval ?',
      a: "Chez moi, l'audit SEO et GEO coûte 290 € et le suivi mensuel 149 € par mois pour un site vitrine local, 290 € par mois pour un site plus grand ou un marché plus disputé. Le relevé de visibilité, à 49 €, permet de commencer plus petit. Mon siège est à Laval : aucun frais de déplacement en Mayenne. TVA non applicable, article 293 B du CGI. Ce sont des prix bas, assumés, sans date limite.",
    },
    {
      q: 'Quelle agence SEO choisir à Laval ?',
      a: "Une agence SEO à Laval mobilise une équipe et facture souvent un forfait plus élevé. Un consultant indépendant travaille en direct avec vous, à prix affiché. Comparez trois points : qui fait réellement le travail, ce qui est livré chaque mois, et le prix total sur un an.",
    },
    {
      q: 'Vous déplacez-vous dans nos locaux à Laval ?',
      a: "Oui, sans frais, à Laval, dans son agglomération et dans le reste de la Mayenne. C'est ma ville : le diagnostic, la restitution de l'audit ou un point de suivi peuvent se tenir chez vous. Entre deux rendez-vous, je travaille dans vos outils, avec les accès que vous me donnez.",
    },
    {
      q: 'Pour une PME lavalloise qui vend dans toute la France, par quoi commencer ?',
      a: "Par les pages qui décrivent ce que vous faites : un procédé, un produit, un marché par page, avec capacités, délais et zones livrées. C'est ce qu'un acheteur vérifie, et ce qu'une IA reprend quand on lui demande un fournisseur. L'audit SEO et GEO à 290 € dit quelles pages manquent et lesquelles Google ne trouve pas.",
    },
    {
      q: 'Travaillez-vous avec notre agence web à Laval ?',
      a: "Oui. Une agence web conçoit et fait évoluer votre site ; je regarde ce qu'il donne sur Google et dans les IA. Je remets à votre agence des recommandations écrites, classées par priorité, prêtes à appliquer. Avant une refonte, j'interviens en amont sur la structure des pages et les redirections, pour que le nouveau site garde ce que l'ancien avait gagné.",
    },
    {
      q: 'Combien de temps avant de voir des résultats ?',
      a: "Cela dépend de l'action. Google indique qu'une modification peut agir en quelques heures ou en plusieurs mois, et conseille d'attendre quelques semaines avant de juger un changement. La notoriété locale, faite d'avis et de mentions, se construit sur des mois. Je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.",
    },
    {
      q: 'Faites-vous aussi le GEO à Laval ?',
      a: "Oui. Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Je pose aux IA les questions de vos clients, je relève qui est cité et pourquoi, puis je vous dis quoi changer. Ce travail fait partie de l'audit SEO et GEO à 290 € et du relevé de visibilité à 49 €.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient" },
    { href: '/formation-seo', label: 'Formation SEO et GEO dans vos locaux' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/reponses/combien-coute-un-consultant-seo-a-laval', label: 'Combien coûte un consultant SEO à Laval ?' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { ville: 'Laval', departement: 'Mayenne' },
  schema: schemaLieu('Consultant SEO et GEO à Laval', [ville('Laval'), zone('Mayenne')], true),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

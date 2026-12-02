import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC } from '@/lib/fiche-commun'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville, zone, GBP_CRITERES,
} from '@/lib/lieu-commun'

// Page de lieu, ville-siège et GEO (refonte/textes-lot-2b.md, partie B.1). Gabarit : lib/lieu-commun.ts.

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
  h1: 'Consultant SEO et GEO à Laval (Mayenne)',
  resume:
    "Consultant SEO à Laval, je réalise l'audit SEO et GEO de votre site pour 790 €, puis un suivi à 390 € par mois pour un site vitrine local, ou 790 € par mois pour un site plus grand. Le but : sortir quand un client cherche votre métier à Laval, sur Google ou auprès d'une IA. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Mon siège est à Laval, et je travaille aussi depuis Rennes. Rendez-vous dans vos locaux à Laval et dans toute la Mayenne, sans frais de déplacement.',
  carte: carteLieu('Mes prix à Laval', true),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Laval ?',
      chapeau: "Les mêmes prix qu'à Rennes ou à distance. À Laval, le rendez-vous dans vos locaux ne coûte rien de plus.",
      restitution: 'dans vos locaux à Laval ou en visio',
      formation: true,
      scene: {
        illustration: {
          nom: 'atelier-seo-geo',
          alt: 'Dessin : Aurélien Page anime un atelier devant un tableau où est dessinée une page de résultats, face à cinq participants.',
        },
        titre: 'Votre équipe veut tenir le site elle-même ? Une journée suffit pour démarrer.',
        texte:
          "Je viens dans vos locaux à Laval avec votre site comme support. Votre équipe apprend à tenir la fiche Google, à écrire une page de service et à vérifier ce que les IA disent de vous. 890 € la journée pour un groupe jusqu'à 6 personnes.",
        lien: { href: '/formation-seo', label: 'Voir la formation SEO et GEO' },
      },
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises de Laval ?',
      chapeau: 'Le travail change selon ce que vous vendez, et à qui.',
      liste: [
        '**Vous vendez autour de Laval** (commerce, artisan, cabinet, profession libérale) : la priorité est le référencement local. Fiche Google complète, avis, coordonnées identiques partout, une page par service.',
        "**Vous vendez loin de la Mayenne** (industrie, sous-traitance, agroalimentaire, numérique) : la priorité est le site. Une page par procédé, par produit ou par marché, avec ce qu'un acheteur vérifie avant d'appeler : capacités, normes, délais, zones livrées.",
      ],
      suite: [
        "Laval accueille aussi Laval Virtual, un salon consacré à la réalité virtuelle et aux technologies immersives ([Laval Virtual](https://www.laval-virtual.com/)). Les entreprises de ce secteur vendent à des clients qui ne les connaissent pas : ils commencent par chercher, sur Google puis auprès d'une IA.",
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients lavallois ?',
      paragraphes: [
        'Vos clients ne tapent pas « référencement ». Ils tapent un besoin et une ville, ou posent une question entière à une IA. Voici le type de recherches que je relève pour une entreprise lavalloise :',
      ],
      liste: [
        '« plombier Laval », « expert-comptable Changé », « menuisier près de Saint-Berthevin » sur Google ;',
        "« Quel sous-traitant en usinage dans l'Ouest de la France ? » posée à ChatGPT ;",
        '« Quel avocat à Laval pour un litige commercial ? » posée à Perplexity ou dans les AI Overviews de Google.',
      ],
      suite: ['Ce sont des exemples de questions, pas des clients. Pour votre activité, je construis la liste avec vous pendant le diagnostic.'],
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
        '**Mesurer.** Je pose chaque mois les questions de vos clients aux IA et je note qui est cité. C\'est la [part de voix dans les IA](/reponses/part-de-voix-dans-les-ia).',
      ],
      suite: [
        'Je ne vends pas de GEO à part : une IA cite des pages que les moteurs ont déjà trouvées. Le GEO fait partie de l\'audit SEO et GEO à 790 € et du relevé de visibilité à 190 €. TVA non applicable, article 293 B du CGI.',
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
          ['Une agence SEO', 'Elle réunit référenceurs, rédacteurs et développeurs', 'Vous avez beaucoup de pages à produire'],
          ['Un consultant SEO', 'Il audite, recommande, suit les résultats, et travaille avec votre agence web ou votre développeur', 'Vous avez un site, et il ne vous amène pas de demandes'],
        ],
      },
      suite: [
        'Je travaille seul, et je le dis. Si vous avez déjà une agence web à Laval, je travaille avec elle : je lui remets des recommandations prêtes à appliquer, classées par priorité. La méthode pour comparer : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)',
      ],
    },
    { type: 'bandeau', texte: 'Vous voulez savoir ce que Google et les IA disent de votre entreprise lavalloise ? 30 minutes suffisent pour le voir.' },
    sectionResultats(
      `Sur une recherche locale, par exemple un métier suivi de « Laval », ${GBP_CRITERES}. Pour une entreprise qui vend en Mayenne, la fiche Google compte donc autant que le site. Pour une entreprise qui vend dans toute la France, c'est le site qui compte d'abord.`,
    ),
    derouleLieu({
      titre: 'Déroulé de la mission à Laval',
      etape1: 'Dans vos locaux à Laval, en visio ou par téléphone. Votre site, vos concurrents, ce que vous visez. Je vous dis si un relevé ou un audit vous serait utile.',
      restitution: 'une réunion, dans vos locaux à Laval ou en visio',
    }),
    quiRepond('Mon siège est à Laval, et je travaille aussi depuis Rennes.'),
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
        '[Rennes](/consultant-seo-rennes) · [Mayenne](/consultant-seo-mayenne) · [Château-Gontier](/consultant-seo-chateau-gontier) · [Vitré](/consultant-seo-vitre) · [À distance](/consultant-seo-a-distance)',
      ],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Laval ?',
      a: "Chez moi, l'audit SEO et GEO coûte 790 € et le suivi mensuel 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé. Le relevé de visibilité, à 190 €, permet de commencer plus petit. Mon siège est à Laval : aucun frais de déplacement en Mayenne. TVA non applicable, article 293 B du CGI.",
    },
    {
      q: 'Vous déplacez-vous dans nos locaux à Laval ?',
      a: 'Oui, sans frais de déplacement à Laval, dans son agglomération et dans le reste de la Mayenne. Mon siège est à Laval. Je viens pour le diagnostic si vous le souhaitez, pour la restitution de l\'audit et pour les réunions importantes. Le travail courant se fait à distance, avec un accès à vos outils et un appel chaque mois.',
    },
    {
      q: 'Pour une PME lavalloise qui vend dans toute la France, par quoi commencer ?',
      a: "Par les pages qui décrivent ce que vous faites : un procédé, un produit, un marché par page, avec capacités, délais et zones livrées. C'est ce qu'un acheteur vérifie, et ce qu'une IA reprend quand on lui demande un fournisseur. L'audit SEO et GEO à 790 € dit quelles pages manquent et lesquelles Google ne trouve pas.",
    },
    {
      q: 'Faites-vous aussi le GEO à Laval ?',
      a: "Oui. Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Je pose aux IA les questions de vos clients, je relève qui est cité et pourquoi, puis je vous dis quoi changer. Ce travail fait partie de l'audit SEO et GEO à 790 € et du relevé de visibilité à 190 €.",
    },
    {
      q: 'Travaillez-vous avec notre agence web à Laval ?',
      a: "Oui. Une agence web conçoit et fait évoluer votre site ; je regarde ce qu'il donne sur Google et dans les IA. Je remets à votre agence des recommandations écrites, classées par priorité, prêtes à appliquer. Avant une refonte, j'interviens en amont sur la structure des pages et les redirections, pour que le nouveau site garde ce que l'ancien avait gagné.",
    },
    {
      q: 'Combien de temps avant de voir des résultats ?',
      a: "Cela dépend de l'action. Une fiche Google corrigée ou une page débloquée peut agir vite. Une page réécrite se juge après quelques semaines, et la notoriété locale se construit sur des mois. Google conseille d'attendre quelques semaines avant de juger un changement. Je vous conseille 3 mois de suivi pour juger des premiers effets, sans vous y obliger.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient" },
    { href: '/formation-seo', label: 'Formation SEO et GEO dans vos locaux' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  renvoi: RENVOI_ADS,
  schema: schemaLieu('Consultant SEO et GEO à Laval', [ville('Laval'), zone('Mayenne')], true),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

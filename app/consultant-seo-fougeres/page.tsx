import { OffreLayout, type OffreData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import {
  LIEU_PARENT, LIEU_ECRIRE, lieuMetadata, carteLieu, sectionPrix, encartReleve, sectionResultats, derouleLieu, quiRepond, RENVOI_ADS, schemaLieu, ville,
} from '@/lib/lieu-commun'

// Page de lieu : rendre lisible un savoir-faire industriel (refonte/textes-lot-2b.md, partie B.5).
// Fait local vérifié le 02/12/2026 sur fougeres-agglo.bzh (industrie : 22 % des emplois).
// Phrase sur le prix de la rédaction retirée (décision d'Aurélien : format sans prix validé).

const PATH = '/consultant-seo-fougeres'

export const metadata = lieuMetadata(
  PATH,
  'Consultant SEO et GEO à Fougères',
  'Consultant SEO et GEO à Fougères : faire connaître votre savoir-faire sur Google et dans les réponses des IA. Prix affichés, sans frais de déplacement.',
)

const data: OffreData = {
  path: PATH,
  parent: LIEU_PARENT,
  nom: 'Fougères',
  etiquette: 'Fougères · pays de Fougères · rendez-vous sans frais',
  h1: 'Consultant SEO et GEO à Fougères',
  resume:
    "Consultant SEO à Fougères, je réalise l'audit SEO et GEO de votre site pour 790 €, puis un suivi à 390 € ou 790 € par mois si vous le souhaitez. Le but : qu'un acheteur qui ne vous connaît pas trouve votre savoir-faire sur Google et dans les réponses des IA. Premier échange : un diagnostic offert de 30 minutes.",
  secondaire: LIEU_ECRIRE,
  presence:
    'Siège à Laval, présent à Rennes. Rendez-vous dans vos locaux à Fougères et dans Fougères Agglomération, sans frais de déplacement.',
  carte: carteLieu('Mes prix à Fougères'),
  blocs: [
    sectionPrix({
      titre: 'Combien coûte un consultant SEO à Fougères ?',
      chapeau:
        "Pour une entreprise à fort savoir-faire, l'écriture des pages métiers pèse souvent plus que la technique. L'audit à 790 € dit lesquelles écrire d'abord ; le suivi complet à 790 € par mois comprend leur rédaction.",
      encart: encartReleve(
        'Vous voulez d\'abord savoir si votre spécialité est visible ?',
        "Le relevé à 190 € pose 10 questions d'acheteurs à 3 IA et suit 20 recherches autour du pays de Fougères. Il compare votre fiche Google et vos pages à celles de 3 concurrents, puis classe 5 actions. PDF sous 5 jours ouvrés, appel de 30 minutes, et 190 € déduits de l'audit commandé dans les 30 jours.",
      ),
    }),
    {
      type: 'section',
      id: 'pour-qui',
      titre: 'Pour quelles entreprises du pays de Fougères ?',
      chapeau:
        "Selon Fougères Agglomération, l'industrie représente 22 % des emplois du territoire ([Fougères Agglomération](https://fougeres-agglo.bzh/economie-et-emploi/trouver-un-emploi/reperes-economiques/)).",
      liste: [
        '**Industriels et sous-traitants** dont le savoir-faire est peu connu hors du pays de Fougères.',
        '**Entreprises agroalimentaires** qui vendent en Bretagne et au-delà.',
        '**Entreprises qui ouvrent leurs portes au public** et veulent être trouvées par les visiteurs.',
        "**Commerces et services du centre historique**, que l'on cherche sur la carte de Google.",
      ],
    },
    {
      type: 'section',
      id: 'exemples',
      titre: 'Quelles recherches de vos clients ?',
      tableau: {
        colonnes: ['Votre activité', 'Question que pose votre client'],
        lignes: [
          ['Industrie, électronique', '« Quel sous-traitant électronique en Bretagne pour une petite série ? »'],
          ['Agroalimentaire', '« Quels fabricants de produits laitiers en Ille-et-Vilaine ? »'],
          ["Visite d'entreprise", '« Que visiter autour du château de Fougères ? »'],
          ['Commerce, artisan', '« Quel menuisier de confiance à Fougères ? »'],
        ],
      },
      suite: ['Des exemples pour montrer la forme des questions, pas des clients. La liste de votre spécialité part de vos procédés : on la dresse ensemble pendant le diagnostic.'],
    },
    {
      type: 'section',
      id: 'savoir-faire',
      titre: 'Comment rendre un savoir-faire lisible pour Google et les IA ?',
      paragraphes: [
        "Avec une page par procédé ou par métier, qui répond d'abord à la question de l'acheteur, puis donne des éléments concrets : matériaux, capacités, tolérances, délais, photos de l'atelier. C'est exactement le passage qu'une IA peut reprendre quand on lui demande « qui fabrique cette pièce en Bretagne ? ». Beaucoup de sites résument tout cela en trois lignes.",
        "J'écris ces pages à partir de vous : un entretien avec la personne qui maîtrise le sujet, vos documents, vos photos. Vous validez le fond avant publication. Je n'invente aucune caractéristique. Voir [rédaction web](/redaction-web).",
      ],
    },
    {
      type: 'section',
      id: 'consultant-ou-agence',
      titre: 'Consultant SEO ou agence à Fougères ?',
      paragraphes: [
        "Une agence web refait un site ; une agence SEO produit des contenus en volume. Un consultant SEO part de ce que vous savez faire, vérifie ce que Google et les IA en montrent, et dit quelles pages écrire. Je travaille seul, et je viens à l'atelier : c'est là que se trouve la matière des pages. Si vous hésitez : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)",
      ],
    },
    { type: 'bandeau', texte: 'Un acheteur qui cherche votre procédé vous trouve-t-il ? On le vérifie en 30 minutes.' },
    sectionResultats(
      "Une page métier bien écrite vise des acheteurs qui cherchent dans toute la France : elle se juge sur plusieurs mois. Pour un commerce du centre historique, la fiche Google joue un rôle plus direct, mais aucun délai n'est garanti.",
    ),
    derouleLieu('Déroulé de la mission à Fougères', {
      diagnostic: {
        texte: 'Dans vos locaux à Fougères, en visio ou par téléphone. Vos marchés, vos pages actuelles, ce que les IA répondent sur votre spécialité.',
        duree: '30 minutes',
        livrable: 'les pages qui manquent le plus',
      },
      audit: {
        texte: "Ce que Google et les IA montrent de votre spécialité, procédé par procédé ; ce que vos pages disent, et ce qu'elles taisent ; l'accès des robots au site.",
        duree: "délai précisé avant l'accord",
        livrable: 'rapport et liste des pages métiers à écrire',
      },
      restitution: {
        texte: "Dans vos locaux, de préférence avec une visite de l'atelier, ou en visio. Pour chaque page à écrire : la question de l'acheteur à laquelle elle répond.",
        duree: 'une réunion',
        livrable: 'plan de pages classé par priorité',
      },
      suivi: {
        texte: "Dans le suivi complet, j'écris les pages métiers à partir d'entretiens avec vos équipes, et je mesure ce que Google et les IA en reprennent. Les deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).",
        duree: "mensuel, préavis d'un mois",
        livrable: 'pages rédigées, compte rendu, appel',
      },
    }),
    quiRepond(
      "Aurélien Page, consultant SEO depuis 2020. Ancien journaliste, j'écris à partir d'entretiens : c'est utile pour mettre un savoir-faire en mots. Je viens à Fougères sans frais depuis Rennes ou Laval.",
    ),
    // Bloc « Preuves » masqué tant qu'aucune preuve n'existe (avis Google, cas mesuré : à fournir).
    {
      type: 'section',
      id: 'villes',
      titre: "Où j'interviens autour de Fougères ?",
      chapeau: "Sans frais de déplacement dans Fougères Agglomération et le nord de l'Ille-et-Vilaine.",
      liste: [
        "**Fougères** : rendez-vous dans vos locaux ou à l'atelier.",
        '**Saint-Aubin-du-Cormier et Louvigné-du-Désert** : sans frais.',
        '**Vitré** : sans frais. Voir [consultant SEO à Vitré](/consultant-seo-vitre).',
        '**Mayenne et le nord de la Mayenne** : sans frais. Voir [consultant SEO à Mayenne](/consultant-seo-mayenne).',
      ],
      suite: ['[Consultant SEO à Rennes](/consultant-seo-rennes) · [Consultant SEO à Vitré](/consultant-seo-vitre) · [Consultant SEO à Mayenne](/consultant-seo-mayenne)'],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Fougères ?',
      a: "Chez moi, l'audit SEO et GEO coûte 790 €. Pour écrire et suivre vos pages métiers chaque mois, le suivi complet coûte 790 € par mois ; pour un site vitrine local, le suivi coûte 390 € par mois. Le relevé de visibilité, à 190 €, permet de commencer plus petit. Aucun frais de déplacement à Fougères. TVA non applicable, article 293 B du CGI. Ce sont des tarifs de lancement, valables pour mes 10 premiers clients ou jusqu'au 31 mars 2027.",
    },
    {
      q: "Comment présenter un savoir-faire technique pour qu'une IA le cite ?",
      a: "Avec une page par métier ou par procédé, qui répond d'abord à la question de l'acheteur, donne des éléments concrets comme les matériaux, les capacités et les délais, et indique qui parle. Une IA reprend un passage précis, pas une page vague. Plus la réponse est exacte et vérifiable, plus elle a de chances d'être reprise.",
    },
    {
      q: 'Nos clients nous connaissent déjà : à quoi bon ?',
      a: "À être trouvé par ceux qui ne vous connaissent pas encore : un nouvel acheteur, un donneur d'ordre qui change de fournisseur, un candidat. Ces personnes cherchent sur Google et posent de plus en plus la question à une IA, qui ne cite que les entreprises qu'elle trouve décrites précisément en ligne.",
    },
    {
      q: 'Pouvez-vous écrire sur un procédé technique sans le connaître ?',
      a: "J'écris à partir de vous : un entretien avec la personne qui maîtrise le sujet, vos documents, vos photos. Ancien journaliste, je sais poser les questions qu'un acheteur se pose. Vous validez le fond avant publication, et je n'invente aucune caractéristique.",
    },
    {
      q: 'Intervenez-vous à Saint-Aubin-du-Cormier et à Louvigné-du-Désert ?',
      a: "Oui, sans frais de déplacement, comme à Fougères et dans le reste du nord de l'Ille-et-Vilaine. Pour écrire une page métier, rien ne remplace une heure dans l'atelier avec la personne qui connaît le procédé. Les relevés et le suivi, eux, se font à distance.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient" },
    { href: '/redaction-web', label: 'Rédaction web : pages de service et articles' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  renvoi: RENVOI_ADS,
  lieu: { ville: 'Fougères', departement: 'Ille-et-Vilaine' },
  schema: schemaLieu('Consultant SEO et GEO à Fougères', [ville('Fougères'), ville('Saint-Aubin-du-Cormier'), ville('Louvigné-du-Désert')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

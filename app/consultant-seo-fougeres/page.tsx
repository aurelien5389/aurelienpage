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
      chapeau: "Pour une entreprise à fort savoir-faire, l'écriture des pages métiers pèse souvent plus que la technique. L'audit dit lesquelles écrire d'abord.",
      restitution: 'dans vos locaux à Fougères ou en visio',
      encart: encartReleve('du pays de Fougères'),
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
      suite: ['Ce sont des exemples de questions, pas des clients. Je construis votre liste avec vous pendant le diagnostic.'],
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
        "Une agence web refait un site ; une agence SEO produit des contenus en volume. Un consultant SEO part de ce que vous savez faire, vérifie ce que Google et les IA en montrent, et dit quelles pages écrire. Je travaille seul, et je viens à l'atelier : c'est là que se trouve la matière des pages. Pour comparer : [Consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)",
      ],
    },
    { type: 'bandeau', texte: 'Un acheteur qui cherche votre procédé vous trouve-t-il ? On le vérifie en 30 minutes.' },
    sectionResultats(
      'Une page métier bien écrite vise des acheteurs qui cherchent dans toute la France : elle se juge sur plusieurs mois. Une fiche Google corrigée, pour un commerce du centre, se voit plus vite.',
    ),
    derouleLieu({
      titre: 'Déroulé de la mission à Fougères',
      etape1: 'Dans vos locaux à Fougères, en visio ou par téléphone. Vos marchés, vos pages actuelles, ce que les IA répondent sur votre spécialité.',
      restitution: "une réunion dans vos locaux, de préférence avec une visite de l'atelier, ou en visio",
    }),
    quiRepond("Ancien journaliste, j'écris à partir d'entretiens : c'est utile pour mettre un savoir-faire en mots."),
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
      suite: ['[Rennes](/consultant-seo-rennes) · [Vitré](/consultant-seo-vitre) · [Mayenne](/consultant-seo-mayenne)'],
    },
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO à Fougères ?',
      a: "Chez moi, l'audit SEO et GEO coûte 790 € et le suivi mensuel 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé. Le relevé de visibilité coûte 190 €. Aucun frais de déplacement à Fougères ni dans Fougères Agglomération. TVA non applicable, article 293 B du CGI.",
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
      a: "Oui, sans frais de déplacement, comme à Fougères et dans le reste du nord de l'Ille-et-Vilaine. Je viens pour le diagnostic si vous le souhaitez, pour la restitution de l'audit et pour les réunions importantes. Le travail courant se fait à distance, avec un accès à vos outils et un appel chaque mois.",
    },
  ],
  liens: [
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient" },
    { href: '/redaction-web', label: 'Rédaction web : pages de service et articles' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  renvoi: RENVOI_ADS,
  schema: schemaLieu('Consultant SEO et GEO à Fougères', [ville('Fougères'), ville('Saint-Aubin-du-Cormier'), ville('Louvigné-du-Désert')]),
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <OffreLayout data={data} />
}

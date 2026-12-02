import type { Lien, Reponse } from './types'
import { S } from './sources'

// Refonte 2027, dossier « Netlinking et citations ».
// Sources ouvertes et vérifiées le 02/12/2026 : règles relatives au spam, page Google sur les liens sortants.
const GOOGLE_LIENS: Lien = {
  href: 'https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links',
  label: 'Google Search Central : qualifier ses liens sortants (rel="sponsored")',
}

const r: Reponse = {
  slug: 'qu-est-ce-que-le-netlinking',
  question: "Qu'est-ce que le netlinking ?",
  theme: 'Comprendre le GEO',
  titre: "Qu'est-ce que le netlinking ?",
  metaDescription:
    "Le netlinking consiste à obtenir des liens d'autres sites vers le vôtre. Liens naturels, relations presse, articles sponsorisés : les méthodes et la règle de Google.",
  reponse:
    "Le **netlinking** consiste à obtenir des **liens d'autres sites vers le vôtre**, aussi appelés backlinks. Ces liens peuvent être naturels, venir de relations presse ou d'articles sponsorisés. Google accepte les liens payés s'ils sont signalés par **rel=\"sponsored\"** ou **rel=\"nofollow\"**. Les mentions de votre marque comptent aussi pour les IA.",
  sections: [
    {
      h2: 'À quoi sert le netlinking ?',
      corps: `À montrer que d'autres sites parlent de vous. Un lien venu d'un site de votre métier ou de votre région envoie des visiteurs, fait connaître votre nom et sert de signal aux moteurs de recherche.

Le netlinking complète le travail sur votre propre site, il ne le remplace pas. Un site lent ou pauvre en contenu ne gagne rien à recevoir des liens. Avant toute campagne, faites le point sur les liens que vous avez déjà et sur ceux de vos concurrents : la méthode est dans [l'audit de netlinking](/blog/audit-netlinking).`,
    },
    {
      h2: 'Comment obtenir des liens vers son site ?',
      corps: `De trois façons, du plus naturel au plus encadré :

1. **Les liens naturels** : un partenaire, un fournisseur, une association ou un client cite votre site parce que votre contenu lui est utile. Vous ne payez rien.
2. **Les relations presse** : vous proposez une information, un avis d'expert ou une actualité à un journaliste ou à un média local. Le média décide seul de publier et de mettre un lien.
3. **Les articles sponsorisés** : vous payez un site pour publier un article qui parle de vous, en direct ou via une plateforme de netlinking.

Les deux premières façons demandent du temps. La troisième va plus vite, mais elle obéit à une règle de Google.`,
    },
    {
      h2: 'Que dit Google des liens achetés ?',
      corps: `Google compte l'achat ou la vente de liens destinés au classement parmi les pratiques de spam. Il accepte les liens publicitaires et sponsorisés s'ils portent l'attribut rel="nofollow" ou rel="sponsored" ([Google Search Central](${S.googleSpam.href})). Pour un lien payé, Google préfère la valeur sponsored ([Google Search Central](${GOOGLE_LIENS.href})).

La différence entre ces attributs est expliquée dans [quelle différence entre un lien dofollow, nofollow et sponsored](/reponses/lien-dofollow-nofollow-sponsored). Les risques d'un lien acheté sans signalement sont détaillés dans [acheter des backlinks : les risques avec Google](/blog/acheter-backlinks-risques-google).`,
    },
    {
      h2: 'Le netlinking compte-t-il pour les IA ?',
      corps: `Oui, par les mentions plus que par les liens eux-mêmes. Quand ChatGPT cherche sur le web, sa réponse peut citer les sites utilisés, avec un lien vers chacun ([Aide OpenAI](${S.openaiSearch.href})). Un article qui cite votre marque sur un site consulté par les IA peut donc nourrir leurs réponses.

Une étude de Muck Rack relève qu'environ 94 % des liens cités par les IA viennent de médias non payants ([Muck Rack, Generative Pulse, décembre 2025](https://media.muckrack.com/static/reports/2025/MuckRack-GenerativePulse2025-1.pdf)). Je vise donc des sites que les IA citent déjà sur les questions de vos clients, sans garantie de citation.`,
    },
  ],
  tableau: {
    titre: 'Les façons d\'obtenir des liens',
    colonnes: ['Méthode', 'Principe', 'Attribut attendu', 'Point d\'attention'],
    lignes: [
      ['Liens naturels', 'Un site vous cite de lui-même', 'Aucun', 'Lent, dépend de la qualité de vos contenus'],
      ['Relations presse', 'Un média publie votre information', 'Aucun, si le média n\'est pas payé', 'Le média décide seul du lien'],
      ['Articles sponsorisés', 'Vous payez la publication', 'rel="sponsored" (ou nofollow)', 'Sans attribut, Google y voit du spam'],
      ['Partenaires et annuaires sérieux', 'Fiche ou page partenaire', 'Aucun, sans contrepartie', 'Les échanges de liens excessifs sont du spam'],
    ],
  },
  sources: [S.googleSpam, GOOGLE_LIENS, S.openaiSearch],
  fiche: {
    href: '/netlinking-relations-presse',
    label: 'Netlinking : achat de liens et de citations pour les IA',
    texte:
      'Je sélectionne les sites que Google et les IA lisent dans votre thématique, et vous validez chaque article avant sa commande.',
  },
  faq: [
    {
      q: 'Quelle différence entre netlinking et backlink ?',
      a: "Un backlink est un lien d'un autre site vers le vôtre. Le netlinking est le travail qui consiste à obtenir ces liens, puis à les suivre dans le temps.",
    },
    {
      q: 'Le netlinking est-il interdit par Google ?',
      a: "Non. Google sanctionne les liens créés surtout pour manipuler le classement, comme les liens achetés sans signalement. Un lien naturel, un article de presse ou un article sponsorisé signalé par rel=\"sponsored\" respectent ses règles.",
    },
    {
      q: 'Combien coûte le netlinking ?',
      a: "Cela dépend des sites choisis et de la méthode. Les repères publics sont réunis dans [combien coûte un backlink](/reponses/combien-coute-un-backlink).",
    },
  ],
  voirAussi: ['combien-coute-un-backlink', 'lien-dofollow-nofollow-sponsored'],
  publie: '2026-12-02',
}

export default r

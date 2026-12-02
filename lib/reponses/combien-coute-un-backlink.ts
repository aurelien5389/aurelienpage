import type { Lien, Reponse } from './types'
import { S } from './sources'
import { LANCEMENT, TVA } from '@/lib/fiche-commun'

// Refonte 2027, refonte/cocons-2027.md partie 4, page n° 8 (dossier « Netlinking et citations »).
// Fourchettes publiques : refonte/textes-netlinking.md (sources des plateformes, consultées le 02/12/2026)
// et refonte/benchmark-netlinking.md. Seule Linkavista publie une fourchette ; les autres plateformes n'affichent aucun prix public.
// Prix des articles distinct des honoraires, payé directement par le client, sans marge.
const LINKAVISTA = 'https://www.linkavista.com/fr'
const DIX_MILLE_HEURES = 'https://www.dixmilleheures.fr/comparateur/plateformes-netlinking'
const FABRIQUE_DU_NET = 'https://www.lafabriquedunet.fr/agences/pages/agences-netlinking/tarifs'
const GOOGLE_LIENS: Lien = {
  href: 'https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links',
  label: 'Google Search Central : qualifier ses liens sortants (rel="sponsored")',
}
const GOOGLE_LINK_SPAM: Lien = {
  href: 'https://developers.google.com/search/blog/2021/07/link-tagging-and-link-spam-update',
  label: 'Google Search Central, blog : balisage des liens et mise à jour contre le spam de liens (2021)',
}

const r: Reponse = {
  slug: 'combien-coute-un-backlink',
  question: 'Combien coûte un backlink ?',
  theme: 'Tarifs',
  titre: 'Combien coûte un backlink ?',
  metaDescription:
    "De 1 € à plus de 1 000 € selon le site. Les fourchettes publiques des plateformes de netlinking, les règles de Google sur les liens achetés, et mes honoraires.",
  reponse:
    "Un **backlink acheté coûte de 1 € à plusieurs centaines d'euros** selon le site, et **1 000 € ou plus** sur un média de presse nationale ; un lien de qualité, sur un site qui a du trafic, se situe autour de **150 à 400 €**. Google demande qu'un lien payé soit signalé par l'attribut **rel=\"sponsored\"**, sinon il le considère comme du spam.",
  sections: [
    {
      h2: "Combien coûte un lien sur les plateformes de netlinking ?",
      corps: `Chaque site fixe son prix, et la plupart des plateformes ne publient aucune grille. Les repères publics, relevés en décembre 2026 :

- **Linkavista** annonce des liens à partir de 1 €, jusqu'à plusieurs centaines d'euros pour les sites les plus suivis, prix fixés par chaque éditeur ([Linkavista](${LINKAVISTA}), consulté en décembre 2026).
- **Un comparatif des plateformes** publié en mai 2026 estime un lien de qualité, sur un site qui a du trafic, entre 150 et 400 €, et un lien sur un média de presse nationale à 1 000 € ou plus ([Dix mille heures](${DIX_MILLE_HEURES}), mai 2026).
- **Paper.club, Getfluence, RocketLinks, Semjuice** : aucun prix public ; les prix apparaissent site par site, une fois connecté.

Pour une campagne confiée à une agence, La Fabrique du Net relève des budgets déclarés de 4 000 à 10 000 € pour du netlinking éditorial, hors taxes ([La Fabrique du Net](${FABRIQUE_DU_NET}), consulté en décembre 2026). Ce montant réunit le prix des liens et le travail de l'agence.`,
    },
    {
      h2: "Qu'est-ce qui fait varier le prix d'un backlink ?",
      corps: `L'audience réelle du site, bien plus que son score dans les outils. Quatre critères comptent :

1. **Le trafic et les lecteurs** : un site lu, avec des articles qui ne sont pas tous sponsorisés, se vend plus cher.
2. **La thématique** : un site de votre métier ou de votre région vaut plus qu'un site généraliste qui publie sur tout.
3. **Le type de média** : un titre de presse coûte plus cher qu'un blog.
4. **La plateforme** : le même site est parfois vendu sur plusieurs plateformes, à des prix différents.

Le prix le plus bas n'est pas le bon critère. Un lien à 20 € sur un site sans lecteurs ne vous apporte rien. Avant d'acheter, vérifiez vos liens actuels et ceux de vos concurrents : la méthode est dans [l'audit SEO, liens entrants compris](/blog/audit-seo).`,
    },
    {
      h2: 'Que dit Google des liens achetés ?',
      corps: `Google compte l'achat ou la vente de liens destinés au classement parmi les pratiques de spam. Il les accepte pour la publicité s'ils portent l'attribut rel="nofollow" ou rel="sponsored" ([Google Search Central](${S.googleSpam.href})). Pour un lien payé, la valeur sponsored est celle que Google préfère ([Google Search Central](${GOOGLE_LIENS.href})).

Google peut aussi agir, par ses algorithmes ou à la main, contre les sites qui publient ou obtiennent trop d'articles sponsorisés ou invités sans ce signalement ([Google Search Central, 2021](${GOOGLE_LINK_SPAM.href})).

Concrètement, vous avez deux choix. Un article signalé sert la mention de votre marque et ses lecteurs, sans effet direct sur le classement Google. Un lien non signalé peut avoir plus d'effet, avec ce risque. Le choix vous revient, en connaissance de cause.`,
    },
    {
      h2: 'Combien coûte une campagne de liens avec moi ?',
      corps: `Mes honoraires et le prix des articles sont séparés. Je choisis les sites, vous payez les articles directement.

- **Plan liens et citations : 390 €, une fois.** Votre thématique et les liens de 3 concurrents, les sources citées par les IA sur 10 questions, 30 sites sélectionnés avec leur prix, les ancres et un plan sur 6 mois avec le budget d'articles à prévoir.
- **Campagne liens et citations : 390 € par mois**, sans engagement. Jusqu'à 5 articles ou mentions préparés par mois, commandés seulement après votre accord écrit, site par site, puis contrôlés.
- **Prix des articles** : en plus, payé directement par vous à la plateforme ou au site, **sans marge de ma part**. Je vous montre chaque site et son prix avant la commande.

${TVA} ${LANCEMENT} Je ne promets ni position, ni trafic, ni citation par une IA.`,
    },
  ],
  tableau: {
    titre: "Prix d'un backlink : les repères publics",
    colonnes: ['Type de lien', 'Prix relevé', 'Source'],
    lignes: [
      ["Lien d'entrée de gamme", 'À partir de 1 €', 'Linkavista, décembre 2026'],
      ['Lien sur un site premium', "Jusqu'à plusieurs centaines d'euros", 'Linkavista, décembre 2026'],
      ['Lien de qualité, site avec trafic', '150 à 400 €', 'Dix mille heures, mai 2026'],
      ['Média de presse nationale', '1 000 € ou plus', 'Dix mille heures, mai 2026'],
      ['Campagne éditoriale en agence', '4 000 à 10 000 € hors taxes', 'La Fabrique du Net, décembre 2026'],
    ],
  },
  sources: [S.googleSpam, GOOGLE_LIENS, GOOGLE_LINK_SPAM],
  fiche: {
    href: '/netlinking-relations-presse',
    label: 'Netlinking : liens et citations pour les IA',
    texte:
      "Plan à 390 €, campagne à 390 € par mois, prix des articles payé directement par vous, sans marge. Pour savoir quels sites valent leur prix dans votre thématique, réservez le **diagnostic offert de 30 minutes**.",
  },
  faq: [
    {
      q: 'Faut-il acheter des backlinks ?',
      a: "Pas toujours. Pour une PME locale, quelques liens de partenaires, d'annuaires sérieux et de la presse locale suffisent souvent, sans rien acheter. L'achat devient utile sur une requête disputée, quand les concurrents ont nettement plus de liens. Le risque doit être connu avant : Google considère comme du spam les liens payés non signalés.",
    },
    {
      q: "Qu'est-ce qu'un lien sponsorisé ?",
      a: 'Un lien payé, signalé dans le code de la page par l\'attribut rel="sponsored". Google le demande pour tout lien publicitaire ou placement payant. Le lien reste visible et cliquable pour les lecteurs, mais Google ne le suit généralement pas pour le classement.',
    },
    {
      q: 'Combien de backlinks faut-il par mois ?',
      a: "Il n'y a pas de nombre universel. Cela dépend de votre thématique, de vos concurrents et de votre budget. Quelques articles sur des sites de votre métier et de votre région pèsent souvent plus que des dizaines de liens sans lecteurs. Ma campagne en prépare jusqu'à 5 par mois.",
    },
    {
      q: 'Un backlink aide-t-il à être cité par les IA ?',
      a: "Il peut y contribuer, sans garantie. Les IA s'appuient sur ce que d'autres sites disent de vous, et citent surtout des médias qu'elles n'ont pas payés. Je vise donc des sites que les IA citent déjà sur les questions de vos clients. Les chiffres et leurs limites sont sur la page [netlinking](/netlinking-relations-presse).",
    },
  ],
  voirAussi: ['combien-coute-un-audit-seo', 'comment-etre-cite-par-chatgpt-et-perplexity', 'combien-coute-un-suivi-seo'],
  publie: '2026-12-02',
}

export default r

import type { Reponse } from './types'
import { S } from './sources'
import { LANCEMENT, TVA, SUIVI_LOCAL_DESCRIPTION } from '@/lib/fiche-commun'

// Mission 5 (04/12/2026). Prix et faits repris du site : cartes de prix et FAQ de /consultant-seo-laval,
// /accompagnement-seo et /reponses/combien-coute-un-suivi-seo. Aucun chiffre de marché ici : ils sont sur /cout-prestation-seo.

// Relevé Balise du 08/12/2026 : H1 aligné sur la question posée aux IA, ville gardée (décision du 09/12/2026).
// La même question sans ville est traitée par /reponses/combien-coute-un-suivi-seo.
const r: Reponse = {
  slug: 'combien-coute-un-consultant-seo-a-laval',
  question: 'Combien coûte un consultant SEO par mois à Laval ?',
  theme: 'Tarifs',
  titre: "Prix d'un consultant SEO à Laval : audit et suivi",
  metaDescription:
    'À Laval, mon audit SEO et GEO coûte 790 €, le suivi 390 € ou 790 € par mois, le relevé 190 €. Ce que comprend chaque prix et ce qui fait varier le budget.',
  reponse:
    "À Laval, mon **suivi SEO coûte 390 € par mois** pour un site vitrine local, ou **790 € par mois** pour un site plus grand, sans engagement. Il commence par un **audit SEO et GEO à 790 €**. Le premier échange de 30 minutes est offert. TVA non applicable, article 293 B du CGI.",
  sections: [
    {
      h2: 'Que fait un consultant SEO chaque mois ?',
      corps: `Il applique le plan de l'audit, puis il mesure. Chaque mois, dans mon suivi :

1. **La fiche Google Business Profile** : publications, photos, réponses aux avis.
2. **Les pages du site** : une page de service ou de ville créée ou réécrite, pour Laval et la Mayenne.
3. **La technique** : contrôle du site et corrections simples, pour que Google et Bing explorent et indexent vos pages ([Bing Webmaster Guidelines](${S.bingGuidelines.href})).
4. **Les réponses des IA** : ce que ChatGPT, Perplexity et Gemini répondent aux questions de vos clients.
5. **Le compte rendu** : ce qui a été fait, ce qui a bougé, ce qui vient ensuite.

Le prix mensuel sans ville et le détail des deux niveaux : [combien coûte un consultant SEO par mois ?](/reponses/combien-coute-un-suivi-seo) Le travail complet est décrit sur la page [consultant SEO et GEO](/prestations/consultant-seo-geo).`,
    },
    {
      h2: 'Que comprend chaque prix ?',
      corps: `Chaque prix correspond à un livrable précis, annoncé avant le premier appel.

- **Relevé de visibilité, 190 €** : vos positions sur 20 recherches locales, l'état de votre fiche Google, les réponses de 3 IA à 10 questions de vos clients, la comparaison avec 3 concurrents et 5 actions classées. Vous recevez un PDF et un appel de 30 minutes, sous 5 jours ouvrés. Le relevé est déduit de l'audit commandé sous 30 jours.
- **Audit SEO et GEO, 790 €** : la technique du site, les contenus, les mots-clés, la présence locale et les citations dans les IA, puis un plan d'action classé par effet et par effort. La restitution se fait dans vos locaux à Laval ou en visio.
- **Suivi local, 390 € par mois** : ${SUIVI_LOCAL_DESCRIPTION.charAt(0).toLowerCase()}${SUIVI_LOCAL_DESCRIPTION.slice(1)}
- **Suivi complet, 790 € par mois** : tout le suivi local, avec plus de contenus, plus de technique, plus de recherches suivies, des démarches pour obtenir des liens locaux et un point régulier sur vos concurrents.

Le détail des deux niveaux de suivi est sur la page [accompagnement SEO mensuel](/accompagnement-seo). ${TVA} ${LANCEMENT}`,
    },
    {
      h2: "Qu'est-ce qui fait varier le budget ?",
      corps: `La taille du site et la concurrence sur vos recherches, pas la ville. Mes prix sont les mêmes à Laval, à Rennes ou à distance.

1. **Le niveau de suivi.** Un site vitrine qui vise Laval et la Mayenne relève en général du suivi local à 390 € par mois. Un site plus grand, ou un marché plus disputé, demande le suivi complet à 790 € par mois.
2. **Votre point de départ.** Le relevé à 190 € suffit pour savoir où vous en êtes. L'audit à 790 € devient utile quand il faut un plan complet.
3. **Ce qui n'est pas compris.** La création ou la refonte du site, l'achat de liens et la publicité restent hors de ces prix. La publicité Google Ads a son propre suivi, dès 290 € par mois, budget publicitaire en plus.
4. **Les déplacements.** Mon siège est à Laval : les rendez-vous en Mayenne se font sans frais de déplacement.

Les repères du marché, du site vitrine au site e-commerce, sont rassemblés dans [combien coûte une prestation SEO](/cout-prestation-seo).`,
    },
    {
      h2: 'Consultant ou agence SEO à Laval : quelle différence de prix ?',
      corps: `Je ne peux parler avec certitude que de ma façon de facturer : des prix fermes, affichés avant le premier appel, et un suivi sans engagement de durée. Les repères de prix du marché, avec leurs sources, sont rassemblés dans [combien coûte une prestation SEO](/cout-prestation-seo).

Le bon choix dépend de votre besoin. Une agence web conçoit et développe le site. Une agence SEO réunit référenceurs, rédacteurs et développeurs, utile quand beaucoup de pages sont à produire. Un consultant SEO audite, recommande et suit les résultats, et travaille avec votre agence web ou votre développeur. Avec moi, vous avez un seul interlocuteur : la personne qui fait l'audit est celle qui vous présente le plan et qui suit les résultats.

Pour comparer deux propositions, regardez qui fait réellement le travail, ce qui est livré chaque mois et le prix total sur un an. Google conseille aussi de demander des exemples de travaux et les résultats attendus, dans quel délai ([Google Search Central](${S.googleSeo.href})). Ma méthode et mes prix à Laval sont détaillés sur la page [consultant SEO à Laval](/consultant-seo-laval).`,
    },
  ],
  tableau: {
    titre: 'Mes prix à Laval',
    colonnes: ['Offre', 'Ce que vous recevez', 'Prix'],
    lignes: [
      ['Diagnostic', '30 minutes en visio, par téléphone ou dans vos locaux, 2 ou 3 actions prioritaires', 'Offert'],
      ['Relevé de visibilité', '20 recherches locales, fiche Google, 3 IA sur 10 questions, 3 concurrents, 5 actions', '190 €'],
      ['Audit SEO et GEO', "Technique, contenus, mots-clés, présence locale, citations dans les IA, plan d'action", '790 €'],
      ['Suivi local', 'Site vitrine local : fiche Google, une page par mois, contrôle technique, compte rendu', '390 € par mois'],
      ['Suivi complet', 'Site plus grand ou marché plus disputé : plus de contenus, de technique et de suivi', '790 € par mois'],
    ],
  },
  sources: [S.googleSeo, S.googleStarter, S.bingGuidelines],
  fiche: {
    href: '/consultant-seo-laval',
    label: 'Consultant SEO à Laval',
    texte:
      'Audit SEO et GEO à 790 €, suivi dès 390 € par mois, rendez-vous sans frais en Mayenne. Pour savoir par où commencer, réservez le **diagnostic offert de 30 minutes**.',
  },
  faq: [
    {
      q: 'Le déplacement dans nos locaux à Laval est-il facturé ?',
      a: "Non. Mon siège est à Laval : le diagnostic, la restitution de l'audit ou un point de suivi peuvent se tenir chez vous, sans frais de déplacement, à Laval et dans toute la Mayenne.",
    },
    {
      q: 'Le suivi mensuel engage-t-il sur une durée ?',
      a: "Non. Le suivi est sans engagement, avec un préavis d'un mois. Vous pouvez changer de niveau d'un mois sur l'autre. Je conseille trois mois pour juger des premiers effets, sans vous y obliger.",
    },
    {
      q: 'Ces prix vont-ils changer ?',
      a: "Ce sont des tarifs de lancement : ils valent pour mes 10 premiers clients ou jusqu'au 31 mars 2027, au premier des deux termes. TVA non applicable, article 293 B du CGI.",
    },
  ],
  voirAussi: ['combien-coute-un-audit-seo', 'combien-coute-un-suivi-seo', 'qu-est-ce-que-le-referencement-local'],
  publie: '2026-12-04',
}

export default r

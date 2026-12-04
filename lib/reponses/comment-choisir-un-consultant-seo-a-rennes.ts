import type { Reponse } from './types'
import { S } from './sources'
import { SRC } from '@/lib/fiche-commun'

// Mission 5 (04/12/2026). Critères repris de la section « Comment choisir son consultant SEO à Rennes ? »
// de /consultant-seo-rennes ; prix et faits repris des pages du site. Aucun chiffre de marché.

const r: Reponse = {
  slug: 'comment-choisir-un-consultant-seo-a-rennes',
  question: 'Comment choisir un consultant SEO à Rennes ?',
  theme: 'Référencement local',
  titre: 'Comment choisir un consultant SEO à Rennes ?',
  metaDescription:
    'Prix écrit, méthode claire, interlocuteur unique, objectifs mesurables : les quatre critères pour choisir un consultant SEO à Rennes, et les signaux d’alerte.',
  reponse:
    "Pour choisir un consultant SEO à Rennes, vérifiez quatre critères : un **prix écrit** avant de signer, une **méthode claire**, un **interlocuteur unique** qui fait lui-même le travail, et des **objectifs mesurables** suivis chaque mois. Une promesse de première position est un signal d'alerte : aucun prestataire ne décide du classement de Google.",
  sections: [
    {
      h2: 'Pourquoi exiger un prix écrit ?',
      corps: `Parce qu'un prix écrit dit aussi ce qui est compris, et ce qui ne l'est pas. Sans lui, vous ne pouvez comparer aucune offre.

Une proposition sérieuse détaille le livrable, le délai et ce qui reste hors du prix : la refonte du site, l'achat de liens ou la publicité, par exemple. Elle dit aussi s'il y a un engagement de durée et quel est le préavis.

Mes prix sont affichés avant le premier appel : relevé de visibilité à 190 €, audit SEO et GEO à 790 €, suivi à 390 € par mois pour un site vitrine local ou 790 € par mois pour un site plus grand, sans engagement, avec un préavis d'un mois. Le détail est sur la page [consultant SEO à Rennes](/consultant-seo-rennes).`,
    },
    {
      h2: 'À quoi reconnaît-on une méthode claire ?',
      corps: `À ce que chaque étape a un livrable que vous pouvez lire. De l'analyse aux résultats, vous savez ce qui est fait, quand et pourquoi.

Une méthode claire suit en général quatre temps : un premier échange pour cadrer le besoin, une analyse du site et de la concurrence, une restitution avec un plan d'action classé par priorité, puis un suivi mesuré. Chaque recommandation doit s'appuyer sur une mesure faite sur votre site ou sur une source officielle, comme la documentation de Google ([Google Search Central](${S.googleStarter.href})).

Vous devez pouvoir comprendre chaque recommandation, et garder l'accès complet à votre site et à vos outils. Si une explication reste obscure après une deuxième demande, c'est un mauvais signe.`,
    },
    {
      h2: 'Pourquoi préférer un interlocuteur unique ?',
      corps: `Parce que la personne qui audite votre site est alors celle qui vous parle et qui suit les résultats. Rien ne se perd entre le commercial et l'exécutant.

Chez un consultant, celui qui analyse le site rédige aussi les recommandations et en mesure les effets. Une agence répartit le travail entre plusieurs personnes et peut produire plus : c'est un atout si vous avez beaucoup de contenus à publier. Dans les deux cas, demandez le nom de la personne qui travaillera sur votre site chaque mois. Pour comparer les deux formules point par point : [consultant SEO ou agence : comment choisir ?](/pourquoi-consultant-seo)`,
    },
    {
      h2: 'Quels objectifs mesurables fixer ?',
      corps: `Des objectifs liés à votre activité, suivis chaque mois avec les mêmes indicateurs. Plus d'appels, plus de devis, plus de visites : le classement n'est qu'un moyen.

Quatre mesures suffisent pour la plupart des entreprises rennaises : les impressions et les clics par page dans la Search Console, les positions sur vos recherches, les demandes reçues, et les citations de votre site dans les réponses des IA. Sur une recherche locale, Google classe les établissements selon la pertinence, la distance et la notoriété ([aide Google Business Profile](${SRC.gbpLocal.href})) : la fiche Google fait donc partie des objectifs.

Pour la visibilité dans ChatGPT, Perplexity et les autres IA, voir [consultant GEO à Rennes](/consultant-geo-rennes).`,
    },
  ],
  tableau: {
    titre: "Les signaux d'alerte avant de signer",
    colonnes: ["Signal d'alerte", 'Pourquoi c’est un problème', 'Question à poser'],
    lignes: [
      ['Première position garantie', 'Personne ne contrôle le classement de Google, ni les citations des IA', 'Quels résultats attendez-vous, et dans quel délai ?'],
      ['Prix donné seulement à l’oral', 'Impossible de comparer, ni de savoir ce qui est compris', 'Pouvez-vous me l’écrire, avec ce qui n’est pas compris ?'],
      ['Méthode floue ou « secrète »', 'Vous ne pouvez ni vérifier le travail ni le reprendre', 'Quelles étapes, et quel livrable à chacune ?'],
      ['Interlocuteur qui change', 'Le travail est fait par quelqu’un que vous ne voyez pas', 'Qui fera le travail chaque mois ?'],
      ['Aucun indicateur suivi', 'Vous ne saurez pas si l’argent dépensé rapporte', 'Quels indicateurs, et à quelle fréquence ?'],
    ],
  },
  sources: [S.googleSeo, S.googleStarter, { href: SRC.gbpLocal.href, label: 'Aide Google Business Profile : classement des résultats locaux' }],
  fiche: {
    href: '/consultant-seo-rennes',
    label: 'Consultant SEO à Rennes',
    texte:
      'Prix écrits, méthode détaillée, un seul interlocuteur. Relevé à 190 €, audit à 790 €, suivi à partir de 390 € par mois. Premier pas : le **diagnostic offert de 30 minutes**.',
  },
  faq: [
    {
      q: 'Quel budget prévoir pour un consultant SEO à Rennes ?',
      a: "Mes tarifs : relevé de visibilité à 190 €, audit SEO et GEO à 790 €, puis suivi à 390 € par mois (site vitrine local) ou 790 € par mois (site plus grand ou marché disputé). Pas de TVA (article 293 B du CGI).",
    },
    {
      q: 'Faut-il un consultant installé à Rennes ?',
      a: "Ce n'est pas obligatoire : une grande partie du travail se fait à distance. La proximité compte surtout pour la restitution et les réunions clés. Je me déplace sans frais à Rennes et dans toute l'Ille-et-Vilaine, aux mêmes prix qu'à distance.",
    },
    {
      q: "Comment vérifier le sérieux d'un consultant SEO ?",
      a: `Google conseille de lui demander des exemples de travaux, s'il respecte les Google Search Essentials, et quels résultats il attend, dans quel délai ([Google Search Central](${S.googleSeo.href})). Méfiez-vous d'une garantie de classement : Google rappelle que personne ne peut la donner.`,
    },
  ],
  voirAussi: ['combien-coute-un-audit-seo', 'combien-de-temps-resultats-seo', 'qu-est-ce-que-le-referencement-local'],
  publie: '2026-12-04',
}

export default r

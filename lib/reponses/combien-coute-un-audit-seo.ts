import type { Reponse } from './types'
import { S } from './sources'

// Relevé Balise du 08/12/2026 : H1 aligné sur la question posée aux IA. Prix : grille de /cout-prestation-seo.
const r: Reponse = {
  slug: 'combien-coute-un-audit-seo',
  question: "Combien coûte un audit SEO pour le site d'une PME ?",
  theme: 'Tarifs',
  titre: 'Combien coûte un audit SEO ?',
  metaDescription:
    "Mon audit SEO et GEO coûte 290 €. Ce qu'il contient, ce qui fait varier les prix du marché, et quand un relevé à 49 € suffit pour commencer.",
  reponse:
    "Pour le site d'une PME, mon **audit SEO et GEO coûte 290 €**. C'est un tarif fixe, restitution comprise, quelle que soit la taille du site. Il vérifie comment Google explore et comprend vos pages, puis ce que les IA répondent sur votre métier. Pour commencer plus petit, le **relevé de visibilité coûte 49 €**, déduit de l'audit commandé dans les 30 jours. TVA non applicable, article 293 B du CGI.",
  sections: [
    {
      h2: "Qu'est-ce qui fait varier le prix d'un audit SEO ?",
      corps: `Quatre choses, dans cet ordre d'importance : la taille du site, la profondeur demandée, le volet GEO et la restitution.

- **La taille du site.** Un site vitrine de vingt pages s'explore en quelques heures. Un catalogue de plusieurs milliers d'URL demande un crawl complet, une analyse des journaux du serveur et un tri des pages qui comptent. C'est le premier facteur de prix sur le marché.
- **La profondeur.** Un audit peut s'arrêter aux blocages techniques, ou aller jusqu'à la carte des mots-clés, l'analyse des contenus page par page et le profil de liens.
- **Le volet GEO.** Relever les réponses de ChatGPT, Perplexity, Gemini, Claude et Google sur une liste de questions, puis analyser les sites cités à votre place, ajoute du temps de relevé. Chez moi, ce volet fait partie de l'audit (voir [audit SEO ou audit GEO](/reponses/difference-audit-seo-audit-geo)).
- **La restitution.** Un rapport envoyé par e-mail coûte moins qu'une restitution en réunion avec votre équipe technique et vos rédacteurs, puis un accompagnement de la mise en œuvre.

Chez moi, le prix ne bouge pas : 290 € l'audit, quel que soit le site. Tous mes prix sont sur la page [combien coûte une prestation SEO](/cout-prestation-seo).`,
    },
    {
      h2: 'Que contient un audit SEO à ce prix ?',
      corps: `Tout ce qui empêche Google de trouver, comprendre et classer vos pages, et tout ce qui empêche les IA de vous citer. Le livrable comprend :

1. **L'audit technique** : exploration, indexation, Core Web Vitals, structure des URL, redirections, données structurées, accès des robots de Google, de Bing et des IA.
2. **L'audit des contenus et des mots-clés** : requêtes qui comptent pour votre activité, pages qui y répondent, contenus manquants ou en double, maillage interne.
3. **L'audit GEO** : relevé des réponses des IA sur les questions de vos clients, part de voix, sites cités à votre place.
4. **Le plan d'action**, classé par impact et par effort, que vous pouvez appliquer seul, avec votre équipe ou avec moi.

Google rappelle ce qu'un audit doit couvrir : aider les moteurs à comprendre votre contenu et aider les internautes à trouver votre site ([Google Search Central](${S.googleStarter.href})). Bing publie ses propres consignes sur l'exploration et l'indexation ([Bing Webmaster Guidelines](${S.bingGuidelines.href})), et OpenAI documente le robot OAI-SearchBot, qui doit pouvoir lire vos pages pour qu'elles apparaissent dans la recherche de ChatGPT ([OpenAI](${S.openai.href})). Un rapport qui se limite à une liste d'erreurs automatiques, sans priorité ni explication, ne remplit pas ce rôle.

Si vous payez déjà de la publicité, l'audit regarde aussi les pages où arrivent vos annonces : voir [consultant Google Ads](/consultant-google-ads).`,
    },
    {
      h2: 'Pourquoi commencer par un diagnostic offert ?',
      corps: `Parce qu'un audit n'est pas toujours la bonne première étape. Le diagnostic offert de 30 minutes sert à regarder ensemble votre site, vos objectifs et vos concurrents. À la fin, je vous dis si un audit est utile, si le relevé à 49 € suffit, et ce que chacun couvrira. Vous ne payez rien avant d'avoir accepté la proposition écrite.

Avant de choisir un prestataire, Google conseille de lui demander des exemples de travaux, s'il respecte les Google Search Essentials, et quels résultats il attend, dans quel délai ([Google Search Central](${S.googleSeo.href})). Le diagnostic est le moment pour poser ces questions.`,
    },
    {
      h2: 'Un audit SEO à bas prix est-il une bonne affaire ?',
      corps: `Cela dépend de ce qu'il contient, pas du chiffre. Avant de comparer deux offres, vérifiez trois choses : qui réalise le travail, ce que contient le livrable, et comment les actions sont classées.

Google met en garde contre les prestataires qui garantissent un classement : personne ne peut promettre une première position sur Google ([Google Search Central](${S.googleSeo.href})). La même prudence vaut pour les IA : personne ne peut garantir une citation dans ChatGPT ou Perplexity. Un audit sérieux dit où vous en êtes et ce qu'il faut faire, pas ce que vous obtiendrez.`,
    },
  ],
  tableau: {
    titre: "Que vérifie un audit SEO sur le site d'une PME ?",
    colonnes: ['Point vérifié', 'Ce que je regarde', 'Pourquoi'],
    lignes: [
      ['Exploration et indexation', 'Pages trouvées par Google et Bing, pages exclues, erreurs', "Une page absente de l'index ne peut pas apparaître"],
      ['Pages de service et de ville', 'Une page par service, qui nomme la ville et le public', 'Le moteur doit savoir quoi vous proposez, et où'],
      ['Fiche Google Business Profile', 'Informations complètes, catégorie, avis', 'Elle compte dans les résultats locaux'],
      ['Robots des IA', 'Accès de Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot', 'Un robot bloqué ne lit pas vos pages'],
      ['Réponses des IA', 'Ce que ChatGPT, Perplexity, Gemini et Google répondent sur votre métier', 'Savoir qui est cité à votre place'],
      ["Plan d'action", 'Actions classées par effet et par effort', 'Savoir par où commencer'],
    ],
  },
  sources: [S.googleSeo, S.googleStarter, S.googleIa, S.bingGuidelines, S.openai],
  fiche: {
    href: '/prestations/consultant-seo-geo',
    label: 'Audit SEO et GEO',
    texte:
      "Audit SEO et GEO à 290 €, relevé de visibilité à 49 €. Pour savoir par où commencer, réservez le **diagnostic offert de 30 minutes**.",
  },
  faq: [
    {
      q: 'Combien coûte un audit GEO ?',
      a: "Chez moi, il est inclus dans l'audit SEO et GEO, à 290 €. Pour un premier regard sur ce que disent les IA, le relevé de visibilité coûte 49 € : 10 questions posées à 3 IA, 20 recherches locales, 3 concurrents, 5 actions. Le détail est sur la page [audit GEO](/prestations/audit-geo).",
    },
    {
      q: 'Un audit SEO est-il finançable par le CPF ou un OPCO ?',
      a: "Non. C'est une prestation de conseil, pas une formation. Les financements du CPF et des OPCO sont réservés aux actions de formation dispensées par des organismes certifiés. Si vous voulez former votre équipe, voir [la formation SEO et GEO](/formation-seo#financement).",
    },
    {
      q: 'Combien de temps dure un audit SEO ?',
      a: "Le délai dépend de la taille du site et du nombre de questions à relever dans les IA. Il est annoncé pendant le diagnostic, avant toute intervention. Les premiers résultats des actions mettent ensuite plusieurs mois à apparaître : voir [combien de temps pour voir les résultats du SEO](/reponses/combien-de-temps-resultats-seo).",
    },
    {
      q: "Que se passe-t-il après l'audit ?",
      a: "Vous appliquez le plan d'action seul, avec votre équipe, ou avec moi dans un [accompagnement SEO mensuel](/accompagnement-seo), à 149 € par mois pour un site vitrine local, 290 € par mois pour un site plus grand ou un marché plus disputé, sans contrat annuel imposé. L'audit reste utilisable tel quel : les actions sont expliquées et classées par priorité.",
    },
  ],
  voirAussi: ['difference-audit-seo-audit-geo', 'combien-de-temps-resultats-seo', 'comment-etre-cite-par-chatgpt-et-perplexity'],
  publie: '2026-10-12',
}

export default r

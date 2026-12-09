import type { Reponse } from './types'
import { S } from './sources'

const r: Reponse = {
  slug: 'qu-est-ce-que-le-geo',
  question: "Qu'est-ce que le GEO, et faut-il s'en occuper quand on est une PME ?",
  theme: 'Comprendre le GEO',
  titre: "Le GEO, c'est quoi ? Faut-il s'en occuper en PME ?",
  metaDescription:
    "Le GEO aide un site à être cité par ChatGPT, Perplexity, Gemini, Claude et les AI Overviews. Définition, et ce qu'une PME doit vérifier en premier.",
  reponse:
    "Le **GEO** aide un site à être **cité comme source** par ChatGPT, Perplexity, Gemini, Claude et les AI Overviews de Google. Pour une **PME**, ce n'est pas un chantier à part : il prolonge le SEO. Commencez par vérifier que les robots des IA accèdent au site, puis posez à ces IA les questions de vos clients.",
  sections: [
    {
      h2: "D'où vient le terme GEO ?",
      corps: `Le terme vient d'un article de recherche de Pranjal Aggarwal et ses coauteurs, intitulé « GEO: Generative Engine Optimization », mis en ligne fin 2023 et publié à la conférence KDD 2024 ([Aggarwal et al., KDD 2024](${S.arxivGeoKdd.href})). Les auteurs y décrivent une nouvelle génération de moteurs de recherche qui utilisent des modèles génératifs pour rassembler et résumer l'information afin de répondre aux questions des internautes. Ils les appellent des **moteurs génératifs**.

Le métier a repris le mot pour désigner une démarche simple : faire en sorte que votre site fasse partie des sources que ces moteurs consultent et citent. Vous croiserez aussi les sigles AEO (Answer Engine Optimization) ou LLMO (Large Language Model Optimization). Ils décrivent le même objectif sous un autre nom.`,
    },
    {
      h2: 'Comment une IA choisit-elle les sources qu’elle cite ?',
      corps: `Elle cherche d'abord, puis elle rédige. Les réponses que vous lisez dans ChatGPT ou Perplexity s'appuient sur des recherches faites au moment de la question, dans un index de pages web.

Chez Google, les AI Overviews et le AI Mode peuvent lancer plusieurs recherches liées, sur des sous-thèmes et des sources différentes, avant de composer la réponse. Google appelle cette technique le **query fan-out**. Pour être retenue, une page doit être **indexée et éligible à un extrait** dans la recherche Google ; il n'y a pas d'exigence technique supplémentaire ([Google Search Central](${S.googleIa.href})).

Les autres IA ont leurs propres robots de recherche. OpenAI précise qu'un site qui bloque **OAI-SearchBot** n'apparaît pas dans les réponses de recherche de ChatGPT ([OpenAI](${S.openai.href})). Perplexity utilise **PerplexityBot** pour faire apparaître et lier les sites dans ses résultats ([Perplexity](${S.perplexity.href})), Anthropic utilise **Claude-SearchBot** ([Anthropic](${S.anthropic.href})). Copilot s'appuie sur l'index de Bing, qui propose ses propres réglages pour les réponses générées ([Bing](${S.bingChat.href})).

Une fois la page trouvée, l'IA en extrait des passages. Ce que j'observe sur les sites que je gère : les pages citées donnent une réponse directe dès le début, sourcent leurs affirmations et montrent qui les a écrites.`,
    },
    {
      h2: "Faut-il s'en occuper quand on est une PME ?",
      corps: `Oui, si vos clients posent leurs questions à une IA avant de vous contacter. Et pour une PME, le **GEO** demande peu de travail en plus quand le SEO est sain.

### Quand c'est utile

Pensez aux questions qui précèdent un achat chez vous : « quel prestataire pour… à Laval », « combien coûte… », « quelle différence entre… ». Si ces questions reçoivent aujourd'hui une réponse rédigée par une IA, votre site a intérêt à en être une source. Le meilleur indice reste vos demandes entrantes : demandez à vos nouveaux clients comment ils vous ont trouvé.

### Ce que cela demande

Peu de chose de plus que le SEO, si les fondations sont en place. Google indique qu'il n'y a pas d'exigence supplémentaire pour ses fonctionnalités IA ([Google Search Central](${S.googleIa.href})). Le travail propre au GEO tient en trois points : ouvrir le site aux robots des IA, écrire des réponses directes et sourcées, mesurer les citations. Ce que j'observe sur les sites que je gère : quand un robot d'IA est bloqué, c'est plus souvent par le pare-feu de l'hébergeur que par le robots.txt.

### Les trois premières vérifications

1. **Les robots.** Le robots.txt et le pare-feu laissent-ils passer OAI-SearchBot, Claude-SearchBot et PerplexityBot ([OpenAI](${S.openai.href}), [Anthropic](${S.anthropic.href}), [Perplexity](${S.perplexity.href})) ?
2. **L'indexation.** Vos pages clés sont-elles indexées dans Google et dans Bing ?
3. **Les questions.** Posez une dizaine de questions de vos clients à ChatGPT, Perplexity et Gemini, et notez qui est cité. La méthode est dans [comment savoir si mon site est cité par les IA](/blog/mesurer-visibilite-geo).

Si vous préférez déléguer ce diagnostic, c'est l'objet de mon [audit SEO et GEO](/prestations/audit-geo).`,
    },
    {
      h2: "Qu'est-ce qui change par rapport au SEO ?",
      corps: `Le but change, pas les fondations. En SEO, vous visez une position et un clic. En GEO, vous visez une citation dans une réponse, parfois sans clic.

Google le dit clairement : il n'existe pas d'optimisation spéciale pour ses fonctionnalités IA, et **les fondamentaux du SEO restent utiles** ([Google Search Central](${S.googleIa.href})). Un site mal exploré ou mal indexé a peu de chances d'être cité.

La mesure, elle, change vraiment. Google compte le trafic issu des AI Overviews et du AI Mode dans le trafic de recherche web de la Search Console, sans le séparer. Pour savoir si une IA vous cite, il faut lui poser les questions de vos clients et relever ses réponses. La comparaison complète se trouve dans [quelle différence entre SEO et GEO](/reponses/difference-seo-geo).`,
    },
    {
      h2: 'Par où commencer une démarche GEO ?',
      corps: `Par les trois vérifications ci-dessus : robots, indexation, questions. Le détail des robots est dans [quels robots d'IA explorent mon site](/reponses/robots-ia-faut-il-les-bloquer).

Ensuite, reprenez les pages qui devraient être citées : une question par page, une réponse claire en tête, des sources, un auteur identifié. Si vous voulez un regard extérieur, je réalise des [audits SEO et GEO](/prestations/audit-geo) et j'accompagne les PME comme [consultant SEO et GEO](/prestations/consultant-seo-geo). Le premier échange est un diagnostic offert de 30 minutes.`,
    },
  ],
  tableau: {
    titre: 'Que retenir du GEO ?',
    colonnes: ['Question', 'Réponse courte'],
    lignes: [
      ['Objectif', 'Être cité comme source dans les réponses des IA'],
      ['IA concernées', 'ChatGPT, Perplexity, Gemini, Claude, Copilot, AI Overviews et AI Mode de Google'],
      ['Condition technique', 'Pages accessibles aux robots de recherche des IA, indexées par Google et Bing'],
      ['Leviers principaux', 'Réponses directes, sources citées, auteur identifié, présence sur d’autres sites'],
      ['Mesure', 'Part de voix : proportion de réponses qui vous citent, sur une liste de questions'],
      ['Fichier ou balisage spécial', 'Aucun requis selon Google pour ses fonctionnalités IA'],
    ],
  },
  sources: [S.arxivGeoKdd, S.googleIa, S.openai, S.anthropic, S.perplexity, S.bingChat],
  fiche: {
    href: '/prestations/consultant-seo-geo',
    label: 'Consultant SEO et GEO',
    texte:
      "Vous voulez savoir si les IA citent votre site, et qui elles citent à votre place ? Je réalise des **audits SEO et GEO**, à partir d'un diagnostic offert de 30 minutes.",
  },
  faq: [
    {
      q: 'Le GEO remplace-t-il le SEO ?',
      a: `Non. Google indique que les fondamentaux du SEO restent utiles pour ses fonctionnalités IA et qu'aucune optimisation spéciale n'est nécessaire ([Google Search Central](${S.googleIa.href})). Le GEO s'ajoute au SEO : il vise la citation plutôt que le clic.`,
    },
    {
      q: 'GEO, AEO, LLMO : quelle différence ?',
      a: "Aucune sur le fond. Ce sont trois noms pour la même démarche : être repris par les moteurs qui répondent avec une IA. GEO est le terme issu de la recherche universitaire ; AEO et LLMO sont des variantes du métier.",
    },
    {
      q: 'Le GEO coûte-t-il plus cher que le SEO ?',
      a: "Pas chez moi : le volet GEO est compris dans mon audit SEO et GEO, à 790 €, restitution comprise. Le détail des prix est sur la page [combien coûte une prestation SEO](/cout-prestation-seo).",
    },
    {
      q: 'Faut-il un fichier llms.txt pour faire du GEO ?',
      a: 'Non. Google écrit qu’aucun fichier spécial n’est nécessaire pour ses fonctionnalités IA. Le détail est dans [quels robots d’IA explorent mon site](/reponses/robots-ia-faut-il-les-bloquer).',
    },
  ],
  voirAussi: ['difference-seo-geo', 'comment-etre-cite-par-chatgpt-et-perplexity', 'robots-ia-faut-il-les-bloquer'],
  publie: '2026-10-04',
}

export default r

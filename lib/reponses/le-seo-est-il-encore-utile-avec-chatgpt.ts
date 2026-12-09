import type { Reponse } from './types'
import { S } from './sources'

const r: Reponse = {
  slug: 'le-seo-est-il-encore-utile-avec-chatgpt',
  question: 'Le SEO est-il encore utile avec ChatGPT ?',
  theme: 'Comprendre le GEO',
  titre: 'Le SEO est-il encore utile avec ChatGPT ?',
  metaDescription:
    "Oui : ChatGPT, Perplexity et les AI Overviews s'appuient sur des pages trouvées par une recherche web. Ce que disent Google et OpenAI, ce qui change pour votre site.",
  reponse:
    "Oui. ChatGPT, Perplexity et les AI Overviews de Google s'appuient sur des pages trouvées par une recherche web. Google l'écrit : les bonnes pratiques SEO restent valables pour ses fonctionnalités d'IA. Un site mal indexé ou peu clair a donc peu de chances d'être cité. Le **SEO reste la base**, et le **GEO** s'y ajoute.",
  sections: [
    {
      h2: "Sur quoi ChatGPT s'appuie-t-il pour répondre ?",
      corps: `Sur une **recherche web**, quand la question le demande. OpenAI explique que ChatGPT peut chercher sur le web pour répondre, réécrire la question en plusieurs requêtes et faire appel à des fournisseurs de recherche tiers ([Aide OpenAI](${S.openaiSearch.href})). La réponse affiche alors ses sources.

Pour figurer parmi ces sources, votre site doit d'abord être lisible par le robot de recherche d'OpenAI. Un site qui bloque **OAI-SearchBot** n'apparaît pas dans les réponses de recherche de ChatGPT ([OpenAI](${S.openai.href})). Claude fonctionne de la même façon avec **Claude-SearchBot** ([Anthropic](${S.anthropic.href})).

OpenAI ne publie pas la liste complète de ses fournisseurs de recherche. Le point commun reste le même : une page doit être trouvée par un moteur avant d'être citée. C'est le travail du SEO.`,
    },
    {
      h2: 'Que dit Google de ses AI Overviews ?',
      corps: `Que les **bonnes pratiques SEO restent valables**. Google précise qu'il n'existe aucune exigence supplémentaire pour apparaître dans les AI Overviews ou le AI Mode ([Google Search Central](${S.googleIa.href})).

Une page doit être **indexée et éligible à un extrait** dans la recherche Google. C'est la condition pour apparaître, sans garantie d'affichage. Google ne propose ni balise ni fichier spécial pour ses fonctionnalités d'IA.

Les fondations décrites dans le [guide de démarrage SEO de Google](${S.googleStarter.href}) gardent donc toute leur place : des pages explorables, un texte clair, des titres qui disent de quoi parle la page.`,
    },
    {
      h2: "Qu'est-ce qui change pour votre site ?",
      corps: `L'objectif s'élargit : vous visez une **citation** dans une réponse, en plus d'un clic dans une liste de résultats.

### Une réponse directe dès le début de la page

L'IA reprend un passage, pas une page entière. Placez la réponse à la question dans les premières lignes, en deux ou trois phrases qui se comprennent seules.

### Des sources, un auteur, des données à jour

Une équipe de chercheurs a testé l'effet de modifications de contenu sur la visibilité dans les réponses de moteurs génératifs. Sur leur banc d'essai, la visibilité a augmenté jusqu'à 40 %, avec des écarts selon les domaines ([Aggarwal et al., KDD 2024](${S.arxivGeoKdd.href})). C'est un résultat de laboratoire, pas une garantie. Ce que j'observe sur les sites que je gère : les pages citées sourcent leurs chiffres, montrent qui les a écrites et indiquent leur date de mise à jour.

### Une mesure en plus : les citations dans les IA

La Search Console ne sépare pas le trafic venu des AI Overviews ([Google Search Central](${S.googleIa.href})). Pour savoir si une IA vous cite, posez-lui les questions de vos clients et notez les sources citées. La méthode est détaillée dans [comment savoir si mon site est cité par les IA](/blog/mesurer-visibilite-geo).`,
    },
    {
      h2: 'Faut-il arrêter le SEO pour faire du GEO ?',
      corps: `Non. Le **GEO** repose sur les mêmes fondations que le SEO : des pages explorées, indexées et utiles. Il ajoute trois vérifications : l'accès des robots des IA, la forme des réponses et la mesure des citations. La comparaison complète est dans [quelle différence entre SEO et GEO](/reponses/difference-seo-geo).

Arrêter le SEO reviendrait à retirer la matière que les IA citent. L'ordre que je suis : les fondations SEO d'abord, puis ce qui est propre au GEO.`,
    },
    {
      h2: 'Par où commencer ?',
      corps: `Par un état des lieux de votre site, côté Google et côté IA. Mon [audit SEO et GEO](/prestations/audit-geo) vérifie comment Google explore et comprend vos pages, puis ce que ChatGPT, Perplexity, Gemini et Claude répondent sur votre métier. Le premier échange est un diagnostic offert de 30 minutes.`,
    },
  ],
  tableau: {
    titre: 'SEO et IA : ce qui reste, ce qui change',
    colonnes: ['Point', 'Avec Google seul', 'Avec ChatGPT et les AI Overviews'],
    lignes: [
      ['Condition de départ', 'Page explorée et indexée', 'Page explorée, indexée et éligible à un extrait ; robots des IA autorisés'],
      ['Objectif', 'Une position et un clic', 'Une citation dans la réponse, avec ou sans clic'],
      ['Forme de la page', 'Titre et contenu utiles', 'Réponse directe en tête, passages qui se comprennent seuls'],
      ['Mesure', 'Search Console : positions, clics', 'Relevé des réponses des IA, en plus de la Search Console'],
    ],
  },
  sources: [S.googleIa, S.googleStarter, S.openaiSearch, S.openai, S.anthropic, S.arxivGeoKdd],
  fiche: {
    href: '/prestations/consultant-seo-geo',
    label: 'Consultant SEO et GEO',
    texte:
      "Vous voulez savoir où en est votre site sur Google et dans les IA ? Je travaille le **SEO et le GEO** ensemble, à partir d'un diagnostic offert de 30 minutes.",
  },
  faq: [
    {
      q: 'Le GEO remplace-t-il le SEO ?',
      a: `Non. Google indique que les bonnes pratiques SEO restent valables pour ses fonctionnalités d'IA, sans exigence supplémentaire ([Google Search Central](${S.googleIa.href})). Le GEO s'ajoute au SEO : il vise la citation dans une réponse, en plus du clic.`,
    },
    {
      q: 'Les IA citent-elles seulement les sites bien placés sur Google ?',
      a: `Pas seulement. Les AI Overviews s'appuient sur l'index de Google. ChatGPT fait appel à des fournisseurs de recherche tiers ([Aide OpenAI](${S.openaiSearch.href})), et Perplexity ou Claude ont leurs propres robots. Un site bien placé sur Google peut donc être absent d'une IA si son robot est bloqué.`,
    },
    {
      q: 'Peut-on garantir d’apparaître dans ChatGPT ?',
      a: `Non. Personne ne contrôle les réponses d'une IA. Ce qui dépend de vous : un site accessible aux robots, des pages qui répondent clairement, des sources citées. Ensuite, on mesure les citations dans le temps.`,
    },
  ],
  voirAussi: ['qu-est-ce-que-le-geo', 'difference-seo-geo', 'comment-etre-cite-par-chatgpt-et-perplexity'],
  publie: '2026-12-09',
}

export default r

import type { Reponse } from './types'
import { S } from './sources'
import { LANCEMENT, TVA } from '@/lib/fiche-commun'

// Refonte 2027, refonte/cocons-2027.md partie 4, page n° 3 (dossier « Être cité par les IA »).
// Aucun repère de marché cité : aucune source publique fiable relevée sur le prix d'un audit GEO.

const r: Reponse = {
  slug: 'combien-coute-un-audit-geo',
  question: 'Combien coûte un audit GEO ?',
  theme: 'Tarifs',
  titre: 'Combien coûte un audit GEO ?',
  metaDescription:
    "Relevé de visibilité dans les IA à 190 €, audit SEO et GEO complet à 790 €. Questions posées, IA interrogées, concurrents comparés : ce que contient chacun.",
  reponse:
    "Chez moi, un premier **relevé de visibilité dans les IA coûte 190 €** : 10 questions de vos clients posées à 3 IA, 20 recherches locales et 3 concurrents. L'**audit GEO complet est compris dans l'audit SEO et GEO à 790 €**, et le relevé est déduit si vous commandez l'audit dans les 30 jours.",
  sections: [
    {
      h2: 'Que contient le relevé de visibilité à 190 € ?',
      corps: `Une mesure écrite de votre présence sur Google et dans les IA, avant de vous engager.

- **Côté IA** : 10 questions que vos clients posent, soumises à 3 IA ; je note les entreprises et les sites cités.
- **Côté Google** : vos positions sur 20 recherches locales et l'état de votre fiche Google.
- **Concurrents** : 3 concurrents comparés sur les mêmes questions et les mêmes recherches.
- **Livrable** : un PDF, 5 actions classées par priorité et un appel de 30 minutes, sous 5 jours ouvrés après paiement et validation des recherches.

Si vous commandez l'audit dans les 30 jours, les 190 € sont déduits : l'audit vous coûte alors 600 € de plus.`,
    },
    {
      h2: "Que contient l'audit SEO et GEO à 790 € ?",
      corps: `Tout ce qui empêche Google de classer vos pages et les IA de vous citer, avec un plan d'action. Le volet GEO comprend :

1. **La liste de questions**, construite avec vous à partir de vos offres : choix d'un prestataire, prix, comparaisons, définitions.
2. **L'accès des robots** : robots.txt, pare-feu et rendu des pages pour Google, Bing, OpenAI, Anthropic et Perplexity.
3. **Le relevé des réponses** de ChatGPT, Perplexity, Gemini, Claude et Google, question par question.
4. **La part de voix** : la proportion de réponses où vous êtes cité, comparée à vos concurrents (voir [qu'est-ce que la part de voix dans les IA ?](/reponses/part-de-voix-dans-les-ia)).
5. **Les pages citées à votre place**, et ce qu'elles ont que vous n'avez pas.
6. **Le plan d'action**, classé par effet et par effort, présenté en réunion.

Le volet SEO (exploration, indexation, contenus, maillage, fiche Google) est compris dans le même prix. Je ne vends pas l'audit GEO seul : une page doit d'abord être indexée pour être reprise. La différence entre les deux volets : [quelle différence entre un audit SEO et un audit GEO ?](/reponses/difference-audit-seo-audit-geo)

${TVA} ${LANCEMENT}`,
    },
    {
      h2: "Pourquoi l'accès des robots fait-il partie du prix ?",
      corps: `Parce qu'un blocage technique suffit à vous rendre invisible, quel que soit votre contenu. OpenAI précise qu'un site qui bloque son robot OAI-SearchBot n'apparaît pas dans les réponses de recherche de ChatGPT ([OpenAI](${S.openai.href})). Anthropic et Perplexity documentent aussi leurs robots ([Anthropic](${S.anthropic.href}), [Perplexity](${S.perplexity.href})).

Côté Google, une page doit être indexée et éligible à un extrait pour apparaître dans les AI Overviews ; aucune optimisation spéciale n'est demandée en plus des bonnes pratiques SEO ([Google Search Central](${S.googleIa.href})). C'est pour cela que mon audit traite le SEO et le GEO ensemble.`,
    },
    {
      h2: 'Peut-on mesurer sa visibilité dans les IA soi-même ?',
      corps: `Oui, pour un premier regard. Posez à une IA la question que poserait votre client, notez qui elle cite, puis recommencez sur une dizaine de questions et plusieurs IA. La méthode pas à pas : [comment mesurer la visibilité de sa marque dans les IA ?](/blog/mesurer-visibilite-geo)

Le relevé payant apporte la même liste de questions posée de la même façon, la comparaison avec vos concurrents et des actions classées. Pour les relevés, j'utilise Balise, un outil que j'ai construit. Personne ne peut garantir qu'une IA vous citera : l'audit dit où vous en êtes et quoi faire d'abord.`,
    },
  ],
  tableau: {
    titre: 'Relevé ou audit complet : que payez-vous ?',
    colonnes: ['', 'Relevé de visibilité', 'Audit SEO et GEO'],
    lignes: [
      ['Prix', '190 €', '790 €, audit GEO compris'],
      ['IA interrogées', '3 IA, 10 questions', 'ChatGPT, Perplexity, Gemini, Claude et Google'],
      ['Google', '20 recherches locales, fiche Google', 'Exploration, indexation, contenus, maillage, fiche Google'],
      ['Concurrents', '3 concurrents', 'Vos concurrents sur les mêmes questions'],
      ['Livrable', 'PDF, 5 actions, appel de 30 minutes', "Rapport, plan d'action classé, réunion de restitution"],
      ['Déduction', "Déduit de l'audit commandé dans les 30 jours", 'Sans objet'],
    ],
  },
  sources: [S.googleIa, S.openai, S.anthropic, S.perplexity],
  fiche: {
    href: '/prestations/audit-geo',
    label: 'Audit GEO',
    texte:
      "Relevé de visibilité à 190 €, audit SEO et GEO à 790 €. Pour savoir lequel vous convient, réservez le **diagnostic offert de 30 minutes**.",
  },
  faq: [
    {
      q: 'Existe-t-il un audit GEO gratuit ?',
      a: "Le premier échange est gratuit : un diagnostic de 30 minutes où je vous donne 2 ou 3 actions prioritaires. Ce n'est pas un audit. Le relevé écrit, avec 10 questions posées à 3 IA et 3 concurrents comparés, coûte 190 €.",
    },
    {
      q: "Pourquoi l'audit GEO n'est-il pas vendu seul ?",
      a: "Parce que les IA s'appuient sur des pages déjà explorées et indexées par les moteurs. Un audit GEO sans le volet SEO laisserait de côté les causes les plus fréquentes : page non indexée, robot bloqué, contenu qui ne répond pas. Les deux volets sont donc réunis dans un seul audit, à 790 €.",
    },
    {
      q: "Combien de temps dure un audit GEO ?",
      a: "Le relevé est livré sous 5 jours ouvrés après paiement et validation des recherches. Le délai de l'audit complet dépend de la taille du site et du nombre de questions : il est annoncé pendant le diagnostic, avant tout engagement.",
    },
    {
      q: "L'audit GEO garantit-il d'être cité par ChatGPT ?",
      a: "Non. Les IA choisissent leurs sources elles-mêmes, et aucun prestataire ne peut garantir une citation. L'audit montre où vous en êtes, ce qui vous manque et dans quel ordre agir. Une nouvelle mesure, sur les mêmes questions, dit ensuite si les actions ont porté.",
    },
  ],
  voirAussi: ['difference-audit-seo-audit-geo', 'part-de-voix-dans-les-ia', 'combien-coute-un-audit-seo'],
  publie: '2026-12-02',
}

export default r

// Questions fréquentes affichées sur l'accueil et déclarées en FAQPage (app/page.tsx).
// Textes : refonte 2027, lot 1 (accueil, bloc 7). Prix du brief du 02/12/2026.
import { SRC } from '@/lib/fiche-commun'

export const FAQ_ACCUEIL = [
  {
    q: 'Combien coûte un audit SEO ?',
    a: "Mon audit SEO et GEO coûte 790 €, prix ferme, TVA non applicable (article 293 B du CGI). Il couvre la technique, les contenus, les mots-clés, la présence locale et ce que les IA disent de votre entreprise, avec un plan d'action classé par priorité. Pour commencer plus petit, le relevé de visibilité coûte 190 €, déduit de l'audit commandé dans les 30 jours.",
  },
  {
    q: "Quelle différence entre le diagnostic offert, le relevé et l'audit ?",
    a: "Le diagnostic offert est un échange de 30 minutes, en visio ou par téléphone, qui donne 2 ou 3 actions prioritaires. Le relevé de visibilité, à 190 €, mesure votre présence sur 20 recherches locales et dans 3 IA, avec 5 actions classées. L'audit SEO et GEO, à 790 €, examine tout le site et livre un plan d'action complet.",
  },
  {
    q: "Qu'est-ce que le GEO ?",
    a: "Le GEO (Generative Engine Optimization) consiste à faire citer votre entreprise dans les réponses des IA comme ChatGPT, Perplexity, Gemini ou les AI Overviews de Google. Il repose sur les bases du SEO : un site indexé, des pages claires, des sources fiables. Il ajoute l'accès des robots des IA à votre site et la mesure de vos citations, question par question.",
  },
  {
    q: 'Y a-t-il un engagement de durée ?',
    a: "Non. L'accompagnement SEO mensuel et le suivi Google Ads se résilient avec un préavis d'un mois, sans pénalité. Le relevé et l'audit sont des prestations ponctuelles, payées une fois. Pour le référencement, je vous conseille tout de même 3 mois de suivi pour juger des premiers effets, parce que Google met du temps à prendre en compte les changements.",
  },
  {
    q: 'Quel consultant SEO choisir à Rennes ou à Laval ?',
    a: `Choisissez un consultant que vous pouvez interroger. Google conseille de lui demander des exemples de travaux, s'il respecte les Google Search Essentials et quels résultats il attend, dans quel délai ([Google Search Central](${SRC.googleSeo.href})). Je suis basé entre Rennes et Laval (Mayenne), et je réponds à ces questions pendant le diagnostic offert.`,
  },
]

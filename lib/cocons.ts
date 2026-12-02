// Cocons sémantiques : chaque page de contenu appartient à un seul dossier.
// Une page mère (guide de départ), des pages filles, une fiche commerciale liée.
// CoconNav en tire le maillage : montée vers la mère, liens entre sœurs, renvoi vers la fiche.
//
// Refonte 2027, lot 3 : les pages redirigées (config/redirections-seo.json) sont retirées des dossiers.
// Les dossiers « fondamentaux », « technique », « contenu », « rédaction » et « métier », dont toutes les
// pages ont été fusionnées, sont supprimés. CoconNav ne montre jamais une page hors index ni redirigée.
import type { InternalLink } from '@/lib/internal-links'

export interface Cocon {
  id: string
  famille: 'GEO' | 'SEO' | 'Publicité'
  titre: string
  mere: InternalLink
  pages: InternalLink[]
  fiche: InternalLink
  /** Page locale liée */
  local: InternalLink
}

export const COCONS: Cocon[] = [
  {
    id: 'geo-comprendre',
    famille: 'GEO',
    titre: 'Comprendre le GEO',
    mere: { href: '/reponses/qu-est-ce-que-le-geo', label: "Qu'est-ce que le GEO (Generative Engine Optimization) ?" },
    pages: [
      { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
      { href: '/reponses/difference-ai-overviews-ai-mode', label: 'Quelle différence entre AI Overviews et AI Mode ?' },
      { href: '/blog/ia-search-moteurs-reponses', label: 'Comment adapter sa stratégie SEO à la recherche par IA ?' },
      { href: '/blog/lexique-geo', label: 'Lexique GEO : les termes de la recherche par IA' },
      { href: '/ressources/positions-officielles-ia', label: 'Ressource : ce que disent officiellement Google, OpenAI, Anthropic, Perplexity et Microsoft' },
    ],
    fiche: { href: '/formation-seo', label: 'Formation SEO et GEO pour les équipes marketing' },
    local: { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes' },
  },
  {
    id: 'geo-etre-cite',
    famille: 'GEO',
    titre: 'Être cité par les IA',
    // Mère : la réponse qui absorbe /blog/chatgpt-search-geo au lot 3
    mere: { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    pages: [
      { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
      { href: '/reponses/robots-ia-faut-il-les-bloquer', label: "Quels robots d'IA explorent mon site ?" },
      { href: '/ressources/plan-geo-30-jours', label: 'Ressource : plan GEO en 30 jours' },
      { href: '/reponses/donnees-structurees-ia', label: 'Les données structurées aident-elles à être cité ?' },
      { href: '/reponses/contenu-ia-penalise-par-google', label: "Le contenu rédigé avec l'IA est-il pénalisé ?" },
    ],
    fiche: { href: '/prestations/consultant-seo-geo', label: 'Consultant SEO et GEO' },
    local: { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes' },
  },
  {
    id: 'geo-mesurer',
    famille: 'GEO',
    titre: 'Mesurer et auditer sa visibilité dans les IA',
    mere: { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
    pages: [
      { href: '/ressources/checklist-geo', label: 'Ressource : checklist GEO en 25 points' },
      { href: '/ressources/questions-geo-par-secteur', label: 'Ressource : questions à suivre, secteur par secteur' },
      { href: '/reponses/part-de-voix-dans-les-ia', label: "Qu'est-ce que la part de voix dans les IA ?" },
      { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
    ],
    fiche: { href: '/prestations/audit-geo', label: 'Audit GEO' },
    local: { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes' },
  },
  {
    id: 'seo-pilotage',
    famille: 'SEO',
    titre: 'Audit, suivi et autorité',
    mere: { href: '/blog/audit-seo', label: 'Audit SEO : méthode complète' },
    pages: [
      { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
      { href: '/reponses/combien-de-temps-resultats-seo', label: 'Combien de temps pour voir les résultats du SEO ?' },
      { href: '/blog/mesurer-visibilite-geo', label: 'Comment savoir si ChatGPT cite votre entreprise ?' },
      { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
      { href: '/netlinking-relations-presse', label: 'Netlinking : achat de liens et de citations pour les IA' },
      { href: '/redaction-web', label: 'Rédaction web SEO : pages de service et articles' },
    ],
    fiche: { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
    local: { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  },
  {
    id: 'seo-local',
    famille: 'SEO',
    titre: 'SEO et GEO local',
    // Mère : l'article gardé qui absorbe /blog/seo-local-google-my-business (lot 3)
    mere: { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
    pages: [
      { href: '/blog/entreprise-absente-google-chatgpt', label: "Pourquoi mon entreprise n'apparaît pas sur Google ni dans ChatGPT ?" },
      { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
      { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes' },
      { href: '/consultant-seo-vitre', label: 'Consultant SEO à Vitré' },
      { href: '/consultant-seo-fougeres', label: 'Consultant SEO à Fougères' },
      { href: '/consultant-seo-laval', label: 'Consultant SEO à Laval' },
      { href: '/consultant-seo-mayenne', label: 'Consultant SEO à Mayenne' },
      { href: '/consultant-seo-chateau-gontier', label: 'Consultant SEO à Château-Gontier' },
      { href: '/consultant-seo-saint-malo', label: 'Consultant SEO à Saint-Malo' },
      { href: '/consultant-seo-dinard', label: 'Consultant SEO à Dinard' },
      { href: '/consultant-seo-bretagne', label: 'Consultant SEO en Bretagne' },
      { href: '/consultant-seo-a-distance', label: 'Consultant SEO à distance, partout en France' },
    ],
    fiche: { href: '/prestations/consultant-seo-geo', label: 'Consultant SEO et GEO' },
    local: { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  },
  {
    // Dossier prévu par 05-seo-geo.md (partie 5.3) ; les articles publicité du plan éditorial s'y ajouteront.
    id: 'publicite-google',
    famille: 'Publicité',
    titre: 'Publicité Google',
    mere: { href: '/reponses/budget-minimum-google-ads', label: 'Quel budget minimum pour Google Ads ?' },
    pages: [],
    fiche: { href: '/consultant-google-ads', label: 'Consultant Google Ads' },
    local: { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  },
]

// Pages redirigées au lot 3 qu'il fallait masquer avant leur 301. Les 301 sont en place :
// lib/redirections.ts prend le relais (CoconNav ne montre jamais une page redirigée). Liste vide, gardée pour un usage futur.
export const A_REDIRIGER_LOT_3 = new Set<string>([])

export function getCocon(path: string): Cocon | undefined {
  return COCONS.find((c) => c.mere.href === path || c.pages.some((p) => p.href === path))
}

/** Dossiers dont la fiche commerciale est cette page */
export function getCoconsDeFiche(path: string): Cocon[] {
  return COCONS.filter((c) => c.fiche.href === path)
}

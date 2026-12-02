import { voisinsLiens } from '@/lib/zones'
import { isNoindex } from '@/lib/indexation'

export interface InternalLink {
  href: string
  label: string
}

// Related links for each blog post slug
const BLOG_RELATED: Record<string, InternalLink[]> = {
  'consultant-seo-freelance': [
    { href: '/pourquoi-consultant-seo', label: 'Pourquoi faire appel à un consultant SEO ?' },
    { href: '/cout-prestation-seo', label: 'Combien coûte une prestation SEO ?' },
    { href: '/blog/audit-seo', label: 'Audit SEO : méthode complète' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  'ia-search-moteurs-reponses': [
    { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/reponses/difference-ai-overviews-ai-mode', label: 'Quelle différence entre AI Overviews et AI Mode ?' },
    { href: '/reponses/robots-ia-faut-il-les-bloquer', label: "Réponse : quels robots d'IA explorent mon site ?" },
  ],
  // Dossier « Mesurer et auditer » (refonte/textes-lot-2a.md, partie 8, fin d'article)
  'audit-seo': [
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment savoir si ChatGPT cite votre entreprise ?' },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
    { href: '/prestations/audit-geo', label: 'Audit GEO' },
  ],
  'mesurer-visibilite-geo': [
    { href: '/reponses/part-de-voix-dans-les-ia', label: "Réponse : qu'est-ce que la part de voix dans les IA ?" },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/prestations/audit-geo', label: 'Audit GEO : relevé des réponses des IA et part de voix' },
    { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
  ],
  'structurer-contenu-geo': [
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
    { href: '/blog/ia-search-moteurs-reponses', label: 'Adapter sa stratégie SEO à la recherche par IA' },
  ],
  'lexique-geo': [
    { href: '/reponses/qu-est-ce-que-le-geo', label: "Qu'est-ce que le GEO (Generative Engine Optimization) ?" },
    { href: '/reponses/robots-ia-faut-il-les-bloquer', label: "Réponse : quels robots d'IA explorent mon site ?" },
    { href: '/formation-seo', label: 'Formation SEO et GEO pour les équipes marketing' },
  ],
}

// Related links for local city pages
const NEARBY_CITIES: Record<string, InternalLink[]> = {
  // Pages de lieu de la refonte 2027 (refonte/textes-lot-2b.md) : mêmes voisins que les blocs « Où j'interviens »
  rennes: [
    { href: '/consultant-seo-laval', label: 'Consultant SEO à Laval' },
    { href: '/consultant-seo-vitre', label: 'Consultant SEO à Vitré' },
    { href: '/consultant-seo-fougeres', label: 'Consultant SEO à Fougères' },
    { href: '/consultant-seo-saint-malo', label: 'Consultant SEO à Saint-Malo' },
    { href: '/consultant-seo-dinard', label: 'Consultant SEO à Dinard' },
  ],
  mayenne: [
    { href: '/consultant-seo-laval', label: 'Consultant SEO à Laval' },
    { href: '/consultant-seo-chateau-gontier', label: 'Consultant SEO à Château-Gontier' },
    { href: '/consultant-seo-fougeres', label: 'Consultant SEO à Fougères' },
  ],
  'chateau-gontier': [
    { href: '/consultant-seo-laval', label: 'Consultant SEO à Laval' },
    { href: '/consultant-seo-mayenne', label: 'Consultant SEO à Mayenne' },
    { href: '/consultant-seo-vitre', label: 'Consultant SEO à Vitré' },
  ],
  vitre: [
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/consultant-seo-laval', label: 'Consultant SEO à Laval' },
    { href: '/consultant-seo-fougeres', label: 'Consultant SEO à Fougères' },
  ],
  fougeres: [
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/consultant-seo-vitre', label: 'Consultant SEO à Vitré' },
    { href: '/consultant-seo-mayenne', label: 'Consultant SEO à Mayenne' },
  ],
  laval: [
    { href: '/consultant-seo-mayenne', label: 'Consultant SEO à Mayenne' },
    { href: '/consultant-seo-chateau-gontier', label: 'Consultant SEO à Château-Gontier' },
    { href: '/consultant-seo-vitre', label: 'Consultant SEO à Vitré' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
  ],
  'saint-malo': [
    { href: '/consultant-seo-dinard', label: 'Consultant SEO à Dinard' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/consultant-seo-bretagne', label: 'Consultant SEO en Bretagne' },
  ],
  dinard: [
    { href: '/consultant-seo-saint-malo', label: 'Consultant SEO à Saint-Malo' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/consultant-seo-bretagne', label: 'Consultant SEO en Bretagne' },
  ],
  // Bordeaux reçoit un lien externe : ses liens sortants vont vers les pages à faire monter
  bordeaux: [
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes' },
    { href: '/consultant-seo-laval', label: 'Consultant SEO à Laval' },
    { href: '/consultant-seo-a-distance', label: 'Consultant SEO à distance' },
    { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance' },
  ],
}

export const LOCAL_BLOG_LINKS: InternalLink[] = [
  { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
  { href: '/prestations/consultant-seo-geo', label: 'Prestations SEO & GEO · Aurélien PAGE' },
  { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
  { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
  { href: '/blog/audit-seo', label: 'Audit SEO : méthode complète' },
  { href: '/pourquoi-consultant-seo', label: 'Pourquoi faire appel à un consultant SEO ?' },
  { href: '/cout-prestation-seo', label: 'Combien coûte une prestation SEO ?' },
]

// Depuis une page indexée, on ne propose pas de lien vers une page hors index (lib/indexation.ts)
export function getBlogRelatedLinks(slug: string): InternalLink[] {
  const liens = BLOG_RELATED[slug] || []
  return isNoindex(`/blog/${slug}`) ? liens : liens.filter((l) => !isNoindex(l.href))
}

export function getCityLinks(cityKey: string): InternalLink[] {
  const proches = voisinsLiens(cityKey)
  const liens = proches.length > 0 ? proches : NEARBY_CITIES[cityKey] || []
  return isNoindex(`/consultant-seo-${cityKey}`) ? liens : liens.filter((l) => !isNoindex(l.href))
}

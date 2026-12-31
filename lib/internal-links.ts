import { voisinsLiens } from '@/lib/zones'
import { isNoindex } from '@/lib/indexation'
import { estRedirige } from '@/lib/redirections'
import { COCONS } from '@/lib/cocons'

export interface InternalLink {
  href: string
  label: string
}

// « À lire aussi » des articles du blog : liens latéraux vers les AUTRES dossiers (lib/cocons.ts).
// Les liens du même dossier sont déjà dans CoconNav ; BlogPostLayout les retire de cette liste.
// Clé = slug de l'article (/blog/[slug]). Les questions finissent par « ? ».
const BLOG_RELATED: Record<string, InternalLink[]> = {
  // Articles du 16/12/2026 : liens latéraux vers les autres dossiers
  'ia-cite-ou-recommande': [
    { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
    { href: '/blog/mentions-marque-citations-ia', label: 'Comment être cité dans les médias que reprennent les IA ?' },
  ],
  'questions-suivre-ia': [
    { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
  ],
  'information-originale': [
    { href: '/redaction-web', label: 'Rédaction web SEO : pages de service et articles' },
    { href: '/blog/mentions-marque-citations-ia', label: 'Comment être cité dans les médias que reprennent les IA ?' },
  ],
  'wikidata-entreprise': [
    { href: '/blog/optimiser-fiche-google-business-profile', label: 'Comment optimiser sa fiche Google Business Profile ?' },
    { href: '/blog/mentions-marque-citations-ia', label: 'Comment être cité dans les médias que reprennent les IA ?' },
  ],
  'etudes-geo-fiables': [
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
  ],
  'longue-traine-ia': [
    { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : suivi local ou complet' },
  ],
  'changer-nom-site-seo': [
    { href: '/blog/optimiser-fiche-google-business-profile', label: 'Comment optimiser sa fiche Google Business Profile ?' },
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
  ],
  // Comparatifs du 31/12/2026
  'ia-qui-cite-le-plus-de-sources': [
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/blog/outils-geo', label: 'Outils GEO : comparatif des prix et des IA suivies' },
  ],
  'outils-geo': [
    { href: '/blog/ia-qui-cite-le-plus-de-sources', label: 'Quelle IA cite le plus de sources ? 6 IA comparées' },
    { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
    { href: '/blog/trouver-consultant-seo', label: 'Où trouver un consultant SEO : plateformes et annuaires comparés' },
  ],
  'trouver-consultant-seo': [
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
    { href: '/blog/outils-geo', label: 'Outils GEO : comparatif des prix et des IA suivies' },
  ],
  'annuaires-entreprise-gratuits': [
    { href: '/blog/liens-locaux-pme', label: 'Comment obtenir des liens locaux quand on est une PME ?' },
    { href: '/blog/mentions-marque-citations-ia', label: 'Comment être cité dans les médias que reprennent les IA ?' },
  ],
  'liens-locaux-pme': [
    { href: '/reponses/qu-est-ce-que-le-referencement-local', label: "Qu'est-ce que le référencement local ?" },
    { href: '/blog/optimiser-fiche-google-business-profile', label: 'Comment optimiser sa fiche Google Business Profile ?' },
  ],
  // Dossier « Netlinking et citations » : vers l'audit, le GEO et les tarifs
  'choisir-plateforme-netlinking': [
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
    { href: '/cout-prestation-seo', label: "Tarif d'un consultant SEO : mes prix et ceux du marché" },
  ],
  'acheter-backlinks-risques-google': [
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : suivi local ou complet' },
  ],
  'mentions-marque-citations-ia': [
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/prestations/audit-geo', label: 'Audit GEO : votre entreprise est-elle citée par les IA ?' },
  ],
  // Dossier « Organismes de formation » : vers la publicité, le GEO et l'audit
  'remplir-session-formation': [
    { href: '/blog/google-ads-ou-seo', label: 'Google Ads ou SEO : par quoi commencer ?' },
    { href: '/blog/optimiser-fiche-google-business-profile', label: 'Comment optimiser sa fiche Google Business Profile ?' },
  ],
  'publicite-organisme-formation-cpf': [
    { href: '/consultant-google-ads', label: 'Consultant Google Ads : mise en place et suivi' },
    { href: '/blog/suivi-conversions-google-ads', label: 'Comment vérifier le suivi des conversions Google Ads ?' },
  ],
  'organisme-formation-cite-par-ia': [
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
    { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
  ],
  'mesurer-demandes-devis-formation': [
    { href: '/blog/suivi-conversions-google-ads', label: 'Comment vérifier le suivi des conversions Google Ads ?' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : suivi local ou complet' },
  ],
  'fiche-formation-seo': [
    { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
    { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient, ce qu'il coûte" },
  ],
  // Dossier « Audit et suivi SEO » : vers les tarifs, le GEO et le netlinking
  'audit-seo': [
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
    { href: '/netlinking-relations-presse', label: 'Netlinking : achat de liens et de citations pour les IA' },
  ],
  // Dossier « Comprendre le SEO et le GEO » : vers « Être cité par les IA »
  'ia-search-moteurs-reponses': [
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
    { href: '/reponses/robots-ia-faut-il-les-bloquer', label: "Quels robots d'IA explorent mon site, et faut-il les bloquer ?" },
  ],
  'lexique-geo': [
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/reponses/part-de-voix-dans-les-ia', label: "Qu'est-ce que la part de voix dans les IA ?" },
    { href: '/reponses/robots-ia-faut-il-les-bloquer', label: "Quels robots d'IA explorent mon site, et faut-il les bloquer ?" },
  ],
  // Dossier « Être cité par les IA » : vers les définitions, l'audit SEO et le local
  'mesurer-visibilite-geo': [
    { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
    { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
  ],
  'structurer-contenu-geo': [
    { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
    { href: '/blog/ia-search-moteurs-reponses', label: 'Comment adapter sa stratégie SEO à la recherche par IA ?' },
    { href: '/redaction-web', label: 'Rédaction web SEO : pages de service et articles' },
  ],
  // Dossier « Référencement local » : vers le GEO et les délais
  'entreprise-locale-recommandee-par-ia': [
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
    { href: '/reponses/combien-de-temps-resultats-seo', label: 'Combien de temps faut-il pour voir les résultats du SEO ?' },
  ],
  'entreprise-absente-google-chatgpt': [
    { href: '/reponses/robots-ia-faut-il-les-bloquer', label: "Quels robots d'IA explorent mon site, et faut-il les bloquer ?" },
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
  ],
  'optimiser-fiche-google-business-profile': [
    { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
  ],
  // Dossier « Netlinking et citations » : vers l'audit et les tarifs SEO
  'audit-netlinking': [
    { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
  ],
  // Dossier « Publicité Google Ads » : vers le SEO, les tarifs et le local (jamais l'inverse, règle 5)
  'google-ads-ou-seo': [
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : suivi local ou complet' },
    { href: '/reponses/combien-de-temps-resultats-seo', label: 'Combien de temps faut-il pour voir les résultats du SEO ?' },
    { href: '/cout-prestation-seo', label: "Tarif d'un consultant SEO : mes prix et ceux du marché" },
  ],
  'suivi-conversions-google-ads': [
    { href: '/blog/entreprise-absente-google-chatgpt', label: "Pourquoi mon entreprise n'apparaît pas sur Google ni dans ChatGPT ?" },
    { href: '/cout-prestation-seo', label: "Tarif d'un consultant SEO : mes prix et ceux du marché" },
  ],
  'google-ads-artisans': [
    { href: '/consultant-seo-laval', label: 'Consultant SEO et GEO à Laval (Mayenne)' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO freelance à Rennes' },
    { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
  ],
}

// Repli pour une page de lieu sans voisins déclarés dans lib/zones.ts (VOISINS). Les huit villes prioritaires
// ont leurs voisins dans VOISINS : seule Bordeaux reste ici. Elle reçoit un lien externe (Digital 64) :
// ses liens sortants vont vers les pages à faire monter.
const NEARBY_CITIES: Record<string, InternalLink[]> = {
  bordeaux: [
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/consultant-seo-laval', label: 'Consultant SEO et GEO à Laval (Mayenne)' },
    { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes' },
    { href: '/consultant-seo-a-distance', label: 'Consultant SEO à distance, partout en France' },
    { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance : prix et déroulé' },
  ],
}

/** Articles utiles aux pages de lieu : les articles du dossier « Référencement local » (lib/cocons.ts) */
export const LOCAL_BLOG_LINKS: InternalLink[] = (COCONS.find((c) => c.id === 'seo-local')?.pages ?? []).filter(
  (p) => !p.href.startsWith('/consultant-'),
)

// Une page indexée ne lie jamais une page hors index ni une adresse redirigée
const lienValide = (depuis: string) => (l: InternalLink) => !estRedirige(l.href) && (isNoindex(depuis) || !isNoindex(l.href))

export function getBlogRelatedLinks(slug: string): InternalLink[] {
  return (BLOG_RELATED[slug] || []).filter(lienValide(`/blog/${slug}`))
}

/** Villes voisines d'une page de lieu (lib/zones.ts), avec repli sur NEARBY_CITIES */
export function getCityLinks(cityKey: string): InternalLink[] {
  const proches = voisinsLiens(cityKey)
  const liens = proches.length > 0 ? proches : NEARBY_CITIES[cityKey] || []
  return liens.filter(lienValide(`/consultant-seo-${cityKey}`))
}

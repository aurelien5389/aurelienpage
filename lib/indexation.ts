// Pages volontairement sorties de l'index des moteurs (noindex, follow) et du sitemap.
// Les pages listées par l'audit SEO de novembre 2026 (articles généralistes refusés par Google, villes
// sans clic) sont toutes redirigées en 301 depuis le lot 3 de la refonte 2027 (config/redirections-seo.json) :
// la liste est vide. Pour sortir une page de l'index sans la rediriger : ajouter son chemin ici.
import type { Metadata } from 'next'

// Pages d'atterrissage des annonces Google Ads (campagne GEO France) : hors index et hors sitemap
export const NOINDEX_PATHS = new Set<string>([
  '/audit-geo-ia',
  '/visibilite-organisme-de-formation',
  // Campagne « SEO Local Laval Rennes St-Malo »
  '/seo-laval',
  '/seo-rennes',
  '/seo-saint-malo-dinard',
  '/seo-local',
  // Campagne « Site clé en main »
  '/site-cle-en-main',
])

export function isNoindex(path: string): boolean {
  return NOINDEX_PATHS.has(path)
}

/** À étaler dans l'objet metadata d'une page : n'ajoute la consigne robots que si la page est listée. */
export function robotsFor(path: string): Pick<Metadata, 'robots'> {
  return isNoindex(path) ? { robots: { index: false, follow: true } } : {}
}

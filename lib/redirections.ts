// Pages fusionnées par redirection 301 : la liste vit dans config/redirections-seo.json,
// partagée avec next.config.js. Une page listée ici n'est plus jamais liée depuis le site.
import table from '@/config/redirections-seo.json'

const REDIRECTIONS: Record<string, string> = Object.fromEntries(
  Object.entries(table as Record<string, string>).filter(([source]) => source.startsWith('/')),
)

const sansBarre = (chemin: string) => (chemin.length > 1 ? chemin.replace(/\/$/, '') : chemin)

export function estRedirige(href: string): boolean {
  return sansBarre(href.split(/[?#]/)[0]) in REDIRECTIONS
}

/** Destination finale d'un chemin redirigé : suit toutes les redirections (garde contre les boucles). */
function cibleFinale(chemin: string): string | undefined {
  const vus = new Set<string>()
  let courant = sansBarre(chemin)
  let cible: string | undefined
  while (courant in REDIRECTIONS) {
    if (vus.has(courant)) return undefined // boucle : on laisse le lien tel quel
    vus.add(courant)
    cible = REDIRECTIONS[courant]
    if (!cible.startsWith('/')) break // destination externe (Audiaa)
    courant = sansBarre(cible)
  }
  return cible
}

/** Adresse finale d'un lien interne : suit la redirection, jusqu'à la page finale, si la page a été fusionnée. */
export function lienFinal(href: string): string {
  const [chemin, reste = ''] = href.split(/(?=[?#])/)
  if (!chemin.startsWith('/')) return href
  const cible = cibleFinale(chemin)
  return cible ? cible + reste : href
}

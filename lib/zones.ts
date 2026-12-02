// Zones d'intervention : une page par région, les pages villes dessous.
// Modalités validées par Aurélien : siège à Laval, présent à Rennes. Sans frais à Laval, Rennes et
// dans leurs environs, avec frais de déplacement ailleurs dans le Grand Ouest, à distance ailleurs
// (déplacement ponctuel possible, frais facturés en plus, au réel).
import type { InternalLink } from '@/lib/internal-links'
import { isNoindex } from '@/lib/indexation'
import { estRedirige } from '@/lib/redirections'

export type Modalite = 'sans-frais' | 'deplacement' | 'distance'

export interface Ville {
  slug: string
  nom: string
  modalite: Modalite
}

export interface Region {
  id: string
  path: string
  /** Nom court (fil d'Ariane) */
  nom: string
  /** Libellé de lien */
  label: string
  villes: Ville[]
  /** Villes desservies sans page propre (citées dans les données structurées de la page régionale) */
  villesSansPage?: string[]
}

// La page /zones-intervention est redirigée vers /consultant-seo-a-distance (refonte 2027, lot 3).
export const ZONES_PATH = '/consultant-seo-a-distance'

// Seules les villes qui ont leur propre page sont listées dans « villes ». Les autres villes desservies
// (pages redirigées vers la page régionale au lot 3) restent nommées dans « villesSansPage ».
const REGIONS_DECLAREES: Region[] = [
  {
    id: 'bretagne',
    path: '/consultant-seo-bretagne',
    nom: 'Bretagne',
    label: 'Consultant SEO en Bretagne',
    villes: [
      { slug: 'rennes', nom: 'Rennes', modalite: 'sans-frais' },
      { slug: 'saint-malo', nom: 'Saint-Malo', modalite: 'sans-frais' },
      { slug: 'dinard', nom: 'Dinard', modalite: 'sans-frais' },
      { slug: 'vitre', nom: 'Vitré', modalite: 'sans-frais' },
      { slug: 'fougeres', nom: 'Fougères', modalite: 'sans-frais' },
    ],
    villesSansPage: ['Cancale', 'Dinan', 'Saint-Brieuc', 'Lannion', 'Vannes', 'Lorient', 'Quimper', 'Brest'],
  },
  {
    // La page régionale /consultant-seo-pays-de-la-loire est redirigée vers Laval (lot 3)
    id: 'pays-de-la-loire',
    path: '/consultant-seo-laval',
    nom: 'Pays de la Loire',
    label: 'Consultant SEO à Laval et en Mayenne',
    villes: [
      { slug: 'laval', nom: 'Laval', modalite: 'sans-frais' },
      { slug: 'mayenne', nom: 'Mayenne', modalite: 'sans-frais' },
      { slug: 'chateau-gontier', nom: 'Château-Gontier', modalite: 'sans-frais' },
    ],
  },
  {
    id: 'distance',
    path: '/consultant-seo-a-distance',
    nom: 'France, à distance',
    label: 'Consultant SEO à distance, partout en France',
    villes: [
      { slug: 'bordeaux', nom: 'Bordeaux', modalite: 'distance' },
    ],
  },
]

// Les villes dont la page a été fusionnée (config/redirections-seo.json) ne sont plus listées nulle part.
export const REGIONS: Region[] = REGIONS_DECLAREES.map((r) => ({
  ...r,
  villes: r.villes.filter((v) => !estRedirige(`/consultant-seo-${v.slug}`)),
}))

/** « à Nantes », « au Mans » */
export function aLaVille(nom: string): string {
  return nom === 'Le Mans' ? 'au Mans' : `à ${nom}`
}

const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Nom affiché d'une page ville à partir de son adresse */
export function nomDeVille(href: string): string | undefined {
  for (const r of REGIONS) {
    const v = r.villes.find((x) => villePath(x) === href)
    if (v) return v.nom
  }
  return undefined
}

export const villePath = (v: Ville) => `/consultant-seo-${v.slug}`

// Sur une page ville indexée, les villes hors index (lib/indexation.ts) ne sont pas listées.
// Sans page courante (pages régionales), toutes les villes sont listées : la page régionale reste leur point d'accès.
export function villesLiens(region: Region, sauf?: string): InternalLink[] {
  const masquerHorsIndex = Boolean(sauf) && !isNoindex(sauf as string)
  return region.villes
    .filter((v) => villePath(v) !== sauf && !(masquerHorsIndex && isNoindex(villePath(v))))
    .map((v) => ({ href: villePath(v), label: v.nom }))
}

export function getRegionDeVille(path: string): { region: Region; ville: Ville } | undefined {
  for (const region of REGIONS) {
    const ville = region.villes.find((v) => villePath(v) === path)
    if (ville) return { region, ville }
  }
  return undefined
}

/** Phrase de modalités affichée sur la page d'une ville */
export function modaliteTexte(ville: Ville): string {
  switch (ville.modalite) {
    case 'sans-frais':
      return `${majuscule(aLaVille(ville.nom))}, je me déplace sans frais : ${ville.nom === 'Laval' ? 'mon siège est à Laval' : ville.nom === 'Rennes' ? 'je travaille aussi depuis Rennes' : 'la ville est proche de Laval ou de Rennes, d’où je travaille'}. Le diagnostic, la restitution et les réunions importantes peuvent se faire en face à face.`
    case 'deplacement':
      return `${majuscule(aLaVille(ville.nom))}, je viens sur place pour les moments qui comptent (diagnostic, restitution, atelier), avec des frais de déplacement ajoutés au devis, au réel. Le travail courant se fait à distance.`
    case 'distance':
      return `${majuscule(aLaVille(ville.nom))}, je travaille à distance : visioconférence, documents partagés, accès à vos outils. Les livrables sont les mêmes que sur place. Un déplacement ponctuel reste possible : les frais de déplacement sont facturés en plus, au réel, et annoncés avant.`
  }
}

/** Villes voisines affichées sur chaque page ville (maillage de proximité). Laval et Rennes,
 *  les deux bases, reviennent souvent : ce sont les pages à faire monter en priorité. */
export const VOISINS: Record<string, string[]> = {
  laval: ['mayenne', 'chateau-gontier', 'vitre', 'rennes'],
  mayenne: ['laval', 'chateau-gontier', 'fougeres'],
  'chateau-gontier': ['laval', 'mayenne', 'vitre'],
  rennes: ['laval', 'vitre', 'fougeres', 'saint-malo'],
  vitre: ['rennes', 'laval', 'fougeres', 'chateau-gontier'],
  fougeres: ['rennes', 'vitre', 'laval', 'mayenne'],
  'saint-malo': ['dinard', 'rennes'],
  dinard: ['saint-malo', 'rennes'],
}

/** Liens « Consultant SEO à … » vers les villes voisines d'une ville */
export function voisinsLiens(slug: string): InternalLink[] {
  const villes = REGIONS.flatMap((r) => r.villes)
  return (VOISINS[slug] ?? [])
    .map((s) => villes.find((v) => v.slug === s))
    .filter((v): v is Ville => Boolean(v))
    .map((v) => ({ href: villePath(v), label: `Consultant SEO ${aLaVille(v.nom)}` }))
}

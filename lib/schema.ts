// Données structurées partagées (JSON-LD). Rendues côté serveur via <JsonLd />.
// Chaque page publie UN SEUL graphe (@graph) : les nœuds du site (WebSite, Person,
// ProfessionalService, Organization) + les nœuds propres à la page (Article, Service,
// FAQPage, BreadcrumbList…). Les nœuds de page référencent la personne par son @id
// au lieu de la redéclarer.

export const SITE_URL = 'https://aurelienpage.fr'
export const PERSON_ID = `${SITE_URL}/#person`
export const BUSINESS_ID = `${SITE_URL}/#business`
export const WEBSITE_ID = `${SITE_URL}/#website`
// @id utilisés par audiaa.fr : on les réutilise pour relier les deux sites
export const AUDIAA_ORG_ID = 'https://www.audiaa.fr/#organisation'
// Profil Malt d'Aurélien (vérifié le 09/12/2026), dans sameAs de Person sur toutes les pages
export const MALT_URL = 'https://www.malt.fr/profile/aurelienpage'

// Aucune adresse postale publique n'est affichée sur le site : ville et région seulement
const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Laval',
  postalCode: '53000',
  addressRegion: 'Pays de la Loire',
  addressCountry: 'FR',
}

export const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Aurélien Page',
  alternateName: 'Aurélien PAGE',
  url: SITE_URL,
  image: `${SITE_URL}/illustrations/a-propos-1280.webp`,
  // Même nœud Person (même @id, jobTitle et sameAs) sur audiaa.fr. Pas d'e-mail : chaque activité porte le sien.
  jobTitle: 'Consultant SEO, GEO et Google Ads, formateur Claude',
  telephone: '+33781981114',
  address,
  knowsAbout: [
    'SEO',
    'GEO (Generative Engine Optimization)',
    'Google Ads',
    'Formation SEO',
  ],
  sameAs: ['https://www.linkedin.com/in/aurelienpage', MALT_URL, 'https://www.audiaa.fr'],
  worksFor: [{ '@id': BUSINESS_ID }, { '@id': AUDIAA_ORG_ID }],
  mainEntityOfPage: `${SITE_URL}/a-propos`,
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'IEP de Rennes' },
    { '@type': 'CollegeOrUniversity', name: 'Université Rennes 1' },
    { '@type': 'CollegeOrUniversity', name: 'Université de Strasbourg' },
  ],
}

// Aligné sur le nœud Audiaa d'audiaa.fr (même @id, type, zone et sameAs) :
// zone « Laval (Mayenne), Rennes (Ille-et-Vilaine), à distance ailleurs ». Aucune adresse.
export const audiaaNode = {
  '@type': 'ProfessionalService',
  '@id': AUDIAA_ORG_ID,
  name: 'Audiaa',
  url: 'https://www.audiaa.fr',
  description: 'Conseil et formation à Claude pour les entreprises, à Laval et Rennes.',
  areaServed: [
    { '@type': 'City', name: 'Laval', containedInPlace: { '@type': 'AdministrativeArea', name: 'Mayenne' } },
    { '@type': 'City', name: 'Rennes', containedInPlace: { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' } },
    { '@type': 'AdministrativeArea', name: 'Mayenne' },
    { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
    { '@type': 'Country', name: 'France' },
  ],
  founder: { '@id': PERSON_ID },
  sameAs: [
    'https://www.linkedin.com/company/audiaa/',
    'https://www.facebook.com/profile.php?id=100078960312999',
    'https://blog.audiaa.fr',
  ],
}

export const businessNode = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: 'Aurélien Page, consultant SEO, GEO et Google Ads',
  url: SITE_URL,
  image: `${SITE_URL}/aurelien-illustre.jpg`,
  telephone: '+33781981114',
  email: 'contact@aurelienpage.fr',
  address,
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Mayenne' },
    { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
    { '@type': 'AdministrativeArea', name: 'Bretagne' },
    { '@type': 'Country', name: 'France' },
  ],
  priceRange: '190 € à 790 €',
  founder: { '@id': PERSON_ID },
  employee: { '@id': PERSON_ID },
  knowsAbout: personNode.knowsAbout,
}

// Présence à Rennes (fiche Google à Rennes). Ville et code postal seulement : pas d'adresse postale publique.
export const RENNES_ID = `${SITE_URL}/#rennes`
export const rennesNode = {
  '@type': 'ProfessionalService',
  '@id': RENNES_ID,
  name: 'Aurélien Page, consultant SEO et GEO à Rennes',
  url: `${SITE_URL}/consultant-seo-rennes`,
  image: `${SITE_URL}/aurelien-illustre.jpg`,
  telephone: '+33781981114',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rennes',
    postalCode: '35000',
    addressRegion: 'Bretagne',
    addressCountry: 'FR',
  },
  areaServed: [
    { '@type': 'City', name: 'Rennes' },
    { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
  ],
  parentOrganization: { '@id': BUSINESS_ID },
  founder: { '@id': PERSON_ID },
}

export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: 'Aurélien Page',
  inLanguage: 'fr-FR',
  publisher: { '@id': PERSON_ID },
}

/** Référence courte vers la personne, à utiliser dans author, provider, publisher… */
export const personRef = { '@id': PERSON_ID }

const SITE_NODES = [websiteNode, personNode, businessNode, audiaaNode]

type Node = Record<string, unknown>

/**
 * Graphe JSON-LD unique d'une page : nœuds du site + nœuds de la page.
 * Les @context éventuels des nœuds sont retirés (un seul @context en tête).
 */
export function pageGraph(...nodes: (Node | null | undefined | false)[]) {
  const own = nodes
    .filter((n): n is Node => Boolean(n))
    .map(({ '@context': _ctx, ...rest }) => rest)
  return { '@context': 'https://schema.org', '@graph': [...SITE_NODES, ...own] }
}


/** Zone d'une page ville : la ville (absente pour une région) et son département ou sa région */
export interface LieuSchema {
  path: string
  ville?: string
  /** Département (« Mayenne », « Ille-et-Vilaine ») ou région (« Bretagne ») */
  departement: string
}

/**
 * Graphe JSON-LD d'une page ville : mêmes nœuds que pageGraph (adresses, jobTitle et ProfessionalService du site
 * inchangés), avec la ville et son département (la région pour Bretagne) en tête de l'areaServed du nœud Service.
 * Sur les pages Rennes, le ProfessionalService Rennes porte déjà cette zone : rien n'est modifié.
 * Le profil Malt est dans sameAs de Person (personNode). Aucune note ni aucun avis.
 */
export function lieuGraph(lieu: LieuSchema, ...nodes: (Node | null | undefined | false)[]) {
  const person = personNode
  const own = nodes.filter((n): n is Node => Boolean(n)).map(({ '@context': _c, ...rest }) => rest)
  const zone = [
    ...(lieu.ville ? [{ '@type': 'City', name: lieu.ville }] : []),
    { '@type': 'AdministrativeArea', name: lieu.departement },
  ]
  const aDejaSaZone = own.some((n) => n['@type'] === 'ProfessionalService')
  // La ville et le département passent en tête ; les communes déjà déclarées sur le Service sont conservées.
  const fusion = (existant: unknown) => {
    const avant = Array.isArray(existant) ? (existant as Node[]) : existant ? [existant as Node] : []
    const cle = (z: Node) => `${z['@type']}|${z.name}`
    const vus = new Set(zone.map(cle))
    return [...zone, ...avant.filter((z) => !vus.has(cle(z)))]
  }
  const noeudsPage = aDejaSaZone ? own : own.map((n) => (n['@type'] === 'Service' ? { ...n, areaServed: fusion(n.areaServed) } : n))
  return { '@context': 'https://schema.org', '@graph': [websiteNode, person, businessNode, audiaaNode, ...noeudsPage] }
}

export interface Crumb {
  name: string
  path: string
}

// Fil d'Ariane : l'accueil est ajouté automatiquement en tête
export function breadcrumbSchema(items: Crumb[]) {
  const all = [{ name: 'Accueil', path: '/' }, ...items]
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
    })),
  }
}

/** Nœud WebPage daté (date visible = dateModified) */
export function webPageNode(path: string, name: string, dates: { published: string; modified: string }, extra: Node = {}) {
  const url = `${SITE_URL}${path === '/' ? '' : path}`
  return {
    '@type': 'WebPage',
    '@id': url,
    url,
    name,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': WEBSITE_ID },
    datePublished: dates.published,
    dateModified: dates.modified,
    author: personRef,
    publisher: personRef,
    ...extra,
  }
}

/** FAQPage à partir des questions visibles (texte brut, sans Markdown) */
export function faqNode(faq: { q: string; a: string }[]) {
  if (faq.length === 0) return null
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
    })),
  }
}

/** Retire le Markdown en ligne : liens, gras, italique, code */
export function plainText(s: string): string {
  return s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '')
}

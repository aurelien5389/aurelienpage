// Cocons sémantiques (refonte 2027, refonte/cocons-2027.md). Chaque page de contenu appartient à un seul dossier.
// La page mère est une page d'offre ou de lieu : c'est elle que le dossier fait monter. Les pages filles
// (articles, réponses, ressources, pages de lieu) lient leur mère ; la mère lie toutes ses filles ;
// les filles se lient entre elles ; les dossiers voisins se lient de mère à mère.
// CoconNav tire tout le maillage de ce fichier, sur les articles comme sur les pages d'offre.
//
// Règles :
// - jamais une page redirigée (config/redirections-seo.json) ni hors index (lib/indexation.ts) : CoconNav les filtre ;
// - les pages protégées (refonte/_contexte.md, règle 1) ne reçoivent aucun lien de dossier vers la publicité ;
// - libellés = ancres : descriptifs, une seule majuscule initiale, toute question finit par « ? ».
import type { InternalLink } from '@/lib/internal-links'

export type Famille = 'Local' | 'GEO' | 'SEO' | 'Publicité' | 'Organismes'

export interface Cocon {
  id: string
  famille: Famille
  titre: string
  /** Page mère : la page d'offre ou de lieu que le dossier fait monter */
  mere: InternalLink
  /** Second pilier, au même rang que la mère (dossier local : Laval à côté de Rennes) */
  pilier?: InternalLink
  pages: InternalLink[]
  /** Offre vers laquelle renvoient les pages du dossier (peut être la mère elle-même) */
  fiche: InternalLink
  /** Pages de lieu liées en pied de bloc (vide : dossier local ou publicité) */
  local: InternalLink[]
  /** Dossiers voisins, liés de mère à mère */
  voisins: string[]
}

/** Intitulé des familles, pour les surtitres et la page /ressources */
export const FAMILLES: { id: Famille; titre: string }[] = [
  { id: 'GEO', titre: 'Dossiers GEO' },
  { id: 'SEO', titre: 'Dossiers SEO' },
  { id: 'Local', titre: 'Dossier référencement local' },
  { id: 'Publicité', titre: 'Dossier publicité' },
  { id: 'Organismes', titre: 'Dossier organismes de formation' },
]

const RENNES: InternalLink = { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' }
const LAVAL: InternalLink = { href: '/consultant-seo-laval', label: 'Consultant SEO et GEO à Laval (Mayenne)' }
const GEO_RENNES: InternalLink = { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes' }
const AUDIT_SEO_GEO: InternalLink = { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient, ce qu'il coûte" }

export const COCONS: Cocon[] = [
  {
    // Deux piliers de lieu : Rennes (protégée, 2 952 impressions) et Laval (siège). Les villes voisines se lient
    // entre elles par lib/zones.ts (VOISINS). Aucune nouvelle page ville : les ajouts seront des articles.
    id: 'seo-local',
    famille: 'Local',
    titre: 'Référencement local à Rennes, à Laval et autour',
    mere: RENNES,
    pilier: LAVAL,
    pages: [
      { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
      { href: '/blog/entreprise-absente-google-chatgpt', label: "Pourquoi mon entreprise n'apparaît pas sur Google ni dans ChatGPT ?" },
      { href: '/reponses/qu-est-ce-que-le-referencement-local', label: "Qu'est-ce que le référencement local ?" },
      { href: '/blog/optimiser-fiche-google-business-profile', label: 'Comment optimiser sa fiche Google Business Profile ?' },
      { href: '/blog/annuaires-entreprise-gratuits', label: 'Dans quels annuaires inscrire son entreprise gratuitement ?' },
      { href: '/consultant-geo-rennes', label: 'Consultant GEO à Rennes : être cité par ChatGPT et les IA' },
      { href: '/consultant-seo-vitre', label: 'Consultant SEO à Vitré' },
      { href: '/consultant-seo-fougeres', label: 'Consultant SEO à Fougères' },
      { href: '/consultant-seo-saint-malo', label: 'Consultant SEO à Saint-Malo' },
      { href: '/consultant-seo-dinard', label: 'Consultant SEO à Dinard' },
      { href: '/consultant-seo-mayenne', label: 'Consultant SEO à Mayenne' },
      { href: '/consultant-seo-chateau-gontier', label: 'Consultant SEO à Château-Gontier' },
      { href: '/consultant-seo-bretagne', label: 'Consultant SEO en Bretagne' },
      { href: '/consultant-seo-a-distance', label: 'Consultant SEO à distance, partout en France' },
    ],
    fiche: AUDIT_SEO_GEO,
    local: [],
    voisins: ['geo-cite', 'seo-audit-suivi', 'seo-tarifs'],
  },
  {
    id: 'geo-cite',
    famille: 'GEO',
    titre: 'Être cité par les IA',
    mere: { href: '/prestations/audit-geo', label: 'Audit GEO : votre entreprise est-elle citée par les IA ?' },
    pages: [
      { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
      { href: '/blog/mesurer-visibilite-geo', label: 'Comment mesurer la visibilité de sa marque dans les IA ?' },
      { href: '/blog/outils-geo', label: 'Outils GEO : comparatif des prix et des IA suivies' },
      { href: '/blog/ia-qui-cite-le-plus-de-sources', label: 'Quelle IA cite le plus de sources ? 6 IA comparées' },
      { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
      { href: '/reponses/combien-coute-un-audit-geo', label: 'Combien coûte un audit GEO ?' },
      { href: '/reponses/part-de-voix-dans-les-ia', label: "Qu'est-ce que la part de voix dans les IA ?" },
      { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
      { href: '/blog/ia-cite-ou-recommande', label: 'Comment savoir si ChatGPT recommande votre entreprise, et pas seulement la cite ?' },
      { href: '/blog/questions-suivre-ia', label: 'Comment choisir les questions à suivre dans ChatGPT et les IA ?' },
      { href: '/blog/information-originale', label: "Comment apporter une information que Google et les IA n'ont pas ailleurs ?" },
      { href: '/blog/wikidata-entreprise', label: 'Comment savoir si votre entreprise a sa place sur Wikidata ?' },
      { href: '/reponses/robots-ia-faut-il-les-bloquer', label: "Quels robots d'IA explorent mon site, et faut-il les bloquer ?" },
      { href: '/reponses/donnees-structurees-ia', label: 'Les données structurées aident-elles à être cité par les IA ?' },
      { href: '/reponses/contenu-ia-penalise-par-google', label: "Le contenu rédigé avec l'IA est-il pénalisé par Google ?" },
      { href: '/ressources/checklist-geo', label: 'Checklist GEO : 25 points pour être cité par les IA' },
      { href: '/ressources/plan-geo-30-jours', label: 'Plan GEO en 30 jours, semaine par semaine' },
      { href: '/ressources/questions-geo-par-secteur', label: 'Questions à suivre dans les IA, secteur par secteur' },
    ],
    fiche: AUDIT_SEO_GEO,
    local: [GEO_RENNES, LAVAL],
    voisins: ['geo-comprendre', 'seo-local', 'netlinking'],
  },
  {
    id: 'geo-comprendre',
    famille: 'GEO',
    titre: 'Comprendre le SEO et le GEO, former son équipe',
    mere: { href: '/formation-seo', label: 'Formation SEO et GEO à Rennes et Laval, dans vos locaux' },
    pages: [
      { href: '/reponses/qu-est-ce-que-le-geo', label: "Qu'est-ce que le GEO (Generative Engine Optimization) ?" },
      { href: '/reponses/difference-seo-geo', label: 'Quelle différence entre SEO et GEO ?' },
      { href: '/reponses/difference-ai-overviews-ai-mode', label: 'Quelle différence entre AI Overviews et AI Mode de Google ?' },
      // Porte le lien vers digital64.fr (échange conclu) : reste dans ce dossier, contenu inchangé
      { href: '/blog/ia-search-moteurs-reponses', label: 'Comment adapter sa stratégie SEO à la recherche par IA ?' },
      { href: '/blog/lexique-geo', label: 'Lexique GEO : les termes de la recherche par IA expliqués' },
      { href: '/blog/etudes-geo-fiables', label: 'Comment repérer une étude GEO qui ne tient pas ?' },
      { href: '/blog/longue-traine-ia', label: 'Pourquoi la longue traîne vaut encore la peine pour une TPE ?' },
      { href: '/ressources/positions-officielles-ia', label: 'Ce que disent officiellement Google, OpenAI, Anthropic, Perplexity et Microsoft' },
    ],
    fiche: { href: '/formation-seo', label: 'Formation SEO et GEO à Rennes et Laval, dans vos locaux' },
    // GEO Rennes : 428 impressions, « agence geo rennes » 535 (position 44,5)
    local: [GEO_RENNES, LAVAL],
    voisins: ['geo-cite', 'seo-audit-suivi'],
  },
  {
    // Mère : la page protégée la plus proche de la première page (position 26, « accompagnement seo mensuel » 19,2)
    id: 'seo-audit-suivi',
    famille: 'SEO',
    titre: 'Audit et suivi SEO',
    mere: { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : suivi local ou complet' },
    pages: [
      { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète, étape par étape' },
      { href: '/blog/changer-nom-site-seo', label: 'Comment changer de nom ou de site sans disparaître de Google et des IA ?' },
      { href: '/reponses/combien-de-temps-resultats-seo', label: 'Combien de temps faut-il pour voir les résultats du SEO ?' },
      { href: '/redaction-web', label: 'Rédaction web SEO : pages de service et articles' },
    ],
    fiche: AUDIT_SEO_GEO,
    local: [RENNES, LAVAL],
    voisins: ['seo-tarifs', 'netlinking', 'geo-cite'],
  },
  {
    // Mère : la page protégée qui a le plus d'impressions (6 990, « tarif consultant seo »)
    id: 'seo-tarifs',
    famille: 'SEO',
    titre: "Tarifs et choix d'un consultant SEO",
    mere: { href: '/cout-prestation-seo', label: "Tarif d'un consultant SEO : mes prix et ceux du marché" },
    pages: [
      { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
      { href: '/reponses/combien-coute-un-suivi-seo', label: 'Combien coûte un suivi SEO mensuel ?' },
      { href: '/reponses/combien-coute-un-consultant-seo-a-laval', label: 'Combien coûte un consultant SEO à Laval ?' },
      { href: '/reponses/comment-choisir-un-consultant-seo-a-rennes', label: 'Comment choisir un consultant SEO à Rennes ?' },
      { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence : comment choisir ?' },
      { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance : prix et déroulé' },
      { href: '/blog/trouver-consultant-seo', label: 'Où trouver un consultant SEO : plateformes et annuaires comparés' },
    ],
    fiche: AUDIT_SEO_GEO,
    local: [RENNES, LAVAL],
    voisins: ['seo-audit-suivi', 'seo-local'],
  },
  {
    // Pages filles (refonte/cocons-2027.md, partie 4, n° 2 et 8)
    id: 'netlinking',
    famille: 'SEO',
    titre: 'Netlinking et citations',
    mere: { href: '/netlinking-relations-presse', label: 'Netlinking : achat de liens et de citations pour les IA' },
    pages: [
      { href: '/blog/audit-netlinking', label: 'Comment faire un audit netlinking ?' },
      { href: '/reponses/qu-est-ce-que-le-netlinking', label: "Qu'est-ce que le netlinking ?" },
      { href: '/blog/choisir-plateforme-netlinking', label: 'Comment choisir une plateforme de netlinking ?' },
      { href: '/blog/acheter-backlinks-risques-google', label: 'Acheter des backlinks : quels risques avec Google ?' },
      { href: '/blog/mentions-marque-citations-ia', label: 'Comment être cité dans les médias que reprennent les IA ?' },
      { href: '/blog/liens-locaux-pme', label: 'Comment obtenir des liens locaux quand on est une PME ?' },
      { href: '/reponses/combien-coute-un-backlink', label: 'Combien coûte un backlink ?' },
      { href: '/reponses/lien-dofollow-nofollow-sponsored', label: 'Quelle différence entre un lien dofollow, nofollow et sponsored ?' },
    ],
    fiche: { href: '/netlinking-relations-presse', label: 'Netlinking : achat de liens et de citations pour les IA' },
    local: [RENNES, LAVAL],
    voisins: ['seo-audit-suivi', 'geo-cite'],
  },
  {
    // Aucune page « Google Ads + ville ». Pages filles : refonte/cocons-2027.md, partie 4, n° 6, 7, 9 et 10.
    id: 'publicite-google',
    famille: 'Publicité',
    titre: 'Publicité Google Ads',
    mere: { href: '/consultant-google-ads', label: 'Consultant Google Ads pour les PME de Rennes et de Laval' },
    pages: [
      { href: '/reponses/budget-minimum-google-ads', label: 'Quel budget minimum pour une campagne Google Ads ?' },
      { href: '/reponses/tarif-consultant-google-ads', label: 'Combien coûte un consultant Google Ads ?' },
      { href: '/blog/google-ads-ou-seo', label: 'Google Ads ou SEO : par quoi commencer ?' },
      { href: '/blog/suivi-conversions-google-ads', label: 'Comment vérifier le suivi des conversions Google Ads ?' },
      { href: '/blog/google-ads-artisans', label: 'Comment lancer Google Ads quand on est artisan ?' },
    ],
    fiche: { href: '/consultant-google-ads', label: 'Consultant Google Ads pour les PME de Rennes et de Laval' },
    local: [],
    voisins: ['seo-tarifs', 'seo-local'],
  },
  {
    // Dossier 8 (décision du 02/12/2026 au soir). Les pages proches (formation, Google Ads, audit GEO) sont déjà
    // mères d'un autre dossier : une page n'appartient qu'à un dossier, donc la mère est seule pour l'instant et se
    // relie à ces dossiers de mère à mère. Les 5 articles prévus (refonte/cocons-2027.md, partie 6) seront ses filles.
    id: 'organismes-formation',
    famille: 'Organismes',
    titre: 'Référencement et Google Ads des organismes de formation',
    mere: { href: '/organismes-de-formation', label: 'SEO, GEO et Google Ads pour les organismes de formation' },
    pages: [
      { href: '/blog/remplir-session-formation', label: 'Comment remplir une session de formation sans démarchage ?' },
      { href: '/blog/publicite-organisme-formation-cpf', label: "Publicité d'un organisme de formation : que peut-on écrire sur le CPF ?" },
      { href: '/blog/fiche-formation-seo', label: 'Fiche formation : quelle structure pour sortir sur Google et être cité par les IA ?' },
      { href: '/blog/organisme-formation-cite-par-ia', label: 'Pourquoi les IA ne citent-elles pas votre organisme de formation ?' },
      { href: '/blog/mesurer-demandes-devis-formation', label: "Comment mesurer les demandes de devis d'un organisme de formation ?" },
    ],
    fiche: { href: '/organismes-de-formation', label: 'SEO, GEO et Google Ads pour les organismes de formation' },
    local: [],
    voisins: ['geo-comprendre', 'publicite-google', 'geo-cite'],
  },
]

// Pages redirigées au lot 3 qu'il fallait masquer avant leur 301. Les 301 sont en place :
// lib/redirections.ts prend le relais (CoconNav ne montre jamais une page redirigée). Liste vide, gardée pour un usage futur.
export const A_REDIRIGER_LOT_3 = new Set<string>([])

/** Page de tête d'un dossier : la mère ou le second pilier */
export function estTete(c: Cocon, path: string): boolean {
  return c.mere.href === path || c.pilier?.href === path
}

export function getCocon(path: string): Cocon | undefined {
  return COCONS.find((c) => estTete(c, path) || c.pages.some((p) => p.href === path))
}

export function getCoconParId(id: string): Cocon | undefined {
  return COCONS.find((c) => c.id === id)
}

/** Dossiers dont la fiche commerciale est cette page, sans le dossier dont elle est la tête */
export function getCoconsDeFiche(path: string): Cocon[] {
  return COCONS.filter((c) => c.fiche.href === path && !estTete(c, path))
}

/** Toutes les adresses liées par le bloc du dossier (pour ne pas les répéter dans « À lire aussi ») */
export function adressesDuCocon(c: Cocon): string[] {
  return [c.mere.href, ...(c.pilier ? [c.pilier.href] : []), c.fiche.href, ...c.local.map((l) => l.href), ...c.pages.map((p) => p.href)]
}

/** Contrôle de cohérence : une page n'appartient qu'à un dossier (appelé au build par CoconNav) */
export function doublonsDeCocons(): string[] {
  const vus = new Map<string, string>()
  const doublons: string[] = []
  for (const c of COCONS) {
    for (const href of [c.mere.href, ...(c.pilier ? [c.pilier.href] : []), ...c.pages.map((p) => p.href)]) {
      if (vus.has(href)) doublons.push(`${href} (${vus.get(href)} et ${c.id})`)
      else vus.set(href, c.id)
    }
  }
  return doublons
}

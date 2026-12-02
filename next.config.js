const fs = require('fs')
const path = require('path')

// Les drafts qui ne sont pas des articles de blog (offres, pages villes…) étaient aussi servis
// sous /blog/[fichier] : contenu en double. On redirige ces adresses vers la vraie page.
function blogDuplicateRedirects() {
  const dir = path.join(__dirname, '_drafts')
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), 'utf8')
      const slug = (raw.match(/slug:\s*"?([^"\r\n]+)/) || raw.match(/\*\*Slug\s*\/\s*URL\s*:\*\*\s*`([^`]+)`/) || [])[1]
      const file = f.replace(/\.md$/, '')
      // Sans slug déclaré : la page dédiée app/[fichier]/page.tsx fait foi
      const ownPage = fs.existsSync(path.join(__dirname, 'app', file, 'page.tsx')) ? `/${file}` : undefined
      return { file, slug: (slug && slug.trim()) || ownPage }
    })
    .filter((d) => d.slug && !d.slug.startsWith('/blog/'))
    .map((d) => ({ source: `/blog/${d.file}`, destination: d.slug, statusCode: 301 }))
}

// Pages fusionnées (audit Search Console du 9 novembre 2026) : config/redirections-seo.json
const FUSIONS = Object.fromEntries(
  Object.entries(require('./config/redirections-seo.json')).filter(([source]) => source.startsWith('/')),
)
const fusionRedirects = () =>
  Object.entries(FUSIONS).map(([source, destination]) => ({ source, destination, statusCode: 301 }))

// Une redirection qui mène vers une page elle-même redirigée mène directement à la destination finale,
// quel que soit le nombre de sauts (05-seo-geo.md, partie 9.3). Toutes les règles comptent, pas seulement
// celles du fichier de configuration. Une boucle fait échouer la configuration au lieu de partir en ligne.
const sansBarre = (p) => (p.length > 1 ? p.replace(/\/$/, '') : p)
function destinationFinale(destination, table) {
  const vus = new Set()
  let courant = destination
  while (courant.startsWith('/') && table.has(sansBarre(courant))) {
    if (vus.has(sansBarre(courant))) throw new Error(`Boucle de redirections : ${[...vus, courant].join(' -> ')}`)
    vus.add(sansBarre(courant))
    courant = table.get(sansBarre(courant))
  }
  return courant
}
function sansChaine(regles) {
  // Première règle d'une source = celle que Next.js applique
  const table = new Map()
  for (const r of regles) if (!table.has(sansBarre(r.source))) table.set(sansBarre(r.source), r.destination)
  const sources = new Set()
  return regles
    .filter((r) => !sources.has(r.source) && sources.add(r.source))
    .map((r) => ({ ...r, destination: destinationFinale(r.destination, table) }))
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return sansChaine([
      ...fusionRedirects(),
      ...blogDuplicateRedirects(),
      // Pages rédaction fusionnées dans /redaction-web
      { source: '/redacteur-web-juridique', destination: '/redaction-web', statusCode: 301 },
      { source: '/blog/redacteur-web-juridique', destination: '/redaction-web', statusCode: 301 },
      { source: '/redacteur-web-rennes', destination: '/redaction-web', statusCode: 301 },
      { source: '/blog/redacteur-web-rennes', destination: '/redaction-web', statusCode: 301 },
      // Anciennes adresses /blog/ des drafts remplacés par des fiches (drafts supprimés)
      { source: '/blog/consultant-seo-freelance', destination: '/consultant-seo-freelance', statusCode: 301 },
      { source: '/blog/consultant-seo-rennes', destination: '/consultant-seo-rennes', statusCode: 301 },
      // Articles fusionnés lors de la revue GEO du blog
      { source: '/blog/geo-vs-seo', destination: '/reponses/difference-seo-geo', statusCode: 301 },
      { source: '/blog/erreurs-seo-critiques', destination: '/blog/erreurs-seo-frequentes', statusCode: 301 },
      { source: '/blog/canva-creation-contenus', destination: '/blog/formes-contenus-redaction-web', statusCode: 301 },
      {
        source: '/blog/perplexity-citation-geo',
        destination: '/blog/chatgpt-search-geo',
        statusCode: 301,
      },
      // Pages villes éloignées sans ancrage local, regroupées dans la page à distance (novembre 2026)
      { source: '/consultant-seo-paris', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-paris', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/consultant-seo-lyon', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-lyon', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/consultant-seo-marseille', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-marseille', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/consultant-seo-lille', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-lille', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/consultant-seo-strasbourg', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-strasbourg', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/consultant-seo-toulouse', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-toulouse', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/consultant-seo-montpellier', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-montpellier', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/consultant-seo-nice', destination: '/consultant-seo-a-distance', statusCode: 301 },
      { source: '/blog/consultant-seo-nice', destination: '/consultant-seo-a-distance', statusCode: 301 },
      // Fusions de l'audit SEO de novembre 2026
      { source: '/blog/netlinking-avance', destination: '/netlinking-relations-presse', statusCode: 301 },
      { source: '/blog/optimiser-liens-internes', destination: '/blog/cocon-semantique-maillage-interne', statusCode: 301 },
      // Pages IA et No Code transférées vers Audiaa (décision GEO, phase 2)
      {
        source: '/prestations/consultant-ia',
        destination: 'https://www.audiaa.fr/prestations.html',
        statusCode: 301,
      },
      {
        source: '/prestations/formateur-no-code-ia',
        destination: 'https://www.audiaa.fr/formations.html',
        statusCode: 301,
      },
      {
        source: '/copywriter-comment-eviter-le-syndrome-de-la-page-blanche',
        destination: '/blog/copywriter-eviter-syndrome-page-blanche',
        permanent: true,
      },
      {
        source: '/copywriter-comment-eviter-le-syndrome-de-la-page-blanche/',
        destination: '/blog/copywriter-eviter-syndrome-page-blanche',
        permanent: true,
      },
      {
        source: '/les-10-erreurs-seo-les-plus-frequentes-et-comment-les-eviter',
        destination: '/blog/erreurs-seo-frequentes',
        permanent: true,
      },
      {
        source: '/les-10-erreurs-seo-les-plus-frequentes-et-comment-les-eviter/',
        destination: '/blog/erreurs-seo-frequentes',
        permanent: true,
      },
      {
        source: '/differentes-formes-de-contenus-en-redaction-web',
        destination: '/blog/formes-contenus-redaction-web',
        permanent: true,
      },
      {
        source: '/differentes-formes-de-contenus-en-redaction-web/',
        destination: '/blog/formes-contenus-redaction-web',
        permanent: true,
      },
      {
        source: '/debutants-en-seo-quelques-principes-a-suivre-pour-apprendre-le-seo',
        destination: '/blog/apprendre-le-seo-principes-debutants',
        permanent: true,
      },
      {
        source: '/debutants-en-seo-quelques-principes-a-suivre-pour-apprendre-le-seo/',
        destination: '/blog/apprendre-le-seo-principes-debutants',
        permanent: true,
      },
      {
        source: '/comment-rediger-un-titre',
        destination: '/blog/rediger-titre-seo',
        permanent: true,
      },
      {
        source: '/comment-rediger-un-titre/',
        destination: '/blog/rediger-titre-seo',
        permanent: true,
      },
      {
        source: '/optimiser-ses-liens-internes',
        destination: '/blog/cocon-semantique-maillage-interne',
        permanent: true,
      },
      {
        source: '/optimiser-ses-liens-internes/',
        destination: '/blog/cocon-semantique-maillage-interne',
        permanent: true,
      },
      {
        source: '/les-techniques-de-redaction-web-pour-ameliorer-votre-contenu',
        destination: '/blog/techniques-redaction-web',
        permanent: true,
      },
      {
        source: '/les-techniques-de-redaction-web-pour-ameliorer-votre-contenu/',
        destination: '/blog/techniques-redaction-web',
        permanent: true,
      },
      {
        source: '/utiliser-canva-creation-contenus',
        destination: '/blog/formes-contenus-redaction-web',
        permanent: true,
      },
      {
        source: '/utiliser-canva-creation-contenus/',
        destination: '/blog/formes-contenus-redaction-web',
        permanent: true,
      },
      {
        source: '/pagination-seo',
        destination: '/blog/pagination-seo',
        permanent: true,
      },
      {
        source: '/pagination-seo/',
        destination: '/blog/pagination-seo',
        permanent: true,
      },
      {
        source: '/quest-ce-quun-fil-dariane',
        destination: '/blog/fil-ariane-seo',
        permanent: true,
      },
      {
        source: '/quest-ce-quun-fil-dariane/',
        destination: '/blog/fil-ariane-seo',
        permanent: true,
      },
      {
        source: '/quest-ce-que-le-google-eeat',
        destination: '/blog/google-eeat',
        permanent: true,
      },
      {
        source: '/quest-ce-que-le-google-eeat/',
        destination: '/blog/google-eeat',
        permanent: true,
      },
      {
        source: '/3-erreurs-seo-ruinent-site-web-comment-corriger-rapidement',
        destination: '/blog/erreurs-seo-frequentes',
        permanent: true,
      },
      {
        source: '/3-erreurs-seo-ruinent-site-web-comment-corriger-rapidement/',
        destination: '/blog/erreurs-seo-frequentes',
        permanent: true,
      },
      {
        source: '/quest-ce-que-le-seo/lexique-seo',
        destination: '/blog/lexique-seo',
        permanent: true,
      },
      {
        source: '/quest-ce-que-le-seo/lexique-seo/',
        destination: '/blog/lexique-seo',
        permanent: true,
      },
      {
        source: '/quest-ce-que-le-seo',
        destination: '/blog/quest-ce-que-le-seo',
        permanent: true,
      },
      {
        source: '/quest-ce-que-le-seo/',
        destination: '/blog/quest-ce-que-le-seo',
        permanent: true,
      },
      {
        source: '/10-secrets-seo',
        destination: '/blog/10-secrets-seo',
        permanent: true,
      },
      {
        source: '/10-secrets-seo/',
        destination: '/blog/10-secrets-seo',
        permanent: true,
      },
      {
        source: '/audit-seo',
        destination: '/blog/audit-seo',
        permanent: true,
      },
      {
        source: '/audit-seo/',
        destination: '/blog/audit-seo',
        permanent: true,
      },
      {
        source: '/guide-complet-auditer-site-web',
        destination: '/blog/audit-seo',
        permanent: true,
      },
      {
        source: '/guide-complet-auditer-site-web/',
        destination: '/blog/audit-seo',
        permanent: true,
      },
      {
        source: '/devenir-consultant-seo-en-freelance-limportance-detre-accompagnee-pour-reussir',
        destination: '/blog/devenir-consultant-seo-freelance',
        permanent: true,
      },
      {
        source: '/devenir-consultant-seo-en-freelance-limportance-detre-accompagnee-pour-reussir/',
        destination: '/blog/devenir-consultant-seo-freelance',
        permanent: true,
      },
      {
        source: '/utilisez-ces-4-etapes-pour-choisir-les-bons-mots-cles-en-seo',
        destination: '/blog/choisir-mots-cles-seo',
        permanent: true,
      },
      {
        source: '/utilisez-ces-4-etapes-pour-choisir-les-bons-mots-cles-en-seo/',
        destination: '/blog/choisir-mots-cles-seo',
        permanent: true,
      },
      {
        source: '/freelance-seo-comment-optimiser-son-profil-malt-pour-attirer-plus-de-clients',
        destination: '/blog/optimiser-profil-malt',
        permanent: true,
      },
      {
        source: '/freelance-seo-comment-optimiser-son-profil-malt-pour-attirer-plus-de-clients/',
        destination: '/blog/optimiser-profil-malt',
        permanent: true,
      },
      {
        source: '/redaction-web-quelles-sont-les-fautes-dorthographes-les-plus-faciles-a-eviter',
        destination: '/blog/fautes-orthographe-redaction-web',
        permanent: true,
      },
      {
        source: '/redaction-web-quelles-sont-les-fautes-dorthographes-les-plus-faciles-a-eviter/',
        destination: '/blog/fautes-orthographe-redaction-web',
        permanent: true,
      },
      {
        source: '/analyse-de-logs-seo',
        destination: '/blog/analyse-logs-seo',
        permanent: true,
      },
      {
        source: '/analyse-de-logs-seo/',
        destination: '/blog/analyse-logs-seo',
        permanent: true,
      },
      {
        source: '/seo-en-2025-les-tendances-qui-vont-faire-exploser-votre-trafic',
        destination: '/blog/tendances-seo-2026',
        permanent: true,
      },
      {
        source: '/seo-en-2025-les-tendances-qui-vont-faire-exploser-votre-trafic/',
        destination: '/blog/tendances-seo-2026',
        permanent: true,
      },
    ])
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig

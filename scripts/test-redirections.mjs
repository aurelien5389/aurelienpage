#!/usr/bin/env node
// Contrôle des redirections (refonte 2027, lot 3 ; refonte/05-seo-geo.md, parties 9.2 et 9.3).
//
//   npm run test:redirections -- http://localhost:3000
//   npm run test:redirections -- https://aurelienpage-xxxx.vercel.app [--sans-liens]
//
// 1. Chaque source (config/redirections-seo.json, règles de next.config.js, anciennes URL WordPress,
//    adresses /blog/[fichier] des brouillons) : une seule redirection, vers la destination attendue,
//    sans boucle, et la page finale répond 200.
// 2. Chaque page du sitemap répond 200 et aucun de ses liens internes ne mène à une redirection
//    (désactivable avec --sans-liens).
// Code de sortie 1 si un contrôle échoue.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://aurelienpage.fr'
const MAX_SAUTS = 10
const PARALLELE = 8

const args = process.argv.slice(2)
const base = (args.find((a) => !a.startsWith('--')) || '').replace(/\/$/, '')
const sansLiens = args.includes('--sans-liens')
if (!/^https?:\/\//.test(base)) {
  console.error('Usage : npm run test:redirections -- <url de base> [--sans-liens]  (ex. http://localhost:3000)')
  process.exit(2)
}

// Une adresse du site (absolue sur aurelienpage.fr ou relative) est ramenée à la base testée
const versBase = (url) => (url.startsWith(SITE) ? base + url.slice(SITE.length) : url.startsWith('/') ? base + url : url)
const chemin = (url) => (url.startsWith(base) ? url.slice(base.length) || '/' : url)

async function requete(url) {
  for (let essai = 0; essai < 3; essai++) {
    try {
      return await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'test-redirections aurelienpage' } })
    } catch (e) {
      if (essai === 2) throw e
      await new Promise((r) => setTimeout(r, 500))
    }
  }
}

/** Suit les redirections une à une. Renvoie la liste des sauts et le statut final. */
async function suivre(url) {
  const sauts = []
  const vus = new Set([url])
  let courant = url
  for (let i = 0; i < MAX_SAUTS; i++) {
    const res = await requete(courant)
    const location = res.headers.get('location')
    if (res.status >= 300 && res.status < 400 && location) {
      const suivant = new URL(location, courant).toString()
      sauts.push({ de: courant, statut: res.status, vers: suivant })
      if (vus.has(suivant)) return { sauts, boucle: true }
      vus.add(suivant)
      courant = suivant
      continue
    }
    return { sauts, statutFinal: res.status, finale: courant }
  }
  return { sauts, tropDeSauts: true }
}

async function parLots(elements, fn) {
  const resultats = []
  for (let i = 0; i < elements.length; i += PARALLELE) {
    resultats.push(...(await Promise.all(elements.slice(i, i + PARALLELE).map(fn))))
  }
  return resultats
}

// ---------- 1. Sources de redirection ----------
const regles = await require(path.join(RACINE, 'next.config.js')).redirects()
const cles = Object.keys(require(path.join(RACINE, 'config/redirections-seo.json')))
const config = new Set(cles.filter((s) => s.startsWith('/')))
// Dans la configuration, les adresses /blog/[fichier] figées suivent la clé « _note_blog_fichiers »
const blogFichiers = new Set(cles.slice(cles.indexOf('_note_blog_fichiers') + 1).filter((s) => s.startsWith('/blog/')))
const sources = new Map() // source -> { destination, origine }
for (const r of regles) {
  if (r.source.includes(':') || r.source.includes('(')) continue // motif dynamique : non testable tel quel
  const origine = blogFichiers.has(r.source)
    ? '/blog/[fichier]'
    : config.has(r.source)
      ? 'config'
      : r.permanent
        ? 'WordPress'
        : 'next.config.js'
  if (!sources.has(r.source)) sources.set(r.source, { destination: r.destination, origine })
}
// Toute adresse /blog/[fichier] d'un brouillon qui n'est pas un article doit répondre 301 (partie 9.2)
for (const f of fs.readdirSync(path.join(RACINE, '_drafts')).filter((f) => f.endsWith('.md'))) {
  const raw = fs.readFileSync(path.join(RACINE, '_drafts', f), 'utf8')
  const slug = (raw.match(/slug:\s*"?([^"\r\n]+)/) || raw.match(/\*\*Slug\s*\/\s*URL\s*:\*\*\s*`([^`]+)`/) || [])[1]
  const src = `/blog/${f.replace(/\.md$/, '')}`
  if (slug && !slug.trim().startsWith('/blog/') && !sources.has(src)) {
    sources.set(src, { destination: '(aucune règle)', origine: '/blog/[fichier]' })
  }
}

console.log(`Base testée : ${base}`)
console.log(`${sources.size} sources de redirection à contrôler…`)

const echecs = []
const avertissements = []
const resultats = await parLots([...sources.entries()], async ([source, { destination, origine }]) => {
  try {
    return { source, destination, origine, ...(await suivre(versBase(source))) }
  } catch (e) {
    return { source, destination, origine, erreur: e.message }
  }
})

for (const r of resultats) {
  const etiquette = `[${r.origine}] ${r.source}`
  if (r.erreur) { echecs.push(`${etiquette} : erreur réseau (${r.erreur})`); continue }
  if (r.boucle) { echecs.push(`${etiquette} : BOUCLE ${r.sauts.map((s) => chemin(s.vers)).join(' -> ')}`); continue }
  if (r.tropDeSauts) { echecs.push(`${etiquette} : plus de ${MAX_SAUTS} redirections`); continue }
  if (r.sauts.length === 0) { echecs.push(`${etiquette} : pas de redirection (statut ${r.statutFinal})`); continue }
  const attendue = versBase(r.destination)
  const premier = r.sauts[0]
  if (r.sauts.length > 1) {
    // Next.js retire d'abord la barre finale (308) : une source en « /…/ » fait donc un saut de plus
    const barreFinale = r.source.endsWith('/') && r.sauts.length === 2 && chemin(premier.vers) === r.source.replace(/\/$/, '')
    const msg = `${etiquette} : chaîne de ${r.sauts.length} redirections ${[r.source, ...r.sauts.map((s) => chemin(s.vers))].join(' -> ')}`
    if (barreFinale) avertissements.push(msg + ' (barre finale retirée par Next.js)')
    else echecs.push(msg)
  }
  if (r.destination !== '(aucune règle)' && r.sauts.length === 1 && premier.vers !== attendue) {
    echecs.push(`${etiquette} : mène à ${chemin(premier.vers)} au lieu de ${r.destination}`)
  }
  if (![301, 308].includes(premier.statut)) echecs.push(`${etiquette} : redirection ${premier.statut} (301 ou 308 attendu)`)
  if (r.statutFinal !== 200) echecs.push(`${etiquette} : la page finale ${chemin(r.finale)} répond ${r.statutFinal}`)
}

// ---------- 2. Sitemap et liens internes ----------
const redirigesDepuisSitemap = []
if (!sansLiens) {
  const xml = await (await requete(`${base}/sitemap.xml`)).text()
  const pages = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => versBase(m[1].trim()))
  console.log(`${pages.length} pages du sitemap à parcourir…`)
  const liens = new Map() // lien -> pages qui le contiennent
  await parLots(pages, async (page) => {
    const res = await requete(page)
    if (res.status !== 200) {
      echecs.push(`[sitemap] ${chemin(page)} répond ${res.status}${res.headers.get('location') ? ' vers ' + res.headers.get('location') : ''}`)
      return
    }
    const html = await res.text()
    for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      let href = m[1].replace(/&amp;/g, '&')
      if (href.startsWith(SITE)) href = href.slice(SITE.length) || '/'
      if (!href.startsWith('/') || href.startsWith('//')) continue
      href = href.split('#')[0].split('?')[0]
      if (!href || /\.(csv|pdf|xml|txt|png|jpe?g|webp|avif|svg)$/i.test(href)) continue
      if (!liens.has(href)) liens.set(href, new Set())
      liens.get(href).add(chemin(page))
    }
  })
  console.log(`${liens.size} liens internes distincts à contrôler…`)
  await parLots([...liens.keys()], async (href) => {
    const res = await requete(versBase(href))
    if (res.status >= 300 && res.status < 400) {
      redirigesDepuisSitemap.push(`${href} -> ${chemin(new URL(res.headers.get('location'), versBase(href)).toString())}  (sur ${[...liens.get(href)].slice(0, 5).join(', ')}${liens.get(href).size > 5 ? '…' : ''})`)
    } else if (res.status !== 200) {
      echecs.push(`[lien] ${href} répond ${res.status} (sur ${[...liens.get(href)].slice(0, 5).join(', ')})`)
    }
  })
}

// ---------- Rapport ----------
const par = (o) => resultats.filter((r) => r.origine === o).length
console.log(`\nSources : config ${par('config')}, WordPress ${par('WordPress')}, /blog/[fichier] ${par('/blog/[fichier]')}, next.config.js ${par('next.config.js')}`)
if (avertissements.length) console.log(`\nAvertissements (${avertissements.length}) :\n  ${avertissements.join('\n  ')}`)
if (redirigesDepuisSitemap.length) {
  console.log(`\nLiens internes des pages du sitemap qui mènent à une redirection (${redirigesDepuisSitemap.length}) :\n  ${redirigesDepuisSitemap.sort().join('\n  ')}`)
}
if (echecs.length) {
  console.log(`\nÉCHECS (${echecs.length}) :\n  ${echecs.sort().join('\n  ')}`)
} else {
  console.log('\nToutes les redirections sont directes, sans boucle, et mènent à une page en 200.')
}
process.exit(echecs.length || redirigesDepuisSitemap.length ? 1 : 0)

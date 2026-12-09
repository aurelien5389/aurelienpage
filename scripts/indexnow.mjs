// Envoie à IndexNow (Bing, Yandex, Seznam, Naver…) les URL publiées ou modifiées.
// Lancé automatiquement après chaque mise en ligne par `npm run deploy` (script postdeploy).
//
//   npm run indexnow                       URL nouvelles ou dont le contenu a changé depuis le dernier envoi réussi
//   npm run indexnow -- --init             remplit l'état avec les empreintes actuelles, sans rien envoyer
//   npm run indexnow -- --since 2026-10-01 URL dont le lastmod du sitemap est postérieur à cette date
//   npm run indexnow -- --all              toutes les URL du sitemap (10 000 max)
//   npm run indexnow -- /blog/geo-vs-seo   URL précises (chemins ou URL complètes)
//   ajouter --dry-run pour voir la liste sans rien envoyer ni modifier l'état
//
// Mode par défaut : chaque URL du sitemap en ligne est lue, et une empreinte (SHA-256) de son contenu
// principal est comparée à celle gardée dans .indexnow-etat.json (fichier local, hors dépôt).
// Sont envoyées les URL nouvelles et celles dont l'empreinte a changé, même si leur lastmod est identique.
// Le contenu principal : title, meta description et robots, canonical, données structurées JSON-LD,
// texte et liens de <main> (ou de <body> à défaut). Les scripts, styles et attributs sont ignorés :
// identifiants de build, noms de fichiers hachés et charge utile React changent à chaque build.
//
// Options de test : --base http://localhost:3000 lit le sitemap et les pages sur un autre serveur
// (les URL envoyées et l'état restent celles du site en ligne) ; --etat fichier.json change le fichier d'état.
//
// Format vérifié sur https://www.indexnow.org/documentation : POST JSON { host, key, keyLocation, urlList },
// Content-Type application/json; charset=utf-8, 10 000 URL par requête au plus.
// Réponses : 200 envoyé, 202 reçu (clé en cours de vérification), 400 format, 403 clé, 422 URL hors hôte, 429 trop de requêtes.
//
// La clé est lue dans public/<clé>.txt et n'est jamais affichée.
import fs from 'node:fs'
import { createHash } from 'node:crypto'

const SITE = 'https://aurelienpage.fr'
const HOST = 'aurelienpage.fr'
const ENDPOINT = 'https://api.indexnow.org/indexnow'

const keyFile = fs.readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) {
  console.error('Fichier clé IndexNow introuvable dans public/')
  process.exit(1)
}
const key = fs.readFileSync(`public/${keyFile}`, 'utf8').trim()

const args = process.argv.slice(2)
const valeur = (nom) => {
  const i = args.indexOf(nom)
  return i >= 0 ? args[i + 1] : null
}
const AVEC_VALEUR = ['--since', '--base', '--etat']
const dryRun = args.includes('--dry-run')
const all = args.includes('--all')
const init = args.includes('--init')
const since = valeur('--since')
const BASE = (valeur('--base') || SITE).replace(/\/$/, '')
const ETAT = valeur('--etat') || '.indexnow-etat.json'
const explicit = args.filter((a, i) => !a.startsWith('--') && !AVEC_VALEUR.includes(args[i - 1]))

// Sitemap : { url du site en ligne: lastmod }
async function lireSitemap() {
  const res = await fetch(`${BASE}/sitemap.xml`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`sitemap.xml : ${res.status}`)
  const xml = await res.text()
  return Object.fromEntries(
    [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [
      m[1].trim(),
      (m[2] || '').slice(0, 10),
    ])
  )
}

const ENTITES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const decoder = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10))
    return ENTITES[e.toLowerCase()] ?? m
  })

// Contenu principal d'une page, sans ce qui change à chaque build
export function contenuPrincipal(html) {
  const morceaux = []
  const meta = (re) => (html.match(re) || [])[1] || ''
  morceaux.push('title:' + meta(/<title[^>]*>([\s\S]*?)<\/title>/i))
  morceaux.push('description:' + meta(/<meta\s+name="description"\s+content="([^"]*)"/i))
  morceaux.push('robots:' + meta(/<meta\s+name="robots"\s+content="([^"]*)"/i))
  morceaux.push('canonical:' + meta(/<link\s+rel="canonical"\s+href="([^"]*)"/i))
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    morceaux.push('jsonld:' + m[1].trim())
  }
  let corps = (html.match(/<main[\s>][\s\S]*<\/main>/i) || html.match(/<body[\s>][\s\S]*<\/body>/i) || [html])[0]
  corps = corps
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<template[\s\S]*?<\/template>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
  // Liens : seule la cible compte, pas les autres attributs
  corps = corps.replace(/<a\b[^>]*?\shref="([^"]*)"[^>]*>/gi, (_, h) => ` [lien ${h}] `)
  // Images : le texte alternatif compte, pas l'URL optimisée (elle porte des paramètres de build)
  corps = corps.replace(/<img\b[^>]*?\salt="([^"]*)"[^>]*>/gi, (_, a) => ` [image ${a}] `)
  const texte = decoder(corps.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
  morceaux.push('main:' + texte)
  return morceaux.map((m) => decoder(m).replace(/\s+/g, ' ')).join('\n')
}

const empreinte = (html) => createHash('sha256').update(contenuPrincipal(html)).digest('hex').slice(0, 32)

// Empreintes de toutes les URL, 8 lectures à la fois. Une page illisible est laissée de côté (pas d'envoi, état inchangé).
async function lireEmpreintes(liste) {
  const resultat = {}
  const echecs = []
  let i = 0
  async function ouvrier() {
    while (i < liste.length) {
      const url = liste[i++]
      const lue = url.startsWith(SITE) ? BASE + url.slice(SITE.length) : url
      try {
        const res = await fetch(lue || BASE, { cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(30000) })
        if (res.status !== 200) throw new Error(String(res.status))
        resultat[url] = empreinte(await res.text())
      } catch (e) {
        echecs.push(`${url} (${e.message})`)
      }
    }
  }
  await Promise.all(Array.from({ length: 8 }, ouvrier))
  if (echecs.length) {
    console.log(`Pages illisibles, laissées de côté : ${echecs.length}`)
    echecs.forEach((e) => console.log('  ! ' + e))
  }
  return resultat
}

// État : { url: { lastmod, hash } }. L'ancien format { url: lastmod } est encore lu.
function lireEtat() {
  try {
    const brut = JSON.parse(fs.readFileSync(ETAT, 'utf8'))
    return Object.fromEntries(Object.entries(brut).map(([u, v]) => [u, typeof v === 'string' ? { lastmod: v } : v]))
  } catch {
    return null
  }
}

let urls
let sitemap = null
let empreintes = null
if (explicit.length > 0 && !since && !all && !init) {
  urls = explicit.map((u) => (u.startsWith('http') ? u : `${SITE}${u.startsWith('/') ? '' : '/'}${u}`))
} else {
  sitemap = await lireSitemap()
  const entrees = Object.entries(sitemap)
  if (all) {
    urls = entrees.map(([u]) => u)
    console.log(`Toutes les URL du sitemap : ${urls.length}`)
  } else if (since) {
    urls = entrees.filter(([, d]) => d >= since).map(([u]) => u)
    console.log(`URL du sitemap modifiées depuis le ${since} : ${urls.length}`)
  } else {
    empreintes = await lireEmpreintes(Object.keys(sitemap))
    const etat = lireEtat()
    if (init) {
      urls = []
      console.log(`--init : ${Object.keys(empreintes).length} empreintes relevées, aucun envoi.`)
    } else if (etat) {
      urls = Object.keys(empreintes).filter((u) => {
        const avant = etat[u]
        if (!avant) return true // URL nouvelle
        if (avant.hash) return avant.hash !== empreintes[u]
        return avant.lastmod !== sitemap[u] // ancien état sans empreinte : on se fie au lastmod une dernière fois
      })
      console.log(`URL nouvelles ou au contenu modifié depuis le dernier envoi : ${urls.length}`)
    } else {
      const today = new Date().toISOString().slice(0, 10)
      urls = Object.keys(empreintes).filter((u) => sitemap[u] >= today)
      console.log(`Premier envoi automatique (pas de ${ETAT}) : URL modifiées le ${today} : ${urls.length}`)
    }
  }
}

// Après un envoi accepté (ou s'il n'y a rien à envoyer), l'état reprend les empreintes lues.
// Les URL illisibles gardent leur ancienne entrée ; celles sorties du sitemap sont retirées.
function enregistrerEtat() {
  if (!empreintes || dryRun) return
  const ancien = lireEtat() || {}
  const etat = {}
  for (const u of Object.keys(sitemap)) {
    if (empreintes[u]) etat[u] = { lastmod: sitemap[u], hash: empreintes[u] }
    else if (ancien[u]) etat[u] = ancien[u]
  }
  fs.writeFileSync(ETAT, JSON.stringify(etat, null, 1) + '\n')
  if (init) console.log(`État écrit dans ${ETAT}.`)
}

async function submit() {
  if (urls.length === 0) {
    if (!init) console.log('Rien à envoyer.')
    enregistrerEtat()
    return 0
  }
  urls.forEach((u) => console.log('  ' + u))
  if (dryRun) {
    console.log('--dry-run : aucun envoi, état inchangé.')
    return 0
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${keyFile}`, urlList: urls.slice(0, 10000) }),
  })
  const meaning = {
    200: 'envoyé',
    202: 'reçu, vérification de la clé en cours',
    400: 'format invalide',
    403: 'clé invalide (fichier clé pas encore en ligne ?)',
    422: "URL hors du domaine ou clé non conforme",
    429: 'trop de requêtes',
  }
  console.log(`IndexNow : ${res.status} ${meaning[res.status] || ''}`)
  if (res.ok) enregistrerEtat()
  return res.ok ? 0 : 1
}

// exitCode plutôt que process.exit() : évite une assertion libuv sous Windows après un fetch
process.exitCode = await submit()

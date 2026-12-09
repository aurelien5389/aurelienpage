// Envoie à IndexNow (Bing, Yandex, Seznam, Naver…) les URL publiées ou modifiées.
// Lancé automatiquement après chaque mise en ligne par `npm run deploy` (script postdeploy).
//
//   npm run indexnow                       URL nouvelles ou modifiées depuis le dernier envoi réussi
//   npm run indexnow -- --since 2026-10-01 URL modifiées depuis cette date
//   npm run indexnow -- --all              toutes les URL du sitemap (10 000 max)
//   npm run indexnow -- /blog/geo-vs-seo   URL précises (chemins ou URL complètes)
//   ajouter --dry-run pour voir la liste sans rien envoyer
//
// Mode par défaut : le sitemap en ligne est comparé à .indexnow-etat.json (URL et lastmod déjà envoyés,
// fichier local hors dépôt). Sans ce fichier, envoi des URL modifiées aujourd'hui, puis création de l'état.
//
// Format vérifié sur https://www.indexnow.org/documentation : POST JSON { host, key, keyLocation, urlList },
// Content-Type application/json; charset=utf-8, 10 000 URL par requête au plus.
// Réponses : 200 envoyé, 202 reçu (clé en cours de vérification), 400 format, 403 clé, 422 URL hors hôte, 429 trop de requêtes.
//
// La clé est lue dans public/<clé>.txt et n'est jamais affichée.
import fs from 'node:fs'

const SITE = 'https://aurelienpage.fr'
const HOST = 'aurelienpage.fr'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const ETAT = '.indexnow-etat.json'

const keyFile = fs.readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) {
  console.error('Fichier clé IndexNow introuvable dans public/')
  process.exit(1)
}
const key = fs.readFileSync(`public/${keyFile}`, 'utf8').trim()

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const all = args.includes('--all')
const sinceIdx = args.indexOf('--since')
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : null
const explicit = args.filter((a, i) => !a.startsWith('--') && (sinceIdx < 0 || i !== sinceIdx + 1))

// Sitemap en ligne : { url: lastmod }
async function lireSitemap() {
  const res = await fetch(`${SITE}/sitemap.xml`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`sitemap.xml : ${res.status}`)
  const xml = await res.text()
  return Object.fromEntries(
    [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2].slice(0, 10)])
  )
}

function lireEtat() {
  try {
    return JSON.parse(fs.readFileSync(ETAT, 'utf8'))
  } catch {
    return null
  }
}

let urls
let sitemap = null
if (explicit.length > 0 && sinceIdx < 0 && !all) {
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
    const etat = lireEtat()
    if (etat) {
      urls = entrees.filter(([u, d]) => etat[u] !== d).map(([u]) => u)
      console.log(`URL nouvelles ou modifiées depuis le dernier envoi : ${urls.length}`)
    } else {
      const today = new Date().toISOString().slice(0, 10)
      urls = entrees.filter(([, d]) => d >= today).map(([u]) => u)
      console.log(`Premier envoi automatique (pas de ${ETAT}) : URL modifiées le ${today} : ${urls.length}`)
    }
  }
}

// Après un envoi accepté (ou s'il n'y a rien à envoyer), l'état reprend le sitemap en ligne
function enregistrerEtat() {
  if (!sitemap || dryRun) return
  const etat = { ...(lireEtat() || {}), ...sitemap }
  fs.writeFileSync(ETAT, JSON.stringify(etat, null, 1) + '\n')
}

async function submit() {
  if (urls.length === 0) {
    console.log('Rien à envoyer.')
    enregistrerEtat()
    return 0
  }
  urls.forEach((u) => console.log('  ' + u))
  if (dryRun) {
    console.log('--dry-run : aucun envoi.')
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

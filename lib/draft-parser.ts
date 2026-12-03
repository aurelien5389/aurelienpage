import fs from 'fs'
import path from 'path'

export interface DraftContent {
  slug: string
  title: string
  metaDescription: string
  h1: string
  body: string
  /** Article sponsorisé (front matter « sponsorise: true ») : mention visible et H1 sans retouche */
  sponsorise?: boolean
}

function extractYamlFrontmatter(raw: string): Partial<DraftContent> & { rest: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { rest: raw }
  const fm = match[1]
  const rest = match[2]
  const slug = (fm.match(/slug:\s*(.+)/) || [])[1]?.trim().replace(/^['"]|['"]$/g, '')
  const title = (fm.match(/title:\s*(.+)/) || [])[1]?.trim().replace(/^['"]|['"]$/g, '')
  const metaDescription = (
    fm.match(/meta[-_]description:\s*(.+)/) || []
  )[1]?.trim().replace(/^['"]|['"]$/g, '')
  const sponsorise = /^sponsorise:\s*true\s*$/m.test(fm)
  return { slug, title, metaDescription, sponsorise, rest }
}

function extractHeaderSection(raw: string): Partial<DraftContent> & { rest: string } {
  // Splits on the first `---` separator after the metadata block
  const sepIdx = raw.indexOf('\n---\n')
  if (sepIdx === -1) return { rest: raw }
  const header = raw.slice(0, sepIdx)
  const rest = raw.slice(sepIdx + 5)

  const slugMatch = header.match(/\*\*Slug\s*\/\s*URL\s*:\*\*\s*`([^`]+)`/)
  const slug = slugMatch?.[1]?.trim()

  const h1Match = header.match(/\*\*H1\s*:\*\*\s*(.+)/)
  const h1 = h1Match?.[1]?.trim()

  // title from first # heading or h1 (« # Métadonnées de la page » is a section label, not a title)
  const titleMatch = header.match(/^#\s+(.+)/m)
  const heading = titleMatch?.[1]?.trim()
  const title = heading && !/^Métadonnées/i.test(heading) ? heading : h1

  return { slug, title, h1, rest }
}

// Fallback meta description: first prose paragraph, cut at ~155 chars on a word boundary
function firstParagraph(body: string): string {
  const para = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .find((p) => p && !/^(#|>|\||-|\*|\d+\.|!\[|---)/.test(p))
  if (!para) return ''
  const text = para
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
  if (text.length <= 155) return text
  return text.slice(0, 155).replace(/\s+\S*$/, '') + '…'
}

export function parseDraft(filename: string): DraftContent {
  const draftsDir = path.join(process.cwd(), '_drafts')
  const filepath = path.join(draftsDir, filename.endsWith('.md') ? filename : `${filename}.md`)
  const raw = fs.readFileSync(filepath, 'utf-8').replace(/\r\n/g, '\n')

  let slug: string | undefined
  let title: string | undefined
  let metaDescription: string | undefined
  let h1: string | undefined
  let sponsorise = false
  let bodyRaw: string

  // Try YAML frontmatter first
  if (raw.startsWith('---\n')) {
    const parsed = extractYamlFrontmatter(raw)
    slug = parsed.slug
    title = parsed.title
    metaDescription = parsed.metaDescription
    sponsorise = Boolean(parsed.sponsorise)
    bodyRaw = parsed.rest || ''
  } else {
    const parsed = extractHeaderSection(raw)
    slug = parsed.slug
    title = parsed.title
    h1 = parsed.h1
    bodyRaw = parsed.rest || ''
  }

  // Strip H1 from body : rendered separately by BlogPostLayout
  const h1InBody = bodyRaw.match(/^#\s+(.+)/m)
  if (h1InBody) {
    if (!h1) h1 = h1InBody[1].trim()
    bodyRaw = bodyRaw.replace(/^#\s+[^\n]+\n?/m, '')
  }

  // Remove trailing author line
  bodyRaw = bodyRaw
    .replace(/\n---\n\*Aurélien Page[^\n]*\*\s*$/, '')
    .replace(/\n---\n\*Aurélien Page[^\n]*\*[^\n]*\s*$/, '')
    .trim()

  return {
    slug: slug || '',
    title: title || h1 || '',
    metaDescription: metaDescription || firstParagraph(bodyRaw),
    h1: h1 || title || '',
    body: bodyRaw,
    ...(sponsorise ? { sponsorise } : {}),
  }
}

export function getAllDrafts(): DraftContent[] {
  const draftsDir = path.join(process.cwd(), '_drafts')
  const files = fs.readdirSync(draftsDir).filter((f) => f.endsWith('.md'))
  return files.map((f) => parseDraft(f))
}

export function getBlogDrafts(): DraftContent[] {
  return getAllDrafts().filter((d) => d.slug.startsWith('/blog/'))
}

export function getRessourceDrafts(): DraftContent[] {
  return getAllDrafts().filter((d) => d.slug.startsWith('/ressources/'))
}

export function getLocalDrafts(): DraftContent[] {
  return getAllDrafts().filter((d) => d.slug.startsWith('/consultant-seo-'))
}

export interface DraftFaq {
  q: string
  a: string
}

/**
 * FAQ visible d'un article : dans une section « ## Questions… » ou « ## FAQ… »,
 * chaque question est une ligne en gras (**Question ?**) suivie de sa réponse en texte.
 * Sert au balisage FAQPage : seules les questions réellement affichées sont reprises.
 */
export function extractFaq(body: string): DraftFaq[] {
  const lines = body.split('\n')
  const faq: DraftFaq[] = []
  let inFaq = false
  let current: DraftFaq | null = null
  const flush = () => {
    if (current && current.a.trim()) faq.push({ q: current.q, a: current.a.trim() })
    current = null
  }
  for (const line of lines) {
    if (/^## /.test(line)) {
      flush()
      inFaq = /^## (FAQ|Questions)/i.test(line)
      continue
    }
    if (!inFaq) continue
    if (/^#{3,} /.test(line) || /^---+$/.test(line.trim())) {
      flush()
      continue
    }
    const q = line.match(/^\*\*(?:Q\s*:\s*)?(.+\?)\*\*\s*$/)
    if (q) {
      flush()
      current = { q: q[1].trim(), a: '' }
      continue
    }
    if (current && line.trim()) current.a += (current.a ? ' ' : '') + line.replace(/^A\s*:\s*/, '').trim()
  }
  flush()
  return faq
}

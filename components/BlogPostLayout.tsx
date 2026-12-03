import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA, { CALENDLY_URL } from '@/components/DiagnosticCTA'
import JsonLd from '@/components/JsonLd'
import MarkdownRenderer, { renderInline, typoFr } from '@/components/MarkdownRenderer'
import AuthorBio from '@/components/AuthorBio'
import CoconNav from '@/components/CoconNav'
import RessourcesEmail from '@/components/RessourcesEmail'
import { adressesDuCocon, getCocon } from '@/lib/cocons'
import Icon from '@/components/Icon'
import type { InternalLink } from '@/lib/internal-links'
import { SITE_URL, personRef, breadcrumbSchema, pageGraph, faqNode, type Crumb } from '@/lib/schema'
import { extractFaq } from '@/lib/draft-parser'
import { formatMonthYear, type ContentDates } from '@/lib/content-dates'
import { CONTACT } from '@/config/contact'
import styles from './BlogPostLayout.module.css'

interface Props {
  h1: string
  body: string
  slug: string
  relatedLinks: InternalLink[]
  dates: ContentDates
  /** Chemin de la page. Par défaut /blog/[slug] */
  path?: string
  /** Rubrique(s) parente(s) du fil d'Ariane. Par défaut Ressources › Blog */
  parent?: Crumb | Crumb[] | null
  /** Page d'offre : appel à l'action, téléphone et réassurance sous le titre */
  offre?: boolean
  /** Nœuds de données structurées ajoutés au graphe de la page (ex. présence locale) */
  noeuds?: Record<string, unknown>[]
  /** Nom court de la page dans le fil d'Ariane. Par défaut le H1 */
  fil?: string
  /** Sujets de l'article (propriété `about` du nœud Article) */
  about?: string[]
  /** Page d'offre : lien texte à la place du téléphone sous le bouton principal */
  secondaire?: { href: string; label: string }
  /** Gabarit article de la refonte (04-ux.md, partie 4.4) : bandeau diagnostic avant le maillage */
  ctaAvantMaillage?: boolean
  /** Article sponsorisé : mention « Article sponsorisé » au-dessus du titre, H1 imposé rendu tel quel */
  sponsorise?: boolean
}

// « En bref » en tête du texte (ligne « > **En bref :** … ») : affiché sous le H1, l'auteur et la date
const EN_BREF = /^>\s*\*\*En bref\s*:\*\*\s*([^\n]+(?:\n>[^\n]*)*)\n*/

function extraireEnBref(body: string): { enBref: string | null; reste: string } {
  const m = body.match(EN_BREF)
  if (!m) return { enBref: null, reste: body }
  const enBref = m[1]
    .split('\n')
    .map((l) => l.replace(/^>\s?/, '').trim())
    .filter(Boolean)
    .join(' ')
  return { enBref, reste: body.slice(m[0].length) }
}

// Même chemin que l'index du blog (Accueil › Ressources › Blog) : fil cohérent d'une page à l'autre
const BLOG_PARENT: Crumb[] = [
  { name: 'Ressources', path: '/ressources' },
  { name: 'Blog', path: '/blog' },
]

export default function BlogPostLayout({
  h1,
  body: bodyComplet,
  slug,
  relatedLinks: allRelated,
  dates,
  path,
  parent = BLOG_PARENT,
  offre = false,
  noeuds = [],
  fil,
  about,
  secondaire,
  ctaAvantMaillage = false,
  sponsorise = false,
}: Props) {
  const pagePath = path ?? `/blog/${slug}`
  const { enBref, reste: body } = extraireEnBref(bodyComplet)
  // « À lire aussi » ne garde que les liens hors du cocon, déjà listés par CoconNav
  const cocon = getCocon(pagePath)
  const dansLeCocon = new Set(cocon ? adressesDuCocon(cocon) : [])
  const relatedLinks = allRelated.filter((l) => !dansLeCocon.has(l.href))
  const url = `${SITE_URL}${pagePath}`
  const schema = {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: h1,
    author: personRef,
    publisher: personRef,
    datePublished: dates.published,
    dateModified: dates.modified,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}/og-default.png`,
    inLanguage: 'fr-FR',
    ...(about?.length ? { about: about.map((name) => ({ '@type': 'Thing', name })) } : {}),
  }
  const parents = parent ? (Array.isArray(parent) ? parent : [parent]) : []
  const crumbs = breadcrumbSchema([...parents, { name: fil ?? h1, path: pagePath }])
  // Sur une page d'offre, l'encadré « En bref » passe sous les boutons : l'appel à l'action reste au premier écran à 375 px
  const blocEnBref = enBref && (
    <aside aria-label="En bref" className={styles.blogEnBref}>
      <p className={styles.blogEnBrefTexte}>
        <strong>En bref :</strong> {renderInline(typoFr(enBref), 'en-bref')}
      </p>
    </aside>
  )
  // FAQPage uniquement pour les questions réellement affichées dans l'article
  const faq = faqNode(extractFaq(body))

  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(schema, faq, crumbs, ...noeuds)} />
      <main className={styles.blogMain}>
        {/* Breadcrumb */}
        <div className={styles.blogFil}>
          <div className={styles.blogFilInner}>
            <nav aria-label="Fil d'Ariane" className={styles.blogFilNav}>
              <Link href="/" className={styles.blogFilLien}>Accueil</Link>
              <span aria-hidden="true">›</span>
              {parents.map((p) => (
                <span key={p.path} className={styles.blogFilEtape}>
                  <Link href={p.path} className={styles.blogFilLien}>{p.name}</Link>
                  <span aria-hidden="true">›</span>
                </span>
              ))}
              <span className={styles.blogFilActuel}>{fil ?? h1}</span>
            </nav>
          </div>
        </div>

        {/* Article */}
        <article className={styles.blogArticle}>
          <div className={styles.blogInner}>
            <header className={styles.blogEntete}>
              {sponsorise && <p className={styles.blogSponsorise}>Article sponsorisé</p>}
              <h1 className={styles.blogH1}>{sponsorise ? h1 : typoFr(h1)}</h1>
              <div className={styles.blogMeta}>
                <span className={styles.blogAuteur}>
                  <Icon name="user" size={18} />
                  <Link href="/a-propos" className={styles.blogAuteurLien}>
                    Aurélien Page
                  </Link>
                </span>
                <span aria-hidden="true">·</span>
                <span>Consultant SEO/GEO</span>
                <span aria-hidden="true">·</span>
                <time dateTime={dates.modified}>Mis à jour en {formatMonthYear(dates.modified)}</time>
              </div>
              {!offre && blocEnBref}
              {offre && (
                <>
                  <div className={styles.blogActions} data-cta-principal>
                    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire">
                      Réserver mon diagnostic offert
                      <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
                    </a>
                    {secondaire ? (
                      <Link href={secondaire.href} className="lien-fleche">
                        {secondaire.label} <Icon name="arrow" size={18} />
                      </Link>
                    ) : (
                      <a href={CONTACT.telHref} className="btn btn-secondaire">
                        <Icon name="phone" size={18} /> {CONTACT.telAffiche}
                      </a>
                    )}
                  </div>
                  <p className={styles.blogReassurance}>
                    30 min · visio ou téléphone · offert · réponse sous 48 h ouvrées
                  </p>
                  {blocEnBref}
                </>
              )}
            </header>

            <AuthorBio />

            <MarkdownRenderer content={body} />
          </div>
        </article>

        {ctaAvantMaillage && <DiagnosticCTA variant="section" />}

        {/* Ressources GEO par e-mail : sur les ressources et les articles des dossiers GEO */}
        {(pagePath.startsWith('/ressources/') || getCocon(pagePath)?.famille === 'GEO') && <RessourcesEmail />}

        {/* Maillage du cocon : guide de départ, pages sœurs, fiche liée */}
        <CoconNav path={pagePath} />

        {/* Related links : maillage interne */}
        {relatedLinks.length > 0 && (
          <section className={styles.blogConnexes}>
            <div className={styles.blogInner}>
              <p className={styles.blogConnexesTitre}>À lire aussi</p>
              <ul className={styles.blogConnexesListe}>
                {relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.blogConnexeLien}>
                      <Icon name="arrow" size={18} className={styles.blogConnexeFleche} />
                      <span className={styles.blogConnexeLabel}>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {!ctaAvantMaillage && <DiagnosticCTA variant="section" />}
      </main>
      <Footer />
    </>
  )
}

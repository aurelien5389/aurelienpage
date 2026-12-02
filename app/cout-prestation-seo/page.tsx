import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA from '@/components/DiagnosticCTA'
import JsonLd from '@/components/JsonLd'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import QuiRepond from '@/components/QuiRepond'
import { parseDraft, extractFaq } from '@/lib/draft-parser'
import { draftDates, formatMonthYear } from '@/lib/content-dates'
import { breadcrumbSchema, pageGraph, personRef, faqNode, webPageNode } from '@/lib/schema'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import Icon from '@/components/Icon'
import { CONTACT } from '@/config/contact'
import { offrePrix, offreMensuelle } from '@/lib/fiche-commun'
import styles from './page.module.css'

const PATH = '/cout-prestation-seo'
const SLUG = 'cout-prestation-seo'
const draft = parseDraft(`${SLUG}.md`)
const TITLE = "Tarif d'un consultant SEO : mes prix et ceux du marché"
const DESCRIPTION =
  "Combien coûte un consultant SEO ? Mes tarifs de lancement 2027 (relevé 190 €, audit 790 €, suivi dès 390 € par mois) et les repères du marché, freelance ou agence."

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: `https://aurelienpage.fr${PATH}` },
}

// Offres balisées = prix d'Aurélien visibles sur la page (aucun prix « marché »)
const schemaService = {
  '@type': 'Service',
  '@id': `https://aurelienpage.fr${PATH}#offre`,
  name: 'Prestations SEO, GEO et Google Ads · Aurélien Page',
  serviceType: 'Référencement naturel (SEO), GEO et Google Ads',
  provider: personRef,
  areaServed: { '@type': 'Country', name: 'France' },
  offers: [
    offrePrix('Relevé de visibilité', 190),
    offrePrix('Audit SEO et GEO', 790),
    offreMensuelle('Suivi SEO mensuel, site vitrine local', 390),
    offreMensuelle('Suivi SEO mensuel, site plus grand ou marché plus disputé', 790),
    offrePrix('Google Ads : mise en place sans 3 mois de suivi (offerte avec au moins 3 mois de suivi)', 290),
    offreMensuelle('Google Ads : suivi, budget jusqu’à 1 500 € par mois', 290),
    offreMensuelle('Google Ads : suivi, budget de 1 500 à 4 000 € par mois', 450),
    offrePrix('Formation SEO et GEO, la journée, groupe jusqu’à 6 personnes', 890),
  ],
}

const RELATED_LINKS = [
  { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
  { href: '/consultant-seo-freelance', label: 'Combien coûte un consultant SEO freelance ?' },
  { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
  { href: '/pourquoi-consultant-seo', label: 'Pourquoi faire appel à un consultant SEO ?' },
  { href: '/prestations/consultant-seo-geo', label: 'Consultant SEO et GEO : audit et suivi' },
  { href: '/prestations', label: 'Toutes les offres et leurs prix' },
]

export default function Page() {
  const dates = draftDates(SLUG, `app${PATH}/page.tsx`)
  const graph = pageGraph(
    webPageNode(PATH, draft.h1, dates, { mainEntity: { '@id': `https://aurelienpage.fr${PATH}#offre` } }),
    schemaService,
    faqNode(extractFaq(draft.body)),
    breadcrumbSchema([{ name: 'Combien coûte une prestation SEO ?', path: PATH }])
  )

  return (
    <>
      <Header />
      <JsonLd schema={graph} />
      <main className={styles.artMain}>
        {/* Breadcrumb */}
        <div className={styles.artFil}>
          <div className={styles.artFilInner}>
            <nav aria-label="Fil d'Ariane" className={styles.artFilNav}>
              <Link href="/" className={styles.artFilLien}>Accueil</Link>
              <span aria-hidden="true">›</span>
              <Link href="/prestations/consultant-seo-geo" className={styles.artFilLien}>
                Consultant SEO et GEO
              </Link>
              <span aria-hidden="true">›</span>
              <span className={styles.artFilActuel}>Tarifs SEO</span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className={styles.artHero}>
          <div className={styles.artInner}>
            <h1 className={styles.artH1}>{draft.h1}</h1>
            <p className={styles.artMaj}>
              <Link href="/a-propos" className={styles.artMajLien}>Aurélien Page</Link> ·{' '}
              <time dateTime={dates.modified}>Mis à jour en {formatMonthYear(dates.modified)}</time>
            </p>
            <div className={styles.artActions} data-cta-principal>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire">
                Réserver mon diagnostic offert
                <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
              </a>
              <a href={CONTACT.telHref} className="btn btn-secondaire">
                <Icon name="phone" size={18} /> {CONTACT.telAffiche}
              </a>
            </div>
            <p className={styles.artReassurance}>
              30 min · visio ou téléphone · offert · réponse sous 48 h ouvrées
            </p>
          </div>
        </section>

        {/* Content */}
        <article className={styles.artArticle}>
          <div className={styles.artInner}>
            <MarkdownRenderer content={draft.body} />
            <QuiRepond />
          </div>
        </article>

        {/* Related links */}
        <section className={styles.artConnexes}>
          <div className={styles.artInner}>
            <p className={styles.artConnexesTitre}>À lire aussi</p>
            <ul className={styles.artListe}>
              {RELATED_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.artLien}>
                    <span className={styles.artFleche} aria-hidden="true">→</span>
                    <span className={styles.artLabel}>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.artCta}>
          <div className={styles.artInner}>
            <DiagnosticCTA variant="section" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

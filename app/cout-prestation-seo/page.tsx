import type { Metadata } from 'next'
import { Fragment } from 'react'
import { seoTitle } from '@/lib/titles'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA, { CALENDLY_URL, REASSURANCE } from '@/components/DiagnosticCTA'
import JsonLd from '@/components/JsonLd'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import QuiRepond from '@/components/QuiRepond'
import Icon from '@/components/Icon'
import { insecables } from '@/components/FicheLayout'
import { parseDraft, extractFaq } from '@/lib/draft-parser'
import { draftDates, formatMonthYear } from '@/lib/content-dates'
import { breadcrumbSchema, pageGraph, personRef, faqNode, webPageNode } from '@/lib/schema'
import { CONTACT } from '@/config/contact'
import { PROVIDER_AREA, offrePrix, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'
import styles from './page.module.css'

// Page protégée (liens achetés) : même adresse, même sujet (coût d'une prestation SEO).
// Textes : refonte/textes-lot-2a.md, partie 1. Contenu dans _drafts/cout-prestation-seo.md ;
// les lignes « <!-- bandeau --> », « <!-- qui-repond --> » et « <!-- liens --> » du brouillon placent les blocs rendus ici.
// Concurrents relevés non nommés (décision d'Aurélien du 02/12) : adresses dans refonte/benchmark-suivi-mensuel.md.
// Source retirée tant qu'elle manque : lien Légifrance de l'article 278 du CGI (taux normal de TVA).

const PATH = '/cout-prestation-seo'
const URL = `https://aurelienpage.fr${PATH}`
const SLUG = 'cout-prestation-seo'
const draft = parseDraft(`${SLUG}.md`)
const TITLE = "Tarif d'un consultant SEO : mes prix et ceux du marché"
const DESCRIPTION =
  'Combien coûte un consultant SEO ? Mes prix fermes (relevé 190 €, audit 790 €, suivi dès 390 € par mois) et les repères du marché, freelance ou agence.'
const NOM_PAGE = 'Combien coûte une prestation SEO ?'
const RESUME =
  'Chez moi, une prestation SEO coûte 190 € pour un relevé de visibilité, 790 € pour un audit SEO et GEO, puis 390 € ou 790 € par mois pour un suivi sans engagement. Ce sont des prix fermes, sans TVA à ajouter. Sur le marché, un audit SEO va de 350 € à 6 000 € hors taxes selon le prestataire.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

// Offres balisées = prix d'Aurélien visibles sur la page (aucun prix du marché balisé)
const schemaService = {
  '@type': 'Service',
  '@id': `${URL}#offre`,
  name: 'Prestations SEO, GEO et Google Ads · Aurélien Page',
  serviceType: 'Référencement naturel (SEO), GEO et Google Ads',
  provider: personRef,
  areaServed: PROVIDER_AREA,
  offers: [
    offrePrix('Relevé de visibilité', 190),
    offrePrix('Audit SEO et GEO', 790),
    offreMensuelle('Suivi SEO local, site vitrine local', 390, SUIVI_LOCAL_DESCRIPTION),
    offreMensuelle('Suivi SEO complet, site plus grand ou marché plus disputé', 790, SUIVI_COMPLET_DESCRIPTION),
    offrePrix("Formation SEO et GEO, la journée, groupe jusqu'à 6 personnes", 890),
    offrePrix('Google Ads : mise en place sans 3 mois de suivi (offerte avec au moins 3 mois de suivi)', 290),
    offreMensuelle("Google Ads : suivi, budget jusqu'à 1 500 € par mois", 290),
    offreMensuelle('Google Ads : suivi, budget de 1 500 à 4 000 € par mois', 450),
  ],
}

const LIENS = [
  { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
  { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance : prix et déroulé' },
  { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence : comment choisir ?' },
]

// Le brouillon est découpé sur ses marqueurs : [texte, marqueur, texte, marqueur, texte…]
const MARQUEUR = '^<!-- ([\\w-]+) -->$'
const morceaux = draft.body.split(new RegExp(MARQUEUR, 'gm'))
// FAQ balisée = FAQ visible (mêmes questions, mêmes réponses)
const faq = extractFaq(draft.body.replace(new RegExp(MARQUEUR, 'gm'), ''))

function Bloc({ nom }: { nom: string }) {
  if (nom === 'bandeau')
    return (
      <div className={styles.artBandeau}>
        <p className={styles.artBandeauTexte}>{insecables('Quel budget pour votre site ? On le chiffre ensemble en 30 minutes.')}</p>
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire">
          Réserver mon diagnostic offert
          <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
        </a>
      </div>
    )
  if (nom === 'qui-repond') return <QuiRepond />
  if (nom === 'liens')
    return (
      <section aria-labelledby="liens" className={styles.artConnexes}>
        <h2 id="liens" className={styles.artConnexesTitre}>Pour aller plus loin</h2>
        <ul className={styles.artListe}>
          {LIENS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={styles.artLien}>
                <span className={styles.artFleche} aria-hidden="true">→</span>
                <span className={styles.artLabel}>{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    )
  return null
}

export default function Page() {
  const dates = draftDates(SLUG, `app${PATH}/page.tsx`)
  const graph = pageGraph(
    webPageNode(PATH, NOM_PAGE, dates, { mainEntity: { '@id': `${URL}#offre` } }),
    schemaService,
    faqNode(faq),
    breadcrumbSchema([{ name: 'Tarifs', path: PATH }])
  )

  return (
    <>
      <Header />
      <JsonLd schema={graph} />
      <main id="contenu" className={styles.artMain}>
        <div className={styles.artFil}>
          <div className={styles.artFilInner}>
            <nav aria-label="Fil d'Ariane" className={styles.artFilNav}>
              <Link href="/" className={styles.artFilLien}>Accueil</Link>
              <span aria-hidden="true">›</span>
              <span className={styles.artFilActuel}>Tarifs</span>
            </nav>
          </div>
        </div>

        <section className={styles.artHero}>
          <div className={styles.artInner}>
            <h1 className={styles.artH1}>{draft.h1}</h1>
            <p className={styles.artMaj}>
              <Link href="/a-propos" className={styles.artMajLien}>Aurélien Page</Link> ·{' '}
              <time dateTime={dates.modified}>Mis à jour en {formatMonthYear(dates.modified)}</time>
            </p>
            <p className={styles.artResume}>{insecables(RESUME)}</p>
            <div className={styles.artActions} data-cta-principal>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire">
                Réserver mon diagnostic offert
                <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
              </a>
              <a href={CONTACT.telHref} className="btn btn-secondaire">
                <Icon name="phone" size={18} /> {CONTACT.telAffiche}
              </a>
            </div>
            <p className={styles.artReassurance}>{REASSURANCE}</p>
          </div>
        </section>

        <article className={styles.artArticle}>
          <div className={styles.artInner}>
            {morceaux.map((m, i) =>
              i % 2 === 0 ? (
                m.trim() ? <MarkdownRenderer key={i} content={m} /> : null
              ) : (
                <Fragment key={i}>
                  <Bloc nom={m} />
                </Fragment>
              ),
            )}
          </div>
        </article>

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

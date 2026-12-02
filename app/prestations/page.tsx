import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA from '@/components/DiagnosticCTA'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema, pageGraph } from '@/lib/schema'
import Icon, { type IconName } from '@/components/Icon'
import styles from './page.module.css'

const DESCRIPTION =
  "Relevé de visibilité 390 €, audit SEO et GEO 1 500 €, suivi dès 650 € par mois, Google Ads, formation. Ce que contient chaque offre."

export const metadata: Metadata = {
  title: seoTitle('Offres : SEO, GEO et Google Ads'),
  description: DESCRIPTION,
  alternates: { canonical: 'https://aurelienpage.fr/prestations' },
  openGraph: {
    title: seoTitle('Offres : SEO, GEO et Google Ads'),
    description: DESCRIPTION,
    url: 'https://aurelienpage.fr/prestations',
  },
}

// Prix du brief du 02/12/2026 (refonte/06-plan-de-refonte.md, partie 5)
const PRESTATIONS: { icone: IconName; title: string; prix: string; pitch: string; href: string }[] = [
  {
    icone: 'search',
    title: 'Consultant SEO et GEO',
    prix: 'Audit 1 500 €, suivi dès 650 € par mois',
    pitch: "Être trouvé sur Google et cité par les IA quand un client cherche votre métier, à Rennes, à Laval ou à distance.",
    href: '/prestations/consultant-seo-geo',
  },
  {
    icone: 'sparkles',
    title: 'Relevé de visibilité',
    prix: '390 €',
    pitch: "20 recherches locales, votre fiche Google, 10 questions posées à 3 IA, 3 concurrents, 5 actions. PDF et appel de 30 minutes. Déduit de l'audit commandé dans les 30 jours.",
    href: '/prestations/audit-geo',
  },
  {
    icone: 'file',
    title: 'Audit SEO et GEO',
    prix: '1 500 €',
    pitch: "Technique, contenus, mots-clés, fiche Google et citations dans les IA. Un plan d'action classé par impact et par effort.",
    href: '/prestations/consultant-seo-geo#audit',
  },
  {
    icone: 'chart',
    title: 'Suivi SEO mensuel',
    prix: 'dès 650 € par mois',
    pitch: "Je fais le travail chaque mois : optimisations, contenus, suivi des positions et des citations dans les IA. 650 € par mois pour un site vitrine local, 1 200 € par mois pour un site plus grand ou un marché plus disputé.",
    href: '/accompagnement-seo',
  },
  {
    icone: 'megaphone',
    title: 'Consultant Google Ads',
    prix: '600 €, puis dès 350 € par mois',
    pitch: "Mise en place du compte, puis suivi chaque semaine. Budget publicitaire en plus, payé directement à Google.",
    href: '/consultant-google-ads',
  },
  {
    icone: 'cap',
    title: 'Formation SEO et GEO',
    prix: '1 200 € la journée',
    pitch: "Une journée dans vos locaux, sur votre site, pour un groupe jusqu'à 6 personnes.",
    href: '/formation-seo',
  },
]

export default function PrestationsPage() {
  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(breadcrumbSchema([{ name: 'Offres', path: '/prestations' }]))} />
      <main className={styles.hubMain}>
        {/* Hero */}
        <section className={styles.hubHero}>
          <div className={styles.hubInner}>
            <div className={styles.hubHeroBloc}>
              <p className={styles.hubEyebrow}>
                Offres
              </p>
              <h1 className={styles.hubH1}>
                Mes offres : SEO, GEO, Google Ads et formation
              </h1>
              <p className={styles.hubChapo}>
                Être trouvé sur Google, cité par les IA et visible en publicité. Chaque offre a un prix connu
                d&apos;avance. Conseil et formation à Claude :{' '}
                <a href="https://www.audiaa.fr" className={styles.hubLienAudiaa}>Audiaa</a>.
              </p>
            </div>
            <DiagnosticCTA variant="banner" />
          </div>
        </section>

        {/* Cards */}
        <section className={styles.hubCartes}>
          <div className={styles.hubInner}>
            <div className={styles.hubGrille}>
              {PRESTATIONS.map((p) => (
                <Link key={p.href} href={p.href} className={styles.hubCarte}>
                  <Icon name={p.icone} size={28} className={styles.hubCartePicto} />
                  <h2 className={styles.hubCarteTitre}>
                    {p.title}
                  </h2>
                  <p className={styles.hubCartePitch}>
                    <strong>{p.prix}</strong>
                  </p>
                  <p className={styles.hubCartePitch}>
                    {p.pitch}
                  </p>
                  <span className={styles.hubCarteLien}>
                    En savoir plus <Icon name="arrow" size={18} />
                  </span>
                </Link>
              ))}
            </div>
            <p className={styles.hubCartePitch}>TVA non applicable, article 293 B du CGI.</p>
          </div>
        </section>

        {/* CTA final */}
        <section className={styles.hubFinal}>
          <div className={styles.hubFinalInner}>
            <h2 className={styles.hubFinalTitre}>
              Vous avez un projet en tête ?
            </h2>
            <p className={styles.hubFinalChapo}>
              Décrivez-moi votre contexte en deux lignes. Je vous dis quelle offre convient, et à quel prix.
            </p>
            <div className={styles.hubFinalActions}>
              <Link href="/contact" className={styles.hubBtnPrim}>
                Écrire en deux lignes
              </Link>
              <a
                href="https://linkedin.com/in/aurelienpage"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.hubBtnSec}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA from '@/components/DiagnosticCTA'
import JsonLd from '@/components/JsonLd'
import Icon from '@/components/Icon'
import { insecables } from '@/components/FicheLayout'
import { SITE_URL, breadcrumbSchema, pageGraph, personRef } from '@/lib/schema'
import { getBlogDrafts } from '@/lib/draft-parser'
import { getReponse } from '@/lib/reponses'
import { isNoindex } from '@/lib/indexation'
import { estRedirige } from '@/lib/redirections'
import { TVA } from '@/lib/fiche-commun'
import styles from './page.module.css'

// Page protégée (lien acheté) : même adresse, sujet « blog SEO ».
// Textes : refonte/textes-lot-2a.md, partie 7. Liste réduite aux articles gardés, en quatre dossiers,
// un encart contextuel par dossier. Les articles non listés restent en ligne à leur adresse
// jusqu'à leur fusion (lot 3) : aucun n'est supprimé ici.

const TITLE = 'Blog SEO et GEO : guides et méthodes'
const DESCRIPTION =
  'Guides de référencement pour les PME : audit SEO, SEO local, visibilité dans ChatGPT et les IA. Méthodes sourcées, écrites par un consultant de terrain.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: 'https://aurelienpage.fr/blog' },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: 'https://aurelienpage.fr/blog' },
}

interface Dossier {
  id: string
  titre: string
  /** Intitulés : H1 prévus après les réécritures du lot 3 */
  articles: { href: string; label: string }[]
  encart: { texte: string; lien: { href: string; label: string }; tva?: boolean }
}

const DOSSIERS: Dossier[] = [
  {
    id: 'ville',
    titre: 'Être trouvé dans sa ville',
    articles: [
      { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
      { href: '/blog/entreprise-absente-google-chatgpt', label: "Pourquoi mon entreprise n'apparaît pas sur Google ?" },
      { href: '/reponses/combien-de-temps-resultats-seo', label: 'Combien de temps pour voir les résultats du SEO ?' },
      { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence : comment choisir ?' },
    ],
    encart: {
      texte: 'Vous voulez savoir où vous sortez dans votre ville, sur Google et dans les IA ? Le relevé de visibilité coûte 190 €, livré sous 5 jours ouvrés.',
      lien: { href: '/prestations/consultant-seo-geo#releve', label: 'Voir le relevé à 190 €' },
    },
  },
  {
    id: 'ia',
    titre: 'Être cité par les IA',
    articles: [
      { href: '/blog/ia-search-moteurs-reponses', label: 'Comment adapter sa stratégie SEO à la recherche par IA ?' },
      { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
      { href: '/blog/lexique-geo', label: 'Lexique GEO : les termes de la recherche par IA expliqués' },
      { href: '/reponses/qu-est-ce-que-le-geo', label: "Qu'est-ce que le GEO ?" },
      { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    ],
    encart: {
      texte: "Les IA citent vos concurrents plutôt que vous ? L'audit SEO et GEO, à 790 €, dit pourquoi et quoi faire d'abord.",
      lien: { href: '/prestations/consultant-seo-geo', label: "Voir l'audit SEO et GEO" },
    },
  },
  {
    id: 'mesurer',
    titre: 'Mesurer et auditer',
    articles: [
      { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète' },
      { href: '/blog/mesurer-visibilite-geo', label: 'Comment savoir si ChatGPT cite votre entreprise ?' },
      { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
      { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
    ],
    encart: {
      texte: "Vous préférez qu'on fasse l'audit pour vous ? Audit SEO et GEO, 790 €, prix ferme.",
      lien: { href: '/prestations/audit-geo', label: "Voir l'audit GEO" },
    },
  },
  {
    id: 'publicite',
    titre: 'Publicité Google',
    articles: [
      { href: '/reponses/budget-minimum-google-ads', label: 'Quel budget Google Ads par mois pour une PME ?' },
      { href: '/blog/google-ads-ou-seo', label: 'Google Ads ou SEO : par quoi commencer ?' },
      { href: '/blog/suivi-conversions-google-ads', label: 'Comment vérifier le suivi des conversions Google Ads ?' },
      { href: '/blog/google-ads-artisans', label: 'Google Ads pour artisans : budget et premiers pas' },
    ],
    encart: {
      texte: 'Besoin de demandes dès le mois prochain ? Mise en place Google Ads offerte avec au moins 3 mois de suivi, puis 290 € par mois, budget publicitaire en plus, payé à Google.',
      lien: { href: '/consultant-google-ads', label: "Voir l'offre Google Ads" },
      tva: true,
    },
  },
]

// Un lien n'est affiché que si sa page existe, est indexable et n'est pas redirigée
// (les articles prévus au lot 3 apparaissent d'eux-mêmes une fois publiés).
function dossiersPublies() {
  const blog = new Set(getBlogDrafts().map((d) => d.slug))
  const existe = (href: string) => {
    if (isNoindex(href) || estRedirige(href)) return false
    if (href.startsWith('/blog/')) return blog.has(href)
    if (href.startsWith('/reponses/')) return Boolean(getReponse(href.slice('/reponses/'.length)))
    return true
  }
  return DOSSIERS.map((d) => ({ ...d, articles: d.articles.filter((a) => existe(a.href)) })).filter((d) => d.articles.length > 0)
}

export default function BlogPage() {
  const dossiers = dossiersPublies()
  const articlesBlog = dossiers.flatMap((d) => d.articles).filter((a) => a.href.startsWith('/blog/'))
  const schema = {
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    name: 'Blog SEO et GEO · Aurélien Page',
    url: `${SITE_URL}/blog`,
    author: personRef,
    blogPost: articlesBlog.map((a) => ({ '@id': `${SITE_URL}${a.href}#article` })),
  }

  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(schema, breadcrumbSchema([{ name: 'Ressources', path: '/ressources' }, { name: 'Blog', path: '/blog' }]))} />
      <main className={styles.blogIdxMain}>
        <div className={styles.blogIdxFil}>
          <div className={styles.blogIdxFilInner}>
            <nav aria-label="Fil d'Ariane" className={styles.blogIdxFilNav}>
              <Link href="/" className={styles.blogIdxFilLien}>Accueil</Link>
              <span aria-hidden="true">›</span>
              <Link href="/ressources" className={styles.blogIdxFilLien}>Ressources</Link>
              <span aria-hidden="true">›</span>
              <span className={styles.blogIdxFilActuel}>Blog</span>
            </nav>
          </div>
        </div>

        <section className={styles.blogIdxHero}>
          <div className={styles.blogIdxInner}>
            <div className={styles.blogIdxHeroBloc}>
              <p className={styles.blogIdxEyebrow}>Blog</p>
              <h1 className={styles.blogIdxH1}>Blog SEO et GEO : être trouvé sur Google et cité par les IA</h1>
              <p className={styles.blogIdxChapo}>
                Des guides pour les dirigeants de PME et leurs équipes. Chaque article répond à une question précise et
                cite ses sources : documentation de Google, de Bing, d&apos;OpenAI, d&apos;Anthropic, textes de loi. Pour une
                réponse en trois lignes, voyez les{' '}
                <Link href="/reponses" className={styles.blogIdxChapoLien}>réponses SEO et GEO</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.blogIdxClusters}>
          <div className={styles.blogIdxClustersInner}>
            {dossiers.map((d) => (
              <section key={d.id} aria-labelledby={`dossier-${d.id}`}>
                <h2 id={`dossier-${d.id}`} className={styles.blogIdxClusterTitre}>{d.titre}</h2>
                <ul className={styles.blogIdxGrille}>
                  {d.articles.map((a) => (
                    <li key={a.href}>
                      <Link href={a.href} className={styles.blogIdxCarte}>
                        <span className={styles.blogIdxFleche} aria-hidden="true">→</span>
                        <span className={styles.blogIdxCarteTitre}>{a.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className={styles.blogIdxEncart}>
                  <p className={styles.blogIdxEncartTexte}>{insecables(d.encart.texte)}</p>
                  <Link href={d.encart.lien.href} className="lien-fleche">
                    {insecables(d.encart.lien.label)} <Icon name="arrow" size={18} />
                  </Link>
                  {d.encart.tva && <p className={styles.blogIdxEncartTva}>{TVA}</p>}
                </div>
              </section>
            ))}
          </div>
        </section>

        <DiagnosticCTA variant="section" />
      </main>
      <Footer />
    </>
  )
}

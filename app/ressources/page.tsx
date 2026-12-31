import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import { isNoindex } from '@/lib/indexation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import DiagnosticCTA from '@/components/DiagnosticCTA'
import RessourcesEmail from '@/components/RessourcesEmail'
import { COCONS, FAMILLES } from '@/lib/cocons'
import { SITE_URL, breadcrumbSchema, pageGraph } from '@/lib/schema'
import styles from './page.module.css'

const PATH = '/ressources'
const TITLE = 'Outils et ressources GEO gratuits : checklist, plan, modèles · Aurélien PAGE'
const DESCRIPTION =
  "Outils GEO gratuits pour savoir si les IA vous citent : rapport de la Search Console, modèle de relevé, checklist en 25 points, plan en 30 jours."

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: `${SITE_URL}${PATH}` },
}

const OUTILS_GROUPES = [
  {
    id: 'comprendre',
    titre: 'Comprendre le GEO',
    items: [
      {
        href: '/ressources/positions-officielles-ia',
        titre: 'Ce que disent officiellement Google, OpenAI, Anthropic, Perplexity et Microsoft',
        texte: 'Les positions des éditeurs d’IA sur les sites web, éditeur par éditeur, chaque point avec sa source.',
      },
      {
        href: '/blog/lexique-geo',
        titre: 'Lexique GEO',
        texte: 'Les termes de la recherche par IA définis simplement : AI Overviews, part de voix, query fan-out, RAG…',
      },
      {
        href: '/reponses/robots-ia-faut-il-les-bloquer',
        titre: "Quels robots d'IA explorent mon site ?",
        texte: "Rôle de chaque robot d'OpenAI, d'Anthropic, de Perplexity, de Google et de Bing, et lesquels bloquer.",
      },
    ],
  },
  {
    id: 'agir',
    titre: 'Passer à l’action',
    items: [
      {
        href: '/ressources/plan-geo-30-jours',
        titre: 'Plan GEO en 30 jours',
        texte: 'Quatre semaines pour démarrer : robots et indexation, questions et premier relevé, pages à reprendre, présence externe.',
      },
      {
        href: '/ressources/checklist-geo',
        titre: 'Checklist GEO : 25 points pour être cité par les IA',
        texte: 'Accès des robots, indexation, format des pages, crédibilité, présence externe, mesure : chaque point avec son test.',
      },
      {
        href: '/blog/structurer-contenu-geo',
        titre: 'Structurer son contenu pour être cité par les IA',
        texte: 'La structure à reprendre : réponse en tête, intertitres en questions, tableau, sources, FAQ.',
      },
    ],
  },
  {
    id: 'mesurer',
    titre: 'Mesurer sa visibilité dans les IA',
    items: [
      {
        href: '/ressources/questions-geo-par-secteur',
        titre: 'Questions à suivre, secteur par secteur',
        texte: 'Exemples de questions clients pour sept secteurs, en fichier CSV, pour construire votre liste.',
      },
      {
        href: '/blog/mesurer-visibilite-geo',
        titre: 'Mesurer sa visibilité dans les IA (modèle de relevé à télécharger)',
        texte: 'La méthode, les métriques et un tableau CSV gratuit pour relever chaque mois si les IA vous citent.',
      },
    ],
  },
]

const OUTILS = OUTILS_GROUPES.flatMap((g) => g.items)

const GUIDES = [
  { href: '/blog/lexique-geo', titre: 'Lexique GEO', texte: 'Les termes de la recherche par IA, définis et sourcés.' },
  { href: '/blog/audit-seo', titre: 'Faire un audit SEO', texte: 'Technique, contenu, popularité : la méthode de diagnostic.' },
  { href: '/reponses', titre: 'Réponses courtes et sourcées', texte: 'Les questions SEO et GEO les plus fréquentes, réponse en tête de page.' },
]

export default function RessourcesPage() {
  const itemList = {
    '@type': 'ItemList',
    name: 'Ressources SEO et GEO',
    itemListElement: [...OUTILS, ...GUIDES].map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${r.href}`,
      name: r.titre,
    })),
  }
  const page = {
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}${PATH}#page`,
    name: 'Ressources SEO et GEO',
    url: `${SITE_URL}${PATH}`,
    inLanguage: 'fr-FR',
    description: DESCRIPTION,
  }

  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(page, itemList, breadcrumbSchema([{ name: 'Ressources', path: PATH }]))} />
      <main className={styles.resMain}>
        <div className={styles.resInner}>
          <nav aria-label="Fil d'Ariane" className={styles.fil}>
            <Link href="/" className={styles.filLien}>Accueil</Link>
            <span aria-hidden="true">›</span>
            <span className={styles.filActuel}>Ressources</span>
          </nav>

          <h1 className={styles.resH1}>Outils et ressources SEO et GEO gratuits</h1>
          <p className={styles.resChapo}>
            Des ressources gratuites pour comprendre le GEO, passer à l&apos;action et mesurer votre visibilité dans
            ChatGPT, Perplexity, Claude, Gemini et Google : positions officielles des éditeurs, plan en 30 jours,
            checklist, gabarit de page, modèles à télécharger. Chaque ressource cite ses sources officielles. Les
            dossiers thématiques, plus bas, regroupent tous les guides du site par sujet.
          </p>

          <p className={styles.resAcces}>
            <span className={styles.resAccesTitre}>Aussi dans cette rubrique :</span>{' '}
            <Link href="/reponses" className={styles.resLien}>les réponses courtes</Link>, une question par page, et{' '}
            <Link href="/blog" className={styles.resLien}>le blog</Link>, pour les guides complets.
          </p>

          <section aria-labelledby="outils-geo" className={styles.resSection}>
            <h2 id="outils-geo" className={styles.resH2}>Quels outils GEO utiliser pour commencer ?</h2>
            <p className={styles.resChapo}>
              Trois outils gratuits suffisent pour démarrer. Le{' '}
              <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports" className={styles.resLien} target="_blank" rel="noopener">
                rapport IA générative de la Search Console
              </a>{' '}
              montre les pages de votre site affichées dans les AI Overviews et le mode IA de Google.{' '}
              <Link href="/blog/mesurer-visibilite-geo" className={styles.resLien}>Le modèle de relevé à télécharger</Link>{' '}
              sert à noter chaque mois si ChatGPT, Perplexity, Claude ou Gemini vous citent sur vos questions clients.{' '}
              <Link href="/ressources/checklist-geo" className={styles.resLien}>La checklist en 25 points</Link>{' '}
              vérifie que vos pages sont lisibles et citables par les robots d&apos;IA. Pour un suivi automatique, comparez les{' '}
              <Link href="/blog/outils-geo" className={styles.resLien}>outils GEO, leurs prix et les IA suivies</Link>.
            </p>
          </section>

          {OUTILS_GROUPES.map((g) => (
            <section key={g.id} aria-labelledby={g.id} className={styles.resSection}>
              <h2 id={g.id} className={styles.resH2}>{g.titre}</h2>
              <ul className={styles.resCartes}>
                {g.items.map((o) => (
                  <li key={o.href} className={styles.resCarte}>
                    <Link href={o.href} className={styles.resCarteTitre}>{o.titre}</Link>
                    <p className={styles.resCarteTexte}>{o.texte}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <RessourcesEmail />

          <section aria-labelledby="guides" className={styles.resSection}>
            <h2 id="guides" className={styles.resH2}>Guides de référence</h2>
            <ul className={styles.resListe}>
              {GUIDES.map((g) => (
                <li key={g.href} className={styles.resItem}>
                  <Link href={g.href} className={styles.resLien}>{g.titre}</Link>
                  <span className={styles.resItemTexte}> : {g.texte}</span>
                </li>
              ))}
            </ul>
          </section>

          {FAMILLES.map(({ id: famille, titre }) => (
            <section key={famille} aria-labelledby={`dossiers-${famille}`} className={styles.resSection}>
              <h2 id={`dossiers-${famille}`} className={styles.resH2}>{titre}</h2>
              <div className={styles.resDossiers}>
                {COCONS.filter((c) => c.famille === famille && !isNoindex(c.mere.href)).map((c) => (
                  <div key={c.id} className={styles.resDossier}>
                    <h3 className={styles.resH3}>{c.titre}</h3>
                    <p className={styles.resDepart}>
                      Page principale : <Link href={c.mere.href} className={styles.resLien}>{c.mere.label}</Link>
                      {c.pilier && !isNoindex(c.pilier.href) && (
                        <>
                          {' · '}
                          <Link href={c.pilier.href} className={styles.resLien}>{c.pilier.label}</Link>
                        </>
                      )}
                    </p>
                    {c.pages.some((p) => !isNoindex(p.href)) && (
                      <ul className={styles.resSousListe}>
                        {c.pages.filter((p) => !isNoindex(p.href)).map((p) => (
                          <li key={p.href}>
                            <Link href={p.href} className={styles.resSousLien}>{p.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <DiagnosticCTA variant="section" />
      </main>
      <Footer />
    </>
  )
}

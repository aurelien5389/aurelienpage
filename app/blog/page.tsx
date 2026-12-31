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
import { TVA, LANCEMENT } from '@/lib/fiche-commun'
import styles from './page.module.css'

// Page protégée (lien acheté) : même adresse, sujet « blog SEO ».
// Textes : refonte/textes-lot-2a.md, partie 7. Trois dossiers SEO et GEO, un encart contextuel par dossier,
// une seule ligne de renvoi vers la publicité (sujet de la page : le SEO). Sous les dossiers, « Tous les articles »
// lie chaque article encore indexable : aucun ne perd son lien depuis le blog avant sa fusion (lot 3).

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
  /** Encart contextuel ; un encart qui cite un prix porte la mention TVA et la phrase de lancement */
  encart: { texte: string; lien: { href: string; label: string }; prix?: boolean }
}

const DOSSIERS: Dossier[] = [
  {
    id: 'ville',
    titre: 'Être trouvé dans sa ville',
    articles: [
      { href: '/blog/entreprise-locale-recommandee-par-ia', label: 'Comment être trouvé sur Google Maps et cité par les IA ?' },
      { href: '/blog/entreprise-absente-google-chatgpt', label: "Pourquoi mon entreprise n'apparaît pas sur Google ni dans ChatGPT ?" },
      { href: '/reponses/combien-de-temps-resultats-seo', label: 'Combien de temps pour voir les résultats du SEO ?' },
      { href: '/pourquoi-consultant-seo', label: 'Consultant SEO ou agence : comment choisir ?' },
      { href: '/blog/liens-locaux-pme', label: 'Comment obtenir des liens locaux quand on est une PME ?' },
      { href: '/blog/annuaires-entreprise-gratuits', label: 'Dans quels annuaires inscrire son entreprise gratuitement ?' },
      { href: '/blog/trouver-consultant-seo', label: 'Où trouver un consultant SEO : plateformes et annuaires comparés' },
    ],
    encart: {
      texte: 'Vous voulez savoir où vous sortez dans votre ville, sur Google et dans les IA ? Le relevé de visibilité coûte 49 €, livré sous 5 jours ouvrés.',
      lien: { href: '/prestations/consultant-seo-geo#releve', label: 'Voir le relevé à 49 €' },
      prix: true,
    },
  },
  {
    id: 'ia',
    titre: 'Être cité par les IA',
    articles: [
      { href: '/blog/ia-search-moteurs-reponses', label: 'Comment adapter sa stratégie SEO à la recherche par IA ?' },
      { href: '/blog/structurer-contenu-geo', label: 'Comment rédiger un contenu que les IA reprennent ?' },
      { href: '/blog/lexique-geo', label: 'Lexique GEO : les termes de la recherche par IA expliqués' },
      { href: '/blog/ia-cite-ou-recommande', label: 'ChatGPT cite votre entreprise : vous recommande-t-il ?' },
      { href: '/blog/information-originale', label: "Comment apporter une information que Google et les IA n'ont pas ailleurs ?" },
      { href: '/blog/longue-traine-ia', label: 'Pourquoi la longue traîne vaut encore la peine pour une TPE ?' },
      { href: '/blog/wikidata-entreprise', label: 'Wikidata : faut-il créer une fiche pour son entreprise ?' },
      { href: '/reponses/qu-est-ce-que-le-geo', label: "Qu'est-ce que le GEO ?" },
      { href: '/reponses/comment-etre-cite-par-chatgpt-et-perplexity', label: 'Comment être cité par ChatGPT, Perplexity et Claude ?' },
    ],
    encart: {
      texte: "Les IA citent vos concurrents plutôt que vous ? L'audit SEO et GEO, à 290 €, dit pourquoi et quoi faire d'abord.",
      lien: { href: '/prestations/consultant-seo-geo', label: "Voir l'audit SEO et GEO" },
      prix: true,
    },
  },
  {
    id: 'mesurer',
    titre: 'Mesurer et auditer',
    articles: [
      { href: '/blog/audit-seo', label: 'Audit SEO : la méthode complète' },
      { href: '/blog/mesurer-visibilite-geo', label: 'Comment savoir si ChatGPT cite votre entreprise ?' },
      { href: '/blog/outils-geo', label: 'Outils GEO : comparatif des prix et des IA suivies' },
      { href: '/blog/ia-qui-cite-le-plus-de-sources', label: 'Quelle IA cite le plus de sources ? 6 IA comparées' },
      { href: '/blog/questions-suivre-ia', label: 'Quelles questions suivre dans ChatGPT et les IA ?' },
      { href: '/blog/etudes-geo-fiables', label: 'Comment repérer une étude GEO qui ne tient pas ?' },
      { href: '/blog/changer-nom-site-seo', label: 'Changer de nom ou de site sans disparaître de Google et des IA' },
      { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
      { href: '/reponses/difference-audit-seo-audit-geo', label: 'Quelle différence entre un audit SEO et un audit GEO ?' },
    ],
    encart: {
      texte: 'Vous préférez que je fasse l’audit pour vous ? Audit SEO et GEO, 290 €, prix ferme.',
      lien: { href: '/prestations/audit-geo', label: "Voir l'audit GEO" },
      prix: true,
    },
  },
  {
    id: 'organismes',
    titre: 'Organismes de formation',
    articles: [
      { href: '/blog/remplir-session-formation', label: 'Comment remplir une session de formation sans démarchage ?' },
      { href: '/blog/publicite-organisme-formation-cpf', label: "Publicité d'un organisme de formation : que peut-on écrire sur le CPF ?" },
      { href: '/blog/fiche-formation-seo', label: 'Fiche formation : quelle structure pour sortir sur Google et être cité par les IA ?' },
      { href: '/blog/organisme-formation-cite-par-ia', label: 'Pourquoi les IA ne citent-elles pas votre organisme de formation ?' },
      { href: '/blog/mesurer-demandes-devis-formation', label: "Comment mesurer les demandes de devis d'un organisme de formation ?" },
    ],
    encart: {
      texte: "Vous dirigez un organisme de formation ? Session Complète, mon offre dédiée, travaille vos formations une par une, sur Google, dans les IA et en Google Ads.",
      lien: { href: '/organismes-de-formation', label: 'Voir Session Complète' },
    },
  },
]

// Publicité : une ligne de renvoi sous les dossiers, pas un dossier (01-positionnement.md, partie 7)
const PUBLICITE =
  'Besoin de demandes dès le mois prochain ? La publicité Google Ads est l’autre porte : mise en place offerte avec au moins 3 mois de suivi (sinon 149 €), puis 149 € par mois jusqu’à 1 500 € de budget publicitaire par mois. Le budget publicitaire est en plus, payé directement à Google.'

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

// Tous les articles du blog encore indexables (ceux du sitemap, hors pages redirigées), par ordre alphabétique
function tousLesArticles() {
  return getBlogDrafts()
    .filter((d) => !isNoindex(d.slug) && !estRedirige(d.slug))
    .map((d) => ({ href: d.slug, label: d.h1 }))
    .sort((a, b) => a.label.localeCompare(b.label, 'fr'))
}

export default function BlogPage() {
  const dossiers = dossiersPublies()
  const tous = tousLesArticles()
  const articlesBlog = tous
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
            {/* Même chemin que les articles : Accueil › Ressources › Blog › article */}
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
                  {d.encart.prix && <p className={styles.blogIdxEncartTva}>{TVA} {LANCEMENT}</p>}
                </div>
              </section>
            ))}

            <div className={styles.blogIdxPub}>
              <p className={styles.blogIdxPubTexte}>
                {insecables(PUBLICITE)}{' '}
                <Link href="/consultant-google-ads" className={styles.blogIdxChapoLien}>Voir l’offre de consultant Google Ads</Link>
              </p>
              <p className={styles.blogIdxEncartTva}>{TVA} {LANCEMENT}</p>
            </div>

            <section aria-labelledby="tous-les-articles">
              <h2 id="tous-les-articles" className={styles.blogIdxClusterTitre}>Tous les articles</h2>
              <ul className={styles.blogIdxTous}>
                {tous.map((a) => (
                  <li key={a.href}>
                    <Link href={a.href} className={styles.blogIdxTousLien}>{a.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>

        <DiagnosticCTA variant="section" />
      </main>
      <Footer />
    </>
  )
}

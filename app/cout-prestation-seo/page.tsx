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
import CoconNav from '@/components/CoconNav'
import { insecables } from '@/components/FicheLayout'
import { parseDraft, extractFaq } from '@/lib/draft-parser'
import { draftDates, formatMonthYear } from '@/lib/content-dates'
import { breadcrumbSchema, pageGraph, personRef, faqNode, webPageNode } from '@/lib/schema'
import { CONTACT } from '@/config/contact'
import { PROVIDER_AREA, offrePrix, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'
import styles from './page.module.css'

// Page protégée (liens achetés) : même adresse, même sujet (coût d'une prestation SEO).
// Textes : refonte/textes-lot-2a.md, partie 1. Contenu dans _drafts/cout-prestation-seo.md ;
// les lignes « <!-- echelle --> », « <!-- bandeau --> », « <!-- qui-repond --> » et « <!-- liens --> » du brouillon placent les blocs rendus ici.
// Revue du lot 2 : aucun tableau Markdown (débordement à 375 px), prix en cartes, page raccourcie.
// Concurrents relevés non nommés (décision d'Aurélien du 02/12) : adresses dans refonte/benchmark-suivi-mensuel.md.
// Source retirée tant qu'elle manque : lien Légifrance de l'article 278 du CGI (taux normal de TVA).

const PATH = '/cout-prestation-seo'
const URL = `https://aurelienpage.fr${PATH}`
const SLUG = 'cout-prestation-seo'
const draft = parseDraft(`${SLUG}.md`)
const TITLE = "Tarif d'un consultant SEO : mes prix et ceux du marché"
// Title et meta sans prix : les tarifs de lancement expirent le 31/03/2027 (règle de lib/lieu-commun.ts).
const DESCRIPTION =
  "Combien coûte un consultant SEO ? Mes prix fermes, ce que contient chaque offre, et les repères du marché, freelance ou agence, sourcés et datés."
const NOM_PAGE = 'Combien coûte une prestation SEO ?'
const RESUME =
  'Chez moi, une prestation SEO coûte 190 € pour un relevé de visibilité, 790 € pour un audit SEO et GEO, puis 390 € ou 790 € par mois pour un suivi sans engagement. Ce sont des prix fermes, sans TVA à ajouter. Sur le marché, un audit SEO en agence va de 600 € à 6 000 € hors taxes, selon les tarifs publiés par SeoMix.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

// Offres balisées = prix d'Aurélien visibles sur la page (aucun prix du marché balisé).
// Page protégée sur le coût du SEO : les offres Google Ads sont balisées sur /consultant-google-ads, pas ici.
const schemaService = {
  '@type': 'Service',
  '@id': `${URL}#offre`,
  name: 'Prestations SEO et GEO · Aurélien Page',
  serviceType: 'Référencement naturel (SEO) et GEO',
  provider: personRef,
  areaServed: PROVIDER_AREA,
  offers: [
    offrePrix('Relevé de visibilité', 190),
    offrePrix('Audit SEO et GEO', 790),
    offreMensuelle('Suivi SEO local, site vitrine local', 390, SUIVI_LOCAL_DESCRIPTION),
    offreMensuelle('Suivi SEO complet, site plus grand ou marché plus disputé', 790, SUIVI_COMPLET_DESCRIPTION),
    offrePrix("Formation SEO et GEO, la journée, groupe jusqu'à 6 personnes", 890),
  ],
}

// Échelle des offres sous le héros (03-design.md, recommandation 1) : quatre cartes reliées par un filet numéroté.
// Composant local : MarkdownRenderer (partagé) n'est pas modifié.
interface Marche {
  nom: string
  prix: string
  /** Complément sous le montant (par mois, deuxième prix) */
  unite?: string
  recevez: string
  delai: string
  lien?: { href: string; label: string }
}

const ECHELLE: Marche[] = [
  {
    nom: 'Diagnostic',
    prix: 'Offert',
    recevez: '30 minutes en visio ou par téléphone, 2 ou 3 actions prioritaires',
    delai: 'sous 48 h ouvrées après votre demande',
  },
  {
    nom: 'Relevé de visibilité',
    prix: '190 €',
    recevez: '20 recherches locales, fiche Google, 10 questions posées à 3 IA, 3 concurrents, 5 actions classées. PDF et appel de 30 minutes',
    delai: '5 jours ouvrés',
    lien: { href: '/prestations/consultant-seo-geo#releve', label: 'Relevé de visibilité' },
  },
  {
    nom: 'Audit SEO et GEO',
    prix: '790 €',
    recevez: "Technique, contenus, recherches, fiche Google, citations dans les IA, plan d'action classé, restitution en réunion",
    delai: 'annoncé pendant le diagnostic',
    lien: { href: '/prestations/consultant-seo-geo', label: 'Audit SEO et GEO' },
  },
  {
    nom: 'Suivi mensuel',
    prix: '390 €',
    unite: 'par mois (site vitrine local), ou 790 € par mois (site plus grand, marché plus disputé)',
    recevez:
      'Fiche Google, une page créée ou réécrite par mois, contrôle technique, compte rendu et appel. Suivi complet : en plus, 2 contenus nouveaux et 2 pages améliorées par mois',
    delai: "sans engagement, préavis d'un mois",
    lien: { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
  },
]
const DEDUCTION = "190 € déduits de l'audit commandé sous 30 jours"

function Echelle() {
  return (
    <ol className={styles.echelle} aria-label="Mes offres, de la première mesure au suivi">
      {ECHELLE.map((m, i) => (
        <li key={m.nom} className={styles.echelleMarche}>
          <span className={styles.echelleNum} aria-hidden="true">{i + 1}</span>
          <div className={styles.echelleCarte}>
            <h3 className={styles.echelleNom}>{m.nom}</h3>
            <p className={styles.echellePrix}>{insecables(m.prix)}</p>
            {m.unite && <p className={styles.echelleUnite}>{insecables(m.unite)}</p>}
            <p className={styles.echelleTexte}>{insecables(m.recevez)}</p>
            <p className={styles.echelleDelai}>{insecables(m.delai)}</p>
            {m.lien && (
              <Link href={m.lien.href} className="lien-fleche">
                {m.lien.label} <Icon name="arrow" size={18} />
              </Link>
            )}
          </div>
          {/* Mention posée sur le filet, entre le relevé (2) et l'audit (3) */}
          {i === 1 && <p className={styles.echelleFilet}>{insecables(DEDUCTION)}</p>}
        </li>
      ))}
    </ol>
  )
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
  if (nom === 'echelle') return <Echelle />
  if (nom === 'bandeau')
    return (
      <div className={styles.artBandeau}>
        <p className={styles.artBandeauTexte}>{insecables('Quel budget pour votre site ? Je le chiffre avec vous en 30 minutes.')}</p>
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
            </div>
            {/* Comme les autres pages d'offre : « Écrire en deux lignes » en lien, puis le téléphone en lien simple */}
            <p className={styles.artSecondaire}>
              <Link href="/contact?besoin=seo-geo#ecrire" className="lien-fleche">
                Écrire en deux lignes <Icon name="arrow" size={18} />
              </Link>
              <a href={CONTACT.telHref} className={styles.artTel}>
                <Icon name="phone" size={18} /> {CONTACT.telAffiche}
              </a>
            </p>
            <p className={styles.artReassurance}>{REASSURANCE}</p>
          </div>
        </section>

        <article className={styles.artArticle}>
          <div className={styles.artInner}>
            {morceaux.map((m, i) =>
              i % 2 === 0 ? (
                // Montants insécables (« 6 000 € » ne se coupe pas en fin de ligne)
                m.trim() ? <MarkdownRenderer key={i} content={insecables(m)} /> : null
              ) : (
                <Fragment key={i}>
                  <Bloc nom={m} />
                </Fragment>
              ),
            )}
          </div>
        </article>

        {/* Maillage du dossier « Tarifs et choix d'un consultant SEO » (lib/cocons.ts) */}
        <CoconNav path={PATH} variante="offre" />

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

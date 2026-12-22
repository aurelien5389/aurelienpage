import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA, { CALENDLY_URL } from '@/components/DiagnosticCTA'
import Illustration from '@/components/Illustration'
import JsonLd from '@/components/JsonLd'
import { CONTACT } from '@/config/contact'
import { SITE_URL, PERSON_ID, breadcrumbSchema, pageGraph } from '@/lib/schema'
import { getContentDates, formatMonthYear } from '@/lib/content-dates'
import styles from './page.module.css'

// Page auteur. Textes : refonte 2027, lot 1, partie 7. Porte le lien vers jesuisnumerique.fr : à garder.
const PATH = '/a-propos'
// Le title commence déjà par la marque : pas de seoTitle(), pour ne jamais la doubler.
const TITLE = 'Aurélien Page, consultant SEO et Google Ads à Laval'
const DESCRIPTION =
  'Journaliste web puis consultant SEO depuis 2020, formé au media buying (Ades Bootcamp). Basé entre Rennes et Laval. Parcours, méthode et outils.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, type: 'profile' },
}

// Le nom de l'employeur ne figure nulle part. Le secteur (organisme de formation) est cité depuis la décision
// d'Aurélien du 02/12/2026 au soir (refonte/_contexte.md, partie 5), sans autre détail identifiant.
const PARCOURS = [
  {
    periode: '2012 à 2019',
    role: 'Journaliste web, rédacteur web et responsable de contenus',
    texte: "Rédaction pour le web, calendrier éditorial, encadrement d'une équipe de rédacteurs, optimisation des contenus pour Google.",
  },
  {
    periode: 'Mai 2017 à juillet 2019',
    role: 'Responsable SEO et content manager, en organisme de formation',
    texte: 'Référencement du site et des fiches formation, contenus, calendrier éditorial.',
  },
  {
    periode: 'Depuis 2020',
    role: 'Consultant SEO',
    texte: 'Audits SEO, stratégies de contenu, tableaux de bord de suivi.',
  },
  {
    periode: 'Depuis 2024',
    role: 'Chargé de web marketing salarié, en organisme de formation',
    texte: 'Plus de 5 ans en organisme de formation au total, avec le poste de 2017 à 2019. Google Ads géré avec un vrai budget, pages d’arrivée, suivi des conversions, reporting. En parallèle : consultant SEO et GEO.',
  },
  {
    // À CONFIRMER par Aurélien : libellé de la période (brief : freelance à temps plein au 1er janvier 2027).
    periode: 'À partir de janvier 2027',
    role: 'Consultant indépendant à temps plein',
    texte: 'Référencement (SEO et GEO) et publicité Google Ads pour les PME de Rennes, de Laval et du Grand Ouest, et pour les organismes de formation de toute la France.',
  },
]

const FORMATIONS: { titre: string; detail: string }[] = [
  { titre: 'Master 2 Management des médias', detail: 'IEP de Rennes et Université Rennes 1 (2011-2012)' },
  { titre: 'Master 2 Droit du numérique', detail: 'Université de Strasbourg (2014-2015)' },
  { titre: 'Chef de projet en transformation digitale', detail: 'formation continue (2019)' },
  { titre: 'Formé au media buying', detail: '(Ades Bootcamp), avec attestation de réussite' },
  { titre: 'AI Search et GEO', detail: 'FormaSEO' },
]

const NE_FAIS_PAS = [
  'Je ne promets ni position sur Google, ni citation par une IA, ni nombre de contacts en publicité.',
  'Je n’impose pas de contrat annuel : tous mes suivis se résilient avec un préavis d’un mois.',
  'Je ne garde pas vos comptes : Google Ads, Google Analytics et vos tableaux de bord restent à votre nom.',
  'Je ne suis pas une agence : je travaille seul. Pas d’équipe cachée, je fais le travail moi-même. Pour un très gros volume de contenus, je vous conseillerai plutôt une agence.',
]

export default function AProposPage() {
  const dates = getContentDates([`app${PATH}/page.tsx`])
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}${PATH}`,
    name: 'À propos d’Aurélien Page',
    dateModified: dates.modified,
    mainEntity: { '@id': PERSON_ID },
  }

  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(profile, breadcrumbSchema([{ name: 'À propos', path: PATH }]))} />
      <main id="contenu" className={styles.apMain}>
        <div className={styles.apInner}>
          <nav aria-label="Fil d'Ariane" className={styles.fil}>
            <Link href="/" className={styles.filLien}>Accueil</Link>
            <span aria-hidden="true">›</span>
            <span className={styles.filActuel}>À propos</span>
          </nav>
        </div>

        {/* Dessin en scène : à partir de 1 100 px, le texte se pose dans le tiers droit vide du dessin */}
        <div className={styles.apScene}>
          <Illustration
            nom="a-propos"
            alt="Dessin à l'encre et à l'aquarelle : Aurélien Page à son bureau, carnet et ordinateur ouverts, devant une carte où deux repères reliés par un pointillé marquent Rennes et Laval."
            prioritaire
            sizes="(min-width: 1120px) 1120px, 100vw"
          >
            <header className={styles.apEntete}>
              <h1 className={styles.apH1}>Aurélien Page, consultant SEO et Google Ads entre Rennes et Laval</h1>
              <p className={styles.apResume}>
                Aurélien Page, consultant SEO et Google Ads basé entre Rennes et Laval (siège à Laval, Mayenne).
                J&apos;aide les PME locales à être trouvées sur Google, citées par les IA comme ChatGPT ou Perplexity, et
                à obtenir des demandes par Google Ads.
              </p>
              <div className={styles.apActions}>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire" data-cta-principal>
                  Réserver mon diagnostic offert
                  <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
                </a>
              </div>
              <p className={styles.apMaj}>
                Mis à jour en <time dateTime={dates.modified}>{formatMonthYear(dates.modified)}</time>
              </p>
            </header>
          </Illustration>
        </div>

        <div className={styles.apInner}>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Quel est mon parcours ?</h2>
            <p className={styles.apPara}>
              Je suis venu au référencement par l&apos;écriture. Journaliste web puis rédacteur, j&apos;ai d&apos;abord
              cherché à comprendre pourquoi un article était trouvé et un autre non. C&apos;est resté ma façon de
              travailler : partir de la question du lecteur, puis régler la technique.
            </p>
            <ol className={styles.apFrise}>
              {PARCOURS.map((p) => (
                <li key={p.periode} className={styles.apEtape}>
                  <p className={styles.apPeriode}>{p.periode}</p>
                  <p className={styles.apRole}>{p.role}</p>
                  <p className={styles.apPara}>{p.texte}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Quelles formations ai-je suivies ?</h2>
            <ul className={styles.apListe}>
              {FORMATIONS.map((f) => (
                <li key={f.titre}>
                  <strong>{f.titre}</strong>
                  {f.detail.startsWith('(') ? ' ' : ', '}
                  {f.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Vous êtes une agence et cherchez un renfort ?</h2>
            <p className={styles.apPara}>
              Je travaille aussi en renfort pour des agences, comme consultant SEO ou comme media buyer sur Google Ads,
              sans toucher à votre relation client. Écrivez-moi en deux lignes.
            </p>
            <Link href="/contact?besoin=autre#formulaire" className="btn btn-secondaire">
              Écrire en deux lignes
            </Link>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Comment je travaille ?</h2>
            <p className={styles.apPara}>
              Chaque recommandation s&apos;appuie sur une source officielle (documentation de Google, de Bing,
              d&apos;OpenAI, d&apos;Anthropic, de Perplexity, textes de loi) ou sur une mesure faite sur votre site.
              J&apos;explique chaque choix, pour que votre équipe comprenne ce qui est fait.
            </p>
            <p className={styles.apPara}>
              Mes réponses aux questions les plus fréquentes sont publiées avec leurs sources dans la rubrique{' '}
              <Link href="/reponses" className={styles.apLien}>Réponses SEO et GEO</Link>.
            </p>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Qu&apos;est-ce que Balise ?</h2>
            <p className={styles.apPara}>
              Balise est l&apos;outil de suivi SEO et GEO que j&apos;ai construit. Il pose une liste de questions aux
              IA, enregistre leurs réponses et les sources citées, calcule la part de voix, et croise ces relevés avec
              les données de la Search Console et de DataForSEO. Il me sert à répéter exactement la même mesure
              d&apos;un mois sur l&apos;autre, pour le{' '}
              <Link href="/prestations/consultant-seo-geo#releve" className={styles.apLien}>relevé de visibilité</Link>,
              les audits et le suivi.
            </p>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Ce que je ne fais pas</h2>
            <ul className={styles.apListe}>
              {NE_FAIS_PAS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Où me trouver ?</h2>
            <p className={styles.apPara}>
              Basé entre Rennes et Laval, avec mon siège à Laval (Mayenne). Rendez-vous sans frais de déplacement en
              Ille-et-Vilaine et en Mayenne, à distance ailleurs. Pages :{' '}
              <Link href="/consultant-seo-rennes" className={styles.apLien}>Rennes</Link> ·{' '}
              <Link href="/consultant-seo-laval" className={styles.apLien}>Laval</Link>.
            </p>
            <p className={styles.apPara}>
              Par téléphone au <a href={CONTACT.telHref} className={styles.apLien}>{CONTACT.telAffiche}</a>, par
              e-mail à <a href={`mailto:${CONTACT.email}`} className={styles.apLien}>{CONTACT.email}</a>, par le{' '}
              <Link href="/contact" className={styles.apLien}>formulaire de contact</Link>, ou sur{' '}
              <a href="https://www.linkedin.com/in/aurelienpage" className={styles.apLien} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              .
            </p>
            <p className={styles.apPara}>
              Je suis aussi référencé dans l&apos;annuaire des experts du digital{' '}
              <a href="https://www.jesuisnumerique.fr" className={styles.apLien} target="_blank" rel="noopener">
                jesuisnumerique.fr
              </a>
              , à la rubrique des consultants SEO de Rennes, et sur{' '}
              <a href="https://www.pickanagency.com/agencies/aurelien-page-consultant-seo-et-google-ads?ref=pa-863c45c9f67c9ec72fadd2a69b9d3441" className={styles.apLien} target="_blank" rel="noopener">
                Pick an Agency
              </a>
              , pour le SEO et Google Ads.
            </p>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Quel lien avec Audiaa ?</h2>
            <p className={styles.apPara}>
              Audiaa (<a href="https://www.audiaa.fr" className={styles.apLien}>audiaa.fr</a>) est mon autre activité,
              consacrée à la formation à Claude et aux agents Claude. Ce site porte le SEO, le GEO et Google Ads.
            </p>
          </section>

          <section className={styles.apSection}>
            <h2 className={styles.apH2}>Et Gardons le lien ?</h2>
            <p className={styles.apPara}>
              Gardons le lien (<a href="https://www.gardonslelien.fr" className={styles.apLien}>gardonslelien.fr</a>) est
              mon activité auprès des particuliers : une aide numérique et administrative à domicile, à Rennes et à
              Laval, et de la médiation numérique pour les mairies et les associations.
            </p>
          </section>
        </div>
      </main>
      <DiagnosticCTA variant="section" />
      <Footer />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import Icon from '@/components/Icon'
import Illustration from '@/components/Illustration'
import JsonLd from '@/components/JsonLd'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import { CONTACT } from '@/config/contact'
import { seoTitle } from '@/lib/titles'
import { breadcrumbSchema, pageGraph } from '@/lib/schema'
import styles from './page.module.css'

const TITLE = seoTitle('Contact et diagnostic offert de 30 minutes')
const DESCRIPTION =
  'Réservez un diagnostic offert de 30 minutes, appelez ou écrivez. Réponse sous 48 h. Consultant SEO et Google Ads basé entre Rennes et Laval.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://aurelienpage.fr/contact' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://aurelienpage.fr/contact' },
}

const DIAGNOSTIC = [
  'Où vous en êtes sur Google et dans les réponses des IA.',
  "Les 2 ou 3 actions qui comptent d'abord.",
  'Si un relevé, un audit ou la publicité vous serait utile, et à quel prix.',
]

const ETAPES = [
  "Je lis votre demande et je regarde votre site si vous l'avez indiqué.",
  'Je vous réponds sous 48 h ouvrées, par e-mail ou par téléphone si vous avez laissé un numéro.',
  "Si c'est utile, nous fixons un appel de 30 minutes. Sinon, je vous le dis, et je vous oriente.",
]

// Note sous le téléphone, affichée jusqu'au 31/12/2026 (plan de refonte, arbitrage C5).
// Page statique : la date est évaluée à la construction du site.
const RAPPEL_JUSQU_AU = new Date('2027-01-01T00:00:00+01:00').getTime()

export default function ContactPage() {
  const noteRappel = Date.now() < RAPPEL_JUSQU_AU
  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(breadcrumbSchema([{ name: 'Contact', path: '/contact' }]))} />
      <main id="contenu" className={styles.contactPageMain}>
        <div className={styles.fil}>
          <div className={styles.filInner}>
            <nav aria-label="Fil d'Ariane" className={styles.filNav}>
              <Link href="/" className={styles.filLien}>Accueil</Link>
              <span aria-hidden="true">›</span>
              <span className={styles.filActuel} aria-current="page">Contact</span>
            </nav>
          </div>
        </div>

        <div className={styles.inner}>
          <header className={styles.entete}>
            <h1 className={styles.h1}>Parlons de votre visibilité</h1>
            <p className={styles.sousTitre}>Deux façons de commencer. Réponse sous 48&nbsp;h ouvrées.</p>
          </header>

          {/* Bloc principal : diagnostic offert (la fenêtre Calendly s'ouvre au clic, voir SourceTracker).
              Dessin en scène : à partir de 1 100 px, le texte se pose dans le tiers droit vide du dessin. */}
          <section className={styles.diagnostic} aria-labelledby="diagnostic-titre">
            <Illustration
              nom="diagnostic-offert"
              alt="Dessin : Aurélien Page, casque sur les oreilles, échange en visio avec une boulangère pendant un diagnostic de 30 minutes. Il prend des notes."
              sizes="(min-width: 1120px) 1072px, 100vw"
            >
            <div className={styles.diagnosticTexte}>
              <h2 id="diagnostic-titre" className={styles.h2}>Le diagnostic offert de 30 minutes</h2>
              <ul className={styles.liste}>
                {DIAGNOSTIC.map((p) => (
                  <li key={p} className={styles.point}>
                    <Icon name="check" size={20} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.ligne}>
                En visio ou par téléphone. Vous choisissez le créneau. Vous avez un compte Google Ads ? Nous
                pouvons l&apos;ouvrir ensemble.
              </p>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-primaire ${styles.boutonDiag}`} data-cta-principal>
                Réserver mon diagnostic offert <Icon name="arrow" size={18} />
                <span className={styles.masque}> (ouvre le calendrier de réservation)</span>
              </a>
              <p className={styles.mention}>
                Le calendrier est fourni par Calendly, chargé seulement quand vous cliquez.
              </p>
            </div>
            </Illustration>
          </section>

          <div className={styles.grille}>
            {/* Bloc secondaire : formulaire, ancre #ecrire (barre mobile) et #formulaire */}
            <Contact />

            <div className={styles.cote}>
              <section className={styles.carte} aria-labelledby="coordonnees-titre">
                <h2 id="coordonnees-titre" className={styles.h3}>Coordonnées</h2>
                <ul className={styles.coords}>
                  <li className={styles.coord}>
                    <Icon name="phone" />
                    <div>
                      <a href={CONTACT.telHref} className={styles.coordLien}>{CONTACT.telAffiche}</a>
                      {noteRappel && (
                        <p className={styles.coordNote}>Je rappelle sous 24&nbsp;h si je suis en rendez-vous.</p>
                      )}
                    </div>
                  </li>
                  <li className={styles.coord}>
                    <Icon name="mail" />
                    <a href={`mailto:${CONTACT.email}`} className={styles.coordLien}>{CONTACT.email}</a>
                  </li>
                  <li className={styles.coord}>
                    <Icon name="pin" />
                    <p className={styles.coordTexte}>
                      Basé entre Rennes et Laval, siège à Laval (Mayenne). Rendez-vous sur place ou en visio.
                    </p>
                  </li>
                  <li className={styles.coord}>
                    <Icon name="linkedin" />
                    <a
                      href="https://www.linkedin.com/in/aurelienpage"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.coordLien}
                    >
                      linkedin.com/in/aurelienpage
                      <span className={styles.masque}> (ouvre LinkedIn dans un nouvel onglet)</span>
                    </a>
                  </li>
                </ul>
              </section>

              <section className={styles.carte} aria-labelledby="ensuite-titre">
                <h2 id="ensuite-titre" className={styles.h3}>Ce qui se passe ensuite</h2>
                <ol className={styles.etapes}>
                  {ETAPES.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

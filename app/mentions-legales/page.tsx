import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { pageGraph, breadcrumbSchema } from '@/lib/schema'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: seoTitle('Mentions légales'),
  description: "Mentions légales du site aurelienpage.fr : éditeur, hébergement, propriété intellectuelle, données personnelles.",
  alternates: { canonical: 'https://aurelienpage.fr/mentions-legales' },
  robots: { index: false, follow: false },
}

export default function MentionsLegales() {
  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(breadcrumbSchema([{ name: 'Mentions légales', path: '/mentions-legales' }]))} />
      <main className={styles.mlMain}>
        <section className={styles.mlSection}>
          <div className={styles.mlInner}>
            {/* Breadcrumb */}
            <nav aria-label="Fil d'Ariane" className={styles.mlFil}>
              <Link href="/" className={styles.mlFilLien}>Accueil</Link>
              <span aria-hidden="true">›</span>
              <span className={styles.mlFilActuel}>Mentions légales</span>
            </nav>

            <h1 className={styles.mlH1}>
              Mentions légales
            </h1>

            <div className={styles.mlCorps}>

              {/* Éditeur */}
              <div>
                <h2 className={styles.mlBlocTitre}>
                  Éditeur du site
                </h2>
                <div className={styles.mlListe}>
                  <p><span className={styles.mlFort}>Nom :</span> Aurélien PAGE</p>
                  <p><span className={styles.mlFort}>Statut :</span> Entrepreneur individuel (micro-entrepreneur), consultant indépendant</p>
                  <p><span className={styles.mlFort}>SIRET :</span> 823 524 731 00036</p>
                  <p><span className={styles.mlFort}>Adresse :</span> Laval (siège), Mayenne, France</p>
                  <p>
                    <span className={styles.mlFort}>Email :</span>{' '}
                    <a href="mailto:contact@aurelienpage.fr" className={styles.mlLien}>
                      contact@aurelienpage.fr
                    </a>
                  </p>
                  <p>
                    <span className={styles.mlFort}>Téléphone :</span>{' '}
                    <a href="tel:+33781981114" className={styles.mlLien}>
                      07 81 98 11 14
                    </a>
                  </p>
                </div>
              </div>

              {/* Hébergement */}
              <div>
                <h2 className={styles.mlBlocTitre}>
                  Hébergement
                </h2>
                <div className={styles.mlListe}>
                  <p><span className={styles.mlFort}>Société :</span> Vercel Inc.</p>
                  <p><span className={styles.mlFort}>Adresse :</span> 340 Pine Street, Suite 701, San Francisco, CA 94104, USA</p>
                  <p>
                    <span className={styles.mlFort}>Site :</span>{' '}
                    <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className={styles.mlLien}>
                      vercel.com ↗
                    </a>
                  </p>
                </div>
              </div>

              {/* Propriété intellectuelle */}
              <div>
                <h2 className={styles.mlBlocTitre}>
                  Propriété intellectuelle
                </h2>
                <p className={styles.mlPetit}>
                  L&apos;ensemble du contenu de ce site (textes, visuels, structure) est la propriété
                  exclusive d&apos;Aurélien PAGE. Toute reproduction, représentation, modification ou
                  exploitation, totale ou partielle, sans autorisation expresse et préalable est interdite
                  et constitue une contrefaçon sanctionnée par les articles L.335-2 et suivants du Code
                  de la Propriété Intellectuelle.
                </p>
              </div>

              {/* Données personnelles */}
              <div>
                <h2 className={styles.mlBlocTitre}>
                  Données personnelles
                </h2>
                <div className={styles.mlListeLarge}>
                  <p>
                    Les données collectées via le formulaire de contact (besoin, nom, e-mail et, si vous les
                    donnez, site, téléphone et message) servent uniquement à vous répondre et à suivre notre
                    échange. Elles sont conservées au plus 3 ans après notre dernier contact, puis supprimées.
                    Elles ne sont pas transmises à des tiers et ne font l&apos;objet d&apos;aucun traitement commercial.
                  </p>
                  <p>
                    Le formulaire « Recevoir les ressources GEO par e-mail » collecte votre adresse e-mail pour
                    vous envoyer les ressources demandées. Si vous cochez la case prévue, votre adresse est
                    conservée pour vous envoyer les nouvelles ressources, jusqu&apos;à votre désinscription
                    (lien présent dans chaque envoi, ou sur simple demande). Les e-mails sont envoyés via
                    Resend, prestataire d&apos;envoi, et l&apos;adresse n&apos;est jamais vendue ni transmise à
                    d&apos;autres tiers.
                  </p>
                  <p>
                    Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi
                    Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de rectification,
                    d&apos;effacement et d&apos;opposition aux données vous concernant. Pour exercer ces
                    droits, contactez :{' '}
                    <a href="mailto:contact@aurelienpage.fr" className={styles.mlLienCyan}>
                      contact@aurelienpage.fr
                    </a>
                  </p>
                  <p>
                    Mesure d&apos;audience : avec votre accord seulement, ce site utilise Google Analytics (GA4,
                    Google Ireland Limited) pour compter les visites et les demandes de contact. Détail dans la
                    rubrique Cookies ci-dessous.
                  </p>
                </div>
              </div>

              {/* Cookies */}
              <div id="cookies">
                <h2 className={styles.mlBlocTitre}>
                  Cookies
                </h2>
                <div className={styles.mlListeLarge}>
                  <p>
                    Google Analytics n&apos;est chargé que si vous cliquez sur « Accepter » dans le bandeau.
                    Sans choix de votre part, ou si vous refusez, aucun script Google n&apos;est chargé et aucun
                    cookie de mesure n&apos;est déposé.
                  </p>
                  <p>
                    Si vous acceptez, Google Analytics dépose les cookies _ga et _ga_* (durée maximale de
                    13 mois). Ils servent à compter les visites, les pages vues et les demandes de contact
                    (formulaire, clic sur le téléphone, l&apos;e-mail ou la prise de rendez-vous). Les données
                    sont traitées par Google Ireland Limited et peuvent être transférées aux États-Unis.
                  </p>
                  <p>
                    Si vous arrivez sur le site depuis une annonce Google Ads et que vous acceptez, Google peut
                    aussi déposer les cookies _gcl_* (durée maximale de 90 jours). Ils servent seulement à savoir
                    si l&apos;annonce a amené une demande de contact. Je n&apos;utilise pas vos données pour vous
                    montrer des publicités personnalisées.
                  </p>
                  <p>
                    Votre choix est enregistré dans votre navigateur pendant 6 mois, puis redemandé. Vous
                    pouvez le modifier à tout moment avec le lien « Gérer les cookies » en bas de chaque page.
                  </p>
                  <p>
                    Si vous acceptez, le site garde aussi dans votre navigateur, le temps de votre visite
                    seulement (stockage de session), l&apos;origine de votre visite : site d&apos;où vous venez,
                    source de campagne, identifiant de clic d&apos;une annonce Google et page d&apos;entrée. Ces
                    informations ne sont transmises que si vous envoyez le formulaire de contact. Sans votre
                    accord, rien n&apos;est gardé et votre demande arrive sans ces informations. Le formulaire
                    transmet aussi, si vous la remplissez, votre réponse à « Comment m&apos;avez-vous connu ? ».
                    L&apos;historique de l&apos;assistant de discussion reste dans votre navigateur le temps de la visite.
                  </p>
                  <p>
                    Prise de rendez-vous : le calendrier de réservation est fourni par Calendly (Calendly LLC,
                    États-Unis). Il ne se charge que lorsque vous cliquez sur un bouton de réservation ; Calendly
                    peut alors déposer ses propres cookies, nécessaires à la réservation. L&apos;origine de votre
                    visite est ajoutée au lien de réservation seulement si vous avez accepté la mesure d&apos;audience.
                  </p>
                </div>
              </div>

              {/* Liens */}
              <div>
                <h2 className={styles.mlBlocTitre}>
                  Liens hypertextes
                </h2>
                <p className={styles.mlPetit}>
                  Ce site peut contenir des liens vers des sites tiers. Aurélien PAGE n&apos;exerce aucun
                  contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
                </p>
              </div>

              <p className={styles.mlMaj}>
                Dernière mise à jour : décembre 2026
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

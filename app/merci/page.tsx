import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import { seoTitle } from '@/lib/titles'
import FocusTitre from './FocusTitre'
import TitreMerci from './TitreMerci'
import styles from './page.module.css'

// Page de confirmation après l'envoi du formulaire de contact.
// Hors index et hors sitemap (app/sitemap.ts). Lisible sans JavaScript : le titre par défaut n'a pas de prénom ;
// le prénom, déposé par le formulaire dans sessionStorage (clé ap_merci_prenom), est ajouté côté client puis effacé.

export const metadata: Metadata = {
  title: seoTitle('Demande envoyée'),
  description: 'Votre demande est bien arrivée. Réponse sous 48 h ouvrées.',
  robots: { index: false, follow: true },
  alternates: { canonical: '/merci' },
  openGraph: { title: 'Demande envoyée' },
}

export default function MerciPage() {
  return (
    <>
      <Header />
      <main id="contenu" className={styles.main}>
        <div className={styles.inner}>
          <h1 id="merci-titre" tabIndex={-1} className={styles.h1}>
            <TitreMerci />
          </h1>
          <FocusTitre id="merci-titre" />
          <p className={styles.texte}>
            Je la lis et je vous réponds sous 48&nbsp;h ouvrées, depuis contact@aurelienpage.fr. Pensez à regarder vos
            courriers indésirables.
          </p>

          <div className={styles.bloc}>
            <p className={styles.blocTexte}>
              Vous voulez gagner du temps ? Réservez tout de suite votre diagnostic offert de 30 minutes.
            </p>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire">
              Réserver mon diagnostic offert
              <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
            </a>
          </div>

          <ul className={styles.liens}>
            <li>
              <Link href="/#test" className="lien-fleche">
                En attendant, faites le test « Votre entreprise est-elle dans la réponse ? »
              </Link>
            </li>
            <li>
              <Link href="/" className="lien-fleche">
                Retour à l&apos;accueil
              </Link>
            </li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  )
}

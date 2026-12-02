import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import { seoTitle } from '@/lib/titles'
import FocusTitre from './FocusTitre'
import styles from './page.module.css'

// Page de confirmation après l'envoi du formulaire de contact.
// Hors index et hors sitemap (app/sitemap.ts). Lisible sans JavaScript : le prénom est lu côté serveur.

export const metadata: Metadata = {
  title: seoTitle('Demande envoyée'),
  description: 'Votre demande est bien arrivée. Réponse sous 48 h ouvrées.',
  robots: { index: false, follow: false },
}

// Prénom affiché : lettres, espaces, tirets et apostrophes seulement, 30 caractères au plus
function lirePrenom(brut: string | string[] | undefined): string {
  const v = (Array.isArray(brut) ? brut[0] : brut) || ''
  const propre = v.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, '').replace(/\s+/g, ' ').trim()
  return propre.length >= 1 && propre.length <= 30 ? propre : ''
}

export default function MerciPage({ searchParams }: { searchParams: { prenom?: string | string[] } }) {
  const prenom = lirePrenom(searchParams.prenom)
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.inner}>
          <h1 id="merci-titre" tabIndex={-1} className={styles.h1}>
            {prenom ? `Merci ${prenom}, votre demande est bien arrivée.` : 'Merci, votre demande est bien arrivée.'}
          </h1>
          <FocusTitre id="merci-titre" />
          <p className={styles.texte}>
            Je la lis et je vous réponds sous 48 h ouvrées, depuis contact@aurelienpage.fr. Pensez à regarder vos
            courriers indésirables.
          </p>

          <div className={styles.bloc}>
            <p className={styles.blocTexte}>
              Vous voulez gagner du temps ? Réservez tout de suite votre diagnostic offert de 30 minutes.
            </p>
            <a href={CALENDLY_URL} className="btn btn-primaire">
              Réserver mon diagnostic offert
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

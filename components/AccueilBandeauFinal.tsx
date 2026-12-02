import Link from 'next/link'
import Icon from '@/components/Icon'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import { CONTACT } from '@/config/contact'
import styles from './AccueilBandeauFinal.module.css'

// Bandeau final de l'accueil (refonte 2027, textes du lot 1, partie 1, bloc 8) :
// diagnostic, message et téléphone, puis la mention TVA. Les autres pages utilisent DiagnosticCTA.
// Le lien Calendly ouvre la fenêtre Calendly (components/SourceTracker.tsx), nouvel onglet en repli.
export default function AccueilBandeauFinal() {
  return (
    <section className={styles.bandeau} aria-labelledby="bandeau-final-titre">
      <div className={styles.inner}>
        <div>
          <h2 id="bandeau-final-titre" className={styles.titre}>On en parle ?</h2>
          <p className={styles.sous}>
            30 minutes pour savoir où vous en êtes et par quoi commencer. Réponse sous 48 h ouvrées.
          </p>
        </div>
        <div className={styles.actions}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sombre">
            Réserver mon diagnostic offert
            <span className={styles.srOnly}> (ouvre Calendly dans un nouvel onglet)</span>
          </a>
          <Link href="/contact#formulaire" className={styles.secondaire}>
            Écrire en deux lignes <Icon name="arrow" size={18} />
          </Link>
          <a href={CONTACT.telHref} className={styles.secondaire}>
            <Icon name="phone" size={18} /> {CONTACT.telAffiche}
          </a>
          <p className={styles.mention}>TVA non applicable, article 293 B du CGI.</p>
        </div>
      </div>
    </section>
  )
}

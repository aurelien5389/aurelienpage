import Link from 'next/link'
import Icon from '@/components/Icon'
import Illustration from '@/components/Illustration'
import { CONTACT } from '@/config/contact'
import styles from './DiagnosticCTA.module.css'

export const CALENDLY_URL = 'https://calendly.com/aurelienpage89/diagnostic-offert-30-min'

const BULLETS = [
  'Où vous en êtes sur Google et dans les IA',
  "Les deux ou trois actions qui comptent d'abord",
  'Si un audit ou la publicité vous serait utile, et à quel prix',
]

// Ligne de réassurance, identique partout sur le site (espaces insécables dans « 30 min » et « 48 h »)
export const REASSURANCE = '30 min · visio ou téléphone · offert · réponse sous 48 h ouvrées'

// Texte lu par les lecteurs d'écran sur chaque bouton qui ouvre Calendly
const CALENDRIER = ' (ouvre le calendrier de réservation)'

interface Props {
  /** section : bloc diagnostic complet (bas de page, accueil compris), avec le dessin « diagnostic offert »
   *  banner : encart clair compact (hubs, index)
   *  compact : une ligne de texte avec lien */
  variant?: 'section' | 'banner' | 'compact'
  /** Mention TVA sous les actions (accueil) */
  mentionTva?: boolean
}

export default function DiagnosticCTA({ variant = 'section', mentionTva = false }: Props) {
  if (variant === 'compact') {
    return (
      <p className={styles.diagCompact}>
        Pas encore sûr par où commencer ?{' '}
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="lien-fleche">
          Réserver mon diagnostic offert <Icon name="arrow" size={18} />
          <span className={styles.srOnly}>{CALENDRIER}</span>
        </a>
      </p>
    )
  }

  if (variant === 'banner') {
    return (
      <div className={styles.diagBandeau}>
        <div>
          <p className={styles.diagBandeauTitre}>Pas encore sûr par où commencer ?</p>
          <p className={styles.diagBandeauSous}>30 minutes suffisent pour y voir clair.</p>
        </div>
        <div className={styles.diagBandeauActions}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire">
            Réserver mon diagnostic offert
            <span className={styles.srOnly}>{CALENDRIER}</span>
          </a>
          <span className={styles.diagBandeauMention}>{REASSURANCE}</span>
        </div>
      </div>
    )
  }

  // Bloc unique du diagnostic : dessin à gauche (recadré sur ses deux tiers dessinés), texte et actions à droite
  return (
    <section className={styles.diagSection} aria-labelledby="diag-titre">
      <div className={styles.diagSectionInner}>
        <Illustration
          nom="diagnostic-offert"
          alt="Dessin : Aurélien Page, casque sur les oreilles, échange en visio avec une boulangère pendant un diagnostic de 30 minutes. Il prend des notes."
          sizes="(min-width: 900px) 540px, 100vw"
          className={styles.diagDessin}
        />
        <div className={styles.diagTexte}>
          <h2 id="diag-titre" className={styles.diagSectionTitre}>On en parle 30 minutes ?</h2>
          <p className={styles.diagSectionSous}>
            Un échange offert, en visio ou par téléphone, pour savoir par quoi commencer.
          </p>
          <ul className={styles.diagListe}>
            {BULLETS.map((b) => (
              <li key={b} className={styles.diagPoint}>
                <Icon name="check" size={20} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className={styles.diagSectionActions}>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-primaire ${styles.diagBouton}`}>
              Réserver mon diagnostic offert
              <span className={styles.srOnly}>{CALENDRIER}</span>
            </a>
            <span className={styles.diagMention}>{REASSURANCE}</span>
            <div className={styles.diagSecondaires}>
              <Link href="/contact#ecrire" className={styles.diagLien}>
                Écrire en deux lignes <Icon name="arrow" size={18} />
              </Link>
              <a href={CONTACT.telHref} className={styles.diagLien}>
                <Icon name="phone" size={18} /> {CONTACT.telAffiche}
              </a>
            </div>
            {mentionTva && <p className={styles.diagTva}>TVA non applicable, article 293 B du CGI.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

import Link from 'next/link'
import Icon from '@/components/Icon'
import styles from './DiagnosticCTA.module.css'

export const CALENDLY_URL = 'https://calendly.com/aurelienpage89/diagnostic-offert-30-min'

const BULLETS = [
  'Où vous en êtes sur Google et dans les IA',
  "Les deux ou trois actions qui comptent d'abord",
  'Si un audit ou la publicité vous serait utile, et à quel prix',
]

// Ligne de réassurance, identique partout sur le site
export const REASSURANCE = '30 min · visio ou téléphone · offert · réponse sous 48 h ouvrées'

interface Props {
  /** section : bandeau sombre complet (bas de page)
   *  banner : encart clair compact (hubs, index)
   *  compact : une ligne de texte avec lien */
  variant?: 'section' | 'banner' | 'compact'
}

export default function DiagnosticCTA({ variant = 'section' }: Props) {
  if (variant === 'compact') {
    return (
      <p className={styles.diagCompact}>
        Pas encore sûr par où commencer ?{' '}
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="lien-fleche">
          Réserver mon diagnostic offert <Icon name="arrow" size={18} />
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
          </a>
          <span className={styles.diagBandeauMention}>{REASSURANCE}</span>
        </div>
      </div>
    )
  }

  return (
    <section className={styles.diagSection} aria-labelledby="diag-titre">
      <div className={styles.diagSectionInner}>
        <div>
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
        </div>
        <div className={styles.diagSectionActions}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sombre">
            Réserver mon diagnostic offert
          </a>
          <span className={styles.diagMention}>{REASSURANCE}</span>
          <Link href="/contact#ecrire" className={styles.diagEcrire}>
            Écrire en deux lignes
          </Link>
        </div>
      </div>
    </section>
  )
}

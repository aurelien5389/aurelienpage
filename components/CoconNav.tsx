import Link from 'next/link'
import Icon from '@/components/Icon'
import { A_REDIRIGER_LOT_3, COCONS, getCocon } from '@/lib/cocons'
import { isNoindex } from '@/lib/indexation'
import { estRedirige } from '@/lib/redirections'
import styles from './CoconNav.module.css'

interface Props {
  /** Chemin de la page courante */
  path: string
}

// Maillage du cocon : guide de départ, pages sœurs, fiche liée.
// Sur une page mère : toutes les pages du dossier et les autres guides de la même famille.
export default function CoconNav({ path }: Props) {
  const cocon = getCocon(path)
  if (!cocon) return null
  const estMere = cocon.mere.href === path
  // Une page indexée ne lie jamais une page hors index : le maillage reste entre pages que Google garde.
  const horsIndex = isNoindex(path)
  // Jamais de lien vers une page redirigée (ou qui le sera au lot 3 et dont l'équivalent gardé est déjà lié)
  const visible = (href: string) => (horsIndex || !isNoindex(href)) && !estRedirige(href) && !A_REDIRIGER_LOT_3.has(href)
  const pages = cocon.pages.filter((p) => p.href !== path && visible(p.href))
  const montrerMere = !estMere && visible(cocon.mere.href)
  const autresMeres = estMere
    ? COCONS.filter((c) => c.famille === cocon.famille && c.id !== cocon.id && visible(c.mere.href)).map((c) => ({ href: c.mere.href, label: c.titre }))
    : []

  return (
    <nav aria-label={`Dossier ${cocon.titre}`} className={styles.cocon}>
      <div className={styles.coconInner}>
        <p className={styles.coconSurtitre}>Dossier {cocon.famille}</p>
        <p className={styles.coconTitre}>{cocon.titre}</p>

        {montrerMere && (
          <Link href={cocon.mere.href} className={styles.coconMere}>
            <span className={styles.coconMereEtiquette}>Guide de départ</span>
            <span className={styles.coconMereLabel}>{cocon.mere.label}</span>
            <Icon name="arrow" size={18} className={styles.coconFleche} />
          </Link>
        )}

        {pages.length > 0 && (
          <>
            <p className={styles.coconSousTitre}>{estMere ? 'Toutes les pages du dossier' : 'Dans le même dossier'}</p>
            <ul className={styles.coconListe}>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={styles.coconLien}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {autresMeres.length > 0 && (
          <>
            <p className={styles.coconSousTitre}>Autres dossiers {cocon.famille}</p>
            <ul className={styles.coconListe}>
              {autresMeres.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={styles.coconLien}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className={styles.coconFiche}>
          Prestation liée : <Link href={cocon.fiche.href} className={styles.coconFicheLien}>{cocon.fiche.label}</Link>
          {' · '}
          En local : <Link href={cocon.local.href.replace('rennes', 'laval')} className={styles.coconFicheLien}>{cocon.local.label.replace('Rennes', 'Laval')}</Link>
          {' · '}
          <Link href={cocon.local.href} className={styles.coconFicheLien}>{cocon.local.label}</Link>
          {' · '}
          <Link href="/consultant-seo-a-distance" className={styles.coconFicheLien}>Où je travaille</Link>
          {' · '}
          <Link href="/ressources" className={styles.coconFicheLien}>Toutes les ressources SEO et GEO</Link>
        </p>
      </div>
    </nav>
  )
}

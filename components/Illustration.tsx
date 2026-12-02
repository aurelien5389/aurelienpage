import styles from './Illustration.module.css'

// Illustrations dessinées de la refonte 2027 (refonte/illustrations/NOTES.md).
// Fichiers servis : public/illustrations/<nom>-<640|960|1280>.<avif|webp>, ratio 16:9, tiers droit vide.
// Avec `children` : sur grand écran, le texte se pose dans le tiers droit vide du dessin ; en dessous,
// le dessin passe au-dessus du texte. Sans `children` : le dessin seul, en pleine largeur.

export type NomIllustration =
  | 'accueil'
  | 'a-propos'
  | 'atelier-geo'
  | 'atelier-seo-geo'
  | 'atelier-seo-geo-ia'
  | 'diagnostic-offert'
  | 'releve-visibilite'
  | 'google-ads'
  | 'suivi-mensuel'

interface Props {
  nom: NomIllustration
  /** Texte alternatif : décrire la scène, sans présenter les personnages comme de vrais clients */
  alt: string
  /** Image du premier écran (élément LCP) : chargée en priorité, sans lazy */
  prioritaire?: boolean
  /** Largeur affichée, pour le choix de la taille par le navigateur */
  sizes?: string
  children?: React.ReactNode
  className?: string
}

const LARGEURS = [640, 960, 1280]

export default function Illustration({ nom, alt, prioritaire = false, sizes = '(min-width: 1100px) 1100px, 100vw', children, className }: Props) {
  const srcset = (ext: string) => LARGEURS.map((w) => `/illustrations/${nom}-${w}.${ext} ${w}w`).join(', ')
  const image = (
    <picture>
      <source type="image/avif" srcSet={srcset('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset('webp')} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/illustrations/${nom}-960.webp`}
        alt={alt}
        width={1280}
        height={720}
        className={styles.image}
        loading={prioritaire ? 'eager' : 'lazy'}
        decoding="async"
        {...(prioritaire ? { fetchPriority: 'high' as const } : {})}
      />
    </picture>
  )
  if (!children) return <div className={`${styles.seule} ${className || ''}`}>{image}</div>
  return (
    <div className={`${styles.scene} ${className || ''}`}>
      {image}
      <div className={styles.texte}>{children}</div>
    </div>
  )
}

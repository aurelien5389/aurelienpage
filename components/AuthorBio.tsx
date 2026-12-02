import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/Icon'
import styles from './AuthorBio.module.css'

// Parcours repris de PARCOURS (lib/fiche-commun.ts) : consultant SEO depuis 2020, journaliste web de 2012 à 2019
const BADGES = [
  'Consultant SEO depuis 2020',
  'SEO · GEO · Google Ads',
  'Formation SEO et GEO',
  'Rennes · Laval',
]

export default function AuthorBio() {
  return (
    <aside aria-label="À propos de l'auteur" className={styles.bioAside}>
      <div className={styles.bioCarte}>
        <Image
          src="/aurelien-illustre.jpg"
          alt="Portrait dessiné d'Aurélien Page"
          width={80}
          height={80}
          className={styles.bioPortrait}
        />

        <div className={styles.bioCorps}>
          <div className={styles.bioNomRangee}>
            <span className={styles.bioNom}>Aurélien PAGE</span>
            <span className={styles.bioBadgeAuteur}>Auteur</span>
          </div>

          <p className={styles.bioRole}>
            Consultant SEO et Google Ads · Formation SEO et GEO · Rennes et Laval
          </p>

          <p className={styles.bioTexte}>
            Je travaille le SEO depuis 2020. Avant cela, j&apos;ai été journaliste web et rédacteur de 2012 à
            2019 : écrire des contenus que l&apos;on lit et que l&apos;on reprend, c&apos;est mon premier métier. Je
            mesure la visibilité des sites dans les IA (ChatGPT, Perplexity, Gemini, Claude, AI Overviews) avec
            Balise, un outil que j&apos;ai construit.
          </p>
          <p className={styles.bioTexte}>
            Conseil et formation à Claude :{' '}
            <a href="https://www.audiaa.fr" className={styles.bioLien}>Audiaa</a>.
          </p>

          <div className={styles.bioBadges}>
            {BADGES.map((badge) => (
              <span key={badge} className={styles.bioBadge}>
                {badge}
              </span>
            ))}
          </div>

          <div className={styles.bioLiens}>
            <Link href="/a-propos" className={styles.bioLienSite}>
              À propos
            </Link>
            <a
              href="https://www.linkedin.com/in/aurelienpage"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.bioLien}
            >
              LinkedIn <Icon name="external" size={16} />
            </a>
            <Link href="/contact" className={styles.bioLien}>
              Me contacter <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  )
}

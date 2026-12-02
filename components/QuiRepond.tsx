import Image from 'next/image'
import Link from 'next/link'
import styles from './QuiRepond.module.css'

// Encadré « Qui répond » : texte commun (refonte, textes lot 1, partie 8.6),
// lien vers la page À propos. Aucune certification ni référence client.

export default function QuiRepond() {
  return (
    <aside aria-label="Qui répond" className={styles.auteur}>
      <Image src="/aurelien-illustre.jpg" alt="Portrait dessiné d'Aurélien Page" width={64} height={64} className={styles.photo} />
      <div>
        <p className={styles.titre}>Qui répond ?</p>
        <p className={styles.texte}>
          <strong>Aurélien Page</strong>, consultant SEO depuis 2020, ancien journaliste web, basé entre Rennes et
          Laval. Je fais le travail moi-même et je source chaque recommandation. Je ne promets ni position ni
          nombre de citations.{' '}
          <Link href="/a-propos" className={styles.lien}>Parcours et méthode</Link>
        </p>
      </div>
    </aside>
  )
}

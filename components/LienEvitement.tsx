import styles from './LienEvitement.module.css'

// Lien « Aller au contenu » : premier élément de la page, visible seulement au focus clavier.
// Cible : <main id="contenu"> des gabarits.
export default function LienEvitement() {
  return (
    <a href="#contenu" className={styles.lien}>
      Aller au contenu
    </a>
  )
}

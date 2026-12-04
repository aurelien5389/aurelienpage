import { PREUVES, aDesPreuves, type Preuves } from '@/config/preuves'
import styles from './IlsEnParlent.module.css'

// Bloc « Ils en parlent » : alimenté par config/preuves.ts. Ne s'affiche pas tant que le fichier est vide.
// Aucune donnée de ce bloc n'est balisée en JSON-LD.
export default function IlsEnParlent({ preuves = PREUVES }: { preuves?: Preuves }) {
  if (!aDesPreuves(preuves)) return null
  const note = preuves.noteGoogle !== null && preuves.nombreAvis !== null
  const noteTexte = note ? `${String(preuves.noteGoogle).replace('.', ',')} / 5 sur Google, ${preuves.nombreAvis} avis` : ''
  return (
    <section aria-labelledby="ils-en-parlent" className={styles.bloc}>
      <h2 id="ils-en-parlent" className={styles.titre}>Ils en parlent</h2>
      {note && (
        <p className={styles.note}>
          {preuves.lienFiche ? (
            <a href={preuves.lienFiche} target="_blank" rel="noopener noreferrer">{noteTexte}</a>
          ) : (
            noteTexte
          )}
        </p>
      )}
      {preuves.citations.slice(0, 2).map((c) => (
        <figure key={c.texte} className={styles.citation}>
          <blockquote>{c.texte}</blockquote>
          <figcaption>{c.auteur}</figcaption>
        </figure>
      ))}
      {preuves.client.trim() !== '' && <p className={styles.client}>Client accompagné : {preuves.client}</p>}
    </section>
  )
}

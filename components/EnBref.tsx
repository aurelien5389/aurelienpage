import styles from './EnBref.module.css'

// Bloc « En bref » des pages villes : tableau HTML simple, rendu côté serveur, lisible sans JavaScript.
// Valeurs vérifiées le 04/12/2026 dans le contenu du site :
// - audit 790 € et suivi dès 390 € par mois : cartes de prix et FAQ des pages villes ;
// - relevé 190 €, 5 jours ouvrés : tableau des prix de /consultant-seo-rennes et encarts « relevé » ;
// - premier échange de 30 minutes offert, réponse sous 48 h ouvrées : ligne de réassurance du gabarit.

const NBSP = ' '

export interface EnBrefProps {
  /** Nom de la ville de la page (« Laval ») */
  ville?: string
  /** Ligne « Zone » complète, si elle diffère du modèle (page Bretagne) */
  zone?: string
}

export default function EnBref({ ville, zone }: EnBrefProps) {
  const lignes: [string, string][] = [
    ['Audit SEO et GEO', `790${NBSP}€`],
    ['Suivi mensuel', `dès 390${NBSP}€ par mois`],
    ['Relevé de visibilité', `190${NBSP}€, livré sous 5${NBSP}jours ouvrés`],
    ['Premier échange', `30${NBSP}minutes, offert`],
    ['Réponse', `sous 48${NBSP}h ouvrées`],
    ['Zone', zone ?? `${ville} et ses environs, déplacement sans frais en Mayenne et en Ille-et-Vilaine`],
  ]
  return (
    <table className={styles.enBref}>
      <caption className={styles.titre}>En bref</caption>
      <tbody>
        {lignes.map(([cle, valeur]) => (
          <tr key={cle}>
            <th scope="row">{cle}</th>
            <td>{valeur}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

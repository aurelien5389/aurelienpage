// Données du bloc « Ils en parlent » (components/IlsEnParlent.tsx), affiché sur les pages villes
// sous « Qui répond ? ». Un seul fichier à remplir. Tant que tout est vide, le bloc ne s'affiche pas.
// Ne rien inventer : chaque élément doit être réel et publiable (accord écrit pour les citations).
// Ces données ne sont jamais reprises dans le JSON-LD (aucune note ni aucun avis balisé).

export interface Citation {
  texte: string
  /** Prénom, nom, fonction ou entreprise, tels que la personne a accepté de les publier */
  auteur: string
}

export interface Preuves {
  /** Note de la fiche Google Business Profile, par exemple 4.9 */
  noteGoogle: number | null
  /** Nombre d'avis Google correspondant à la note */
  nombreAvis: number | null
  /** Lien vers la fiche Google (facultatif) */
  lienFiche: string
  /** Deux citations au plus */
  citations: Citation[]
  /** Un nom de client, avec son accord */
  client: string
}

export const PREUVES: Preuves = {
  noteGoogle: null,
  nombreAvis: null,
  lienFiche: '',
  citations: [],
  client: '',
}

export function aDesPreuves(p: Preuves = PREUVES): boolean {
  return (p.noteGoogle !== null && p.nombreAvis !== null) || p.citations.length > 0 || p.client.trim() !== ''
}

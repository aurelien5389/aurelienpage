'use client'

import { useEffect, useState } from 'react'

// Titre de /merci : sans prénom au rendu serveur (lisible sans JavaScript), puis avec le prénom
// lu dans sessionStorage (déposé par components/Contact.tsx), effacé aussitôt lu.
const CLE = 'ap_merci_prenom'

// Lettres, espaces, tirets et apostrophes seulement, 30 caractères au plus
function nettoyer(brut: string | null): string {
  const propre = (brut || '').replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, '').replace(/\s+/g, ' ').trim()
  return propre.length >= 1 && propre.length <= 30 ? propre : ''
}

export default function TitreMerci() {
  const [prenom, setPrenom] = useState('')

  useEffect(() => {
    try {
      setPrenom(nettoyer(sessionStorage.getItem(CLE)))
      sessionStorage.removeItem(CLE)
    } catch {
      // stockage indisponible : titre sans prénom
    }
  }, [])

  return <>{prenom ? `Merci ${prenom}, votre demande est bien arrivée.` : 'Merci, votre demande est bien arrivée.'}</>
}

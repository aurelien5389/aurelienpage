'use client'

import { useEffect } from 'react'

/** Place le focus sur le titre de la page à l'arrivée (annonce aux lecteurs d'écran). */
export default function FocusTitre({ id }: { id: string }) {
  useEffect(() => {
    document.getElementById(id)?.focus()
  }, [id])
  return null
}

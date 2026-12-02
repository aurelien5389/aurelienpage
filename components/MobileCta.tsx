'use client'

import { useEffect, useState } from 'react'
import Icon from '@/components/Icon'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import Link from 'next/link'
import styles from './MobileCta.module.css'

// Barre d'action fixée en bas de l'écran sous 1 024 px : Écrire (secondaire) · Réserver le diagnostic (principal).
// Téléphone en lien ailleurs (en-tête, menu, coordonnées) : arbitrage C5 du plan de refonte.
// Masquée tant que l'appel à l'action principal de la page (data-cta-principal) est visible,
// ou sur les 400 premiers pixels s'il n'y en a pas. Masquée en CSS sur ordinateur.
export default function MobileCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const principal = document.querySelector('[data-cta-principal]')
    if (principal && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(([e]) => {
        setVisible(!e.isIntersecting && e.boundingClientRect.top < 0)
      })
      obs.observe(principal)
      return () => obs.disconnect()
    }
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`${styles.fixe} ${visible ? styles.visible : ''}`} aria-hidden={visible ? undefined : true}>
      <Link href="/contact#ecrire" className={`btn btn-secondaire ${styles.appeler}`} tabIndex={visible ? 0 : -1}>
        <Icon name="mail" size={20} />
        Écrire
      </Link>
      <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-primaire ${styles.reserver}`} tabIndex={visible ? 0 : -1}>
        <Icon name="calendar" size={20} />
        Réserver 30 min offertes
      </a>
    </div>
  )
}

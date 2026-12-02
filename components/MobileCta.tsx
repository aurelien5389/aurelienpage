'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Icon from '@/components/Icon'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import Link from 'next/link'
import styles from './MobileCta.module.css'

// Barre d'action fixée en bas de l'écran sous 1 024 px : Écrire (secondaire) · Réserver le diagnostic (principal).
// Téléphone en lien ailleurs (en-tête, menu, coordonnées) : arbitrage C5 du plan de refonte.
// Masquée tant que l'appel à l'action principal de la page (data-cta-principal) n'est pas dépassé,
// et tant qu'un autre bouton jaune est à l'écran (un seul jaune visible à la fois). Absente de /contact et /merci (les deux actions y sont déjà).
// Masquée en CSS à partir de 1 024 px. Son état est publié sur <html data-barre-mobile> pour la bulle du chatbot.
const SANS_BARRE = ['/contact', '/merci']

export default function MobileCta() {
  const pathname = usePathname()
  const absente = SANS_BARRE.some((p) => pathname === p || pathname.startsWith(p + '/'))
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(false)
    if (absente) return
    // Règle « un seul bouton jaune à l'écran » : la barre se cache dès qu'un autre bouton jaune de la page
    // est visible (bouton principal du haut de page, bandeau du milieu, bloc diagnostic final…).
    // Sans bouton principal marqué, elle n'apparaît qu'après 400 px de défilement.
    const principal = document.querySelector('[data-cta-principal]')
    const jaunes = Array.from(document.querySelectorAll('.btn-primaire, [data-cta-principal]')).filter((el) => !el.closest('[data-barre-mobile-racine]'))
    let jauneVisible = false
    let principalDepasse = !principal
    const maj = () => setVisible(principalDepasse && !jauneVisible && (principal ? true : window.scrollY > 400))
    const onScroll = () => {
      if (principal) principalDepasse = principal.getBoundingClientRect().bottom < 0
      maj()
    }
    let obs: IntersectionObserver | null = null
    if ('IntersectionObserver' in window && jaunes.length) {
      const visibles = new Set<Element>()
      obs = new IntersectionObserver((entrees) => {
        entrees.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)))
        jauneVisible = visibles.size > 0
        onScroll()
      })
      jaunes.forEach((j) => obs!.observe(j))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      obs?.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [absente, pathname])

  // Signal pour public/chatbot.js : la bulle remonte au-dessus de la barre quand celle-ci est visible
  useEffect(() => {
    const html = document.documentElement
    if (visible && !absente) html.setAttribute('data-barre-mobile', 'visible')
    else html.removeAttribute('data-barre-mobile')
    return () => html.removeAttribute('data-barre-mobile')
  }, [visible, absente])

  if (absente) return null

  return (
    <div data-barre-mobile-racine className={`${styles.fixe} ${visible ? styles.visible : ''}`} aria-hidden={visible ? undefined : true}>
      <Link href="/contact#ecrire" className={`btn btn-secondaire ${styles.appeler}`} tabIndex={visible ? 0 : -1}>
        <Icon name="mail" size={20} />
        Écrire
      </Link>
      <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-primaire ${styles.reserver}`} tabIndex={visible ? 0 : -1}>
        <span className={styles.icone}><Icon name="calendar" size={20} /></span>
        <span>Réserver 30 min<span className={styles.long}> offertes</span></span>
        <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
      </a>
    </div>
  )
}

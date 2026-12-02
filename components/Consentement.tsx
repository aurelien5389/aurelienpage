'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { GA_ID, EVT_OUVRIR, enregistrerChoix, lireChoix, type Choix } from '@/lib/consentement'
import styles from './Consentement.module.css'

declare global {
  interface Window {
    dataLayer?: unknown[]
    [cle: `ga-disable-${string}`]: boolean | undefined
  }
}

let gaCharge = false

/** Charge GA4. Appelé uniquement après un consentement explicite. */
function chargerGa() {
  window[`ga-disable-${GA_ID}`] = false
  if (gaCharge) return
  gaCharge = true
  window.dataLayer = window.dataLayer || []
  // Même file d'attente que SourceTracker.suivre : les événements déjà en file partent au chargement
  // eslint-disable-next-line prefer-rest-params
  const gtag = function () { window.dataLayer!.push(arguments) } as unknown as (...a: unknown[]) => void
  gtag('js', new Date())
  gtag('config', GA_ID)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

/** Après un retrait du consentement : coupe l'envoi et efface les cookies _ga du domaine. */
function couperGa() {
  window[`ga-disable-${GA_ID}`] = true
  const domaines = ['', `; domain=${location.hostname}`, `; domain=.${location.hostname.replace(/^www\./, '')}`]
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga')).forEach((nom) => {
    domaines.forEach((d) => { document.cookie = `${nom}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}` })
  })
}

export default function Consentement() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const choix = lireChoix()
    if (choix === 'accepte') chargerGa()
    else if (choix === null) setVisible(true)

    const ouvrir = () => setVisible(true)
    window.addEventListener(EVT_OUVRIR, ouvrir)
    return () => window.removeEventListener(EVT_OUVRIR, ouvrir)
  }, [])

  const choisir = (choix: Choix) => {
    enregistrerChoix(choix)
    if (choix === 'accepte') chargerGa()
    else couperGa()
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className={styles.bandeau} role="dialog" aria-modal="false" aria-labelledby="consentement-titre" aria-describedby="consentement-texte">
      <p id="consentement-titre" className={styles.titre}>Mesure d&apos;audience</p>
      <p id="consentement-texte" className={styles.texte}>
        J&apos;aimerais mesurer la fréquentation du site avec Google Analytics, qui dépose des cookies. Rien n&apos;est
        chargé sans votre accord. Votre choix est gardé 6 mois et modifiable à tout moment en bas de page.{' '}
        <Link href="/mentions-legales#cookies" className={styles.lien}>En savoir plus</Link>
      </p>
      <div className={styles.actions}>
        <button type="button" className={`btn btn-secondaire ${styles.bouton}`} onClick={() => choisir('refuse')}>
          Refuser
        </button>
        <button type="button" className={`btn btn-secondaire ${styles.bouton}`} onClick={() => choisir('accepte')}>
          Accepter
        </button>
      </div>
    </div>
  )
}

/** Lien du pied de page qui rouvre le bandeau. */
export function GererCookies({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(EVT_OUVRIR))}>
      Gérer les cookies
    </button>
  )
}

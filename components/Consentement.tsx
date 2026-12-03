'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { GA_ID, EVT_OUVRIR, EVT_ACCEPTE, EVT_REFUSE, enregistrerChoix, lireChoix, type Choix } from '@/lib/consentement'
import styles from './Consentement.module.css'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [cle: `ga-disable-${string}`]: boolean | undefined
  }
}

let gaCharge = false

/** Charge GA4. Appelé uniquement après un consentement explicite.
 *  Consent Mode v2 : mesure et conversions Google Ads autorisées, personnalisation publicitaire refusée. */
function chargerGa() {
  window[`ga-disable-${GA_ID}`] = false
  window.gtag?.('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'denied',
  })
  if (gaCharge) return
  gaCharge = true
  // La file gtag (js, config) est déjà en place dans le <head> du layout : il ne reste qu'à charger gtag.js
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

/** Après un retrait du consentement : coupe l'envoi et efface les cookies _ga du domaine. */
function couperGa() {
  window[`ga-disable-${GA_ID}`] = true
  window.gtag?.('consent', 'update', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  const domaines = ['', `; domain=${location.hostname}`, `; domain=.${location.hostname.replace(/^www\./, '')}`]
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga') || n.startsWith('_gcl')).forEach((nom) => {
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
    window.dispatchEvent(new Event(choix === 'accepte' ? EVT_ACCEPTE : EVT_REFUSE))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className={styles.bandeau} role="dialog" aria-modal="false" aria-labelledby="consentement-titre" aria-describedby="consentement-texte">
      <p id="consentement-titre" className={styles.titre}>Mesure d&apos;audience</p>
      <p id="consentement-texte" className={styles.texte}>
        J&apos;aimerais mesurer la fréquentation du site avec Google Analytics, et savoir si mes annonces
        Google Ads amènent des demandes. Ces outils déposent des cookies. Aucune publicité personnalisée.
        Rien n&apos;est chargé sans votre accord. Vous pourrez changer d&apos;avis en bas de page.{' '}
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

'use client'

import { useEffect } from 'react'
import { EVT_ACCEPTE, EVT_REFUSE, lireChoix } from '@/lib/consentement'

// Source des visites, mesure des demandes et prise de rendez-vous.
// 1. Source de la visite (référent, utm_source, gclid, page d'entrée) : relevée en mémoire au premier
//    chargement, écrite dans le navigateur (sessionStorage) SEULEMENT après « Accepter » (article 82).
//    Sans accord, elle n'est ni écrite ni transmise : la demande arrive sans source (plan, arbitrage C8).
// 2. Si la source est une IA (ChatGPT, Perplexity, Gemini, Claude, Copilot) : événement « source_ia ».
//    Les événements partent dans la file gtag ; ils ne sont envoyés que si GA4 est chargé (après accord).
// 3. Liens Calendly : UTM ajoutés, puis ouverture de la fenêtre Calendly sur la page. Le script Calendly
//    n'est chargé qu'à ce clic. Rendez-vous confirmé : « generate_lead » (methode=calendly).
//    Sans JavaScript, le lien ouvre Calendly normalement ; si le script ne charge pas en 4 s, Calendly
//    s'ouvre dans le même onglet (une ouverture d'onglet hors du clic serait bloquée par le navigateur).
// 4. Demandes comptées : « clic_telephone », « clic_email », « clic_calendly » (ici),
//    « generate_lead » et « formulaire_contact » (Contact.tsx), « ressources_email » (RessourcesEmail.tsx).

export const CLE_REFERENT = 'ap_referrer'
export const CLE_UTM = 'ap_utm_source'
export const CLE_PAGE = 'ap_landing'
export const CLE_GCLID = 'ap_gclid'

type Source = { referrer: string; utmSource: string; landing: string; gclid: string }

const HOTES_IA = ['chatgpt.com', 'chat.openai.com', 'perplexity.ai', 'gemini.google.com', 'claude.ai', 'copilot.microsoft.com']
const CALENDLY_JS = 'https://assets.calendly.com/assets/external/widget.js'
const CALENDLY_CSS = 'https://assets.calendly.com/assets/external/widget.css'

// Source relevée au premier chargement de la page (mémoire seulement, rien d'écrit sur le terminal)
let memoire: Source | null = null

function ecrire(src: Source) {
  try {
    sessionStorage.setItem(CLE_REFERENT, src.referrer)
    sessionStorage.setItem(CLE_UTM, src.utmSource)
    sessionStorage.setItem(CLE_PAGE, src.landing)
    if (src.gclid) sessionStorage.setItem(CLE_GCLID, src.gclid)
  } catch {
    // Stockage indisponible : la source reste en mémoire
  }
}

function effacer() {
  try {
    ;[CLE_REFERENT, CLE_UTM, CLE_PAGE, CLE_GCLID].forEach((k) => sessionStorage.removeItem(k))
  } catch {
    // rien à faire
  }
}

export function lireSource(): Source {
  try {
    const page = sessionStorage.getItem(CLE_PAGE)
    if (page !== null) {
      return {
        referrer: sessionStorage.getItem(CLE_REFERENT) || '',
        utmSource: sessionStorage.getItem(CLE_UTM) || '',
        landing: page,
        gclid: sessionStorage.getItem(CLE_GCLID) || '',
      }
    }
  } catch {
    // stockage indisponible
  }
  // Source jamais transmise sans accord (C8) : rien n'est lu en mémoire
  return { referrer: '', utmSource: '', landing: '', gclid: '' }
}

/** Hôte de l'IA d'origine (ex. « chatgpt.com »), ou chaîne vide */
export function sourceIa(referrer: string, utmSource: string): string {
  const r = referrer.toLowerCase()
  const u = utmSource.toLowerCase()
  return HOTES_IA.find((h) => r.includes(h) || u.includes(h)) || ''
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    Calendly?: { initPopupWidget: (o: { url: string }) => void }
  }
}

// Même file d'attente que la file gtag du layout : l'événement part quand gtag.js est chargé (après accord).
const gtag = function () {
  window.dataLayer = window.dataLayer || []
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
} as unknown as (...args: unknown[]) => void

/**
 * Envoie un événement de demande à Google Analytics (formulaire envoyé, clic téléphone, rendez-vous…).
 * Aucune donnée personnelle : seulement la page et la source de la visite.
 */
export function suivre(evenement: string, params: Record<string, string> = {}) {
  try {
    const src = lireSource()
    gtag('event', evenement, {
      page_path: window.location.pathname,
      page_entree: src.landing || window.location.pathname,
      ...params,
    })
  } catch {
    // La mesure ne doit jamais bloquer l'action du visiteur
  }
}

let calendlyPromesse: Promise<void> | null = null
function chargerCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve()
  if (calendlyPromesse) return calendlyPromesse
  const promesse = new Promise<void>((ok, ko) => {
    const css = document.createElement('link')
    css.rel = 'stylesheet'
    css.href = CALENDLY_CSS
    document.head.appendChild(css)
    const s = document.createElement('script')
    s.src = CALENDLY_JS
    s.async = true
    s.onload = () => (window.Calendly ? ok() : ko(new Error('Calendly absent')))
    s.onerror = () => ko(new Error('Calendly non chargé'))
    document.head.appendChild(s)
  })
  // En cas d'échec, on autorise une nouvelle tentative au clic suivant
  promesse.catch(() => {
    calendlyPromesse = null
  })
  calendlyPromesse = promesse
  return promesse
}

export default function SourceTracker() {
  useEffect(() => {
    let premiere = false
    if (!memoire) {
      const params = new URLSearchParams(window.location.search)
      memoire = {
        referrer: document.referrer || '',
        utmSource: params.get('utm_source') || '',
        landing: window.location.pathname,
        gclid: params.get('gclid') || '',
      }
      premiere = true
    }
    let dejaStocke = false
    try {
      dejaStocke = sessionStorage.getItem(CLE_PAGE) !== null
    } catch {
      // stockage indisponible
    }
    // Nouvelle arrivée par une annonce ou un lien marqué dans le même onglet : la source est mise à jour
    const params = new URLSearchParams(window.location.search)
    const nouvelleSource = params.has('gclid') || params.has('utm_source')
    if (nouvelleSource && !premiere) {
      memoire = { referrer: document.referrer || '', utmSource: params.get('utm_source') || '', landing: window.location.pathname, gclid: params.get('gclid') || '' }
    }
    if ((!dejaStocke || nouvelleSource) && lireChoix() === 'accepte') ecrire(memoire!)

    const onAccepte = () => {
      try {
        if (sessionStorage.getItem(CLE_PAGE) === null && memoire) ecrire(memoire)
      } catch {
        // stockage indisponible
      }
    }
    window.addEventListener(EVT_ACCEPTE, onAccepte)
    window.addEventListener(EVT_REFUSE, effacer)

    // Détection d'une visite venue d'une IA : en mémoire ; l'événement ne part que si GA4 est chargé (après accord)
    const ia = sourceIa(memoire!.referrer, memoire!.utmSource)
    if (ia && premiere && !dejaStocke) {
      gtag('event', 'source_ia', { ia_source: ia, page_location: window.location.href })
    }

    // Rendez-vous confirmé dans la fenêtre Calendly
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://calendly.com') return
      const ev = (e.data && (e.data as { event?: string }).event) || ''
      if (ev === 'calendly.event_scheduled') suivre('generate_lead', { methode: 'calendly' })
    }
    window.addEventListener('message', onMessage)

    const onClick = (ev: MouseEvent) => {
      const lien = (ev.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!lien) return
      const href = lien.getAttribute('href') || ''
      if (href.startsWith('tel:')) return suivre('clic_telephone')
      if (href.startsWith('mailto:')) return suivre('clic_email')
      if (!href.startsWith('https://calendly.com/')) return
      suivre('clic_calendly')
      let url = lien.href
      try {
        const u = new URL(lien.href)
        if (!u.searchParams.has('utm_source')) {
          const src = lireSource()
          const origine = sourceIa(src.referrer, src.utmSource) || src.utmSource || (src.referrer ? new URL(src.referrer).hostname : 'direct')
          u.searchParams.set('utm_source', origine)
          u.searchParams.set('utm_medium', 'site')
          u.searchParams.set('utm_campaign', 'diagnostic-offert')
          u.searchParams.set('utm_content', window.location.pathname)
        }
        url = u.toString()
        lien.href = url
      } catch {
        // URL invalide : lien laissé tel quel
      }
      // Clic avec une touche de modification (nouvel onglet volontaire) : comportement normal du lien
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button !== 0) return
      ev.preventDefault()
      lien.setAttribute('aria-busy', 'true')
      let fini = false
      const repli = window.setTimeout(() => {
        if (fini) return
        fini = true
        window.location.href = url
      }, 4000)
      chargerCalendly()
        .then(() => {
          if (fini) return
          fini = true
          window.clearTimeout(repli)
          window.Calendly?.initPopupWidget({ url })
        })
        .catch(() => {
          if (fini) return
          fini = true
          window.clearTimeout(repli)
          window.location.href = url
        })
        .finally(() => lien.removeAttribute('aria-busy'))
    }
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('message', onMessage)
      window.removeEventListener(EVT_ACCEPTE, onAccepte)
      window.removeEventListener(EVT_REFUSE, effacer)
    }
  }, [])

  return null
}

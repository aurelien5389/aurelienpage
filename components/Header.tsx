'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from '@/components/Icon'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import { CONTACT } from '@/config/contact'
import styles from './Header.module.css'

// Menu de la refonte 2027 (refonte/06-plan-de-refonte.md, arbitrage C2).
// « Consultant SEO » reste actif sur les pages d'offre SEO et les pages de lieu ; Ressources sur le blog et les réponses.
// Bouton « Diagnostic offert » en style secondaire : le jaune reste au bouton principal de la page (un seul par écran).
const NAV_LINKS: { label: string; href: string; aussi?: string[]; prefixes?: string[] }[] = [
  {
    label: 'Consultant SEO',
    href: '/prestations/consultant-seo-geo',
    aussi: ['/accompagnement-seo', '/formation-seo', '/prestations', '/prestations/audit-geo', '/redaction-web', '/consultant-seo-freelance', '/pourquoi-consultant-seo'],
    prefixes: ['/consultant-seo-', '/consultant-geo-'],
  },
  { label: 'Consultant Google Ads', href: '/consultant-google-ads' },
  { label: 'Tarifs', href: '/cout-prestation-seo' },
  { label: 'Ressources', href: '/ressources', aussi: ['/reponses', '/blog'] },
  { label: 'À propos', href: '/a-propos' },
]

// Note sous le téléphone du menu, affichée jusqu'au 31/12/2026 (plan de refonte, arbitrage C5)
const RAPPEL_JUSQU_AU = new Date('2027-01-01T00:00:00+01:00').getTime()
const CALENDRIER = ' (ouvre le calendrier de réservation)'
const FOCUSABLES = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const enteteRef = useRef<HTMLElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  // Focus rendu au bouton du menu quand le menu se ferme par ce bouton ou par Échap
  const rendreFocus = useRef(false)
  const noteRappel = Date.now() < RAPPEL_JUSQU_AU

  const fermer = useCallback((focusBouton: boolean) => {
    rendreFocus.current = focusBouton
    setMenuOpen(false)
  }, [])
  const closeMenu = useCallback(() => fermer(false), [fermer])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) fermer(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [fermer])

  // Menu ouvert : focus sur le premier élément, tabulation qui boucle (bouton du menu compris),
  // Échap ferme, reste de la page inerte et sans défilement.
  useEffect(() => {
    if (!menuOpen) {
      if (rendreFocus.current) burgerRef.current?.focus()
      rendreFocus.current = false
      return
    }
    const menu = menuRef.current
    const entete = enteteRef.current
    if (!menu || !entete) return

    menu.querySelector<HTMLElement>(FOCUSABLES)?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        fermer(true)
        return
      }
      if (e.key !== 'Tab') return
      const liste = [burgerRef.current, ...Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLES))].filter(
        (el): el is HTMLElement => !!el
      )
      const premier = liste[0]
      const dernier = liste[liste.length - 1]
      const actif = document.activeElement as HTMLElement | null
      const dedans = !!actif && liste.includes(actif)
      if (e.shiftKey && (actif === premier || !dedans)) {
        e.preventDefault()
        dernier.focus()
      } else if (!e.shiftKey && (actif === dernier || !dedans)) {
        e.preventDefault()
        premier.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    // Attribut inert sur tout le reste : frères de l'en-tête et du menu, puis frères de chaque ancêtre
    // jusqu'à <body> ; dans la barre d'en-tête, tout sauf le bouton du menu.
    const inertes: HTMLElement[] = []
    const rendreInerte = (el: Element) => {
      if (el instanceof HTMLElement && !el.hasAttribute('inert') && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE') {
        el.setAttribute('inert', '')
        inertes.push(el)
      }
    }
    let noeud: HTMLElement | null = menu
    while (noeud && noeud !== document.body && noeud.parentElement) {
      const courant: HTMLElement = noeud
      Array.from(courant.parentElement!.children).forEach((el) => {
        if (el !== courant && el !== entete && !el.contains(courant)) rendreInerte(el)
      })
      noeud = courant.parentElement
    }
    const barre = entete.querySelector('[data-entete-barre]')
    if (barre) Array.from(barre.children).forEach((el) => { if (el !== burgerRef.current) rendreInerte(el) })
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      inertes.forEach((el) => el.removeAttribute('inert'))
      document.body.style.overflow = ''
    }
  }, [menuOpen, fermer])

  const correspond = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href + '/'))
  const isActive = (link: { href: string; aussi?: string[]; prefixes?: string[] }) =>
    correspond(link.href) || (link.aussi || []).some(correspond) || (link.prefixes || []).some((p) => pathname.startsWith(p))

  return (
    <>
      <header ref={enteteRef} className={styles.entete}>
        <div className={styles.enteteInner} data-entete-barre>
          <Link href="/" onClick={closeMenu} className={styles.logo}>
            <span className={styles.logoCarre} aria-hidden="true">AP</span>
            <span className={styles.logoNom}>Aurélien Page</span>
          </Link>

          <nav className={styles.navDesktop} aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLien} ${isActive(link) ? styles.navLienActif : ''}`}
                aria-current={correspond(link.href) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            {/* Icône seule de 1 024 à 1 359 px, numéro en clair à partir de 1 360 px */}
            <a href={CONTACT.telHref} className={styles.navTel} aria-label={`Appeler le ${CONTACT.telAffiche}`}>
              <Icon name="phone" size={18} />
              <span className={styles.navTelNumero} aria-hidden="true">{CONTACT.telAffiche}</span>
            </a>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-secondaire ${styles.navContact}`}>
              Diagnostic offert
              <span className={styles.srOnly}>{CALENDRIER}</span>
            </a>
          </nav>

          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-secondaire ${styles.ctaTablette}`}>
            Diagnostic offert
            <span className={styles.srOnly}>{CALENDRIER}</span>
          </a>

          <a href={CONTACT.telHref} className={styles.telMobile} aria-label={`Appeler le ${CONTACT.telAffiche}`}>
            <Icon name="phone" size={20} />
          </a>

          <button
            ref={burgerRef}
            type="button"
            onClick={() => (menuOpen ? fermer(true) : setMenuOpen(true))}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={styles.burger}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div id="mobile-menu" ref={menuRef} className={styles.menuMobile} role="dialog" aria-modal="true" aria-label="Menu">
          <nav className={styles.menuMobileNav} aria-label="Navigation mobile">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className={`btn btn-primaire ${styles.menuContact}`}>
              Réserver mon diagnostic offert
              <span className={styles.srOnly}>{CALENDRIER}</span>
            </a>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenu} className={styles.menuLien}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={closeMenu} className={styles.menuLien}>
              Contact
            </Link>
            <div className={styles.menuTel}>
              <a href={CONTACT.telHref} className={styles.menuTelLien}>
                <Icon name="phone" size={20} /> {CONTACT.telAffiche}
              </a>
              {noteRappel && <p className={styles.menuTelNote}>Je rappelle sous 24 h si je suis en rendez-vous.</p>}
            </div>
          </nav>
        </div>
      )}
    </>
  )
}

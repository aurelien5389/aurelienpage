'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { useAntiRobot } from './useAntiRobot'
import { lireSource, suivre } from '@/components/SourceTracker'
import styles from './Contact.module.css'
import local from './DemandeExpress.module.css'

// Formulaire court du premier écran des pages d'annonce (site clé en main, décembre 2026).
// Quatre champs, besoin fixé par la page. Envoi vers /api/contact, comme le formulaire complet :
// même e-mail de notification, même conversion « generate_lead », même page /merci.
// La source « Google » est fixée : la page n'est atteinte que par les annonces (noindex, hors sitemap).

type Champ = 'name' | 'metier' | 'telephone' | 'email'
type Valeurs = Record<Champ, string>
type Erreurs = Partial<Record<Champ, string>>

const VIDE: Valeurs = { name: '', metier: '', telephone: '', email: '' }
const ORDRE: Champ[] = ['name', 'metier', 'telephone', 'email']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TEL_CARACTERES = /^[0-9+().\s-]+$/

function valider(v: Valeurs): Erreurs {
  const e: Erreurs = {}
  const nom = v.name.trim()
  if (nom.length < 2 || nom.length > 100) e.name = 'Indiquez votre prénom et votre nom.'
  const metier = v.metier.trim()
  if (metier.length < 2 || metier.length > 200) e.metier = 'Indiquez votre métier et votre ville. Exemple : plombier à Vitré'
  const tel = v.telephone.trim()
  const chiffres = tel.replace(/\D/g, '').length
  if (!tel || !TEL_CARACTERES.test(tel) || chiffres < 9 || chiffres > 15)
    e.telephone = 'Indiquez un numéro complet. Exemple : 06 12 34 56 78'
  const mail = v.email.trim()
  if (!mail || !EMAIL.test(mail) || mail.length > 200)
    e.email = 'Indiquez une adresse e-mail complète. Exemple : camille@votre-entreprise.fr'
  return e
}

export default function DemandeExpress({
  besoin = 'site',
  id = 'devis-express',
}: { besoin?: 'site' | 'seo-geo' | 'google-ads' | 'formation'; id?: string } = {}) {
  const router = useRouter()
  const [valeurs, setValeurs] = useState<Valeurs>(VIDE)
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [etat, setEtat] = useState<'idle' | 'loading' | 'erreur'>('idle')
  const [technique, setTechnique] = useState({ referrer: '', utmSource: '', landing: '', gclid: '' })
  const [piege, setPiege] = useState('')
  const antiRobot = useAntiRobot()

  useEffect(() => {
    setTechnique(lireSource())
  }, [])

  const changer = (champ: Champ) => (ev: { target: { value: string } }) => {
    const v = { ...valeurs, [champ]: ev.target.value }
    setValeurs(v)
    if (erreurs[champ]) setErreurs(valider(v))
  }

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    if (etat === 'loading') return
    const e = valider(valeurs)
    setErreurs(e)
    const premier = ORDRE.find((c) => e[c])
    if (premier) {
      document.getElementById(`${id}-${premier}`)?.focus()
      return
    }
    setEtat('loading')
    const corps = {
      besoin,
      name: valeurs.name.trim(),
      email: valeurs.email.trim(),
      telephone: valeurs.telephone.trim(),
      message: `Métier et ville : ${valeurs.metier.trim()}`,
      source: 'google',
      referrer: technique.referrer || undefined,
      utmSource: technique.utmSource || undefined,
      landing: technique.landing || undefined,
      gclid: technique.gclid || undefined,
      website: piege,
    }
    try {
      let res: Response | null = null
      // Un nouvel essai si la vérification anti-robot échoue (jeton pas encore prêt)
      for (let essai = 0; essai < 2; essai++) {
        res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...corps, ...(await antiRobot.donnees()) }),
        })
        if (res.status !== 403) break
        const data = (await res.clone().json().catch(() => ({}))) as { error?: string }
        if (!/anti-robot/i.test(data.error || '')) break
      }
      if (res && res.ok) {
        suivre('generate_lead', { methode: 'formulaire-court', besoin })
        suivre('formulaire_contact')
        const prenom = valeurs.name.trim().split(/\s+/)[0] || ''
        try {
          if (prenom) sessionStorage.setItem('ap_merci_prenom', prenom.slice(0, 30))
        } catch {
          // stockage indisponible : /merci s'affiche sans prénom
        }
        router.push('/merci')
        return
      }
      setEtat('erreur')
    } catch {
      setEtat('erreur')
    }
  }

  const champ = (c: Champ, label: string, props: Record<string, string>) => (
    <div>
      <label htmlFor={`${id}-${c}`} className={styles.champLabel}>{label}</label>
      <input
        id={`${id}-${c}`}
        value={valeurs[c]}
        onChange={changer(c)}
        aria-invalid={erreurs[c] ? true : undefined}
        aria-describedby={erreurs[c] ? `${id}-${c}-erreur` : undefined}
        className={`${styles.champ}${erreurs[c] ? ` ${styles.champErreur}` : ''}`}
        {...props}
      />
      {erreurs[c] ? (
        <p id={`${id}-${c}-erreur`} className={styles.erreurMsg}>{erreurs[c]}</p>
      ) : null}
    </div>
  )

  return (
    <form
      id={id}
      className={local.carte}
      onSubmit={onSubmit}
      onFocus={antiRobot.demarrer}
      onPointerDown={antiRobot.demarrer}
      noValidate
      aria-labelledby={`${id}-titre`}
    >
      <p id={`${id}-titre`} className={local.titre}>Votre devis gratuit</p>
      <p className={local.sousTitre}>Quatre champs, réponse sous 48 h ouvrées. Sans engagement.</p>
      {champ('name', 'Prénom et nom', { type: 'text', autoComplete: 'name' })}
      {champ('metier', 'Votre métier et votre ville', {
        type: 'text',
        placeholder: 'Exemple : électricien à Vitré',
      })}
      {champ('telephone', 'Téléphone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
      {champ('email', 'E-mail', { type: 'email', autoComplete: 'email' })}
      {/* Champ piège invisible pour les robots */}
      <div className={local.piege} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Ne pas remplir</label>
        <input
          id={`${id}-website`}
          tabIndex={-1}
          autoComplete="off"
          value={piege}
          onChange={(ev) => setPiege(ev.target.value)}
        />
      </div>
      <div ref={antiRobot.zone} />
      {etat === 'erreur' ? (
        <p className={styles.erreurMsg} role="alert">
          L’envoi n’a pas abouti. Réessayez, ou appelez-moi directement.
        </p>
      ) : null}
      <button type="submit" disabled={etat === 'loading'} className={`btn btn-primaire ${local.bouton}`}>
        {etat === 'loading' ? 'Envoi en cours…' : 'Recevoir mon devis gratuit'}
      </button>
      <p className={local.mention}>
        Vos informations servent seulement à vous répondre. Jamais revendues.
      </p>
    </form>
  )
}

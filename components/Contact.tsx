'use client'

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAntiRobot } from './useAntiRobot'
import { CONTACT } from '@/config/contact'
import { lireSource, suivre } from '@/components/SourceTracker'
import styles from './Contact.module.css'

// Formulaire court de /contact (refonte 2027, 04-ux partie 6.1).
// Validation côté client sans bibliothèque ; le serveur revalide (app/api/contact/route.ts, mêmes règles).
// Obligatoires : besoin, nom, e-mail, « comment m'avez-vous connu ? ». Facultatifs : site, téléphone, message.

export const BESOINS = [
  { value: 'seo-geo', label: 'Être mieux trouvé sur Google et les IA' },
  { value: 'google-ads', label: 'Publicité Google Ads' },
  { value: 'site', label: 'Un site clé en main' },
  { value: 'releve', label: 'Le relevé de visibilité à 49 €' },
  { value: 'formation', label: 'Former mon équipe' },
  { value: 'autre', label: 'Autre chose' },
] as const

// « Comment m'avez-vous connu ? » : sert à compter les demandes venues des IA
export const SOURCES = [
  { value: 'google', label: 'Google' },
  { value: 'ia', label: 'Une IA (ChatGPT, Perplexity, Claude, Gemini)' },
  { value: 'recommandation', label: 'Recommandation' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'autre', label: 'Autre' },
] as const

// Alias acceptés dans ?besoin= (liens écrits avant le choix des valeurs techniques)
const ALIAS_BESOIN: Record<string, string> = { seo: 'seo-geo', geo: 'seo-geo', ads: 'google-ads' }

type Champ = 'besoin' | 'name' | 'email' | 'site' | 'telephone' | 'message' | 'source'
type Valeurs = Record<Champ, string>
type Erreurs = Partial<Record<Champ, string>>
type Etat = 'idle' | 'loading' | 'erreur-envoi' | 'erreur-robot'

const VIDE: Valeurs = { besoin: '', name: '', email: '', site: '', telephone: '', message: '', source: '' }
const ORDRE: Champ[] = ['besoin', 'name', 'email', 'site', 'telephone', 'message', 'source']
const LIBELLES: Record<Champ, string> = {
  besoin: 'Votre besoin',
  name: 'Prénom et nom',
  email: 'E-mail professionnel',
  site: 'Adresse de votre site',
  telephone: 'Téléphone',
  message: 'Votre message',
  source: "Comment m'avez-vous connu ?",
}
// Cible du focus pour chaque champ (le besoin est un groupe de boutons radio)
const cible = (c: Champ) => (c === 'besoin' ? `besoin-${BESOINS[0].value}` : c)

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SITE = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i
const TEL_CARACTERES = /^[0-9+().\s-]+$/

function valider(v: Valeurs): Erreurs {
  const e: Erreurs = {}
  if (!BESOINS.some((b) => b.value === v.besoin)) e.besoin = 'Choisissez votre besoin, même approximatif.'
  const nom = v.name.trim()
  if (nom.length < 2) e.name = 'Indiquez votre prénom et votre nom.'
  else if (nom.length > 100) e.name = 'Ce nom dépasse 100 caractères.'
  const mail = v.email.trim()
  if (!mail) e.email = 'Indiquez votre adresse e-mail.'
  else if (!EMAIL.test(mail) || mail.length > 200)
    e.email = 'Cette adresse e-mail semble incomplète. Exemple : camille@votre-entreprise.fr'
  const site = v.site.trim()
  if (site && (!SITE.test(site) || site.length > 200))
    e.site = 'Cette adresse de site semble incomplète. Exemple : votre-site.fr'
  const tel = v.telephone.trim()
  if (tel) {
    const chiffres = tel.replace(/\D/g, '').length
    if (!TEL_CARACTERES.test(tel) || chiffres < 9 || chiffres > 15)
      e.telephone = 'Ce numéro semble incomplet. Exemple : 06 12 34 56 78'
  }
  if (!SOURCES.some((s) => s.value === v.source)) e.source = 'Choisissez une réponse.'
  if (v.message.length > 5000)
    e.message = 'Votre message dépasse 5 000 caractères. Raccourcissez-le, ou réservez plutôt un appel.'
  return e
}

export default function Contact({ besoinInitial }: { besoinInitial?: string } = {}) {
  const router = useRouter()
  const [etat, setEtat] = useState<Etat>('idle')
  const [valeurs, setValeurs] = useState<Valeurs>(VIDE)
  const [erreurs, setErreurs] = useState<Erreurs>({})
  // Erreurs affichées dans le résumé (mises à jour à chaque tentative d'envoi)
  const [resume, setResume] = useState<Champ[]>([])
  const resumeRef = useRef<HTMLDivElement>(null)
  // Source technique (référent, utm_source, page d'entrée, gclid) relevée par SourceTracker
  const [technique, setTechnique] = useState({ referrer: '', utmSource: '', landing: '', gclid: '' })
  // Anti-robots : champ piège invisible, durée de remplissage, Turnstile
  const [piege, setPiege] = useState('')
  const antiRobot = useAntiRobot()

  useEffect(() => {
    setTechnique(lireSource())
    // Besoin pré-rempli depuis la page d'origine : /contact?besoin=google-ads
    const brut = new URLSearchParams(window.location.search).get('besoin')?.toLowerCase() || ''
    // Sinon, besoin fixé par la page qui intègre le formulaire (ex. page d'annonce /audit-geo-ia)
    const besoin = ALIAS_BESOIN[brut] || brut || besoinInitial || ''
    if (BESOINS.some((b) => b.value === besoin)) setValeurs((v) => ({ ...v, besoin }))
  }, [besoinInitial])

  useEffect(() => {
    if (resume.length > 0 || etat === 'erreur-envoi' || etat === 'erreur-robot') resumeRef.current?.focus()
  }, [resume, etat])

  const changer = (champ: Champ) => (ev: { target: { value: string } }) => {
    const v = { ...valeurs, [champ]: ev.target.value }
    setValeurs(v)
    // Une fois une erreur affichée sur un champ, on la recalcule à la saisie
    if (erreurs[champ]) setErreurs(valider(v))
  }

  const allerAuChamp = (champ: Champ) => (ev: MouseEvent<HTMLAnchorElement>) => {
    ev.preventDefault()
    document.getElementById(cible(champ))?.focus()
  }

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    if (etat === 'loading') return
    const e = valider(valeurs)
    setErreurs(e)
    const enErreur = ORDRE.filter((c) => e[c])
    setResume(enErreur)
    if (enErreur.length > 0) {
      setEtat('idle')
      return
    }
    setEtat('loading')
    const facultatif = (s: string) => s.trim() || undefined
    try {
      const envoyer = async () => fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          besoin: valeurs.besoin,
          name: valeurs.name.trim(),
          email: valeurs.email.trim(),
          site: facultatif(valeurs.site),
          telephone: facultatif(valeurs.telephone),
          message: facultatif(valeurs.message),
          source: valeurs.source,
          referrer: technique.referrer || undefined,
          utmSource: technique.utmSource || undefined,
          landing: technique.landing || undefined,
          gclid: technique.gclid || undefined,
          website: piege,
          ...(await antiRobot.donnees()),
        }),
      })
      let res = await envoyer()
      // Un nouvel essai si la vérification anti-robot échoue (jeton pas encore prêt)
      if (res.status === 403) {
        const data = (await res.clone().json().catch(() => ({}))) as { error?: string }
        if (/anti-robot/i.test(data.error || '')) res = await envoyer()
      }
      if (res.ok) {
        suivre('generate_lead', { methode: 'formulaire', besoin: valeurs.besoin })
        // Ancien événement clé GA4, gardé en parallèle pour ne pas casser l'historique
        suivre('formulaire_contact')
        // Prénom transmis à /merci hors de l'URL (ni historique, ni journaux, ni outils de mesure)
        const prenom = valeurs.name.trim().split(/\s+/)[0] || ''
        try {
          if (prenom) sessionStorage.setItem('ap_merci_prenom', prenom.slice(0, 30))
        } catch {
          // stockage indisponible : /merci s'affiche sans prénom
        }
        router.push('/merci')
        return
      }
      let robot = false
      if (res.status === 403) {
        try {
          const data = (await res.json()) as { error?: string }
          robot = /anti-robot/i.test(data.error || '')
        } catch {
          // réponse illisible : message d'échec général
        }
      }
      setEtat(robot ? 'erreur-robot' : 'erreur-envoi')
    } catch {
      setEtat('erreur-envoi')
    }
  }

  const champClass = (champ: Champ, extra = '') =>
    `${styles.champ}${erreurs[champ] ? ` ${styles.champErreur}` : ''}${extra ? ` ${extra}` : ''}`

  // aria-describedby : aide éventuelle, puis message d'erreur du champ
  const decrit = (champ: Champ, aide = false) =>
    [aide ? `${champ}-aide` : '', erreurs[champ] ? `${champ}-erreur` : ''].filter(Boolean).join(' ') || undefined

  const erreurChamp = (champ: Champ) =>
    erreurs[champ] ? (
      <p id={`${champ}-erreur`} className={styles.erreurMsg}>
        {erreurs[champ]}
      </p>
    ) : null

  const afficherResume = resume.length > 0 || etat === 'erreur-envoi' || etat === 'erreur-robot'

  return (
    // Deux ancres pour le même bloc : #formulaire (liens des pages) et #ecrire (barre mobile)
    <div id="formulaire" className={styles.ancre}>
    <section id="ecrire" className={styles.ancre} aria-labelledby="ecrire-titre">
      <h2 id="ecrire-titre" className={styles.titre}>Vous préférez écrire ?</h2>
      <p className={styles.chapeau}>Quatre champs suffisent. Le reste est facultatif.</p>

      <form
        onSubmit={onSubmit}
        onFocus={antiRobot.demarrer}
        onPointerDown={antiRobot.demarrer}
        noValidate
        className={styles.formulaire}
      >
        {/* Résumé unique des erreurs. Pas de role="alert" : le focus y est déplacé à chaque envoi refusé,
            ce qui le fait lire une seule fois (une alerte en plus le ferait lire deux fois). */}
        <div ref={resumeRef} tabIndex={-1} className={afficherResume ? styles.resume : undefined}>
          {resume.length > 0 && (
            <>
              <p className={styles.resumeTitre}>
                {resume.length === 1
                  ? 'Il manque une information pour envoyer votre demande :'
                  : `Il manque ${resume.length} informations pour envoyer votre demande :`}
              </p>
              <ul className={styles.resumeListe}>
                {resume.map((c) => (
                  <li key={c}>
                    <a href={`#${cible(c)}`} onClick={allerAuChamp(c)}>
                      {LIBELLES[c]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {resume.length === 0 && etat === 'erreur-envoi' && (
            <p className={styles.resumeTitre}>
              Votre demande n&apos;est pas partie. Réessayez dans un instant, ou écrivez directement à{' '}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
            </p>
          )}
          {resume.length === 0 && etat === 'erreur-robot' && (
            <p className={styles.resumeTitre}>
              La vérification anti-robot n&apos;a pas abouti. Rechargez la page, puis réessayez.
            </p>
          )}
        </div>

        <fieldset
          className={styles.besoin}
          role="radiogroup"
          aria-labelledby="besoin-legende"
          aria-required="true"
          aria-invalid={erreurs.besoin ? true : undefined}
          aria-describedby={decrit('besoin')}
        >
          <legend id="besoin-legende" className={styles.champLabel}>Votre besoin</legend>
          <div className={styles.pastilles}>
            {BESOINS.map((b) => (
              <label key={b.value} className={styles.pastille}>
                <input
                  id={`besoin-${b.value}`}
                  type="radio"
                  name="besoin"
                  value={b.value}
                  checked={valeurs.besoin === b.value}
                  onChange={changer('besoin')}
                  className={styles.pastilleInput}
                />
                <span className={styles.pastilleTexte}>{b.label}</span>
              </label>
            ))}
          </div>
          {erreurChamp('besoin')}
        </fieldset>

        <div>
          <label htmlFor="name" className={styles.champLabel}>Prénom et nom</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ex. : Camille Martin"
            aria-required="true"
            aria-invalid={erreurs.name ? true : undefined}
            aria-describedby={decrit('name')}
            value={valeurs.name}
            onChange={changer('name')}
            className={champClass('name')}
          />
          {erreurChamp('name')}
        </div>

        <div>
          <label htmlFor="email" className={styles.champLabel}>E-mail professionnel</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Ex. : camille@votre-entreprise.fr"
            aria-required="true"
            aria-invalid={erreurs.email ? true : undefined}
            aria-describedby={decrit('email')}
            value={valeurs.email}
            onChange={changer('email')}
            className={champClass('email')}
          />
          {erreurChamp('email')}
        </div>

        <div>
          <label htmlFor="site" className={styles.champLabel}>
            Adresse de votre site <span className={styles.champOptionnel}>(facultatif)</span>
          </label>
          <p id="site-aide" className={styles.aide}>Je le regarde avant de vous répondre.</p>
          <input
            id="site"
            name="site"
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="Ex. : votre-site.fr"
            aria-invalid={erreurs.site ? true : undefined}
            aria-describedby={decrit('site', true)}
            value={valeurs.site}
            onChange={changer('site')}
            className={champClass('site')}
          />
          {erreurChamp('site')}
        </div>

        <div>
          <label htmlFor="telephone" className={styles.champLabel}>
            Téléphone <span className={styles.champOptionnel}>(facultatif)</span>
          </label>
          <p id="telephone-aide" className={styles.aide}>Si vous préférez que je vous rappelle.</p>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            aria-invalid={erreurs.telephone ? true : undefined}
            aria-describedby={decrit('telephone', true)}
            value={valeurs.telephone}
            onChange={changer('telephone')}
            className={champClass('telephone')}
          />
          {erreurChamp('telephone')}
        </div>

        <div>
          <label htmlFor="message" className={styles.champLabel}>
            Votre message <span className={styles.champOptionnel}>(facultatif)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Ex. : boulangerie à Laval, je veux être trouvée sur Google et dans les IA. Deux lignes suffisent."
            aria-invalid={erreurs.message ? true : undefined}
            aria-describedby={decrit('message')}
            value={valeurs.message}
            onChange={changer('message')}
            className={champClass('message', styles.champZone)}
          />
          {erreurChamp('message')}
        </div>

        <div>
          <label htmlFor="source" className={styles.champLabel}>
            Comment m&apos;avez-vous connu ?
          </label>
          <select
            id="source"
            name="source"
            aria-required="true"
            aria-invalid={erreurs.source ? true : undefined}
            aria-describedby={decrit('source')}
            value={valeurs.source}
            onChange={changer('source')}
            className={champClass('source')}
          >
            <option value="">Choisissez une réponse</option>
            {SOURCES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          {erreurChamp('source')}
        </div>

        {/* Champ piège : invisible pour un humain, rempli par les robots */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={piege}
          onChange={(e) => setPiege(e.target.value)}
          style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
        />
        <div ref={antiRobot.zone} />

        <div className={styles.envoi}>
          <button type="submit" disabled={etat === 'loading'} className="btn btn-primaire">
            {etat === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande'}
          </button>
          <p className={styles.sousBouton}>
            Réponse sous 48&nbsp;h ouvrées, depuis {CONTACT.email}. Vos données servent seulement à vous répondre.
          </p>
          <p className={styles.donnees}>
            Je conserve votre message le temps de vous répondre et de suivre notre échange, au plus 3 ans après
            notre dernier contact, puis je le supprime. Détails dans les{' '}
            <Link href="/mentions-legales">mentions légales</Link>.
          </p>
        </div>
      </form>
    </section>
    </div>
  )
}

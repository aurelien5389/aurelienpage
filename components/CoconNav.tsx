import { Fragment } from 'react'
import Link from 'next/link'
import Icon from '@/components/Icon'
import { A_REDIRIGER_LOT_3, FAMILLES, doublonsDeCocons, estTete, getCocon, getCoconParId, getCoconsDeFiche, type Cocon } from '@/lib/cocons'
import { getCityLinks, type InternalLink } from '@/lib/internal-links'
import { getRegionDeVille } from '@/lib/zones'
import { isNoindex } from '@/lib/indexation'
import { estRedirige } from '@/lib/redirections'
import styles from './CoconNav.module.css'

// Une page dans deux dossiers casserait le maillage (getCocon ne voit que le premier) : on arrête le build.
const DOUBLONS = doublonsDeCocons()
if (DOUBLONS.length > 0) throw new Error(`lib/cocons.ts : page présente dans deux dossiers : ${DOUBLONS.join(', ')}`)

interface Props {
  /** Chemin de la page courante */
  path: string
  /**
   * « article » (blog, réponses, ressources) : bloc complet, avec la ligne de pied (offre, lieux, ressources).
   * « offre » (pages d'offre et de lieu) : sans la ligne de pied, ces pages ont déjà leurs liens commerciaux.
   */
  variante?: 'article' | 'offre'
}

const estLieu = (href: string) => href.startsWith('/consultant-seo-') || href.startsWith('/consultant-geo-')
const surtitre = (c: Cocon) => FAMILLES.find((f) => f.id === c.famille)?.titre ?? 'Dossier'

// Maillage du cocon (lib/cocons.ts) :
// - page fille : montée vers la mère (et le second pilier), puis les pages sœurs. Sur une page de lieu, les sœurs
//   sont les articles du dossier et les villes voisines (lib/zones.ts), pas les onze pages de lieu ;
// - page mère ou pilier : toutes les pages du dossier, l'autre pilier, puis les dossiers voisins (de mère à mère) ;
// - page qui sert de fiche à d'autres dossiers : liens vers leurs pages mères.
export default function CoconNav({ path, variante = 'article' }: Props) {
  const cocon = getCocon(path)
  const dossiersDeFiche = getCoconsDeFiche(path).filter((c) => c.id !== cocon?.id)
  if (!cocon && dossiersDeFiche.length === 0) return null

  // Une page indexée ne lie jamais une page hors index ni une page redirigée
  const horsIndex = isNoindex(path)
  const visible = (href: string) => href !== path && (horsIndex || !isNoindex(href)) && !estRedirige(href) && !A_REDIRIGER_LOT_3.has(href)
  const dejaVu = new Set<string>()
  const garder = (l: InternalLink | undefined): l is InternalLink => {
    if (!l || !visible(l.href) || dejaVu.has(l.href)) return false
    dejaVu.add(l.href)
    return true
  }

  const tete = cocon ? estTete(cocon, path) : false
  const tetes = cocon ? [cocon.mere, cocon.pilier].filter(garder) : []

  let pages: InternalLink[] = []
  if (cocon) {
    if (tete || !estLieu(path)) pages = cocon.pages.filter(garder)
    else {
      // Page de lieu : articles du dossier, puis villes voisines
      const slug = getRegionDeVille(path)?.ville.slug
      pages = [...cocon.pages.filter((p) => !estLieu(p.href)), ...(slug ? getCityLinks(slug) : [])].filter(garder)
    }
  }

  const voisins = cocon && tete
    ? cocon.voisins.map(getCoconParId).filter((c): c is Cocon => Boolean(c)).filter((c) => garder(c.mere)).map((c) => ({ href: c.mere.href, label: c.mere.label, titre: c.titre }))
    : []
  const thematiques = dossiersDeFiche.filter((c) => garder(c.mere)).map((c) => ({ href: c.mere.href, label: c.mere.label, titre: c.titre }))

  const fiche = cocon && variante === 'article' && garder(cocon.fiche) ? cocon.fiche : undefined
  const locaux = cocon && variante === 'article' ? cocon.local.filter(garder) : []
  const distance = variante === 'article' && garder({ href: '/consultant-seo-a-distance', label: '' })
  const ressources = variante === 'article' && garder({ href: '/ressources', label: '' })
  const pied = [
    ...(fiche ? [<Fragment key="fiche">Prestation liée : <Link href={fiche.href} className={styles.coconFicheLien}>{fiche.label}</Link></Fragment>] : []),
    ...locaux.map((l, i) => (
      <Fragment key={l.href}>
        {i === 0 && 'En local : '}
        <Link href={l.href} className={styles.coconFicheLien}>{l.label}</Link>
      </Fragment>
    )),
    ...(distance ? [<Link key="distance" href="/consultant-seo-a-distance" className={styles.coconFicheLien}>Consultant SEO à distance, partout en France</Link>] : []),
    ...(ressources ? [<Link key="ressources" href="/ressources" className={styles.coconFicheLien}>Toutes les ressources SEO et GEO</Link>] : []),
  ]

  return (
    <nav aria-label={cocon ? `Dossier : ${cocon.titre}` : 'Dossiers thématiques'} className={styles.cocon}>
      <div className={styles.coconInner}>
        {cocon ? (
          <>
            <p className={styles.coconSurtitre}>{surtitre(cocon)}</p>
            <p className={styles.coconTitre}>{cocon.titre}</p>
          </>
        ) : (
          <p className={styles.coconTitre}>Dossiers thématiques</p>
        )}

        {tetes.map((t) => (
          <Link key={t.href} href={t.href} className={styles.coconMere}>
            <span className={styles.coconMereEtiquette}>{tete ? 'Autre page principale du dossier' : 'Page principale du dossier'}</span>
            <span className={styles.coconMereLabel}>{t.label}</span>
            <Icon name="arrow" size={18} className={styles.coconFleche} />
          </Link>
        ))}

        {pages.length > 0 && (
          <>
            <p className={styles.coconSousTitre}>{tete ? 'Toutes les pages du dossier' : 'Dans le même dossier'}</p>
            <ul className={styles.coconListe}>
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={styles.coconLien}>{p.label}</Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {voisins.length > 0 && (
          <>
            <p className={styles.coconSousTitre}>Dossiers voisins</p>
            <ul className={styles.coconListe}>
              {voisins.map((v) => (
                <li key={v.href}>
                  <Link href={v.href} className={styles.coconLien}>{v.label}</Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {thematiques.length > 0 && (
          <>
            {cocon && <p className={styles.coconSousTitre}>Dossiers liés à cette offre</p>}
            <ul className={styles.coconListe}>
              {thematiques.map((v) => (
                <li key={v.href}>
                  {v.titre} : <Link href={v.href} className={styles.coconLien}>{v.label}</Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {pied.length > 0 && (
          <p className={styles.coconFiche}>
            {pied.map((morceau, i) => (
              <span key={i}>
                {i > 0 && ' · '}
                {morceau}
              </span>
            ))}
          </p>
        )}
      </div>
    </nav>
  )
}

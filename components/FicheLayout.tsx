import { Fragment } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { isNoindex } from '@/lib/indexation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA, { CALENDLY_URL } from '@/components/DiagnosticCTA'
import Icon from '@/components/Icon'
import { CONTACT } from '@/config/contact'
import { availability } from '@/config/availability'
import JsonLd from '@/components/JsonLd'
import QuiRepond from '@/components/QuiRepond'
import { renderInline } from '@/components/MarkdownRenderer'
import { SITE_URL, personRef, breadcrumbSchema, pageGraph, lieuGraph, faqNode, webPageNode, plainText, type Crumb } from '@/lib/schema'
import EnBref from '@/components/EnBref'
import IlsEnParlent from '@/components/IlsEnParlent'
import { formatMonthYear, type ContentDates } from '@/lib/content-dates'
import { getCoconsDeFiche } from '@/lib/cocons'
import CoconNav from '@/components/CoconNav'
import Illustration, { type NomIllustration } from '@/components/Illustration'
import { TVA } from '@/lib/fiche-commun'
import styles from './FicheLayout.module.css'

// Gabarit « fiche prestation ou formation » (10 blocs, voir GEO-REGLES.md).
// Les textes acceptent le Markdown en ligne : **gras**, [lien](/url).

export interface FicheEtape {
  titre: string
  duree: string
  livrable: string
  texte: string
}

/** Section libre, placée entre « Pourquoi » et le déroulé (pages locales et offres détaillées) */
export interface FicheSection {
  /** Ancre HTML, unique dans la page */
  id: string
  titre: string
  paragraphes?: string[]
  liste?: string[]
  tableau?: { colonnes: string[]; lignes: string[][] }
  /** Paragraphes affichés après la liste ou le tableau */
  suite?: string[]
}

export interface FicheData {
  path: string
  parent: Crumb
  /** Nom court pour le fil d'Ariane */
  nom: string
  h1: string
  /** Résumé factuel de 40 à 60 mots */
  resume: string
  identite: { label: string; valeur: string }[]
  pourquoiTitre: string
  pourquoi: string[]
  /** Sections libres après « Pourquoi » (optionnel) */
  sections?: FicheSection[]
  derouleTitre: string
  deroule: FicheEtape[]
  pourquoiMoi: string[]
  outils: string[]
  exemplesMissions?: string
  modalites: string[]
  /** Liens vers les pages locales (optionnel) */
  zones?: { titre: string; liens: { href: string; label: string }[] }
  faq: { q: string; a: string }[]
  liens: { href: string; label: string }[]
  sources: { href: string; label: string }[]
  /** Nœud Service ou Course (sans @context, provider ni url : ajoutés ici) */
  schema: Record<string, unknown>
  /** Nœuds de données structurées ajoutés au graphe de la page (ex. présence locale) */
  noeuds?: Record<string, unknown>[]
  dates: ContentDates
}

// Espaces insécables : entre un nombre et « € » ou « % », et dans les milliers (« 1 200 »)
export const insecables = (s: string) =>
  s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00A0').replace(/(\d) (?=[€%])/g, '$1\u00A0')

const md = (s: string, key: string | number) => renderInline(insecables(s), key)

export default function FicheLayout({ data }: { data: FicheData }) {
  const url = `${SITE_URL}${data.path}`
  const mainSchema = {
    ...data.schema,
    '@id': `${url}#offre`,
    url,
    description: plainText(data.resume),
    provider: personRef,
  }
  // Page datée : la date visible (« Mis à jour en… ») et dateModified sont la même valeur
  const page = webPageNode(data.path, data.h1, data.dates, { mainEntity: { '@id': `${url}#offre` } })
  const crumbs = breadcrumbSchema([data.parent, { name: data.nom, path: data.path }])
  // Sommaire : les grandes sections de la page, dans l'ordre d'affichage
  const sommaire = [
    { id: 'identite', titre: 'En bref' },
    { id: 'pourquoi', titre: data.pourquoiTitre },
    ...(data.sections ?? []).map((s) => ({ id: s.id, titre: s.titre })),
    { id: 'deroule', titre: data.derouleTitre },
    { id: 'moi', titre: 'Pourquoi travailler avec moi ?' },
    { id: 'faq', titre: 'Questions fréquentes' },
  ]

  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(page, mainSchema, faqNode(data.faq), crumbs, ...(data.noeuds || []))} />
      <main id="contenu" className={styles.ficheMain}>
        <div className={styles.fil}>
          <nav aria-label="Fil d'Ariane" className={styles.filNav}>
            <Link href="/" className={styles.filLien}>Accueil</Link>
            <span aria-hidden="true">›</span>
            <Link href={data.parent.path} className={styles.filLien}>{data.parent.name}</Link>
            <span aria-hidden="true">›</span>
            <span className={styles.filActuel}>{data.nom}</span>
          </nav>
        </div>

        <article className={styles.ficheArticle}>
          {/* 1-2. H1 et résumé factuel */}
          <header className={styles.ficheEntete}>
            <h1 className={styles.ficheH1}>{data.h1}</h1>
            <p className={styles.ficheResume}>{md(data.resume, 'resume')}</p>
            <p className={styles.ficheMaj}>
              <Link href="/a-propos" className={styles.ficheLien}>Aurélien Page</Link> · <time dateTime={data.dates.modified}>Mis à jour en {formatMonthYear(data.dates.modified)}</time>
            </p>
            <div className={styles.ficheActions} data-cta-principal>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire">
                Réserver mon diagnostic offert
                <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
              </a>
              <a href={CONTACT.telHref} className="btn btn-secondaire">
                <Icon name="phone" size={18} /> {CONTACT.telAffiche}
              </a>
            </div>
            <p className={styles.ficheReassurance}>
              30 min · Visio ou téléphone · Gratuit{availability.reponseSous ? ` · ${availability.reponseSous}` : ''}
            </p>
          </header>

          {/* Qui répond : la personne d'abord, avant le détail de l'offre */}
          <QuiRepond />

          <nav aria-label="Sommaire" className={styles.ficheSommaire}>
            <p className={styles.ficheSommaireTitre}>Sur cette page</p>
            <ol className={styles.ficheSommaireListe}>
              {sommaire.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={styles.ficheSommaireLien}>{s.titre}</a>
                </li>
              ))}
            </ol>
          </nav>

          {/* 3. Carte d'identité */}
          <section aria-labelledby="identite" className={styles.ficheBloc}>
            <h2 id="identite" className={styles.ficheH2}>En bref</h2>
            <table className={`tableau ${styles.ficheTable}`}>
              <tbody>
                {data.identite.map((row, i) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{md(row.valeur, `id-${i}`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={styles.ficheBandeau}>
              <DiagnosticCTA variant="banner" />
            </div>
          </section>

          {/* 4. Pourquoi */}
          <section aria-labelledby="pourquoi" className={styles.ficheBloc}>
            <h2 id="pourquoi" className={styles.ficheH2}>{data.pourquoiTitre}</h2>
            {data.pourquoi.map((p, i) => (
              <p key={i} className={styles.fichePara}>{md(p, `pq-${i}`)}</p>
            ))}
          </section>

          {/* 4 bis. Sections libres */}
          {(data.sections ?? []).map((sec) => (
            <section key={sec.id} aria-labelledby={sec.id} className={styles.ficheBloc}>
              <h2 id={sec.id} className={styles.ficheH2}>{sec.titre}</h2>
              {(sec.paragraphes ?? []).map((p, i) => (
                <p key={i} className={styles.fichePara}>{md(p, `${sec.id}-p-${i}`)}</p>
              ))}
              {sec.liste && (
                <ul className={styles.ficheListe}>
                  {sec.liste.map((l, i) => (
                    <li key={i}>{md(l, `${sec.id}-l-${i}`)}</li>
                  ))}
                </ul>
              )}
              {sec.tableau && (
                <div className={styles.ficheTableWrap}>
                  <table className="tableau">
                    <thead>
                      <tr>
                        {sec.tableau.colonnes.map((c) => (
                          <th key={c} scope="col">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.tableau.lignes.map((ligne, i) => (
                        <tr key={i}>
                          {ligne.map((cell, j) =>
                            j === 0 ? (
                              <th key={j} scope="row">{md(cell, `${sec.id}-t-${i}-${j}`)}</th>
                            ) : (
                              <td key={j}>{md(cell, `${sec.id}-t-${i}-${j}`)}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {(sec.suite ?? []).map((p, i) => (
                <p key={i} className={styles.fichePara}>{md(p, `${sec.id}-s-${i}`)}</p>
              ))}
            </section>
          ))}

          {/* 5. Déroulé */}
          <section aria-labelledby="deroule" className={styles.ficheBloc}>
            <h2 id="deroule" className={styles.ficheH2}>{data.derouleTitre}</h2>
            <ol className={styles.ficheEtapes}>
              {data.deroule.map((e, i) => (
                <li key={e.titre} className={styles.ficheEtape}>
                  <span className={styles.ficheNum} aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className={styles.ficheH3}>{e.titre}</h3>
                    <p className={styles.fichePara}>{md(e.texte, `et-${i}`)}</p>
                    <p className={styles.ficheEtapeMeta}>
                      <span><strong>Durée :</strong> {md(e.duree, `du-${i}`)}</span>
                      <span><strong>Livrable :</strong> {md(e.livrable, `li-${i}`)}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 6. Pourquoi travailler avec moi */}
          <section aria-labelledby="moi" className={styles.ficheBloc}>
            <h2 id="moi" className={styles.ficheH2}>Pourquoi travailler avec moi ?</h2>
            {data.pourquoiMoi.map((p, i) => (
              <p key={i} className={styles.fichePara}>{md(p, `moi-${i}`)}</p>
            ))}
            <p className={styles.fichePara}><strong>Outils :</strong> {data.outils.join(', ')}.</p>
            {data.exemplesMissions && (
              <>
                <h3 className={styles.ficheH3}>Exemples de missions</h3>
                <p className={styles.fichePara}>{md(data.exemplesMissions, 'ex')}</p>
              </>
            )}
          </section>

          {/* 7. Modalités */}
          <section aria-labelledby="modalites" className={styles.ficheBloc}>
            <h2 id="modalites" className={styles.ficheH2}>Modalités et délai de démarrage</h2>
            <ul className={styles.ficheListe}>
              {data.modalites.map((m, i) => (
                <li key={i}>{md(m, `mod-${i}`)}</li>
              ))}
            </ul>
          </section>

          {data.zones && (
            <section aria-labelledby="zones" className={styles.ficheBloc}>
              <h2 id="zones" className={styles.ficheH2}>{data.zones.titre}</h2>
              <p className={styles.ficheZones}>
                {data.zones.liens.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ' · '}
                    <Link href={l.href} className={styles.ficheLien}>{l.label}</Link>
                  </span>
                ))}
              </p>
            </section>
          )}

          {/* 8. FAQ */}
          <section aria-labelledby="faq" className={styles.ficheBloc}>
            <h2 id="faq" className={styles.ficheH2}>Questions fréquentes</h2>
            {data.faq.map((f, i) => (
              <details key={f.q} className="faq">
                <summary>{f.q}</summary>
                <p className={styles.fichePara}>{md(f.a, `faq-${i}`)}</p>
              </details>
            ))}
          </section>

          {/* 9. Pour aller plus loin + sources */}
          <section aria-labelledby="liens" className={styles.ficheBloc}>
            <h2 id="liens" className={styles.ficheH2}>Pour aller plus loin</h2>
            <ul className={styles.ficheListe}>
              {data.liens.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.ficheLien}>{l.label}</Link>
                </li>
              ))}
            </ul>
            {getCoconsDeFiche(data.path).filter((c) => !isNoindex(c.mere.href)).length > 0 && (
              <>
                <h3 className={styles.ficheH3}>Dossiers thématiques</h3>
                <ul className={styles.ficheListe}>
                  {getCoconsDeFiche(data.path).filter((c) => !isNoindex(c.mere.href)).map((c) => (
                    <li key={c.id}>
                      <Link href={c.mere.href} className={styles.ficheLien}>{c.titre} : {c.mere.label}</Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/ressources" className={styles.ficheLien}>Ressources SEO et GEO : guides, modèles, checklists</Link>
                  </li>
                </ul>
              </>
            )}
            {!data.path.startsWith('/consultant-seo-') && (
              <p className={styles.ficheLocal}>
                En local : <Link href="/consultant-seo-laval" className={styles.ficheLien}>Laval</Link>
                {' · '}<Link href="/consultant-seo-rennes" className={styles.ficheLien}>Rennes</Link>
                {' · '}<Link href="/consultant-seo-bretagne" className={styles.ficheLien}>Bretagne</Link>
                {' · '}<Link href="/consultant-seo-a-distance" className={styles.ficheLien}>à distance, partout en France</Link>
              </p>
            )}
            {data.sources.length > 0 && (
              <>
                <h3 className={styles.ficheH3}>Sources</h3>
                <ul className={styles.ficheListe}>
                  {data.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.ficheLien}>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

        </article>

        <DiagnosticCTA variant="section" />
      </main>
      <Footer />
    </>
  )
}

/* ==========================================================================
   Gabarit d'offre de la refonte 2027 (refonte/04-ux.md, parties 4.2 et 4.3)
   Premier écran court (H1, prix, bouton), carte de prix seule dans une
   colonne collante sur bureau, dessins en « scènes » dans le corps de page,
   bandeau au milieu, FAQ, trois liens, bandeau final. Un seul bouton jaune
   par écran : le bouton de la carte de prix est bordé.
   ========================================================================== */

const REASSURANCE = '30 min · visio ou téléphone · offert · réponse sous 48 h ouvrées'
const LISTE_FINALE = [
  'Où vous en êtes sur Google et dans les IA',
  "Les deux ou trois actions qui comptent d'abord",
  'Si un relevé ou un audit vous serait utile, et à quel prix',
]
const ECRIRE_DEFAUT: OffreLien = { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' }
const RELEVE_HREF = '/prestations/consultant-seo-geo#releve'

export interface OffreLien {
  href: string
  label: string
}

export interface OffreIllustration {
  nom: NomIllustration
  alt: string
}

/**
 * Scène : le dessin en pleine largeur de colonne ; à partir de 1 100 px, le texte se pose
 * dans son tiers droit vide (composant Illustration). Texte court, 35 mots au plus.
 */
export interface OffreScene {
  illustration: OffreIllustration
  titre: string
  texte: string
  lien?: OffreLien
}

export interface OffreSection {
  type: 'section'
  /** Ancre HTML, unique dans la page */
  id: string
  titre: string
  chapeau?: string
  paragraphes?: string[]
  liste?: string[]
  numerotee?: boolean
  /** Puces coche encre, pour les listes de contenu (« Ce que vous recevez », engagements) */
  coches?: boolean
  /** Listes titrées (H3), par exemple « Pour vous si » et « Pas pour vous si » */
  groupes?: { titre: string; liste: string[] }[]
  /** Sans colonnes : tableau à deux colonnes, la première en en-tête de ligne */
  tableau?: { colonnes?: string[]; lignes: string[][] }
  suite?: string[]
  /** Lien bordé (jamais un deuxième bouton jaune) */
  lien?: OffreLien
  /** Mention TVA sous le bloc de prix */
  tva?: boolean
  /** Encart en H3 à la fin de la section */
  encart?: { titre: string; paragraphes: string[]; lien?: OffreLien }
  /** Dessin et texte court, en fin de section */
  scene?: OffreScene
}

export interface OffreDeroule {
  type: 'deroule'
  id: string
  titre: string
  etapes: FicheEtape[]
}

export interface OffreBandeau {
  type: 'bandeau'
  texte: string
}

export interface OffreQuiRepond {
  type: 'qui-repond'
  texte: string
  /** Titre de l'encart (par défaut « Qui répond ? ») */
  titre?: string
  /** Affiche le portrait dessiné d'Aurélien à côté du texte */
  photo?: boolean
  /** Ligne de référence sous le texte (facultative) */
  mention?: { texte: string }
}

export type OffreBloc = OffreSection | OffreDeroule | OffreBandeau | OffreQuiRepond

export interface OffreCarte {
  titre: string
  /**
   * Un groupe par bloc, séparés d'un filet. `tva` : mention TVA sous ce groupe (sinon en fin de carte).
   * Un seul prix en grand : la ligne `vedette`, sinon la première ligne dont le prix est chiffré.
   * Les autres lignes passent en liste compacte (libellé à gauche, montant à droite).
   */
  groupes: { titre?: string; tva?: boolean; lignes: { label: string; prix: string; detail?: string; vedette?: boolean }[] }[]
  /** Lien secondaire vers le relevé à 190 € en pied de carte (offres SEO). Par défaut : oui. */
  releve?: boolean
}

export interface OffreData {
  path: string
  parent: Crumb
  /** Nom court pour le fil d'Ariane */
  nom: string
  /** Étiquette de famille au-dessus du H1 (« Référencement · Google et IA », « Publicité Google… ») */
  etiquette?: string
  /** Bulle « Je veux… » au-dessus du H1, dans la voix du client */
  accroche?: string
  h1: string
  /** Sous-titre sous le H1 (facultatif) */
  sousTitre?: string
  /** Résumé de 40 à 60 mots, prix ferme dans la première phrase */
  resume: string
  sousBouton?: string
  /** Action secondaire en lien texte sous le bouton (par défaut : « Écrire en deux lignes », besoin seo-geo) */
  secondaire?: OffreLien
  /** Phrase de présence réelle (pages de lieu) */
  presence?: string
  /** Carte de prix de la colonne collante. Absente : page d'offre sans grille (ex. rédaction web) */
  carte?: OffreCarte
  blocs: OffreBloc[]
  faq: { q: string; a: string }[]
  liens: OffreLien[]
  /** Ligne de renvoi vers l'offre voisine, en Markdown */
  renvoi?: string
  /** Liste du bandeau final, si elle change (page publicité) */
  listeFinale?: string[]
  /** Page ville : bloc « En bref », bloc « Ils en parlent » sous « Qui répond ? » et JSON-LD sans adresse */
  lieu?: {
    /** Ville de la page (absente pour une région) */
    ville?: string
    /** Département ou région, pour areaServed */
    departement: string
    /** Ligne « Zone » du bloc En bref, si elle diffère du modèle */
    zone?: string
  }
  /** Nœud Service (sans @context, provider ni url : ajoutés ici) */
  schema: Record<string, unknown>
  noeuds?: Record<string, unknown>[]
  dates: ContentDates
}

function BoutonDiagnostic({
  variante = 'primaire',
  className = '',
  court = false,
}: {
  variante?: 'primaire' | 'sombre' | 'secondaire'
  className?: string
  /** Libellé court, sur une ligne (carte de prix) ; « offert » reste dans le nom accessible */
  court?: boolean
}) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-${variante} ${className}`}>
      {court ? 'Réserver le diagnostic' : 'Réserver mon diagnostic offert'}
      <span className={styles.srOnly}>{court ? ' offert' : ''} (ouvre le calendrier de réservation)</span>
    </a>
  )
}

const estPrix = (s: string | undefined) => !!s && /^prix$/i.test(s.trim())

function OffreTable({ id, titre, tableau }: { id: string; titre: string; tableau: NonNullable<OffreSection['tableau']> }) {
  const cell = (c: string, i: number, j: number) => md(c, `${id}-t-${i}-${j}`)
  const colonnes = tableau.colonnes
  const colPrix = colonnes ? colonnes.findIndex(estPrix) : -1
  const table = (
    <table className={`tableau ${colonnes ? styles.offreTableCartes : styles.offreTableDeux}`}>
      {colonnes && (
        <thead>
          <tr>
            {colonnes.map((c, j) =>
              c ? <th key={j} scope="col">{c}</th> : <td key={j} aria-hidden="true" />,
            )}
          </tr>
        </thead>
      )}
      <tbody>
        {tableau.lignes.map((ligne, i) => (
          <tr key={i} className={estPrix(ligne[0]) ? styles.lignePrix : undefined}>
            {ligne.map((c, j) =>
              j === 0 ? (
                <th key={j} scope="row">{cell(c, i, j)}</th>
              ) : (
                <td key={j} data-label={colonnes?.[j] || undefined} className={j === colPrix ? styles.celPrix : undefined}>
                  {cell(c, i, j)}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
  // Tableau à colonnes : défile sur une largeur intermédiaire, devient une pile de cartes sous 640 px
  if (colonnes)
    return (
      <div className={styles.offreTableWrap} tabIndex={0} role="region" aria-label={`Tableau : ${titre}`}>
        {table}
      </div>
    )
  return <div className={styles.offreTableLignes}>{table}</div>
}

function OffreListe({ items, prefixe, numerotee, coches }: { items: string[]; prefixe: string; numerotee?: boolean; coches?: boolean }) {
  if (coches)
    return (
      <ul className={styles.listeCoches}>
        {items.map((l, i) => (
          <li key={i}>
            <Icon name="check" size={20} className={styles.coche} />
            <span>{md(l, `${prefixe}-${i}`)}</span>
          </li>
        ))}
      </ul>
    )
  const Liste = numerotee ? 'ol' : 'ul'
  return (
    <Liste className={styles.ficheListe}>
      {items.map((l, i) => (
        <li key={i}>{md(l, `${prefixe}-${i}`)}</li>
      ))}
    </Liste>
  )
}

function OffreSceneBloc({ scene, id }: { scene: OffreScene; id: string }) {
  return (
    <div className={styles.scene}>
      <Illustration nom={scene.illustration.nom} alt={scene.illustration.alt} sizes="(min-width: 1100px) 46rem, 100vw">
        <h3 className={styles.sceneTitre}>{scene.titre}</h3>
        <p className={styles.sceneTexte}>{md(scene.texte, `${id}-scene`)}</p>
        {scene.lien && (
          <Link href={scene.lien.href} className="lien-fleche">
            {scene.lien.label} <Icon name="arrow" size={18} />
          </Link>
        )}
      </Illustration>
    </div>
  )
}

function OffreSectionBloc({ sec }: { sec: OffreSection }) {
  return (
    <section aria-labelledby={sec.id} className={styles.ficheBloc}>
      <h2 id={sec.id} className={styles.ficheH2}>{sec.titre}</h2>
      {sec.chapeau && <p className={styles.offreChapeau}>{md(sec.chapeau, `${sec.id}-ch`)}</p>}
      {(sec.paragraphes ?? []).map((p, i) => (
        <p key={i} className={styles.fichePara}>{md(p, `${sec.id}-p-${i}`)}</p>
      ))}
      {sec.tableau && <OffreTable id={sec.id} titre={sec.titre} tableau={sec.tableau} />}
      {sec.liste && <OffreListe items={sec.liste} prefixe={`${sec.id}-l`} numerotee={sec.numerotee} coches={sec.coches} />}
      {(sec.groupes ?? []).map((g, gi) => (
        <div key={g.titre}>
          <h3 className={styles.ficheH3}>{g.titre}</h3>
          <OffreListe items={g.liste} prefixe={`${sec.id}-g-${gi}`} coches={sec.coches} />
        </div>
      ))}
      {(sec.suite ?? []).map((p, i) => (
        <p key={i} className={styles.fichePara}>{md(p, `${sec.id}-s-${i}`)}</p>
      ))}
      {sec.lien && (
        <p className={styles.offreLienBorde}>
          <Link href={sec.lien.href} className="btn btn-secondaire">{sec.lien.label}</Link>
        </p>
      )}
      {sec.tva && <p className={styles.offreTva}>{TVA}</p>}
      {sec.encart && (
        <div className={styles.offreEncart}>
          <h3 className={styles.ficheH3}>{sec.encart.titre}</h3>
          {sec.encart.paragraphes.map((p, i) => (
            <p key={i} className={styles.fichePara}>{md(p, `${sec.id}-e-${i}`)}</p>
          ))}
          {sec.encart.lien && (
            <p className={styles.offreLienBorde}>
              <Link href={sec.encart.lien.href} className="btn btn-secondaire">{sec.encart.lien.label}</Link>
            </p>
          )}
        </div>
      )}
      {sec.scene && <OffreSceneBloc scene={sec.scene} id={sec.id} />}
    </section>
  )
}

// Mentions de la carte, en une ligne courte (la phrase LANCEMENT complète figure dans la section prix)
const LANCEMENT_CARTE = "Tarifs de lancement : mes 10 premiers clients ou jusqu'au 31 mars 2027."

function CartePrix({ carte }: { carte: OffreCarte }) {
  const tvaParGroupe = carte.groupes.some((g) => g.tva)
  const toutes = carte.groupes.flatMap((g) => g.lignes)
  const vedette = toutes.find((l) => l.vedette) ?? toutes.find((l) => /\d/.test(l.prix)) ?? toutes[0]
  return (
    <div className={styles.carte}>
      <p className={styles.carteTitre}>{carte.titre}</p>
      {carte.groupes.map((g, gi) => (
        <div key={gi} className={styles.carteGroupe}>
          {g.titre && <p className={styles.carteGroupeTitre}>{g.titre}</p>}
          <dl className={styles.carteLignes}>
            {g.lignes.map((l) =>
              l === vedette ? (
                <div key={l.label} className={styles.carteVedette}>
                  <dt>{l.label}</dt>
                  <dd className={styles.cartePrix}>{insecables(l.prix)}</dd>
                  {l.detail && <dd className={styles.carteDetail}>{insecables(l.detail)}</dd>}
                </div>
              ) : (
                <div key={l.label} className={styles.carteLigne}>
                  <dt>{l.label}</dt>
                  <dd className={styles.carteMontant}>{insecables(l.prix)}</dd>
                  {l.detail && <dd className={styles.carteDetail}>{insecables(l.detail)}</dd>}
                </div>
              ),
            )}
          </dl>
          {g.tva && <p className={styles.carteTva}>{TVA}</p>}
        </div>
      ))}
      <p className={styles.carteTva}>
        {!tvaParGroupe && `${TVA} `}
        {LANCEMENT_CARTE}
      </p>
      <div className={styles.cartePied}>
        <BoutonDiagnostic variante="secondaire" court className={styles.carteBouton} />
        {carte.releve !== false && (
          <Link href={RELEVE_HREF} className={styles.carteLien}>
            {insecables('Commencer par le relevé à 190 €')}
          </Link>
        )}
      </div>
    </div>
  )
}

export function OffreLayout({ data }: { data: OffreData }) {
  const url = `${SITE_URL}${data.path}`
  const mainSchema = {
    ...data.schema,
    '@id': `${url}#offre`,
    url,
    description: plainText(data.resume),
    provider: personRef,
  }
  const page = webPageNode(data.path, data.h1, data.dates, { mainEntity: { '@id': `${url}#offre` } })
  const crumbs = breadcrumbSchema([data.parent, { name: data.nom, path: data.path }])
  const ecrire = data.secondaire ?? ECRIRE_DEFAUT
  // Pas deux fois le même dessin sur une page : le bandeau final perd le sien si une scène l'utilise déjà
  const dessinFinal = !data.blocs.some((b) => b.type === 'section' && b.scene?.illustration.nom === 'diagnostic-offert')
  const sommaire = [
    ...data.blocs.flatMap((b) => (b.type === 'section' || b.type === 'deroule' ? [{ id: b.id, titre: b.titre }] : [])),
    { id: 'faq', titre: 'Questions fréquentes' },
  ]
  const sommaireListe = (
    <ol className={styles.ficheSommaireListe}>
      {sommaire.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={styles.ficheSommaireLien}>{s.titre}</a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <Header />
      <JsonLd
        schema={
          data.lieu
            ? lieuGraph({ path: data.path, ville: data.lieu.ville, departement: data.lieu.departement }, page, mainSchema, faqNode(data.faq), crumbs, ...(data.noeuds || []))
            : pageGraph(page, mainSchema, faqNode(data.faq), crumbs, ...(data.noeuds || []))
        }
      />
      <main id="contenu" className={styles.ficheMain}>
        <div className={styles.offreFil}>
          <nav aria-label="Fil d'Ariane" className={styles.filNav}>
            <Link href="/" className={styles.filLien}>Accueil</Link>
            <span aria-hidden="true">›</span>
            <Link href={data.parent.path} className={styles.filLien}>{data.parent.name}</Link>
            <span aria-hidden="true">›</span>
            <span className={styles.filActuel}>{data.nom}</span>
          </nav>
        </div>

        <div className={styles.offreGrille}>
          {/* Premier écran : étiquette, H1, résumé avec le prix, bouton principal, écrire, téléphone */}
          <header className={styles.offreEntete}>
            {data.etiquette && <p className={styles.offreEtiquette}>{data.etiquette}</p>}
            {data.accroche && <p className={styles.offreBulle}>{data.accroche}</p>}
            <h1 className={styles.ficheH1}>{data.h1}</h1>
            {data.sousTitre && <p className={styles.offreSousTitre}>{data.sousTitre}</p>}
            <p className={styles.ficheResume}>{md(data.resume, 'resume')}</p>
            <div className={styles.ficheActions} data-cta-principal>
              <BoutonDiagnostic />
            </div>
            {data.sousBouton && <p className={styles.offreSousBouton}>{data.sousBouton}</p>}
            <p className={styles.offreSecondaire}>
              <Link href={ecrire.href} className="lien-fleche">
                {ecrire.label} <Icon name="arrow" size={18} />
              </Link>
              <a href={CONTACT.telHref} className={styles.offreTel}>
                <Icon name="phone" size={18} /> {CONTACT.telAffiche}
              </a>
            </p>
            <p className={styles.ficheReassurance}>{REASSURANCE}</p>
            {data.presence && <p className={styles.offrePresence}>{data.presence}</p>}
            {data.lieu && <EnBref ville={data.lieu.ville} zone={data.lieu.zone} />}
            <p className={styles.ficheMaj}>
              <Link href="/a-propos" className={styles.ficheLien}>Aurélien Page</Link> · <time dateTime={data.dates.modified}>Mis à jour en {formatMonthYear(data.dates.modified)}</time>
            </p>
          </header>

          {/* Colonne collante sur bureau : la carte de prix seule. Sous 1 100 px, elle suit le premier écran. */}
          {data.carte && (
            <aside className={styles.offreAside} aria-label="Prix">
              <div className={styles.offreAsideInner}>
                <CartePrix carte={data.carte} />
              </div>
            </aside>
          )}

          <article className={styles.offreContenu}>
            <nav aria-label="Sommaire" className={styles.offreSommaireBureau}>
              <p className={styles.ficheSommaireTitre}>Sur cette page</p>
              {sommaireListe}
            </nav>
            <details className={styles.offreSommaireMobile}>
              <summary>Sur cette page</summary>
              <nav aria-label="Sommaire">{sommaireListe}</nav>
            </details>

            {data.blocs.map((b, i) => {
              if (b.type === 'section') return <OffreSectionBloc key={b.id} sec={b} />
              if (b.type === 'bandeau')
                return (
                  <div key={`bandeau-${i}`} className={styles.offreBandeau}>
                    <p className={styles.offreBandeauTexte}>{insecables(b.texte)}</p>
                    <BoutonDiagnostic />
                  </div>
                )
              if (b.type === 'qui-repond')
                return (
                  <Fragment key={`qui-${i}`}>
                  <aside aria-labelledby="qui-repond" className={styles.offreQui}>
                    <h2 id="qui-repond" className={styles.offreQuiTitre}>{b.titre ?? 'Qui répond ?'}</h2>
                    <div className={b.photo ? styles.offreQuiCorps : undefined}>
                      {b.photo && (
                        <Image src="/aurelien-illustre.jpg" alt="Portrait dessiné d'Aurélien Page" width={72} height={72} className={styles.offreQuiPhoto} />
                      )}
                      <p className={styles.fichePara}>{md(b.texte, 'qui')}</p>
                    </div>
                    {b.mention && (
                      <p className={styles.offreQuiMention}>{insecables(b.mention.texte)}</p>
                    )}
                    <Link href="/a-propos" className="lien-fleche">
                      Mon parcours <Icon name="arrow" size={18} />
                    </Link>
                  </aside>
                  {data.lieu && <IlsEnParlent />}
                  </Fragment>
                )
              return (
                <section key={b.id} aria-labelledby={b.id} className={styles.ficheBloc}>
                  <h2 id={b.id} className={styles.ficheH2}>{b.titre}</h2>
                  <ol className={styles.ficheEtapes}>
                    {b.etapes.map((e, n) => (
                      <li key={e.titre} className={styles.ficheEtape}>
                        <span className={styles.ficheNum} aria-hidden="true">{n + 1}</span>
                        <div>
                          <h3 className={styles.ficheH3}>{e.titre}</h3>
                          <p className={styles.fichePara}>{md(e.texte, `${b.id}-${n}`)}</p>
                          <p className={styles.ficheEtapeMeta}>
                            {e.duree && <span><strong>Durée :</strong> {md(e.duree, `${b.id}-du-${n}`)}</span>}
                            <span><strong>Livrable :</strong> {md(e.livrable, `${b.id}-li-${n}`)}</span>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )
            })}

            <section aria-labelledby="faq" className={styles.ficheBloc}>
              <h2 id="faq" className={styles.ficheH2}>Questions fréquentes</h2>
              {data.faq.map((f, i) => (
                <details key={f.q} className="faq">
                  <summary>{f.q}</summary>
                  <p className={styles.fichePara}>{md(f.a, `faq-${i}`)}</p>
                </details>
              ))}
            </section>

            <section aria-labelledby="liens" className={styles.ficheBloc}>
              <h2 id="liens" className={styles.ficheH2}>Pour aller plus loin</h2>
              <ul className={styles.ficheListe}>
                {data.liens.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.ficheLien}>{insecables(l.label)}</Link>
                  </li>
                ))}
              </ul>
              {data.renvoi && <p className={styles.fichePara}>{md(data.renvoi, 'renvoi')}</p>}
            </section>
          </article>
        </div>

        {/* Maillage du dossier (lib/cocons.ts) : mère, filles, villes voisines, dossiers voisins */}
        <CoconNav path={data.path} variante="offre" />

        {/* Bandeau final commun (refonte/textes-lot-1.md, partie 8.4). Dessin à partir de 1 100 px seulement. */}
        <section className={styles.final} aria-labelledby="final-titre">
          <div className={`${styles.finalInner} ${dessinFinal ? '' : styles.finalSansDessin}`}>
            {dessinFinal && (
              <div className={styles.finalDessin}>
                <Illustration
                  nom="diagnostic-offert"
                  alt="Dessin : Aurélien Page échange en visio avec une commerçante pendant un diagnostic de 30 minutes."
                  sizes="16rem"
                />
              </div>
            )}
            <div>
              <h2 id="final-titre" className={styles.finalTitre}>On en parle 30 minutes ?</h2>
              <p className={styles.finalSous}>Un échange offert, en visio ou par téléphone, pour savoir par quoi commencer.</p>
              <ul className={styles.finalListe}>
                {(data.listeFinale ?? LISTE_FINALE).map((l) => (
                  <li key={l}>
                    <Icon name="check" size={20} />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.finalActions}>
              <BoutonDiagnostic variante="sombre" />
              <p className={styles.finalReassurance}>{REASSURANCE}</p>
              <Link href={ecrire.href} className={styles.finalLien}>{ecrire.label}</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

import Link from 'next/link'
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
import { SITE_URL, personRef, breadcrumbSchema, pageGraph, faqNode, webPageNode, plainText, type Crumb } from '@/lib/schema'
import { formatMonthYear, type ContentDates } from '@/lib/content-dates'
import { getCoconsDeFiche } from '@/lib/cocons'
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

const md = (s: string, key: string | number) => renderInline(s, key)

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
      <main className={styles.ficheMain}>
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
                <span className={styles.srOnly}> (ouvre Calendly dans un nouvel onglet)</span>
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
            {!data.path.startsWith('/consultant-seo-') && data.path !== '/zones-intervention' && (
              <p className={styles.ficheLocal}>
                En local : <Link href="/consultant-seo-laval" className={styles.ficheLien}>Laval</Link>
                {' · '}<Link href="/consultant-seo-rennes" className={styles.ficheLien}>Rennes</Link>
                {' · '}<Link href="/consultant-seo-bretagne" className={styles.ficheLien}>Bretagne</Link>
                {' · '}<Link href="/consultant-seo-pays-de-la-loire" className={styles.ficheLien}>Pays de la Loire</Link>
                {' · '}<Link href="/zones-intervention" className={styles.ficheLien}>toutes les zones d&apos;intervention</Link>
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
   Premier écran court (H1, prix, bouton), carte de prix dans une colonne
   collante sur bureau, blocs dans l'ordre donné par la page, bandeau au
   milieu, FAQ, trois liens, bandeau final. Un seul bouton jaune par écran.
   ========================================================================== */

const REASSURANCE = '30 min · visio ou téléphone · offert · réponse sous 48 h ouvrées'
const LISTE_FINALE = [
  'Où vous en êtes sur Google et dans les IA',
  "Les deux ou trois actions qui comptent d'abord",
  'Si un audit ou la publicité vous serait utile, et à quel prix',
]

export interface OffreLien {
  href: string
  label: string
}

export interface OffreIllustration {
  nom: NomIllustration
  alt: string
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
  /** Listes titrées (H3), par exemple « Pour vous si » et « Pas pour vous si » */
  groupes?: { titre: string; liste: string[] }[]
  /** Sans colonnes : tableau à deux colonnes, la première en en-tête de ligne */
  tableau?: { colonnes?: string[]; lignes: string[][] }
  suite?: string[]
  /** Lien bordé (jamais un deuxième bouton jaune) */
  lien?: OffreLien
  /** Mention TVA sous le bloc de prix */
  tva?: boolean
  illustration?: OffreIllustration
  /** Encart en H3 à la fin de la section (ex. relevé sur la page Rennes) */
  encart?: { titre: string; paragraphes: string[]; lien?: OffreLien; illustration?: OffreIllustration }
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
}

export type OffreBloc = OffreSection | OffreDeroule | OffreBandeau | OffreQuiRepond

export interface OffreCarte {
  titre: string
  groupes: { titre?: string; lignes: { label: string; prix: string; detail?: string }[] }[]
}

export interface OffreData {
  path: string
  parent: Crumb
  /** Nom court pour le fil d'Ariane */
  nom: string
  /** Étiquette au-dessus du H1 (lieu ou famille d'offre) */
  etiquette?: string
  /** Bulle « Je veux… » au-dessus du H1, dans la voix du client */
  accroche?: string
  h1: string
  /** Résumé de 40 à 60 mots, prix ferme dans la première phrase */
  resume: string
  /** Lien téléphone à côté du bouton principal (par défaut : oui) */
  telephone?: boolean
  sousBouton?: string
  /** Action secondaire en lien texte (« Écrire en deux lignes ») */
  secondaire?: OffreLien
  /** Phrase de présence réelle (pages de lieu) */
  presence?: string
  /** Dessin de la colonne collante */
  illustration?: OffreIllustration
  carte: OffreCarte
  blocs: OffreBloc[]
  faq: { q: string; a: string }[]
  liens: OffreLien[]
  /** Ligne de renvoi vers l'offre voisine, en Markdown */
  renvoi?: string
  /** Liste du bandeau final, si elle change (page publicité) */
  listeFinale?: string[]
  /** Nœud Service (sans @context, provider ni url : ajoutés ici) */
  schema: Record<string, unknown>
  noeuds?: Record<string, unknown>[]
  dates: ContentDates
}

function BoutonDiagnostic({ sombre = false }: { sombre?: boolean }) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn ${sombre ? 'btn-sombre' : 'btn-primaire'}`}>
      Réserver mon diagnostic offert
      <span className={styles.srOnly}> (ouvre Calendly dans un nouvel onglet)</span>
    </a>
  )
}

function OffreTable({ id, tableau }: { id: string; tableau: NonNullable<OffreSection['tableau']> }) {
  const cell = (c: string, i: number, j: number) => md(c, `${id}-t-${i}-${j}`)
  return (
    <div className={tableau.colonnes ? styles.ficheTableWrap : styles.offreTableLignes}>
      <table className="tableau">
        {tableau.colonnes && (
          <thead>
            <tr>
              {tableau.colonnes.map((c, j) =>
                c ? <th key={j} scope="col">{c}</th> : <td key={j} aria-hidden="true" />,
              )}
            </tr>
          </thead>
        )}
        <tbody>
          {tableau.lignes.map((ligne, i) => (
            <tr key={i}>
              {ligne.map((c, j) =>
                j === 0 ? <th key={j} scope="row">{cell(c, i, j)}</th> : <td key={j}>{cell(c, i, j)}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function OffreSectionBloc({ sec }: { sec: OffreSection }) {
  const Liste = sec.numerotee ? 'ol' : 'ul'
  return (
    <section aria-labelledby={sec.id} className={styles.ficheBloc}>
      <h2 id={sec.id} className={styles.ficheH2}>{sec.titre}</h2>
      {sec.illustration && (
        <div className={styles.offreIllustration}>
          <Illustration nom={sec.illustration.nom} alt={sec.illustration.alt} sizes="(min-width: 1100px) 46rem, 100vw" />
        </div>
      )}
      {sec.chapeau && <p className={styles.offreChapeau}>{md(sec.chapeau, `${sec.id}-ch`)}</p>}
      {(sec.paragraphes ?? []).map((p, i) => (
        <p key={i} className={styles.fichePara}>{md(p, `${sec.id}-p-${i}`)}</p>
      ))}
      {sec.tableau && <OffreTable id={sec.id} tableau={sec.tableau} />}
      {sec.liste && (
        <Liste className={styles.ficheListe}>
          {sec.liste.map((l, i) => (
            <li key={i}>{md(l, `${sec.id}-l-${i}`)}</li>
          ))}
        </Liste>
      )}
      {(sec.groupes ?? []).map((g, gi) => (
        <div key={g.titre}>
          <h3 className={styles.ficheH3}>{g.titre}</h3>
          <ul className={styles.ficheListe}>
            {g.liste.map((l, i) => (
              <li key={i}>{md(l, `${sec.id}-g-${gi}-${i}`)}</li>
            ))}
          </ul>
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
          {sec.encart.illustration && (
            <div className={styles.offreIllustration}>
              <Illustration nom={sec.encart.illustration.nom} alt={sec.encart.illustration.alt} sizes="(min-width: 1100px) 46rem, 100vw" />
            </div>
          )}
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
    </section>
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
      <JsonLd schema={pageGraph(page, mainSchema, faqNode(data.faq), crumbs, ...(data.noeuds || []))} />
      <main className={styles.ficheMain}>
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
          {/* Premier écran : étiquette, H1, résumé avec le prix, bouton principal */}
          <header className={styles.offreEntete}>
            {data.etiquette && <p className={styles.offreEtiquette}>{data.etiquette}</p>}
            {data.accroche && <p className={styles.offreBulle}>{data.accroche}</p>}
            <h1 className={styles.ficheH1}>{data.h1}</h1>
            <p className={styles.ficheResume}>{md(data.resume, 'resume')}</p>
            <div className={styles.ficheActions} data-cta-principal>
              <BoutonDiagnostic />
              {data.telephone !== false && (
                <a href={CONTACT.telHref} className={styles.offreTel}>
                  <Icon name="phone" size={18} /> {CONTACT.telAffiche}
                </a>
              )}
            </div>
            {data.sousBouton && <p className={styles.offreSousBouton}>{data.sousBouton}</p>}
            {data.secondaire && (
              <p className={styles.offreSecondaire}>
                <Link href={data.secondaire.href} className="lien-fleche">
                  {data.secondaire.label} <Icon name="arrow" size={18} />
                </Link>
              </p>
            )}
            <p className={styles.ficheReassurance}>{REASSURANCE}</p>
            {data.presence && <p className={styles.offrePresence}>{data.presence}</p>}
            <p className={styles.ficheMaj}>
              <Link href="/a-propos" className={styles.ficheLien}>Aurélien Page</Link> · <time dateTime={data.dates.modified}>Mis à jour en {formatMonthYear(data.dates.modified)}</time>
            </p>
          </header>

          {/* Colonne collante sur bureau : dessin et carte de prix. Sous 1 100 px, elle suit le résumé. */}
          <aside className={styles.offreAside} aria-label="Prix">
            <div className={styles.offreAsideInner}>
              {data.illustration && (
                <div className={styles.offreAsideDessin}>
                  <Illustration nom={data.illustration.nom} alt={data.illustration.alt} prioritaire sizes="(min-width: 1100px) 20rem, 100vw" />
                </div>
              )}
              <div className={styles.carte}>
                <p className={styles.carteTitre}>{data.carte.titre}</p>
                {data.carte.groupes.map((g, gi) => (
                  <div key={gi} className={styles.carteGroupe}>
                    {g.titre && <p className={styles.carteGroupeTitre}>{g.titre}</p>}
                    <dl className={styles.carteLignes}>
                      {g.lignes.map((l) => (
                        <div key={l.label} className={styles.carteLigne}>
                          <dt>{l.label}</dt>
                          <dd>
                            <span className={styles.cartePrix}>{l.prix}</span>
                            {l.detail && <span className={styles.carteDetail}>{l.detail}</span>}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
                <p className={styles.carteTva}>{TVA}</p>
              </div>
            </div>
          </aside>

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
                    <p className={styles.offreBandeauTexte}>{b.texte}</p>
                    <BoutonDiagnostic />
                  </div>
                )
              if (b.type === 'qui-repond')
                return (
                  <aside key={`qui-${i}`} aria-labelledby="qui-repond" className={styles.offreQui}>
                    <h2 id="qui-repond" className={styles.offreQuiTitre}>Qui répond ?</h2>
                    <p className={styles.fichePara}>{md(b.texte, 'qui')}</p>
                    <Link href="/a-propos" className="lien-fleche">
                      Mon parcours <Icon name="arrow" size={18} />
                    </Link>
                  </aside>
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
                            <span><strong>Durée :</strong> {md(e.duree, `${b.id}-du-${n}`)}</span>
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
                    <Link href={l.href} className={styles.ficheLien}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              {data.renvoi && <p className={styles.fichePara}>{md(data.renvoi, 'renvoi')}</p>}
            </section>
          </article>
        </div>

        {/* Bandeau final commun (refonte/textes-lot-1.md, partie 8.4) */}
        <section className={styles.final} aria-labelledby="final-titre">
          <div className={styles.finalInner}>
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
              <BoutonDiagnostic sombre />
              <p className={styles.finalReassurance}>{REASSURANCE}</p>
              <Link href="/contact#formulaire" className={styles.finalLien}>Écrire en deux lignes</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

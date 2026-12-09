import Image from 'next/image'
import { CALENDLY_URL, REASSURANCE } from '@/components/DiagnosticCTA'
import Contact from '@/components/Contact'
import Icon from '@/components/Icon'
import Illustration from '@/components/Illustration'
import { GererCookies } from '@/components/Consentement'
import { CONTACT } from '@/config/contact'
import { LANCEMENT, TVA } from '@/lib/fiche-commun'
// Même gabarit visuel que les autres pages Google Ads (/audit-geo-ia, /visibilite-organisme-de-formation)
import styles from '@/app/audit-geo-ia/page.module.css'

// Gabarit des pages d'atterrissage Google Ads de la campagne « SEO Local Laval Rennes St-Malo » (décembre 2026).
// Règles : noindex et hors sitemap (lib/indexation.ts), pas de menu ni de lien de navigation, un seul objectif
// (diagnostic offert), formulaire en second choix, téléphone dans la barre du haut.
// Aucun chiffre, client ni témoignage inventé : prix et faits repris des pages locales du site.

export interface Carte {
  titre: string
  texte: string
}

export interface LandingLocaleData {
  /** Petite ligne au-dessus du H1, ex. « Laval et Mayenne · sur place ou en visio » */
  surtitre: string
  /** Reprend le mot-clé de l'annonce */
  h1: string
  resume: string
  preuves: string[]
  situations: Carte[]
  /** Section « où j'interviens » propre à la zone */
  zone: { titre: string; paragraphes: string[] }
  etapes: { titre: string; duree: string; texte: string }[]
  faq: { q: string; a: string }[]
  /** Dernière phrase du bloc final */
  chapeauFinal: string
}

const CALENDRIER = ' (ouvre le calendrier de réservation)'
const NBSP = ' '

const RELEVE = [
  'Vos positions sur 20 recherches locales, choisies avec vous',
  'L’état de votre fiche Google',
  '10 questions de vos clients posées à 3 IA, avec les sites cités',
  'La comparaison avec 3 concurrents',
  '5 actions classées par priorité, un PDF et un appel de 30 minutes',
]

const AUDIT = [
  'Technique : exploration, indexation, vitesse, accès des robots',
  'Contenus et mots-clés : les pages qui manquent, celles à reprendre',
  'Présence locale : fiche Google, avis, coordonnées',
  'Citations dans les IA face à vos concurrents',
  'Un plan d’action classé par effet et par effort, restitué en réunion',
]

function BoutonDiagnostic({ principal = false }: { principal?: boolean }) {
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primaire"
      {...(principal ? { 'data-cta-principal': '' } : {})}
    >
      Réserver mon diagnostic offert
      <span className={styles.srOnly}>{CALENDRIER}</span>
    </a>
  )
}

export default function LandingLocale({ data }: { data: LandingLocaleData }) {
  return (
    <>
      <header className={styles.barre}>
        <div className={styles.barreInner}>
          <p className={styles.marque}>
            Aurélien Page
            <span className={styles.marqueSous}>Consultant SEO et GEO</span>
          </p>
          <a href={CONTACT.telHref} className={styles.tel}>
            <Icon name="phone" size={18} /> {CONTACT.telAffiche}
          </a>
        </div>
      </header>

      <main id="contenu" className={styles.main}>
        {/* 1. Promesse */}
        <section className={styles.hero} aria-labelledby="titre">
          <div className={styles.heroInner}>
            <div className={styles.heroTexte}>
              <p className={styles.surtitre}>{data.surtitre}</p>
              <h1 id="titre" className={styles.h1}>{data.h1}</h1>
              <p className={styles.resume}>{data.resume}</p>
              <div className={styles.actions}>
                <BoutonDiagnostic principal />
                <a href="#demande" className="btn btn-secondaire">
                  Écrire en deux lignes
                </a>
              </div>
              <p className={styles.reassurance}>{REASSURANCE}</p>
              <ul className={styles.preuves} aria-label="En bref">
                {data.preuves.map((p) => (
                  <li key={p}><Icon name="check" size={18} /> {p}</li>
                ))}
              </ul>
            </div>
            <Illustration
              nom="releve-visibilite"
              alt="Dessin : Aurélien Page surligne un rapport, entouré de feuilles imprimées : une carte de recherche locale, un classement et des réponses d'IA."
              prioritaire
              sizes="(min-width: 900px) 520px, 100vw"
              className={styles.heroDessin}
            />
          </div>
        </section>

        {/* 2. Pour qui */}
        <section className={styles.bloc} aria-labelledby="situations">
          <div className={styles.inner}>
            <h2 id="situations" className={styles.h2}>{`Vous vous reconnaissez${NBSP}?`}</h2>
            <ul className={styles.cartes}>
              {data.situations.map((s) => (
                <li key={s.titre} className={styles.carte}>
                  <p className={styles.carteTitre}>{s.titre}</p>
                  <p className={styles.para}>{s.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Ce que vous obtenez */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="offres">
          <div className={styles.inner}>
            <h2 id="offres" className={styles.h2}>Ce que vous obtenez, et à quel prix</h2>
            <div className={styles.offres}>
              <div className={styles.offre}>
                <p className={styles.offreNom}>Relevé de visibilité</p>
                <p className={styles.offrePrix}>190 €</p>
                <p className={styles.offreFor}>Pour savoir où vous en êtes, avant de vous engager.</p>
                <ul className={styles.liste}>
                  {RELEVE.map((l) => (
                    <li key={l}><Icon name="check" size={18} /> {l}</li>
                  ))}
                </ul>
                <p className={styles.offreDelai}>Livré sous 5 jours ouvrés.</p>
              </div>
              <div className={`${styles.offre} ${styles.offreForte}`}>
                <p className={styles.offreNom}>Audit SEO et GEO</p>
                <p className={styles.offrePrix}>790 €</p>
                <p className={styles.offreFor}>Pour savoir ce qui vous freine sur Google et dans les IA, et quoi faire d’abord.</p>
                <ul className={styles.liste}>
                  {AUDIT.map((l) => (
                    <li key={l}><Icon name="check" size={18} /> {l}</li>
                  ))}
                </ul>
                <p className={styles.offreDelai}>Délai annoncé pendant le diagnostic offert, avant tout engagement.</p>
              </div>
            </div>
            <p className={styles.mention}>
              Ensuite, si vous le souhaitez : suivi mensuel à 390 € par mois pour un site vitrine local, 790 € par
              mois pour un site plus grand ou un marché plus disputé. Le relevé est déduit de l’audit commandé sous
              30 jours. {LANCEMENT} {TVA}
            </p>
            <div className={styles.centre}>
              <BoutonDiagnostic />
            </div>
          </div>
        </section>

        {/* 4. Zone */}
        <section className={styles.bloc} aria-labelledby="zone">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="zone" className={styles.h2}>{data.zone.titre}</h2>
            {data.zone.paragraphes.map((p) => (
              <p key={p} className={styles.para}>{p}</p>
            ))}
          </div>
        </section>

        {/* 5. Déroulé */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="deroule">
          <div className={styles.inner}>
            <h2 id="deroule" className={styles.h2}>{`Comment ça se passe${NBSP}?`}</h2>
            <ol className={styles.etapes}>
              {data.etapes.map((e, i) => (
                <li key={e.titre} className={styles.etape}>
                  <span className={styles.etapeNum} aria-hidden="true">{i + 1}</span>
                  <p className={styles.carteTitre}>{e.titre}</p>
                  <p className={styles.etapeDuree}>{e.duree}</p>
                  <p className={styles.para}>{e.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Qui répond */}
        <section className={styles.bloc} aria-labelledby="qui">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="qui" className={styles.h2}>{`Qui s’occupe de votre site${NBSP}?`}</h2>
            <div className={styles.auteur}>
              <Image src="/aurelien-illustre.jpg" alt="Portrait dessiné d'Aurélien Page" width={72} height={72} className={styles.photo} />
              <div>
                <p className={styles.para}>
                  <strong>Aurélien Page</strong>, consultant SEO depuis 2020, ancien journaliste web. Je travaille
                  seul, entre Rennes et Laval : vous avez un seul interlocuteur, du diagnostic au suivi.
                </p>
                <p className={styles.para}>
                  Pour mesurer votre présence dans les réponses des IA, j’utilise Balise, un outil que j’ai construit.
                  Je ne promets ni première place ni citation. Je vous dis ce qui vous freine, quoi corriger d’abord,
                  et je mesure si les actions ont porté.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Questions */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="faq">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="faq" className={styles.h2}>Vos questions</h2>
            <div className={styles.faq}>
              {data.faq.map((f) => (
                <details key={f.q} className={styles.question}>
                  <summary className={styles.questionTitre}>{f.q}</summary>
                  <p className={styles.para}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Appel final et formulaire */}
        <section id="demande" className={styles.final} aria-labelledby="final">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="final" className={styles.h2Final}>Commençons par 30 minutes</h2>
            <p className={styles.chapeauFinal}>{data.chapeauFinal}</p>
            <div className={styles.centre}>
              <BoutonDiagnostic />
              <p className={styles.reassuranceFinal}>{REASSURANCE}</p>
              <p className={styles.reassuranceFinal}>
                Ou appelez-moi : <a href={CONTACT.telHref}>{CONTACT.telAffiche}</a>
              </p>
            </div>
          </div>
          <div className={`${styles.inner} ${styles.etroit} ${styles.formulaire}`}>
            <Contact besoinInitial="seo-geo" />
          </div>
        </section>
      </main>

      <footer className={styles.pied}>
        <div className={styles.inner}>
          <p>
            Aurélien PAGE, entrepreneur individuel · SIRET 823 524 731 00036 · {TVA}
          </p>
          <p className={styles.piedLiens}>
            <a href="/mentions-legales">Mentions légales et cookies</a>
            <span aria-hidden="true"> · </span>
            <GererCookies className={styles.piedBouton} />
          </p>
        </div>
      </footer>
    </>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import { robotsFor } from '@/lib/indexation'
import { seoTitle } from '@/lib/titles'
import { CALENDLY_URL, REASSURANCE } from '@/components/DiagnosticCTA'
import Contact from '@/components/Contact'
import Icon from '@/components/Icon'
import Illustration from '@/components/Illustration'
import { GererCookies } from '@/components/Consentement'
import { CONTACT } from '@/config/contact'
import { TVA } from '@/lib/fiche-commun'
// Même gabarit que la page d'annonce GEO : une seule feuille de style pour les pages Google Ads
import styles from '../audit-geo-ia/page.module.css'

// Page d'atterrissage des annonces Google Ads, campagne « GEO France », groupe « Organismes de formation » (décembre 2026).
// Mots-clés servis : référencement, SEO, publicité, Google Ads et marketing pour organisme de formation.
// Règles : noindex et hors sitemap (lib/indexation.ts), pas de menu, un seul objectif (diagnostic offert).
// Faits repris de /organismes-de-formation : employeur jamais nommé, jamais « agence », aucune promesse d'inscrits,
// budget Google Ads distinct des honoraires.

const PATH = '/visibilite-organisme-de-formation'
const TITLE = 'Organisme de formation : référencement et Google Ads'
const DESCRIPTION =
  'Vos formations trouvées sur Google et citées par les IA. Référencement et Google Ads pour organismes de formation, par un consultant qui connaît le métier.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  ...robotsFor(PATH),
}

// Sources officielles, consultées le 02/12/2026 (mêmes références que /organismes-de-formation)
const SRC_L6323_8_1 = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047666673'
const SRC_L6352_13 = 'https://code.travail.gouv.fr/code-du-travail/l6352-13'
const SRC_CGU_MCF =
  "https://of.moncompteformation.gouv.fr/espace-public/sites/of/files/2026-10/Conditions-generales-d'utilisation_V16.pdf"

const CALENDRIER = ' (ouvre le calendrier de réservation)'

const SITUATIONS = [
  {
    titre: 'Des fiches formation qui ne sortent pas',
    texte: 'Elles reprennent le programme, mais pas les mots que tapent vos clients : le métier, la ville, « à distance », « en intra ».',
  },
  {
    titre: 'Un Google Ads qui dépense sans dire pour quoi',
    texte: 'Des clics sur « formation gratuite » ou sur des offres d’emploi. Personne ne sait quelle formation en a profité.',
  },
  {
    titre: 'Des demandes de devis sans origine',
    texte: 'Une demande intra arrive par mail. Vient-elle de Google, d’une annonce, d’une IA ou d’un salon ? Impossible à dire.',
  },
]

const LEVIERS = [
  {
    nom: 'Google Ads',
    pour: 'Pour une session proche qui manque d’inscrits, ou une formation nouvelle.',
    points: [
      'Un compte organisé formation par formation',
      'Mots-clés et exclusions : fini les clics sur « gratuit » ou « emploi »',
      'Annonces relues au regard des règles de Mon Compte Formation',
      'Devis, demandes d’information et appels suivis',
      'Un rapport chaque mois, formation par formation',
    ],
    prix: 'Suivi dès 290 € par mois. Mise en place offerte avec au moins 3 mois de suivi. Le budget publicitaire est payé directement à Google, sans marge de ma part.',
  },
  {
    nom: 'Référencement Google et IA',
    pour: 'Pour le catalogue, toute l’année, sur Google et dans les réponses de ChatGPT ou Gemini.',
    points: [
      'Les recherches de vos clients, formation par formation',
      'Fiches formation reprises : public, durée, modalités, lieu, financement',
      'Fiche Google et cohérence avec vos autres présences en ligne',
      'Les questions de vos clients posées aux IA, et qui elles citent',
      'Un plan d’action classé, puis le travail fait chaque mois',
    ],
    prix: 'Relevé de visibilité 190 €, audit SEO et GEO 790 €, suivi 390 € ou 790 € par mois, sans engagement.',
  },
]

const REGLES = [
  {
    texte: 'Pas de prospection des titulaires d’un compte CPF par téléphone, message, courriel ou réseaux sociaux.',
    source: { label: 'Code du travail, art. L. 6323-8-1', href: SRC_L6323_8_1 },
  },
  {
    texte: 'Pas de formation présentée comme « gratuite » ou « 100 % prise en charge » dans les annonces.',
    source: { label: 'Conditions de Mon Compte Formation, v16', href: SRC_CGU_MCF },
  },
  {
    texte: 'Aucune mention qui induise en erreur sur le contenu, les modalités ou le financement d’une formation.',
    source: { label: 'Code du travail, art. L. 6352-13', href: SRC_L6352_13 },
  },
]

const ETAPES = [
  {
    titre: 'Diagnostic offert',
    duree: '30 minutes, en visio ou par téléphone',
    texte: 'Vous me dites quelles formations comptent le plus et quelles sessions sont à remplir. Je vous donne 2 ou 3 actions prioritaires.',
  },
  {
    titre: 'La mesure',
    duree: 'relevé ou audit',
    texte: 'Où vous sortez sur Google, ce que répondent les IA, ce que font vos concurrents, d’où viennent vos demandes aujourd’hui.',
  },
  {
    titre: 'Le travail, chaque mois',
    duree: 'sans engagement',
    texte: 'Campagnes, fiches réécrites, contenus, fiche Google. Je le fais moi-même, puis je vous montre ce qui a bougé, formation par formation.',
  },
]

const FAQ = [
  {
    q: 'Google Ads est-il utile pour remplir une session de formation ?',
    a: 'Oui, quand le temps presse. Vos annonces s’affichent dès la mise en ligne de la campagne, alors que le référencement demande des mois. Je ne promets aucun nombre d’inscrits : je mesure les demandes de devis, d’information et les appels, formation par formation.',
  },
  {
    q: 'Un organisme de formation peut-il faire de la publicité pour des formations éligibles au CPF ?',
    a: 'La loi interdit de prospecter les titulaires d’un compte CPF par téléphone, message, courriel ou réseaux sociaux. Lors des débats, le rapporteur a précisé qu’elle n’entendait pas interdire la promotion des formations sur internet. Une annonce ne doit pas présenter une formation comme gratuite. Pour un doute juridique, votre conseil tranche.',
  },
  {
    q: 'Combien ça coûte ?',
    a: 'Le relevé de visibilité coûte 190 €, l’audit SEO et GEO 790 € pour un catalogue jusqu’à 30 fiches, le suivi 390 € ou 790 € par mois. Pour Google Ads, le suivi coûte 290 € par mois jusqu’à 1 500 € de budget, mise en place offerte avec au moins 3 mois. Mes prix ne comportent pas de TVA : pour un organisme exonéré, ils coûtent ce qui est écrit.',
  },
  {
    q: 'Combien de temps avant de recevoir des demandes ?',
    a: 'Avec Google Ads, dès la mise en ligne de la campagne, après validation par Google. En référencement, comptez plusieurs mois : je conseille 3 mois de suivi avant un premier bilan. Je ne promets ni position, ni citation, ni nombre d’inscrits.',
  },
  {
    q: 'Vous occupez-vous de Qualiopi ?',
    a: 'Non. Je ne prépare pas l’audit et je ne remplace pas votre référent qualité. Je vérifie que vos fiches affichent ce que vos clients cherchent et ce que la certification vous demande de publier, comme les indicateurs de résultats.',
  },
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

export default function Page() {
  return (
    <>
      <header className={styles.barre}>
        <div className={styles.barreInner}>
          <p className={styles.marque}>
            Aurélien Page
            <span className={styles.marqueSous}>Consultant SEO, GEO et Google Ads</span>
          </p>
          <a href={CONTACT.telHref} className={styles.tel}>
            <Icon name="phone" size={18} /> {CONTACT.telAffiche}
          </a>
        </div>
      </header>

      <main id="contenu" className={styles.main} data-bandeau-bas>
        {/* 1. Promesse */}
        <section className={styles.hero} aria-labelledby="titre">
          <div className={styles.heroInner}>
            <div className={styles.heroTexte}>
              <p className={styles.surtitre}>Organismes de formation · partout en France</p>
              <h1 id="titre" className={styles.h1}>
                Référencement et Google Ads pour organisme de formation
              </h1>
              <p className={styles.resume}>
                Quand une entreprise ou un salarié cherche votre formation, sur Google ou auprès d’une IA, votre
                organisme doit sortir. Je vous dis pourquoi il n’y est pas, puis je travaille vos formations une par
                une. <strong>Je connais le métier : plus de 5 ans en organisme de formation.</strong>
              </p>
              <div className={styles.actions}>
                <BoutonDiagnostic principal />
                <a href="#demande" className="btn btn-secondaire">
                  Écrire en deux lignes
                </a>
              </div>
              <p className={styles.reassurance}>{REASSURANCE}</p>
              <ul className={styles.preuves} aria-label="En bref">
                <li><Icon name="check" size={18} /> Plus de 5 ans en organisme de formation</li>
                <li><Icon name="check" size={18} /> Règles CPF et Qualiopi connues</li>
                <li><Icon name="check" size={18} /> Prix affichés, sans engagement</li>
                <li><Icon name="check" size={18} /> Un seul interlocuteur, qui fait le travail</li>
              </ul>
            </div>
            <Illustration
              nom="suivi-mensuel"
              alt="Dessin : Aurélien Page présente un plan d'action à deux personnes autour d'une table, devant une fenêtre donnant sur une ville en bord de mer."
              prioritaire
              sizes="(min-width: 900px) 520px, 100vw"
              className={styles.heroDessin}
            />
          </div>
        </section>

        {/* 2. Pour qui */}
        <section className={styles.bloc} aria-labelledby="situations">
          <div className={styles.inner}>
            <h2 id="situations" className={styles.h2}>Vous vous reconnaissez ?</h2>
            <ul className={styles.cartes}>
              {SITUATIONS.map((s) => (
                <li key={s.titre} className={styles.carte}>
                  <p className={styles.carteTitre}>{s.titre}</p>
                  <p className={styles.para}>{s.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Ce que vous obtenez */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="leviers">
          <div className={styles.inner}>
            <h2 id="leviers" className={styles.h2}>Deux leviers, choisis formation par formation</h2>
            <div className={styles.offres}>
              {LEVIERS.map((l, i) => (
                <div key={l.nom} className={`${styles.offre} ${i === 0 ? styles.offreForte : ''}`}>
                  <p className={styles.offreNom}>{l.nom}</p>
                  <p className={styles.offreFor}>{l.pour}</p>
                  <ul className={styles.liste}>
                    {l.points.map((p) => (
                      <li key={p}><Icon name="check" size={18} /> {p}</li>
                    ))}
                  </ul>
                  <p className={styles.offreDelai}>{l.prix}</p>
                </div>
              ))}
            </div>
            <p className={styles.mention}>{TVA}</p>
            <div className={styles.centre}>
              <BoutonDiagnostic />
            </div>
          </div>
        </section>

        {/* 4. Enjeu : des annonces conformes */}
        <section className={styles.bloc} aria-labelledby="regles">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="regles" className={styles.h2}>Des annonces qui respectent les règles de la formation</h2>
            <p className={styles.para}>
              La publicité d’un organisme de formation a ses propres règles. Je les vérifie avant chaque mise en ligne.
            </p>
            <ul className={styles.liste}>
              {REGLES.map((r) => (
                <li key={r.texte}>
                  <Icon name="check" size={18} />
                  <span>
                    {r.texte}{' '}
                    <a href={r.source.href} target="_blank" rel="noopener noreferrer">
                      {r.source.label}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Déroulé */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="deroule">
          <div className={styles.inner}>
            <h2 id="deroule" className={styles.h2}>Comment ça se passe ?</h2>
            <ol className={styles.etapes}>
              {ETAPES.map((e, i) => (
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
            <h2 id="qui" className={styles.h2}>Qui s’occupe de vos formations ?</h2>
            <div className={styles.auteur}>
              <Image src="/aurelien-illustre.jpg" alt="Portrait dessiné d'Aurélien Page" width={72} height={72} className={styles.photo} />
              <div>
                <p className={styles.para}>
                  <strong>Aurélien Page</strong>, consultant SEO, GEO et Google Ads. Plus de 5 ans en organisme de
                  formation : je sais ce qu’est une session à remplir, une fiche formation à mettre à jour, une demande
                  intra à rappeler vite.
                </p>
                <p className={styles.para}>
                  Ancien journaliste web, je travaille seul, entre Rennes et Laval, et en visio partout en France. La
                  personne du diagnostic est celle qui fait le travail. Je ne promets ni position, ni citation par une
                  IA, ni nombre d’inscrits.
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
              {FAQ.map((f) => (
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
            <h2 id="final" className={styles.h2Final}>Parlons de vos formations</h2>
            <p className={styles.chapeauFinal}>
              30 minutes offertes pour voir où vos formations sortent, et par quoi commencer : Google Ads, référencement,
              ou les deux.
            </p>
            <div className={styles.centre}>
              <BoutonDiagnostic />
              <p className={styles.reassuranceFinal}>{REASSURANCE}</p>
              <p className={styles.reassuranceFinal}>
                Ou appelez-moi : <a href={CONTACT.telHref}>{CONTACT.telAffiche}</a>
              </p>
            </div>
          </div>
          <div className={`${styles.inner} ${styles.etroit} ${styles.formulaire}`}>
            <Contact />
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

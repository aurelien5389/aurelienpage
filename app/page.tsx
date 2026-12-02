import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA, { CALENDLY_URL, REASSURANCE } from '@/components/DiagnosticCTA'
import TestGeo from '@/components/TestGeo'
import Icon from '@/components/Icon'
import Illustration from '@/components/Illustration'
import JsonLd from '@/components/JsonLd'
import { renderInline } from '@/components/MarkdownRenderer'
import { pageGraph, faqNode, webPageNode } from '@/lib/schema'
import { getContentDates } from '@/lib/content-dates'
import { seoTitle } from '@/lib/titles'
import { FAQ_ACCUEIL } from '@/lib/faq-accueil'
import { LANCEMENT } from '@/lib/fiche-commun'
import styles from './page.module.css'

// Accueil (URL protégée, sujet SEO et GEO). Textes : refonte 2027, lot 1, partie 1.
const TITLE = seoTitle('Consultant SEO et GEO à Laval et Rennes')
const DESCRIPTION =
  'Être trouvé sur Google et cité par les IA quand un client de Rennes ou de Laval cherche votre métier. Prix affichés, diagnostic offert de 30 minutes.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://aurelienpage.fr' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://aurelienpage.fr' },
}

const MENTION_TVA = 'TVA non applicable, article 293 B du CGI.'

const PREUVES: { titre: string; texte: string }[] = [
  { titre: 'Prix affichés.', texte: 'Pas de devis surprise : chaque offre a son prix sur le site.' },
  { titre: 'Conseils sourcés.', texte: "Chaque recommandation s'appuie sur la documentation de Google, Bing, OpenAI ou Anthropic." },
  { titre: 'Mesure outillée.', texte: "Balise, l'outil que j'ai construit, relève ce que les IA répondent sur vos questions." },
  { titre: 'Ancien journaliste web,', texte: 'consultant SEO depuis 2020.' },
]

// Prix : espaces insécables entre les chiffres et devant « € », pour qu'un prix ne se coupe jamais
// Une carte par besoin, chacune avec son dessin (refonte/illustrations) : le dessin montre le travail réel.
const OFFRES: { demande: string; offre: string; prix: string; detail?: string; lien: string; href: string; dessin: string; alt: string }[] = [
  {
    demande: 'Je veux savoir pourquoi je ne sors pas sur Google ni dans les IA.',
    offre: 'Audit SEO et GEO : ce qui bloque, et quoi faire d’abord',
    prix: '790 €',
    lien: 'Voir l’audit SEO et GEO',
    href: '/prestations/consultant-seo-geo',
    dessin: 'releve-visibilite',
    alt: "Dessin : Aurélien Page surligne un rapport de visibilité, avec une carte, un classement et des réponses d'IA.",
  },
  {
    demande: 'Je veux quelqu’un qui suive mon site chaque mois.',
    offre: 'Accompagnement SEO mensuel : fiche Google, une page par mois, sans engagement',
    prix: 'dès 390 €',
    detail: 'par mois pour un site vitrine local, 790 € pour un site plus grand ou un marché plus disputé',
    lien: 'Voir l’accompagnement',
    href: '/accompagnement-seo',
    dessin: 'suivi-mensuel',
    alt: 'Dessin : point mensuel autour d’une table avec une petite équipe, un rapport et une tablette.',
  },
  {
    demande: 'Je veux des demandes dès le mois prochain.',
    offre: 'Publicité Google Ads, mise en place puis suivi',
    prix: 'dès 290 €',
    detail: 'par mois de suivi, mise en place offerte avec au moins 3 mois de suivi (sinon 290 €). Budget publicitaire en plus, payé à Google.',
    lien: 'Voir l’offre Google Ads',
    href: '/consultant-google-ads',
    dessin: 'google-ads',
    alt: 'Dessin : Aurélien Page et un menuisier regardent ensemble un tableau de bord sur un ordinateur, dans l’atelier.',
  },
  {
    demande: 'Je veux que mon équipe sache le faire elle-même.',
    offre: 'Formation SEO et GEO dans vos locaux, sur votre site',
    prix: '890 €',
    detail: 'la journée, jusqu’à 6 personnes',
    lien: 'Voir la formation SEO et GEO',
    href: '/formation-seo',
    dessin: 'atelier-seo-geo',
    alt: 'Dessin : Aurélien Page anime un atelier SEO et GEO au tableau devant cinq participants.',
  },
]

const ETAPES: { titre: string; duree?: string; livrable: string; texte: string }[] = [
  {
    titre: 'Diagnostic offert',
    duree: '30 minutes',
    livrable: '2 ou 3 actions prioritaires',
    texte: 'En visio ou par téléphone. Nous regardons votre site, vos concurrents et ce que vous visez. Je vous dis si un relevé, un audit ou rien du tout vous serait utile.',
  },
  {
    titre: 'Relevé de visibilité (si vous voulez commencer petit)',
    duree: 'livré sous 5 jours ouvrés',
    livrable: 'PDF et appel de 30 minutes',
    texte: '20 recherches locales, votre fiche Google, 10 questions posées à 3 IA, 3 concurrents comparés, 5 actions classées. 190 €.',
  },
  {
    titre: 'Audit SEO et GEO',
    duree: 'délai annoncé pendant le diagnostic offert',
    livrable: 'rapport et plan d’action classé',
    texte: 'Technique, contenus, mots-clés, présence locale, citations dans les IA. Restitution en réunion. 790 €.',
  },
  {
    titre: 'Mise en œuvre ou suivi mensuel',
    duree: 'chaque mois, préavis d’un mois',
    livrable: 'rapport mensuel et appel',
    texte: 'Vous appliquez seul, avec votre équipe, ou avec moi en suivi : 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé.',
  },
]

const POURQUOI: { titre: string; texte: string }[] = [
  {
    titre: 'Je fais le travail moi-même.',
    texte: 'Vous parlez à la personne qui audite, écrit les recommandations et suit les résultats. Pas de commercial, pas de chef de projet entre nous.',
  },
  {
    titre: 'Je source et je mesure.',
    texte: 'Chaque conseil renvoie à la documentation de Google, Bing, OpenAI ou Anthropic, ou à une mesure faite sur votre site. Je ne promets ni position ni nombre de citations.',
  },
  {
    titre: 'Je connais le naturel et le payant.',
    texte: 'Je sais quelles recherches valent un clic payé et lesquelles se gagnent en référencement naturel. Vous évitez de payer pour un trafic que vous pourriez obtenir autrement.',
  },
]

// Dessin du héros : chargé et affiché seulement à partir de 640 px (sources avec `media`) ;
// sous 640 px, l'image de repli est un pixel transparent masqué en CSS : rien n'est téléchargé.
const LARGEURS = [640, 960, 1280]
const srcsetAccueil = (ext: string) => LARGEURS.map((w) => `/illustrations/accueil-${w}.${ext} ${w}w`).join(', ')
const PIXEL_VIDE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
const ALT_ACCUEIL =
  "Dessin à l'encre et à l'aquarelle : Aurélien Page discute avec une dirigeante autour d'un café, près d'une fenêtre qui donne sur une rue à maisons à colombages. Il prend des notes dans un carnet."

export default function HomePage() {
  const dates = getContentDates(['app/page.tsx', 'lib/faq-accueil.ts'])
  const graph = pageGraph(
    webPageNode('/', 'Aurélien Page, consultant SEO et GEO à Laval et Rennes', dates, { mainEntity: { '@id': 'https://aurelienpage.fr/#person' } }),
    faqNode(FAQ_ACCUEIL)
  )

  return (
    <>
      <Header />
      <JsonLd schema={graph} />
      <main id="contenu">
        {/* 1. Héros */}
        <section className={styles.hero} aria-labelledby="h1">
          <div className={styles.heroInner}>
            <div className={styles.heroTexte}>
              <p className={styles.eyebrow}>
                <Icon name="pin" size={18} />
                Rennes et Laval (Mayenne) · sur place ou à distance
              </p>
              <h1 id="h1" className={styles.h1}>
                <span className={styles.h1Signature}>Aurélien Page, consultant SEO et GEO à Laval et Rennes</span>
                <span className={styles.srOnly}>. </span>
                <span className={styles.h1Accroche}>
                  Vos clients posent la question. <span className={`surligne ${styles.surligneFort}`}>Soyez dans la réponse.</span>
                </span>
              </h1>
              <p className={styles.promesse}>
                Quand un client de Rennes ou de Laval cherche votre métier, sur Google ou auprès d&apos;une IA, votre
                entreprise doit sortir. Je vous dis pourquoi elle n&apos;y est pas, pour un prix connu d&apos;avance, puis
                je vous aide à y entrer.
              </p>
              <div className={styles.actions}>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primaire" data-cta-principal>
                  Réserver mon diagnostic offert
                  <span className={styles.srOnly}> (ouvre le calendrier de réservation)</span>
                </a>
                <Link href="/contact#formulaire" className="lien-fleche">
                  Écrire en deux lignes <Icon name="arrow" size={18} />
                </Link>
              </div>
              <p className={styles.reassurance}>
                <Icon name="calendar" size={16} />
                {REASSURANCE}
              </p>
            </div>

            <picture className={styles.heroDessin}>
              <source media="(min-width: 640px)" type="image/avif" srcSet={srcsetAccueil('avif')} sizes="(min-width: 1120px) 480px, (min-width: 900px) 42vw, 560px" />
              <source media="(min-width: 640px)" type="image/webp" srcSet={srcsetAccueil('webp')} sizes="(min-width: 1120px) 480px, (min-width: 900px) 42vw, 560px" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PIXEL_VIDE} alt={ALT_ACCUEIL} width={1280} height={720} loading="eager" decoding="async" fetchPriority="high" />
            </picture>
          </div>
        </section>

        {/* 2. Bande de preuves */}
        <section className={styles.preuves} aria-label="Ce qui me distingue">
          <ul className={`${styles.inner} ${styles.preuvesListe}`}>
            {PREUVES.map((p) => (
              <li key={p.titre} className={styles.preuve}>
                <Icon name="check" size={20} />
                <span>
                  <strong>{p.titre}</strong> {p.texte}
                </span>
              </li>
            ))}
            {/* À FOURNIR : note et nombre d'avis de la fiche Google Business Profile, avec lien vers la fiche. Rien d'affiché tant qu'il n'y a pas d'avis. */}
          </ul>
        </section>

        {/* 3. Par où commencer ? (prix sous le héros, arbitrage C1) */}
        <section className={styles.section} aria-labelledby="commencer">
          <div className={styles.inner}>
            <h2 id="commencer" className={styles.h2}>Par où commencer ?</h2>
            <p className={styles.sous}>Dites-moi ce que vous voulez obtenir. Chaque demande a son offre et son prix.</p>
            <ul className={styles.cartes}>
              {OFFRES.map((o, i) => (
                <li key={o.href} className={styles.carte}>
                  <picture className={styles.carteDessin}>
                    <source type="image/avif" srcSet={`/illustrations/${o.dessin}-640.avif 640w, /illustrations/${o.dessin}-960.avif 960w`} sizes="(min-width: 768px) 520px, 100vw" />
                    <source type="image/webp" srcSet={`/illustrations/${o.dessin}-640.webp 640w, /illustrations/${o.dessin}-960.webp 960w`} sizes="(min-width: 768px) 520px, 100vw" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/illustrations/${o.dessin}-640.webp`} alt={o.alt} width={640} height={360} loading="lazy" decoding="async" />
                  </picture>
                  <div className={styles.carteCorps}>
                    {/* La demande dans la voix du client : bulle client (DESIGN.md) */}
                    <p className={styles.demandeTexte}>«{' '}{o.demande}{' '}»</p>
                    <p className={styles.offreNom}>{o.offre}</p>
                    <p className={styles.offrePrix}>
                      <span className={styles.offrePrixMontant}>{o.prix}</span>
                      {o.detail && <span className={styles.offrePrixDetail}> {o.detail}</span>}
                    </p>
                    {i === 0 && (
                      <p className={styles.releve}>
                        Pour commencer plus petit : le relevé de visibilité à 190 €, déduit de l&apos;audit si vous le
                        commandez dans les 30 jours.{' '}
                        <Link href="/prestations/consultant-seo-geo#releve" className={styles.lienTexte}>
                          Voir le relevé à 190 €
                        </Link>
                      </p>
                    )}
                    <Link href={o.href} className={`lien-fleche ${styles.carteLien}`}>
                      {o.lien} <Icon name="arrow" size={18} />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>

            {/* Organismes de formation : une phrase et un lien, pas de deuxième bouton jaune */}
            <aside className={styles.organismes} aria-labelledby="organismes-titre">
              <p id="organismes-titre" className={styles.organismesTitre}>Vous êtes un organisme de formation ?</p>
              <p className={styles.organismesTexte}>
                Mêmes offres, mêmes prix, appliqués à vos formations et à vos sessions à remplir.{' '}
                <Link href="/organismes-de-formation" className={styles.lienTexte}>
                  SEO, GEO et Google Ads pour les organismes de formation
                </Link>
              </p>
            </aside>

            <Link href="/prestations" className={`lien-fleche ${styles.lienFin}`}>
              Toutes les offres <Icon name="arrow" size={18} />
            </Link>
            <p className={styles.mentionTva}>{MENTION_TVA}</p>
            <p className={styles.mentionTva}>{LANCEMENT}</p>
          </div>
        </section>

        {/* 4. Les étapes */}
        <section className={`${styles.section} ${styles.sectionSurface}`} aria-labelledby="etapes">
          <div className={styles.inner}>
            <h2 id="etapes" className={styles.h2}>Du premier appel au suivi, quatre étapes</h2>
            <p className={styles.sous}>Vous savez à chaque étape ce que vous recevez et ce que cela coûte.</p>
            <ol className={styles.etapes}>
              {ETAPES.map((e, i) => (
                <li key={e.titre} className={styles.etape}>
                  <span className={styles.etapeNum} aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className={styles.etapeTitre}>{e.titre}</h3>
                    <p className={styles.etapeTexte}>{e.texte}</p>
                    <p className={styles.etapeMeta}>
                      {e.duree && <span><strong>Durée :</strong> {e.duree}</span>}
                      <span><strong>Livrable :</strong> {e.livrable}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Test GEO (gardé). Le bouton diagnostic de fin de test est dans TestGeo. */}
        <section className={`${styles.section} ${styles.sectionTest}`} aria-labelledby="test">
          <div className={`${styles.inner} ${styles.testGrille}`}>
            <div>
              <h2 id="test" className={styles.h2}>Votre entreprise est-elle dans la réponse ?</h2>
              <p className={styles.sous}>
                Faites le test en une minute. Posez à une IA la question que poserait votre client, et regardez
                qui elle cite.
              </p>
              <p className={styles.testAide}>
                C&apos;est le point de départ de chaque relevé et de chaque audit : je pose ce type de question sur
                plusieurs IA, puis je note qui est cité, à quelle fréquence, et pourquoi.
              </p>
              <p className={styles.testAide}>
                <strong>Votre site n&apos;apparaît pas ?</strong> On regarde pourquoi en 30 minutes, ou lisez d&apos;abord <Link href="/blog/entreprise-absente-google-chatgpt" className={styles.lienTexte}>pourquoi une entreprise n&apos;apparaît pas sur Google ni dans ChatGPT</Link>.
              </p>
            </div>
            <TestGeo />
          </div>
        </section>

        {/* 6. Pourquoi moi */}
        <section className={styles.section} aria-labelledby="pourquoi">
          <div className={styles.inner}>
            <h2 id="pourquoi" className={styles.h2}>Pourquoi travailler avec moi ?</h2>
            <div className={styles.pourquoi}>
              {POURQUOI.map((p, i) => (
                <div key={p.titre} className={styles.pq}>
                  <span className={styles.pqNum} aria-hidden="true">0{i + 1}</span>
                  <h3 className={styles.pqTitre}>{p.titre}</h3>
                  <p className={styles.pqTexte}>{p.texte}</p>
                </div>
              ))}
            </div>
            {/* À FOURNIR : cas mesuré sur un site d'Aurélien (Search Console et Balise, captures datées). Rien d'affiché tant qu'il manque. */}
            <Link href="/a-propos" className={`lien-fleche ${styles.lienFin}`}>
              Mon parcours et ma méthode <Icon name="arrow" size={18} />
            </Link>
          </div>
        </section>

        {/* 7. FAQ (FAQPage dans les données structurées, mêmes textes) */}
        <section className={`${styles.section} ${styles.sectionSurface}`} aria-labelledby="faq">
          <div className={styles.inner}>
            <h2 id="faq" className={styles.h2}>Questions fréquentes</h2>
            <div className={styles.faqListe}>
              {FAQ_ACCUEIL.map((f, i) => (
                <details key={f.q} className="faq">
                  <summary>{f.q}</summary>
                  <p>{renderInline(f.a, `faq-${i}`)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Bloc diagnostic, le même que sur les autres pages (dessin, trois coches, bouton, message, téléphone) */}
        <DiagnosticCTA variant="section" mentionTva />
      </main>
      <Footer />
    </>
  )
}

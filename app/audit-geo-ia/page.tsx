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
import { SRC, LANCEMENT, TVA } from '@/lib/fiche-commun'
import styles from './page.module.css'

// Page d'atterrissage des annonces Google Ads, campagne « GEO France » (décembre 2026).
// Groupes d'annonces servis : « Consultant / audit GEO » et « SEO IA ».
// Règles : noindex et hors sitemap (lib/indexation.ts), pas de menu, un seul objectif (diagnostic offert),
// le formulaire en second choix. Aucun chiffre ni témoignage inventé : tout vient des pages
// /prestations/consultant-seo-geo, /prestations/audit-geo et /consultant-seo-a-distance.

const PATH = '/audit-geo-ia'
const TITLE = 'Consultant SEO et GEO : audit de visibilité dans les IA'
const DESCRIPTION =
  'Consultant SEO et GEO : je pose les questions de vos clients à ChatGPT, Perplexity et Gemini et je relève qui est cité à votre place. Relevé 49 €, audit 290 €.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  ...robotsFor(PATH),
}

const CALENDRIER = ' (ouvre le calendrier de réservation)'

const SITUATIONS = [
  {
    titre: 'Une IA cite vos concurrents',
    texte: 'Vous demandez à ChatGPT quel prestataire choisir dans votre métier. Il en cite trois. Aucun n’est vous.',
  },
  {
    titre: 'Google vous connaît, les IA moins',
    texte: 'Votre site sort sur Google. Mais vous ne savez pas ce que les IA répondent quand vos clients leur posent la question.',
  },
  {
    titre: 'Un doute après une refonte',
    texte: 'Vous avez changé de site ou d’hébergeur. Les robots des IA ont-ils encore accès à vos pages ? Personne ne l’a vérifié.',
  },
]

const RELEVE = [
  '10 questions de vos clients posées à 3 IA, avec les sites cités',
  'Vos positions sur 20 recherches, choisies avec vous',
  'L’état de votre fiche Google',
  'La comparaison avec 3 concurrents',
  '5 actions classées par priorité',
  'Un PDF et un appel de 30 minutes pour le commenter',
]

const AUDIT = [
  'Les questions de vos clients posées à ChatGPT, Perplexity, Gemini, Claude et Google',
  'Votre part de voix face à vos concurrents, IA par IA',
  'L’accès des robots de Google, Bing, OpenAI, Anthropic et Perplexity',
  'Exploration, indexation, vitesse, contenus manquants, maillage',
  'Un rapport et un plan d’action classé par effet et par effort',
  'Une restitution en réunion, en visio ou dans vos locaux',
]

const ETAPES = [
  {
    titre: 'Diagnostic offert',
    duree: '30 minutes, en visio ou par téléphone',
    texte: 'Nous regardons votre site, vos clients et vos concurrents. Vous repartez avec 2 ou 3 actions prioritaires, et je vous dis si le relevé suffit ou si l’audit est utile.',
  },
  {
    titre: 'Relevé ou audit',
    duree: 'relevé livré sous 5 jours ouvrés',
    texte: 'Je pose les questions de vos clients aux IA et je note qui elles citent. Pour l’audit, je contrôle aussi la technique et les contenus de votre site. Son délai est fixé pendant le diagnostic.',
  },
  {
    titre: 'Plan d’action',
    duree: 'une réunion',
    texte: 'Les pages à créer ou à reprendre, les corrections techniques, les sites où être présent. Vous appliquez seul, avec votre prestataire, ou avec moi en suivi mensuel.',
  },
]

const FAQ = [
  {
    q: 'Combien coûte un audit GEO ?',
    a: 'Le relevé de visibilité coûte 49 €. L’audit SEO et GEO complet coûte 290 €, prix ferme. Si vous commandez l’audit dans les 30 jours après le relevé, les 49 € sont déduits. Le premier échange de 30 minutes est offert.',
  },
  {
    q: 'Travaillez-vous à distance ?',
    a: 'Oui, partout en France, au même prix. Le diagnostic se fait en visio ou par téléphone, la restitution en visio. Sur place sans frais autour de Rennes et de Laval ; ailleurs, un déplacement est possible, frais facturés au réel.',
  },
  {
    q: 'Quelle différence entre le SEO et le GEO ?',
    a: 'Le SEO regarde comment Google explore et classe vos pages. Le GEO regarde si les IA vous citent quand vos clients leur posent une question, et qui elles citent à votre place. Les deux se tiennent : une IA reprend surtout des pages que les moteurs ont déjà trouvées. C’est pourquoi je les réunis dans un seul audit.',
  },
  {
    q: 'Pouvez-vous garantir que ChatGPT citera mon entreprise ?',
    a: 'Non. Les IA choisissent leurs sources elles-mêmes, et personne ne peut garantir une citation. Je vérifie ce qui vous en empêche, je vous dis quoi corriger d’abord, puis je mesure sur les mêmes questions si les actions ont porté. Méfiez-vous d’une offre qui promet une place dans les réponses.',
  },
  {
    q: 'Comment mesurez-vous la visibilité dans les IA ?',
    a: 'Avec Balise, un outil que j’ai construit. Il pose la même liste de questions aux IA, enregistre les réponses et les sources citées, et suit leur évolution d’un mois sur l’autre. Je croise ces relevés avec les données de votre Search Console.',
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
            <span className={styles.marqueSous}>Consultant SEO et GEO</span>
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
              <p className={styles.surtitre}>Audit GEO · à distance, partout en France</p>
              <h1 id="titre" className={styles.h1}>
                Audit GEO : ChatGPT, Perplexity et Gemini citent-ils votre entreprise ?
              </h1>
              <p className={styles.accroche}>Consultant SEO et GEO indépendant, basé entre Rennes et Laval</p>
              <p className={styles.resume}>
                Je pose les questions de vos clients aux IA. Je relève qui elles citent à votre place. Puis je
                vous dis quoi corriger d’abord. <strong>Relevé à 49 €, audit SEO et GEO à 290 €</strong>, prix
                fermes.
              </p>
              <div className={styles.actions}>
                <BoutonDiagnostic principal />
                <a href="#demande" className="btn btn-secondaire">
                  Écrire en deux lignes
                </a>
              </div>
              <p className={styles.reassurance}>{REASSURANCE}</p>
              <ul className={styles.preuves} aria-label="En bref">
                <li><Icon name="check" size={18} /> Prix affichés, sans engagement</li>
                <li><Icon name="check" size={18} /> Consultant SEO depuis 2020</li>
                <li><Icon name="check" size={18} /> Mesure avec Balise, mon outil</li>
                <li><Icon name="check" size={18} /> Aucune promesse de citation</li>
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
            <h2 id="situations" className={styles.h2}>Vous vous reconnaissez ?</h2>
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
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="offres">
          <div className={styles.inner}>
            <h2 id="offres" className={styles.h2}>Ce que vous obtenez, et à quel prix</h2>
            <div className={styles.offres}>
              <div className={styles.offre}>
                <p className={styles.offreNom}>Relevé de visibilité</p>
                <p className={styles.offrePrix}>49 €</p>
                <p className={styles.offreFor}>Pour savoir où vous en êtes, avant de vous engager.</p>
                <ul className={styles.liste}>
                  {RELEVE.map((l) => (
                    <li key={l}><Icon name="check" size={18} /> {l}</li>
                  ))}
                </ul>
                <p className={styles.offreDelai}>Livré sous 5 jours ouvrés après paiement et validation des recherches.</p>
              </div>
              <div className={`${styles.offre} ${styles.offreForte}`}>
                <p className={styles.offreNom}>Audit SEO et GEO</p>
                <p className={styles.offrePrix}>290 €</p>
                <p className={styles.offreFor}>Pour savoir ce qui bloque, sur Google et dans les IA, et quoi faire d’abord.</p>
                <ul className={styles.liste}>
                  {AUDIT.map((l) => (
                    <li key={l}><Icon name="check" size={18} /> {l}</li>
                  ))}
                </ul>
                <p className={styles.offreDelai}>Délai annoncé pendant le diagnostic offert, avant tout engagement.</p>
              </div>
            </div>
            <p className={styles.mention}>
              Si vous commandez l’audit dans les 30 jours après le relevé, les 49 € sont déduits : l’audit vous
              coûte alors 241 € de plus. {LANCEMENT} {TVA}
            </p>
            <div className={styles.centre}>
              <BoutonDiagnostic />
            </div>
          </div>
        </section>

        {/* 4. Enjeu */}
        <section className={styles.bloc} aria-labelledby="enjeu">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="enjeu" className={styles.h2}>Pourquoi une IA peut-elle vous ignorer ?</h2>
            <p className={styles.para}>
              Certaines causes sont techniques. OpenAI précise qu’un site qui bloque son robot OAI-SearchBot
              n’apparaît pas dans les réponses de recherche de ChatGPT (
              <a href={SRC.openai.href} target="_blank" rel="noopener noreferrer">documentation OpenAI</a>). Côté
              Google, une page doit être indexée et éligible à un extrait pour apparaître dans les aperçus IA (
              <a href={SRC.googleIa.href} target="_blank" rel="noopener noreferrer">Google Search Central</a>).
            </p>
            <p className={styles.para}>
              Les autres causes tiennent aux contenus : pas de réponse directe à la question, pas de source, pas
              d’auteur identifié, ou des concurrents mieux cités sur les sites que les IA recoupent. La Search
              Console ne vous dira pas qui est cité à votre place. Le relevé, si.
            </p>
          </div>
        </section>

        {/* 4 bis. Contenu de l’audit GEO */}
        <section className={styles.bloc} aria-labelledby="contenu-audit-geo">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="contenu-audit-geo" className={styles.h2}>Que vérifie un audit GEO ?</h2>
            <p className={styles.para}>
              Le GEO, pour Generative Engine Optimization, mesure et améliore votre visibilité dans les réponses des
              IA génératives. Ces outils reposent sur des modèles de langage, les LLM, qui rédigent une réponse à partir
              de sources qu’ils jugent fiables. Un audit GEO commence donc par une analyse de ce que les IA disent de
              votre marque, puis remonte aux causes.
            </p>
            <ul className={styles.liste}>
              <li><Icon name="check" size={18} /> L’accès des robots des IA à votre site : robots.txt, pare-feu, indexation par Google et par Bing.</li>
              <li><Icon name="check" size={18} /> Vos réponses dans ChatGPT, Perplexity, Gemini, Claude et les AI Overviews, sur les questions de vos clients.</li>
              <li><Icon name="check" size={18} /> Les sources que citent les moteurs génératifs, et les concurrents nommés à votre place.</li>
              <li><Icon name="check" size={18} /> Le contenu de vos pages clés : réponse directe, données à jour, auteur, données structurées.</li>
              <li><Icon name="check" size={18} /> La présence de votre marque hors de votre site : fiche Google, annuaires, presse, avis.</li>
              <li><Icon name="check" size={18} /> Les bases SEO dont dépend le GEO : indexation, requêtes visées, maillage interne.</li>
            </ul>
            <p className={styles.para}>
              L’audit se termine par des recommandations classées par effet et par effort, et par un score de départ :
              la part des questions où votre marque est citée. Ce score sert de repère pour mesurer l’effet des
              changements, et le trafic venu des IA se suit ensuite dans Google Analytics 4.
            </p>
          </div>
        </section>

        {/* 4 ter. Audit GEO et audit SEO */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="audit-geo-seo">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="audit-geo-seo" className={styles.h2}>Audit GEO ou audit SEO : quelle différence ?</h2>
            <p className={styles.para}>
              Un audit SEO analyse votre visibilité dans les moteurs de recherche : technique, contenu, requêtes et
              liens. Un audit GEO analyse votre visibilité dans les moteurs génératifs : ce que ChatGPT, Perplexity,
              Gemini, Claude et les AI Overviews de Google disent de votre marque, et les sources qu’ils citent. Les deux
              audits se recoupent, car les IA s’appuient largement sur les pages bien référencées.
            </p>
            <p className={styles.para}>
              C’est pourquoi mon audit GEO comprend un audit SEO, pour le même prix. Les outils de mesure changent : la
              Search Console et Google Analytics pour le trafic, un relevé des réponses des IA pour la visibilité
              générative. Les données des deux côtés aboutissent à une seule liste de recommandations, avec
              l’optimisation du contenu en tête.
            </p>
          </div>
        </section>

        {/* 5. Déroulé */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="deroule">
          <div className={styles.inner}>
            <h2 id="deroule" className={styles.h2}>Comment ça se passe ?</h2>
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
            <h2 id="qui" className={styles.h2}>Qui fait l’audit ?</h2>
            <div className={styles.auteur}>
              <Image src="/aurelien-illustre.jpg" alt="Portrait dessiné d'Aurélien Page" width={72} height={72} className={styles.photo} />
              <div>
                <p className={styles.para}>
                  <strong>Aurélien Page</strong>, consultant SEO depuis 2020, ancien journaliste web. Je travaille
                  seul, entre Rennes et Laval, et à distance partout en France : c’est moi qui pose les questions,
                  lis les réponses et vous restitue l’audit.
                </p>
                <p className={styles.para}>
                  Pour mesurer la visibilité dans les IA, j’utilise Balise, un outil que j’ai construit. Il pose la
                  même liste de questions aux IA, enregistre les réponses et les sources citées, et suit leur
                  évolution d’un mois sur l’autre. Je ne promets aucune citation. Je mesure.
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
            <h2 id="final" className={styles.h2Final}>Commençons par 30 minutes</h2>
            <p className={styles.chapeauFinal}>
              Un échange offert pour savoir où vous en êtes dans les IA, et si un relevé ou un audit vous serait
              utile.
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

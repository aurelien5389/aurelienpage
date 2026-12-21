import type { Metadata } from 'next'
import Image from 'next/image'
import { robotsFor } from '@/lib/indexation'
import { seoTitle } from '@/lib/titles'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import Contact from '@/components/Contact'
import DemandeExpress from '@/components/DemandeExpress'
import Icon from '@/components/Icon'
import { GererCookies } from '@/components/Consentement'
import { CONTACT } from '@/config/contact'
import { TVA } from '@/lib/fiche-commun'
import styles from '@/app/audit-geo-ia/page.module.css'
import local from './page.module.css'
import Illustration from '@/components/Illustration'

// Page d'atterrissage Google Ads, campagne « Site clé en main » (décembre 2026).
// Règles : noindex et hors sitemap (lib/indexation.ts), pas de menu ni de lien de navigation,
// un seul objectif : la demande de devis gratuit (formulaire court en premier écran, décembre 2026),
// le rendez-vous de 30 minutes et le téléphone en second choix.
// Aucun prix, délai, nombre de pages ni témoignage inventé : le prix est donné dans le devis.

const PATH = '/site-cle-en-main'
const TITLE = 'Site internet clé en main, optimisé SEO et GEO'
const DESCRIPTION =
  'Site internet clé en main pour artisans, thérapeutes, indépendants et associations : un site qui fonctionne, un design qui fait le job, optimisé pour Google et les IA. Partout en France en visio. Devis gratuit sous 48 h.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  ...robotsFor(PATH),
}

const NBSP = ' '
const q = (s: string) => s.replace(/ \?$/, `${NBSP}?`)
const CALENDRIER = ' (ouvre le calendrier de réservation)'
const DEVIS = 'Devis gratuit · réponse sous 48 h ouvrées · sans engagement'

const PREUVES = [
  'Un site prêt à recevoir des clients',
  'SEO et GEO pensés dès la création',
  'Devis clair avant tout engagement',
  'Un seul interlocuteur',
]

const SITUATIONS = [
  {
    titre: 'Vous n’avez pas encore de site',
    texte: 'Vos clients vous cherchent sur Google et ne trouvent rien. Ou seulement une page Facebook et une fiche incomplète.',
  },
  {
    titre: 'Votre site date et ne rapporte rien',
    texte: 'Il existe, mais personne ne vous contacte par là. Il s’affiche mal sur téléphone et vous n’osez plus donner l’adresse.',
  },
  {
    titre: 'Vous n’avez ni le temps ni l’envie de le faire',
    texte: 'Les outils à faire soi-même promettent la simplicité. En pratique, il faut des soirées entières, et le site reste invisible sur Google.',
  },
]

const PROFILS = [
  {
    titre: 'Artisans du bâtiment',
    texte: 'Plombier, électricien, menuisier, couvreur : vos réalisations en photos, vos services, votre zone, et un numéro qu’on appelle depuis son téléphone.',
  },
  {
    titre: 'Bien-être et thérapeutes',
    texte: 'Psychologue, sophrologue, naturopathe, ostéopathe, kinésithérapeute : un site rassurant, qui présente votre approche et tient compte des règles de communication de votre profession.',
  },
  {
    titre: 'Professions libérales et indépendants',
    texte: 'Consultants, formateurs, coachs, prestataires de services : un site qui explique clairement ce que vous faites, pour qui, et comment vous contacter.',
  },
  {
    titre: 'Associations',
    texte: 'Vos activités, vos actualités, vos horaires, et un moyen simple de vous rejoindre ou de vous soutenir. Sans mobiliser un bénévole pendant des mois.',
  },
]

const SITE = [
  'Des pages claires pour présenter votre activité et vos services',
  'Un design propre, lisible sur téléphone comme sur ordinateur',
  'Un formulaire de contact et votre numéro cliquable',
  'Un site rapide à charger, que Google comprend',
]

const SEO_GEO = [
  'Les recherches de vos clients, choisies avec vous',
  'Titres, textes et balises rédigés pour Google',
  'Des informations structurées que les IA savent lire et citer',
  'Votre fiche Google reliée à votre site',
]

const REALISATIONS = [
  {
    nom: 'audiaa.fr',
    url: 'https://www.audiaa.fr',
    texte: 'Le site de mon activité de formateur IA. Offres et prix, demande de devis, prise de rendez-vous en ligne, un simulateur de temps gagné.',
  },
  {
    nom: 'rekonversion.fr',
    url: 'https://www.rekonversion.fr',
    texte: 'Un questionnaire de reconversion en ligne. Paiement par carte, bilan en PDF envoyé par e-mail dès la fin du parcours.',
  },
  {
    nom: 'sommetduvelo.com',
    url: 'https://www.sommetduvelo.com',
    texte: 'Un site de contenu sur les cols mythiques à vélo : une fiche par col, avec ses chiffres, son profil et son histoire.',
  },
  {
    nom: 'one-shot.fr',
    url: 'https://www.one-shot.fr',
    texte: 'Une offre de sites vitrines clés en main pour artisans, professions libérales et praticiens du bien-être, avec ses guides pratiques.',
  },
  {
    nom: 'sessioncomplete.fr',
    url: 'https://sessioncomplete.fr',
    texte: 'Le site d’une agence de référencement pour organismes de formation : offres, parcours du stagiaire, formulaire de demande.',
  },
  {
    nom: 'devenir-formateur-prevention.fr',
    url: 'https://devenir-formateur-prevention.fr',
    texte: 'Un blog pour les futurs formateurs en prévention : une rubrique par spécialité, des articles et des outils pour se lancer.',
  },
]

const ETAPES = [
  {
    titre: 'Premier échange',
    duree: 'par téléphone ou en visio',
    texte: 'Après votre demande, je vous rappelle. Vous me parlez de votre activité, de vos clients et de ce que le site doit vous apporter.',
  },
  {
    titre: 'Devis',
    duree: 'avant tout engagement',
    texte: 'Je vous envoie le contenu du site, son prix et son délai. Vous décidez ensuite, sans pression.',
  },
  {
    titre: 'Création et mise en ligne',
    duree: 'vous validez chaque étape',
    texte: 'Je construis le site, je rédige les textes avec vous, puis je le mets en ligne, prêt à recevoir vos clients.',
  },
]

const FAQ = [
  {
    q: q('Combien coûte un site clé en main ?'),
    a: 'Le prix dépend de ce dont vous avez besoin : nombre de pages, textes à rédiger, site à reprendre ou à créer. Je vous l’annonce dans le devis, gratuit et envoyé avant tout engagement.',
  },
  {
    q: q('Que veut dire « clé en main » ?'),
    a: 'Vous n’avez rien de technique à faire. Je m’occupe de la construction, des textes avec vous, du référencement et de la mise en ligne. Vous recevez un site qui fonctionne.',
  },
  {
    q: q('Pourquoi un site optimisé pour le SEO et le GEO ?'),
    a: 'Un joli site que personne ne trouve ne sert à rien. Le SEO aide votre site à sortir sur Google. Le GEO aide les IA comme ChatGPT, Gemini ou Perplexity à vous citer quand un client leur demande un prestataire près de chez lui.',
  },
  {
    q: q('Vous utilisez l’IA pour créer les sites ?'),
    a: 'Oui, je m’appuie sur Claude, une IA, pour construire le site plus vite. Je relis et je valide la structure, les textes et le référencement. Le temps gagné sur la technique, je ne vous le facture pas.',
  },
  {
    q: q('J’ai déjà un site. Faut-il tout refaire ?'),
    a: 'Pas forcément. Le premier échange sert justement à voir s’il vaut mieux corriger votre site actuel ou en créer un nouveau.',
  },
  {
    q: q('Pouvez-vous garantir la première place sur Google ?'),
    a: 'Non. Personne ne peut garantir une position sur Google ni une citation dans une IA. Je construis un site qui donne à Google et aux IA les bonnes informations, et je vous dis ce qui peut encore l’aider ensuite.',
  },
]

export default function Page() {
  return (
    <>
      <header className={styles.barre}>
        <div className={styles.barreInner}>
          <p className={styles.marque}>
            Aurélien Page
            <span className={styles.marqueSous}>Sites clés en main, SEO et GEO</span>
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
              <p className={styles.surtitre}>Partout en France en visio · sur place à Rennes, Laval et Saint-Malo</p>
              <h1 id="titre" className={styles.h1}>
                Votre site internet clé en main, optimisé pour Google et les IA
              </h1>
              <p className={local.metiers}>
                Plombier, électricien, menuisier, sophrologue, ostéopathe : un site qui fait sonner votre téléphone.
              </p>
              <p className={styles.resume}>
                Un site qui fonctionne, un design qui fait le job, et des clients qui vous trouvent. Je m’occupe de
                tout, de la première page à la mise en ligne. Vous n’avez rien de technique à faire.
              </p>
              <div className={styles.actions}>
                <a href="#devis-express" className={`btn btn-primaire ${local.versFormulaire}`} data-cta-principal="">
                  Recevoir mon devis gratuit
                </a>
                <a href={CONTACT.telHref} className="btn btn-secondaire">
                  <Icon name="phone" size={18} /> {CONTACT.telAffiche}
                </a>
              </div>
              <p className={styles.reassurance}>{DEVIS}</p>
              <ul className={styles.preuves} aria-label="En bref">
                {PREUVES.map((p) => (
                  <li key={p}><Icon name="check" size={18} /> {p}</li>
                ))}
              </ul>
            </div>
            <div className={local.formulaireHero}>
              <DemandeExpress besoin="site" />
              <p className={local.rendezVous}>
                Vous préférez en parler d’abord ?{' '}
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  Réservez 30 minutes
                  <span className={styles.srOnly}>{CALENDRIER}</span>
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* 2. Pour qui */}
        <section className={styles.bloc} aria-labelledby="situations">
          <div className={styles.inner}>
            <h2 id="situations" className={styles.h2}>{`Vous vous reconnaissez${NBSP}?`}</h2>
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

        {/* 2 bis. Pour qui */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="pour-qui">
          <div className={styles.inner}>
            <h2 id="pour-qui" className={styles.h2}>{`Pour qui${NBSP}?`}</h2>
            <p className={styles.para}>
              Pour les professionnels qui manquent de temps, et de budget pour un site à plusieurs milliers d’euros.
            </p>
            <ul className={styles.cartes}>
              {PROFILS.map((s) => (
                <li key={s.titre} className={styles.carte}>
                  <p className={styles.carteTitre}>{s.titre}</p>
                  <p className={styles.para}>{s.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Ce que vous obtenez */}
        <section className={styles.bloc} aria-labelledby="offres">
          <div className={styles.inner}>
            <h2 id="offres" className={styles.h2}>Ce que vous obtenez</h2>
            <div className={styles.offres}>
              <div className={styles.offre}>
                <p className={styles.offreNom}>Un site qui fonctionne</p>
                <p className={styles.offreFor}>Simple à parcourir, beau sans en faire trop, pensé pour qu’on vous contacte.</p>
                <ul className={styles.liste}>
                  {SITE.map((l) => (
                    <li key={l}><Icon name="check" size={18} /> {l}</li>
                  ))}
                </ul>
              </div>
              <div className={`${styles.offre} ${styles.offreForte}`}>
                <p className={styles.offreNom}>Optimisé pour le SEO et le GEO</p>
                <p className={styles.offreFor}>Pour que Google vous affiche, et que les IA vous citent.</p>
                <ul className={styles.liste}>
                  {SEO_GEO.map((l) => (
                    <li key={l}><Icon name="check" size={18} /> {l}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className={styles.mention}>
              Le contenu exact, le prix et le délai figurent dans le devis, envoyé avant tout engagement. {TVA}
            </p>
            <div className={styles.centre}>
              <a href="#devis-express" className="btn btn-primaire">Recevoir mon devis gratuit</a>
            </div>
          </div>
        </section>

        {/* 3 bis. Réalisations */}
        <section className={styles.bloc} aria-labelledby="realisations">
          <div className={styles.inner}>
            <h2 id="realisations" className={styles.h2}>Des sites que j’ai construits</h2>
            <p className={styles.para}>
              Chacun est en ligne : ouvrez-le sur votre téléphone, c’est là que vos clients le verront.
            </p>
            <ul className={styles.cartes}>
              {REALISATIONS.map((r) => (
                <li key={r.nom} className={`${styles.carte} ${local.realisation}`}>
                  <a href={r.url} target="_blank" rel="noopener" className={local.capture} tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/realisations/${r.nom.replace(/\.(fr|com)$/, '')}.webp`}
                      alt=""
                      width={800}
                      height={413}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <p className={styles.carteTitre}>
                    <a href={r.url} target="_blank" rel="noopener">{r.nom}</a>
                  </p>
                  <p className={styles.para}>{r.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Zone */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="zone">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="zone" className={styles.h2}>Où j’interviens</h2>
            <p className={styles.para}>
              Partout en France, en visio : un site se construit très bien à distance. Vous validez chaque étape
              depuis votre ordinateur ou votre téléphone.
            </p>
            <p className={styles.para}>
              À Rennes et en Ille-et-Vilaine, dont Vitré et Fougères, à Laval et en Mayenne, à Saint-Malo, Dinard et
              sur la Côte d’Émeraude, je peux aussi venir dans vos locaux, sans frais de déplacement.
            </p>
          </div>
        </section>

        {/* 5. Déroulé */}
        <section className={styles.bloc} aria-labelledby="deroule">
          <div className={styles.inner}>
            <h2 id="deroule" className={styles.h2}>{`Comment ça se passe${NBSP}?`}</h2>
            <Illustration
              nom="diagnostic-offert"
              alt="Dessin : Aurélien Page, casque sur les oreilles, échange en visio avec une boulangère pour préparer son site. Il prend des notes."
              sizes="(min-width: 1100px) 1100px, 100vw"
              className={local.dessinEtapes}
            />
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
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="qui">
          <div className={`${styles.inner} ${styles.etroit}`}>
            <h2 id="qui" className={styles.h2}>{`Qui construit votre site${NBSP}?`}</h2>
            <div className={styles.auteur}>
              <Image src="/aurelien-illustre.jpg" alt="Portrait dessiné d'Aurélien Page" width={72} height={72} className={styles.photo} />
              <div>
                <p className={styles.para}>
                  <strong>Aurélien Page</strong>, consultant SEO depuis 2020, ancien journaliste web. Je travaille
                  seul, entre Rennes et Laval : vous avez un seul interlocuteur, du premier échange à la mise en ligne.
                </p>
                <p className={styles.para}>
                  J’ai conçu mes propres sites de cette façon, dont celui-ci, audiaa.fr, rekonversion.fr et sommetduvelo.com. Mon métier
                  de départ, c’est le référencement : votre site est pensé pour être trouvé dès le premier jour.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Questions */}
        <section className={styles.bloc} aria-labelledby="faq">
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
            <h2 id="final" className={styles.h2Final}>Votre devis gratuit, sous 48 h</h2>
            <p className={styles.chapeauFinal}>
              Dites-moi en deux lignes ce que vous faites et où. Je vous rappelle, puis je vous envoie le contenu du
              site, son prix et son délai, avant tout engagement.
            </p>
            <div className={styles.centre}>
              <a href="#devis-express" className="btn btn-primaire">Recevoir mon devis gratuit</a>
              <p className={styles.reassuranceFinal}>{DEVIS}</p>
              <p className={styles.reassuranceFinal}>
                Vous préférez un rendez-vous ?{' '}
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  Réservez 30 minutes en visio ou par téléphone
                  <span className={styles.srOnly}>{CALENDRIER}</span>
                </a>
              </p>
              <p className={styles.reassuranceFinal}>
                Ou appelez-moi : <a href={CONTACT.telHref}>{CONTACT.telAffiche}</a>
              </p>
            </div>
          </div>
          <div className={`${styles.inner} ${styles.etroit} ${styles.formulaire}`}>
            <Contact besoinInitial="site" />
          </div>
        </section>
      </main>

      <div className={local.espaceBarre} aria-hidden="true" />
      {/* Barre fixe sur mobile : appeler ou demander le devis, toujours à portée de pouce */}
      <div className={local.barreMobile}>
        <a href={CONTACT.telHref} className={local.barreAppel}>
          <Icon name="phone" size={18} /> Appeler
        </a>
        <a href="#devis-express" className={local.barreDevis}>Devis gratuit</a>
      </div>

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

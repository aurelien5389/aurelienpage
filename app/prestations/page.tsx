import type { Metadata } from 'next'
import Link from 'next/link'
import { seoTitle } from '@/lib/titles'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DiagnosticCTA, { CALENDLY_URL, REASSURANCE } from '@/components/DiagnosticCTA'
import JsonLd from '@/components/JsonLd'
import Icon from '@/components/Icon'
import Illustration from '@/components/Illustration'
import { insecables } from '@/components/FicheLayout'
import { renderInline } from '@/components/MarkdownRenderer'
import { SITE_URL, breadcrumbSchema, faqNode, pageGraph, webPageNode } from '@/lib/schema'
import { getContentDates } from '@/lib/content-dates'
import { LANCEMENT, TVA } from '@/lib/fiche-commun'
import styles from './page.module.css'

// Hub « Offres » : l'échelle des offres. Title sans « prix » ni « tarif » (ne pas concurrencer /cout-prestation-seo).
// Textes : refonte/textes-lot-2a.md, partie 3. Les Offer restent portées par les fiches (pas de doublon de prix ici).
// L'emplacement réservé du lot 4 reste éteint : aucun texte, aucun secteur nommé.

const PATH = '/prestations'
const URL = `${SITE_URL}${PATH}`
const TITLE = 'Offres : SEO, GEO et Google Ads'
const H1 = 'Mes offres : SEO, GEO, Google Ads et formation'
const DESCRIPTION =
  'Relevé de visibilité, audit SEO et GEO, suivi mensuel, publicité Google Ads et formation : ce que contient chaque offre, son prix ferme, et par où commencer.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const CALENDRIER = ' (ouvre le calendrier de réservation)'
const md = (s: string, key: string) => renderInline(insecables(s), key)

interface Marche {
  nom: string
  pourQui: string
  recevez: string
  delai: string
  prix: string
  /** Sans lien : la marche du diagnostic ouvre le calendrier */
  lien?: { href: string; label: string }
}

const MARCHES: Marche[] = [
  {
    nom: 'Diagnostic offert',
    pourQui: 'Vous ne savez pas par où commencer',
    recevez: '30 minutes en visio ou par téléphone, 2 ou 3 actions prioritaires',
    delai: 'sous 48 h ouvrées',
    prix: 'Offert',
  },
  {
    nom: 'Relevé de visibilité',
    pourQui: 'Vous voulez une mesure écrite avant de vous engager',
    recevez: '20 recherches locales, fiche Google, 10 questions posées à 3 IA, 3 concurrents, 5 actions classées. PDF et appel de 30 minutes',
    delai: '5 jours ouvrés',
    prix: "190 €, déduit de l'audit commandé sous 30 jours",
    lien: { href: '/prestations/consultant-seo-geo#releve', label: 'Voir le relevé à 190 €' },
  },
  {
    nom: 'Audit SEO et GEO',
    pourQui: 'Votre site existe mais apporte peu de demandes',
    recevez: "Technique, contenus, recherches, fiche Google, citations dans les IA, plan d'action classé, restitution en réunion",
    delai: 'annoncé pendant le diagnostic',
    prix: '790 €',
    lien: { href: '/prestations/consultant-seo-geo', label: "Voir l'audit SEO et GEO" },
  },
  {
    nom: 'Accompagnement SEO mensuel',
    pourQui: 'Vous voulez quelqu\'un qui fait le travail chaque mois',
    recevez:
      'Suivi local : fiche Google, une page par mois, contrôle technique, compte rendu et appel. Suivi complet : en plus, 2 contenus nouveaux et 2 pages améliorées par mois, 3 heures de technique, démarches pour obtenir des liens locaux, rendez-vous de 45 minutes',
    delai: "chaque mois, préavis d'un mois",
    prix: '390 € par mois (site vitrine local) ou 790 € par mois (site plus grand ou marché plus disputé)',
    lien: { href: '/accompagnement-seo', label: "Voir l'accompagnement" },
  },
]

// Google Ads : l'autre porte d'entrée, à côté de l'échelle (pas une marche après le suivi SEO)
const REGLE_3_MOIS =
  'La mise en place est offerte si vous gardez le suivi au moins 3 mois. Si vous arrêtez avant 3 mois, la mise en place vous est facturée 290 €, une fois.'
const GOOGLE_ADS_PRIX =
  "Suivi : 290 € par mois jusqu'à 1 500 € de budget publicitaire par mois, 450 € par mois de 1 500 à 4 000 €. Le budget publicitaire est en plus, payé directement à Google."

// Netlinking (achat de liens et de citations pour les IA) : offre à côté de l'échelle (refonte/textes-netlinking.md)
const LIENS_PRESSE =
  "**Liens et citations pour les IA** : achat d'articles sponsorisés et de mentions de marque sur les plateformes de netlinking, choisis selon votre thématique. Un plan à 390 €, puis une campagne à 390 € par mois, sans engagement. Prix des articles en plus, payé directement par vous, sans marge. [Netlinking : achat de liens et de citations](/netlinking-relations-presse)"

const PAR_OU: [string, string][] = [
  ['« Je ne sais pas si mon site a un problème. »', 'Le diagnostic offert, puis le relevé à 190 € si une mesure écrite vous rassure'],
  ['« Je sais que je ne sors pas sur Google ni dans les IA, je veux savoir pourquoi. »', "L'audit SEO et GEO à 790 €"],
  ['« J\'ai un audit, je veux quelqu\'un pour l\'appliquer. »', 'Le suivi à 390 € ou 790 € par mois'],
  [
    '« Il me faut des demandes le mois prochain. »',
    "Google Ads : mise en place offerte avec au moins 3 mois de suivi, puis 290 € par mois jusqu'à 1 500 € de budget publicitaire par mois, budget en plus",
  ],
  ['« Je veux que mon équipe sache le faire. »', 'La formation à 890 € la journée'],
  [
    '« Je dirige un organisme de formation. »',
    'Les mêmes offres et les mêmes prix, appliqués à vos formations : [SEO, GEO et Google Ads pour les organismes de formation](/organismes-de-formation)',
  ],
  [
    '« Il me faut des liens et des citations dans les IA. »',
    'Le [plan liens et citations](/netlinking-relations-presse) à 390 €, puis la campagne à 390 € par mois, prix des articles en plus',
  ],
]

const NE_FAIS_PAS = [
  'La création ou la refonte de sites. Je travaille sur votre site existant, avec votre prestataire web.',
  "La publicité sur d'autres plateformes que Google Ads.",
  "Les contrats annuels : mes suivis se résilient avec un préavis d'un mois.",
  'Les promesses de position, de citation ou de nombre de contacts.',
]

const FAQ = [
  {
    q: 'Par quelle offre commencer ?',
    a: 'Par le diagnostic offert de 30 minutes, en visio ou par téléphone. Nous regardons votre site, vos concurrents et ce que vous visez, et je vous donne 2 ou 3 actions prioritaires. Je vous dis ensuite si un relevé à 190 €, un audit à 790 € ou de la publicité vous servirait, ou si rien de tout cela ne vous servirait.',
  },
  {
    q: 'Le diagnostic offert vous engage-t-il à quelque chose ?',
    a: 'Non. Le diagnostic est un échange de 30 minutes, offert, sans engagement ni relance insistante. Vous repartez avec 2 ou 3 actions que vous pouvez appliquer seul. Si une offre payante vous servirait, je vous dis laquelle et à quel prix, puis je vous envoie une proposition écrite au prix affiché sur le site.',
  },
  {
    q: 'Vos prix comprennent-ils la TVA ?',
    a: 'Je ne facture pas de TVA : TVA non applicable, article 293 B du CGI. Le prix affiché est donc celui que vous payez. Chez un prestataire qui facture la TVA, il faut ajouter 20 % au prix hors taxes, ce qui compte pour une entreprise qui ne la récupère pas.',
  },
  {
    q: 'Peut-on arrêter un suivi à tout moment ?',
    a: "Oui. Le suivi SEO mensuel et le suivi Google Ads se résilient avec un préavis d'un mois. Le suivi SEO n'a pas de durée minimale. Pour Google Ads, la mise en place est offerte si vous gardez le suivi au moins 3 mois : si vous arrêtez avant, elle vous est facturée 290 €, une fois. Je conseille 3 mois avant de juger un suivi SEO, parce que Google et les IA mettent du temps à prendre en compte les changements, mais vous restez libre d'arrêter avant.",
  },
]

// Liste des offres pour les données structurées (chaque élément pointe vers sa fiche)
const OFFRES_LISTE = [
  { name: 'Diagnostic offert de 30 minutes', path: '/contact' },
  { name: 'Relevé de visibilité', path: '/prestations/consultant-seo-geo#releve' },
  { name: 'Audit SEO et GEO', path: '/prestations/consultant-seo-geo' },
  { name: 'Accompagnement SEO mensuel', path: '/accompagnement-seo' },
  { name: 'Netlinking : achat de liens et de citations pour les IA', path: '/netlinking-relations-presse' },
  { name: 'Publicité Google Ads', path: '/consultant-google-ads' },
  { name: 'Formation SEO et GEO', path: '/formation-seo' },
  { name: 'SEO, GEO et Google Ads pour les organismes de formation', path: '/organismes-de-formation' },
]

function BoutonDiagnostic({ variante }: { variante: 'primaire' | 'secondaire' }) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-${variante}`}>
      Réserver mon diagnostic offert
      <span className={styles.srOnly}>{CALENDRIER}</span>
    </a>
  )
}

export default function PrestationsPage() {
  const dates = getContentDates([`app${PATH}/page.tsx`])
  const graph = pageGraph(
    webPageNode(PATH, TITLE, dates, { '@type': 'CollectionPage', mainEntity: { '@id': `${URL}#offres` } }),
    {
      '@type': 'ItemList',
      '@id': `${URL}#offres`,
      name: 'Offres d\'Aurélien Page',
      itemListElement: OFFRES_LISTE.map((o, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: o.name,
        url: `${SITE_URL}${o.path}`,
      })),
    },
    faqNode(FAQ),
    breadcrumbSchema([{ name: 'Offres', path: PATH }]),
  )

  return (
    <>
      <Header />
      <JsonLd schema={graph} />
      <main id="contenu" className={styles.hubMain}>
        <div className={styles.hubFil}>
          <nav aria-label="Fil d'Ariane" className={styles.hubFilNav}>
            <Link href="/" className={styles.hubFilLien}>Accueil</Link>
            <span aria-hidden="true">›</span>
            <span className={styles.hubFilActuel}>Offres</span>
          </nav>
        </div>

        {/* Premier écran */}
        <section className={styles.hubHero}>
          <div className={styles.hubInner}>
            <div className={styles.hubHeroBloc}>
              <p className={styles.hubEyebrow}>Offres</p>
              <h1 className={styles.hubH1}>{H1}</h1>
              <p className={styles.hubChapo}>
                Être trouvé sur Google, être cité par les IA, ou obtenir des demandes par la publicité. Chaque offre a son
                contenu, son délai et son prix, connus avant le premier appel. Si vous hésitez, commencez par le diagnostic
                offert : je vous dis laquelle vous servirait, ou si aucune ne vous servirait.
              </p>
              <div className={styles.hubActions} data-cta-principal>
                <BoutonDiagnostic variante="primaire" />
              </div>
              <p className={styles.hubSecondaire}>
                <Link href="/contact#ecrire" className="lien-fleche">
                  Écrire en deux lignes <Icon name="arrow" size={18} />
                </Link>
              </p>
              <p className={styles.hubReassurance}>{REASSURANCE}</p>
            </div>
          </div>
        </section>

        {/* L'échelle des offres */}
        <section className={styles.hubSection} aria-labelledby="echelle">
          <div className={styles.hubInner}>
            <h2 id="echelle" className={styles.hubH2}>Quatre marches pour le référencement</h2>
            <p className={styles.hubTexte}>Vous montez seulement si la marche d&apos;avant l&apos;a justifié.</p>
            <ol className={styles.hubMarches}>
              {MARCHES.map((m, i) => (
                <li key={m.nom} className={styles.hubMarche}>
                  <span className={styles.hubNum} aria-hidden="true">{i + 1}</span>
                  <h3 className={styles.hubMarcheTitre}>{m.nom}</h3>
                  <p className={styles.hubMarchePrix}>{md(m.prix, `prix-${i}`)}</p>
                  <dl className={styles.hubMarcheInfos}>
                    <div>
                      <dt>Pour qui</dt>
                      <dd>{md(m.pourQui, `qui-${i}`)}</dd>
                    </div>
                    <div>
                      <dt>Ce que vous recevez</dt>
                      <dd>{md(m.recevez, `rec-${i}`)}</dd>
                    </div>
                    <div>
                      <dt>Délai</dt>
                      <dd>{md(m.delai, `del-${i}`)}</dd>
                    </div>
                  </dl>
                  <div className={styles.hubMarchePied}>
                    {m.lien ? (
                      <Link href={m.lien.href} className="lien-fleche">
                        {insecables(m.lien.label)} <Icon name="arrow" size={18} />
                      </Link>
                    ) : (
                      // Un seul bouton jaune à l'écran : celui du premier écran. Ici, bouton bordé.
                      <BoutonDiagnostic variante="secondaire" />
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.hubTexte}>
              {md(LIENS_PRESSE, 'liens-presse')}
            </p>
            <p className={styles.hubMention}>{TVA}</p>
            <p className={styles.hubMention}>{LANCEMENT}</p>
          </div>
        </section>

        {/* Google Ads : l'autre porte, à côté de l'échelle (pas une marche après le suivi SEO) */}
        <section className={styles.hubSection} aria-labelledby="google-ads">
          <div className={styles.hubInner}>
            <div className={styles.hubPorte}>
              <h2 id="google-ads" className={styles.hubH2}>L&apos;autre porte : la publicité Google Ads</h2>
              <p className={styles.hubTexte}>
                {insecables(
                  "Il vous faut des demandes dans les prochaines semaines ? La publicité ne passe pas par les marches du référencement. Je mets en place votre compte (structure, mots-clés, annonces, suivi des conversions vérifié, document remis), puis je l'optimise chaque semaine, avec un rapport mensuel et un appel de 30 minutes.",
                )}
              </p>
              <p className={styles.hubPortePrix}>{insecables(REGLE_3_MOIS)}</p>
              <p className={styles.hubPortePrix}>{insecables(GOOGLE_ADS_PRIX)}</p>
              <p className={styles.hubMention}>{TVA}</p>
              <p className={styles.hubMention}>{LANCEMENT}</p>
              <p className={styles.hubPorteLien}>
                <Link href="/consultant-google-ads" className="lien-fleche">
                  Voir l&apos;offre Google Ads <Icon name="arrow" size={18} />
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Formation : carte à part */}
        <section className={styles.hubSection} aria-labelledby="formation">
          <div className={styles.hubInner}>
            <div className={styles.hubFormation}>
              <div className={styles.hubFormationDessin}>
                <Illustration
                  nom="atelier-geo"
                  alt="Dessin : Aurélien Page anime un atelier devant un écran qui affiche une réponse d'IA, face à quatre participants."
                  sizes="(min-width: 900px) 28rem, 100vw"
                />
              </div>
              <div>
                <h2 id="formation" className={styles.hubH2}>Former votre équipe</h2>
                <p className={styles.hubTexte}>
                  {insecables(
                    "Une journée de formation SEO et GEO dans vos locaux, sur votre propre site, pour un groupe jusqu'à 6 personnes. Trois ateliers au choix, selon le niveau de l'équipe. 890 € la journée, pour le groupe.",
                  )}
                </p>
                <p className={styles.hubMention}>{TVA}</p>
                <p className={styles.hubMention}>{LANCEMENT}</p>
                <Link href="/formation-seo" className="lien-fleche">
                  Voir la formation SEO et GEO <Icon name="arrow" size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Par où commencer */}
        <section className={styles.hubSection} aria-labelledby="commencer">
          <div className={styles.hubInner}>
            <h2 id="commencer" className={styles.hubH2}>Par où commencer ?</h2>
            <div className={styles.hubTableWrap} tabIndex={0} role="region" aria-label="Tableau : par où commencer ?">
              <table className="tableau">
                <thead>
                  <tr>
                    <th scope="col">Ce que vous me dites</th>
                    <th scope="col">Ce que je propose</th>
                  </tr>
                </thead>
                <tbody>
                  {PAR_OU.map(([dit, propose], i) => (
                    <tr key={i}>
                      <th scope="row">{dit}</th>
                      <td>{md(propose, `par-ou-${i}`)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Offres combinées */}
        <section className={styles.hubSection} aria-labelledby="combinees">
          <div className={styles.hubInner}>
            <h2 id="combinees" className={styles.hubH2}>Référencement et publicité ensemble ?</h2>
            <p className={styles.hubTexte}>
              {insecables(
                'Les deux suivis s\'additionnent au prix affiché, sans remise : 390 € et 290 €, soit 680 € par mois, ou 790 € et 290 €, soit 1 080 € par mois, pour un budget publicitaire jusqu\'à 1 500 € par mois, payé en plus à Google. Ce que vous y gagnez, c\'est le travail commun : je ne vous fais pas payer des clics sur des recherches où vous sortez déjà en naturel, et vous avez un seul compte rendu.',
              )}
            </p>
            <p className={styles.hubMention}>{TVA}</p>
            <p className={styles.hubMention}>{LANCEMENT}</p>
          </div>
        </section>

        {/* Ce que je ne propose pas */}
        <section className={styles.hubSection} aria-labelledby="pas">
          <div className={styles.hubInner}>
            <h2 id="pas" className={styles.hubH2}>Ce que je ne propose pas</h2>
            <ul className={styles.hubListe}>
              {NE_FAIS_PAS.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ : texte visible = données structurées */}
        <section className={styles.hubSection} aria-labelledby="faq">
          <div className={styles.hubInner}>
            <h2 id="faq" className={styles.hubH2}>Questions fréquentes</h2>
            <div className={styles.hubFaq}>
              {FAQ.map((f, i) => (
                <details key={f.q} className="faq">
                  <summary>{f.q}</summary>
                  <p className={styles.hubTexte}>{md(f.a, `faq-${i}`)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <DiagnosticCTA variant="section" />
      </main>
      <Footer />
    </>
  )
}

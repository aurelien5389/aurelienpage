import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import FicheLayout, { type FicheData } from '@/components/FicheLayout'
import { getContentDates } from '@/lib/content-dates'
import { SRC, PARCOURS, BALISE, METHODE, DIAGNOSTIC, DEMARRAGE, FINANCEMENT_CONSEIL, LANCEMENT, PROVIDER_AREA, TVA, offrePrix, offreMensuelle } from '@/lib/fiche-commun'

const PATH = '/consultant-seo-freelance'
const URL = `https://aurelienpage.fr${PATH}`
const TITLE = 'Consultant SEO freelance : prix, déroulé, à distance'
const DESCRIPTION =
  "Consultant SEO freelance : audit à 790 €, suivi à 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé, sans engagement annuel. Un seul interlocuteur, sur place ou à distance."

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

const data: FicheData = {
  path: PATH,
  parent: { name: 'Offres', path: '/prestations' },
  nom: 'Consultant SEO freelance',
  h1: 'Consultant SEO freelance',
  resume:
    "**Combien coûte un consultant SEO freelance ?** Chez moi : un **audit SEO et GEO à 790 €**, puis un **suivi mensuel à 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé**, sans contrat annuel imposé. Pour commencer plus petit : le relevé de visibilité à 190 €. Des prix fermes, connus d'avance. TVA non applicable, article 293 B du CGI. Basé entre Rennes et Laval, j'interviens sur place et à distance.",
  identite: [
    { label: 'Public', valeur: 'PME et ETI, e-commerce, médias, indépendants, agences qui ont besoin d’un renfort SEO' },
    { label: 'Prérequis', valeur: 'Un site en ligne. Pour le suivi mensuel : un audit SEO et GEO initial' },
    { label: 'Durée', valeur: 'Audit : délai annoncé pendant le diagnostic offert, avant tout engagement. Suivi : mensuel, résiliable avec un préavis d’un mois' },
    { label: 'Format', valeur: 'À distance (visioconférence, accès à vos outils), ou sur place à Rennes et à Laval sans frais ; plus loin, frais de déplacement en plus' },
    {
      label: 'Prix',
      valeur:
        `**Relevé de visibilité : 190 €. Audit SEO et GEO : 790 €. Suivi mensuel : 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé.** Formation SEO et GEO : 890 € la journée. Google Ads : mise en place offerte avec au moins 3 mois de suivi (sinon 290 €), puis dès 290 € par mois, budget publicitaire en plus. ${TVA} ${LANCEMENT}`,
    },
    { label: 'Financement', valeur: FINANCEMENT_CONSEIL },
    {
      label: 'Livrables',
      valeur:
        "Rapport d'audit avec actions classées par priorité, relevé de visibilité dans les IA, plan d'action. En suivi : optimisations ou recommandations prêtes à appliquer, reporting mensuel",
    },
  ],
  pourquoiTitre: 'Pourquoi un consultant SEO freelance plutôt qu’une agence ?',
  pourquoi: [
    "Vous avez un seul interlocuteur. La personne qui audite votre site est celle qui écrit les recommandations, les applique ou les explique à votre équipe, et vous rend compte chaque mois. Rien ne se perd entre un commercial, un chef de projet et un consultant.",
    `Vous payez le temps d'un consultant, pas une structure. Avant de choisir, Google conseille de demander au prestataire des exemples de travaux, s'il respecte les Google Search Essentials et quels résultats il attend, dans quel délai ([Google Search Central](${SRC.googleSeo.href})). Posez-moi ces questions lors du diagnostic offert : c'est à cela qu'il sert.`,
    "Le périmètre reste à votre main. Un audit seul, un suivi de quelques mois, une formation de votre équipe pour reprendre le SEO en interne : chaque format a son prix, affiché ici, et vous pouvez arrêter avec un préavis d'un mois.",
  ],
  derouleTitre: 'Déroulé de la mission',
  deroule: [
    {
      titre: 'Diagnostic offert',
      duree: '30 minutes',
      livrable: "premières pistes et périmètre de l'audit",
      texte: "Nous regardons ensemble votre site, vos objectifs et vos concurrents. Je vous dis si un audit est utile et ce qu'il couvrira.",
    },
    {
      titre: 'Audit SEO et GEO',
      duree: 'délai annoncé pendant le diagnostic offert',
      livrable: 'liste des blocages classés par priorité, carte des mots-clés, relevé de visibilité dans les IA',
      texte:
        "Exploration du site, indexation, Core Web Vitals, accès des robots de Google, de Bing et des IA ; requêtes qui comptent pour votre activité ; relevé de qui est cité par ChatGPT, Perplexity, Gemini et Google sur les questions de vos clients.",
    },
    {
      titre: "Restitution et plan d'action",
      duree: 'une réunion',
      livrable: "plan d'action classé par impact et par effort",
      texte: 'Je vous présente les résultats et les actions à mener. Vous pouvez les appliquer seul, avec votre équipe ou avec moi.',
    },
    {
      titre: 'Suivi mensuel (optionnel)',
      duree: 'mensuelle, sans contrat annuel imposé',
      livrable: 'reporting mensuel',
      texte:
        "Mise en œuvre, suivi des positions et des citations dans les IA, ajustements. Détails sur la page [accompagnement SEO mensuel](/accompagnement-seo).",
    },
  ],
  pourquoiMoi: [PARCOURS, METHODE, BALISE],
  outils: ['Google Search Console', 'Google Analytics 4', 'Screaming Frog', 'Semrush', 'Ahrefs', 'Looker Studio', 'Balise'],
  exemplesMissions:
    "Audits SEO complets (technique, contenu, popularité) et déploiement de la stratégie. Stratégie SEO et cocons sémantiques.",
  modalites: [
    DIAGNOSTIC,
    'Proposition écrite après le diagnostic, au prix affiché, avant toute intervention.',
    DEMARRAGE,
    'À distance, ou sur place à Rennes, à Laval et en déplacement.',
    "Préavis d'un mois pour arrêter un suivi mensuel, sans pénalité.",
  ],
  faq: [
    {
      q: 'Combien coûte un consultant SEO freelance ?',
      a: "Chez moi, un audit SEO et GEO coûte 790 €, et un suivi mensuel 390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé. Le relevé de visibilité coûte 190 €. TVA non applicable, article 293 B du CGI. Ce sont mes prix, pas une moyenne du marché. Les repères plus larges sont dans [combien coûte une prestation SEO](/cout-prestation-seo).",
    },
    {
      q: 'Facturez-vous à la journée ou au projet ?',
      a: "Au projet pour le relevé et l'audit, au mois pour le suivi, à la journée pour la formation (890 € la journée pour un groupe jusqu'à 6 personnes). Chaque offre a un prix ferme, affiché sur le site.",
    },
    {
      q: 'Travaillez-vous en dehors de Rennes ?',
      a: "Oui. La plupart des missions se font à distance, avec une réunion mensuelle en visioconférence. Je me déplace sans frais à Rennes et à Laval ; plus loin, avec des frais de déplacement en plus. La page [consultant SEO à Rennes](/consultant-seo-rennes) décrit l'intervention sur place.",
    },
    {
      q: "Y a-t-il une durée minimale d'engagement ?",
      a: "Non. Pas de contrat annuel : le suivi mensuel est résiliable avec un préavis d'un mois. Je conseille 3 mois pour juger des premiers effets, sans vous y obliger, car les actions SEO mettent du temps à produire leurs effets : voir [combien de temps pour voir les résultats du SEO](/reponses/combien-de-temps-resultats-seo).",
    },
    {
      q: 'Combien coûte un audit SEO ?',
      a: "Chez moi, 790 €, volet GEO compris. Pour commencer plus petit, le relevé de visibilité coûte 190 € et il est déduit de l'audit commandé dans les 30 jours. Ce qui fait varier les prix du marché est détaillé dans [combien coûte un audit SEO](/reponses/combien-coute-un-audit-seo).",
    },
    {
      q: 'Proposez-vous aussi le GEO et Google Ads ?',
      a: "Oui. L'audit couvre le SEO et le GEO (visibilité dans ChatGPT, Perplexity, Gemini et les AI Overviews), et la publicité Google Ads (suivi dès 290 € par mois, mise en place offerte avec au moins 3 mois de suivi, budget publicitaire en plus) : voir [consultant Google Ads](/consultant-google-ads). La formation SEO et GEO se fait sur votre site, pour un groupe jusqu'à 6 personnes.",
    },
  ],
  liens: [
    { href: '/consultant-seo-a-distance', label: 'Consultant SEO à distance, partout en France' },
    { href: '/blog/choisir-consultant-seo-geo', label: 'Comment choisir un consultant SEO ou GEO ?' },
    { href: '/reponses/combien-coute-un-audit-seo', label: 'Combien coûte un audit SEO ?' },
    { href: '/cout-prestation-seo', label: 'Combien coûte une prestation SEO ? Repères du marché' },
    { href: '/pourquoi-consultant-seo', label: 'Pourquoi faire appel à un consultant SEO ?' },
    { href: '/consultant-seo-rennes', label: 'Consultant SEO à Rennes' },
    { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel' },
  ],
  sources: [SRC.googleSeo],
  schema: {
    '@type': 'Service',
    name: 'Consultant SEO freelance',
    serviceType: 'Audit et accompagnement SEO et GEO en freelance',
    areaServed: PROVIDER_AREA,
    offers: [
      offrePrix('Relevé de visibilité', 190),
      offrePrix('Audit SEO et GEO', 790),
      offreMensuelle('Suivi SEO mensuel, site vitrine local', 390),
      offreMensuelle('Suivi SEO mensuel, site plus grand ou marché plus disputé', 790),
    ],
  },
  dates: getContentDates([`app${PATH}/page.tsx`]),
}

export default function Page() {
  return <FicheLayout data={data} />
}

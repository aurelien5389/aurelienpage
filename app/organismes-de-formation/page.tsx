import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import Icon from '@/components/Icon'
import CoconNav from '@/components/CoconNav'
import Illustration from '@/components/Illustration'
import { CALENDLY_URL } from '@/components/DiagnosticCTA'
import { insecables } from '@/components/FicheLayout'
import { renderInline } from '@/components/MarkdownRenderer'
import { CONTACT } from '@/config/contact'
import { seoTitle } from '@/lib/titles'
import { getContentDates, formatMonthYear } from '@/lib/content-dates'
import { SITE_URL, personRef, breadcrumbSchema, pageGraph, faqNode, webPageNode, plainText } from '@/lib/schema'
import {
  TVA,
  LANCEMENT,
  PROVIDER_AREA,
  offrePrix,
  offreMensuelle,
  SUIVI_LOCAL_DESCRIPTION,
  SUIVI_COMPLET_DESCRIPTION,
} from '@/lib/fiche-commun'
import styles from './page.module.css'

// Session Complète : offre pour les organismes de formation (décision d'Aurélien du 02/12/2026 : publiée, indexée, liée).
// Page d'atterrissage sur mesure (demande du 02/12/2026) : l'offre est présentée comme une fiche programme,
// le format que tout organisme de formation connaît. Textes : refonte/textes-organismes-formation.md.
// Règles : jamais « agence » pour Aurélien, employeur jamais nommé, aucune promesse d'inscrits,
// budget Google Ads distinct des honoraires, formulation prudente sur Google Ads et le démarchage.
// Un seul bouton jaune .btn-primaire (premier écran) ; deux cartes signatures au plus (planning, fiche programme).

const PATH = '/organismes-de-formation'
const URL = `${SITE_URL}${PATH}`
const TITLE = 'Organisme de formation : SEO, GEO et Google Ads'
const DESCRIPTION =
  'SEO, GEO et Google Ads pour organismes de formation : vos formations trouvées sur Google et par les IA. Prix affichés, sans engagement, diagnostic offert.'
const H1 = 'SEO, GEO et Google Ads pour les organismes de formation'
const RESUME =
  "Quand une entreprise ou un salarié cherche votre formation, sur Google ou auprès d'une IA, votre organisme doit sortir. Je vous dis pourquoi il n'y est pas, pour un prix connu d'avance. Puis je travaille vos formations une par une, en référencement ou en Google Ads selon ce qui rapporte le plus vite."

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(TITLE), description: DESCRIPTION, url: URL },
}

// Sources officielles, consultées le 02/12/2026
const SRC_L6323_8_1 = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047666673'
const SRC_L6352_12 = 'https://code.travail.gouv.fr/code-du-travail/l6352-12'
const SRC_L6352_13 = 'https://code.travail.gouv.fr/code-du-travail/l6352-13'
const SRC_CGU_MCF =
  "https://of.moncompteformation.gouv.fr/espace-public/sites/of/files/2026-10/Conditions-generales-d'utilisation_V16.pdf"
const SRC_REFERENTIEL = 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038591641'
const SRC_QUALIOPI = 'https://pays-de-la-loire.dreets.gouv.fr/sites/pays-de-la-loire.dreets.gouv.fr/IMG/pdf/qualiopi.pdf'
const SRC_RAPPORT_AN = 'https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L16B0278.html'
const SRC_TVA_EXONERATION = 'https://entreprendre.service-public.gouv.fr/vosdroits/F32231'
const SRC_L6316_1 = 'https://code.travail.gouv.fr/code-du-travail/l6316-1'

const REASSURANCE = '30 min · visio ou téléphone · offert · réponse sous 48 h ouvrées'
const RELEVE_HREF = '/contact?besoin=releve#formulaire'
const ECRIRE_HREF = '/contact?besoin=seo-geo#ecrire'

const md = (s: string, key: string | number) => renderInline(insecables(s), key)

// ---------- Contenus ----------

// Planning du premier écran : exemple fictif, aucun vrai client, aucune promesse d'inscrits
const PLANNING: { formation: string; modalite: string; places: number; inscrits: number; complet?: boolean }[] = [
  { formation: "Management d'équipe", modalite: 'Inter · Rennes · 12 mars', places: 12, inscrits: 7 },
  { formation: 'Excel, niveau 2', modalite: 'À distance · 19 mars', places: 10, inscrits: 4 },
  { formation: 'Prise de parole en public', modalite: 'Inter · Laval · 26 mars', places: 8, inscrits: 8, complet: true },
]

const RESULTATS = [
  { titre: 'Comparateur de formations', url: 'comparateur-formations.fr' },
  { titre: 'Mon Compte Formation', url: 'moncompteformation.gouv.fr' },
  { titre: 'Organisme concurrent', url: 'concurrent-a.fr' },
  { titre: 'Annuaire des formations', url: 'annuaire-formation.fr' },
]

const DOULEURS = [
  {
    titre: 'Des fiches formation qui ne sortent pas.',
    texte: 'Elles reprennent le programme, mais pas les mots que tapent vos clients : le métier, le logiciel, la ville, « à distance », « en intra ». Souvent sans prix, sans dates, sans financement.',
  },
  { titre: 'Un catalogue qui se fait concurrence à lui-même.', texte: "Deux fiches proches visent la même recherche. Google n'en montre aucune." },
  { titre: 'Les plateformes passent devant vous.', texte: 'Comparateurs, annuaires, Mon Compte Formation : ils captent la recherche, puis la demande.' },
  {
    titre: "Les IA citent d'autres organismes.",
    texte: "Elles s'appuient sur des pages claires et cohérentes d'un site à l'autre. Une fiche floue, ou des informations différentes selon les sites, vous écartent.",
  },
  {
    titre: 'Un compte Google Ads ouvert seul.',
    texte: "Des clics sur « formation gratuite » ou sur des offres d'emploi. Un budget qui part, sans savoir quelle formation en a profité.",
  },
  {
    titre: 'Des demandes de devis sans origine.',
    texte: "Une demande intra arrive par mail. Personne ne sait si elle vient de Google, d'une annonce, d'une IA ou d'un salon.",
  },
]

// Fiche programme : rubriques d'une fiche formation, appliquées à l'offre
const RUBRIQUES: { titre: string; texte: string }[] = [
  {
    titre: 'Objectif',
    texte: "Que vos formations soient trouvées sur Google et citées par les IA au moment où une entreprise ou un salarié les cherche. Puis mesurer les demandes qu'elles reçoivent, formation par formation.",
  },
  {
    titre: 'Public visé',
    texte: 'Les organismes de formation, du formateur indépendant à l\'équipe de plusieurs personnes. Inter, intra, à distance ou en présentiel, éligible ou non au CPF.',
  },
  { titre: 'Prérequis', texte: "Aucun. Votre site, même ancien, et la liste de vos formations prioritaires." },
  {
    titre: 'Modalités',
    texte: 'En visio partout en France. Sur place autour de Laval et Rennes. Un seul interlocuteur, qui fait lui-même le travail.',
  },
  { titre: "Délai d'accès", texte: 'Réponse sous 48 h ouvrées. Relevé de visibilité livré sous 5 jours ouvrés.' },
]

const MODULES: { nom: string; besoin: string; contenu: string; prix: string; detail?: string; vedette?: boolean }[] = [
  {
    nom: 'Relevé de visibilité',
    besoin: 'Savoir où vous en êtes',
    contenu:
      'Positions sur 20 recherches liées à vos formations et à votre ville, fiche Google, réponses de 3 IA à 10 questions de vos clients, comparaison avec 3 concurrents, 5 actions classées. PDF et appel de 30 minutes, sous 5 jours ouvrés.',
    prix: '190 €',
    detail: "déduit de l'audit commandé sous 30 jours",
  },
  {
    nom: 'Audit SEO et GEO',
    besoin: 'Savoir ce qui bloque et par quoi commencer',
    contenu:
      "Technique du site, catalogue jusqu'à 30 fiches formation, dont les 10 qui comptent le plus relues en détail, recherches par formation, fiche Google, citations dans les IA, suivi des demandes, règles de communication repérées. Plan d'action classé, restitution en visio ou sur place.",
    prix: '790 €',
    detail: 'prix ferme',
    vedette: true,
  },
  {
    nom: 'Suivi mensuel',
    besoin: 'Être trouvé sur vos formations, mois après mois',
    contenu:
      'Local : fiche Google, une fiche ou une page réécrite par mois, contrôle technique, recherches et questions aux IA suivies, compte rendu. Complet : en plus, 2 contenus nouveaux et 2 fiches améliorées par mois, 3 heures de technique, rendez-vous de 45 minutes.',
    prix: '390 € ou 790 €',
    detail: 'par mois, sans engagement',
  },
  {
    nom: 'Google Ads',
    besoin: 'Des demandes dès le mois prochain',
    contenu:
      'Structure du compte par formation, mots-clés et exclusions, annonces relues au regard des règles de Mon Compte Formation, suivi des conversions vérifié (devis, information, inscription, appel), optimisations chaque semaine, rapport mensuel par formation.',
    prix: '290 € par mois',
    detail:
      "mise en place offerte avec au moins 3 mois de suivi, sinon 290 €. Budget publicitaire jusqu'à 1 500 € par mois ; 450 € par mois de 1 500 à 4 000 €",
  },
  {
    nom: 'Formation SEO et GEO',
    besoin: 'Rendre votre équipe autonome',
    contenu: "Une journée sur votre propre site, pour un groupe jusqu'à 6 personnes. Sur place autour de Laval et Rennes, en visio ailleurs.",
    prix: '890 €',
    detail: 'la journée, pour le groupe',
  },
]

const NON_COMPRIS = [
  "Le budget publicitaire Google Ads : vous le payez directement à Google, sur votre propre compte. Je ne prends aucune marge dessus.",
  "La préparation de l'audit Qualiopi : je ne remplace pas votre référent qualité.",
  'La refonte complète du site : je travaille sur le site existant, avec votre prestataire si besoin.',
]

const DEROULE: { module: string; titre: string; quand: string; texte: string }[] = [
  {
    module: 'Module 1',
    titre: 'Le diagnostic',
    quand: '30 minutes, offert',
    texte: 'Vous me dites quelles formations comptent le plus, et quelles sessions sont à remplir. Je vous donne 2 ou 3 actions prioritaires.',
  },
  {
    module: 'Module 2',
    titre: 'La mesure',
    quand: 'Relevé ou audit',
    texte: "Où vous sortez sur Google, ce que répondent les IA, ce que font vos concurrents, d'où viennent vos demandes aujourd'hui.",
  },
  {
    module: 'Module 3',
    titre: 'Le choix',
    quand: 'Formation par formation',
    texte: 'Pour chaque formation prioritaire : la fiche à reprendre, les recherches à viser, et ce qui passe par Google Ads ou par le référencement naturel.',
  },
  {
    module: 'Module 4',
    titre: 'Le travail',
    quand: 'Chaque mois',
    texte: 'Fiches réécrites, données structurées, contenus, fiche Google, campagnes. Je le fais moi-même.',
  },
  {
    module: 'Module 5',
    titre: 'Le compte rendu',
    quand: 'Chaque mois',
    texte: "Recherches, réponses des IA aux mêmes questions et demandes reçues, formation par formation. Ce qui a bougé, ce qui n'a pas bougé, et la suite.",
  },
]

const LEVIERS = [
  {
    nom: 'Google Ads',
    pour: "Une session proche qui manque d'inscrits, une formation nouvelle.",
    lignes: [
      ['Visible', 'dès la mise en ligne de la campagne'],
      ['Tant que', 'vous payez les clics'],
      ['Coût', 'budget payé à Google, plus le suivi dès 290 € par mois'],
    ],
  },
  {
    nom: 'Référencement (SEO et GEO)',
    pour: "Le catalogue, toute l'année, sur Google et dans les IA.",
    lignes: [
      ['Visible', 'après plusieurs mois de travail'],
      ['Tant que', 'les pages restent à jour : le travail dure'],
      ['Coût', 'suivi à 390 € ou 790 € par mois, sans engagement'],
    ],
  },
]

const GEO_ACTIONS = [
  'Je pose aux IA les questions de vos clients : « quelle formation en management à Rennes ? », « formation à distance éligible au CPF pour… ».',
  "Je relève qui est cité, et sur quelles sources les IA s'appuient.",
  'Je rends vos fiches lisibles par les IA : titre clair, public, durée, modalités, prix, lieu, financement possible, mêmes informations partout.',
  'Je vérifie la cohérence entre votre site, votre fiche Google et vos autres présences en ligne, dont votre offre sur Mon Compte Formation.',
]

const REGLES: { regle: string; touche: string; source: string }[] = [
  {
    regle: "Interdiction de prospecter les titulaires d'un compte CPF par téléphone, message, courriel ou réseaux sociaux, et de leur offrir un cadeau ou une rétribution pour une inscription",
    touche: 'Vos campagnes sortantes, vos messages sur les réseaux sociaux, vos offres promotionnelles liées au CPF',
    source: `[Code du travail, article L. 6323-8-1](${SRC_L6323_8_1})`,
  },
  {
    regle: "Si vous citez votre numéro de déclaration d'activité dans une publicité, une formule imposée, qui précise que cet enregistrement ne vaut pas agrément de l'État",
    touche: 'Pied de page, fiches, plaquettes, annonces',
    source: `[Code du travail, article L. 6352-12](${SRC_L6352_12})`,
  },
  {
    regle: "Aucune mention de nature à induire en erreur sur l'accès, le contenu, les modalités, la sanction ou le financement d'une formation",
    touche: 'Titres, promesses, annonces',
    source: `[Code du travail, article L. 6352-13](${SRC_L6352_13})`,
  },
  {
    regle: 'Pas de formation présentée comme « gratuite » ou « 100 % prise en charge » ; pas de logo Mon Compte Formation, seulement le cartouche fourni, pour les seules formations éligibles',
    touche: "Textes d'annonces, visuels, fiches",
    source: `[Conditions générales de Mon Compte Formation, version 16 (octobre 2026), articles 7.2 et 14.1.2](${SRC_CGU_MCF})`,
  },
  {
    regle: 'Diffuser des indicateurs de résultats chiffrés, adaptés à vos formations et à vos publics',
    touche: 'Où et comment les afficher sur vos fiches',
    source: `[Référentiel national qualité, indicateur 2 (version du 1er novembre 2026)](${SRC_REFERENTIEL})`,
  },
  {
    regle: "Le logo Qualiopi toujours accompagné de la mention des catégories d'actions couvertes par votre certification",
    touche: 'Logo sur le site, les fiches, les supports',
    source: `[Fiche du ministère du Travail sur la marque Qualiopi](${SRC_QUALIOPI})`,
  },
]

const ATOUTS = [
  "**Le terrain.** Plus de 5 ans en organisme de formation : responsable SEO et content manager de 2017 à 2019, chargé de web marketing depuis 2024. Je sais ce qu'est une session à remplir, une fiche formation à mettre à jour, une demande intra à rappeler vite.",
  "**Le référencement**, SEO et GEO, avec une méthode sourcée et un outil de mesure que j'ai construit.",
  "**L'écriture.** Journaliste web et rédacteur de 2012 à 2019. Une fiche formation, c'est d'abord un texte qu'on comprend.",
  '**Google Ads**, géré avec un vrai budget, et formé au media buying (Ades Bootcamp).',
  "**Des prix affichés**, un suivi sans engagement, un préavis d'un mois.",
]

const LIMITES = [
  "Je ne promets ni position, ni citation par une IA, ni nombre d'inscrits, ni coût par inscrit.",
  "Je ne prépare pas l'audit Qualiopi et je ne remplace pas votre référent qualité.",
  'Je ne refais pas votre site de A à Z. Je travaille sur le site existant, avec votre prestataire si besoin.',
  "Je ne prospecte pas les titulaires d'un compte CPF, ni par téléphone, ni par message, ni par courriel.",
  'Je ne paie pas votre budget publicitaire et je ne prends aucune marge dessus.',
]

const FAQ = [
  {
    q: "Combien coûte le référencement d'un organisme de formation ?",
    a: "Chez moi, les prix sont les mêmes que pour toute entreprise, et ils sont tous affichés. Le relevé de visibilité coûte 190 €, l'audit SEO et GEO 790 € pour un catalogue jusqu'à 30 fiches, et le suivi 390 € ou 790 € par mois, sans engagement. Pour Google Ads, la mise en place est offerte avec au moins 3 mois de suivi, puis le suivi coûte 290 € par mois jusqu'à 1 500 € de budget. TVA non applicable, article 293 B du CGI.",
  },
  {
    q: 'Pourquoi un prix sans TVA compte pour un organisme de formation ?',
    a: 'Un organisme exonéré de TVA sur ses formations ne récupère pas la TVA payée à ses prestataires. Avec un prestataire qui facture la TVA, il paie donc le prix hors taxe plus la TVA. Mes prix ne comportent pas de TVA : ils vous coûtent ce qui est écrit. Si votre organisme est assujetti à la TVA, la différence disparaît.',
  },
  {
    q: 'Google Ads est-il utile pour remplir une session de formation ?',
    a: "Oui, quand le temps presse. Google Ads affiche une formation dès la mise en ligne de la campagne, alors que le référencement demande des mois. C'est utile pour une session proche qui manque d'inscrits, ou pour une formation nouvelle. Je ne promets aucun nombre d'inscrits. Je mesure les demandes de devis, d'information et les appels, formation par formation. Le budget publicitaire est payé directement à Google.",
  },
  {
    q: 'Un organisme de formation peut-il faire de la publicité pour des formations éligibles au CPF ?',
    a: "La loi du 19 décembre 2022 interdit de prospecter les titulaires d'un compte CPF par téléphone, message, courriel ou réseaux sociaux (article L. 6323-8-1 du Code du travail). Lors des débats, le rapporteur a précisé qu'elle n'entendait pas interdire la promotion des formations sur internet. Une annonce ne doit pas non plus présenter une formation comme « gratuite » ou « 100 % prise en charge », selon les conditions de Mon Compte Formation. Pour un doute juridique, votre conseil tranche.",
  },
  {
    q: "Qu'est-ce que le GEO pour un organisme de formation ?",
    a: 'Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Quand un salarié demande à une IA quelle formation suivre dans sa ville, elle nomme quelques organismes. Je pose ces questions, je relève qui est cité et sur quelles sources, puis je travaille vos fiches pour augmenter vos chances. Rien ne garantit une citation.',
  },
  {
    q: 'Vous occupez-vous de Qualiopi ?',
    a: "Non. Je ne prépare pas l'audit Qualiopi et je ne remplace pas votre référent qualité. Je vérifie que votre site affiche clairement ce que vos clients cherchent, et ce que la certification vous demande de publier, comme les indicateurs de résultats. Quand un point relève de l'interprétation du référentiel, je vous le signale et vous le validez avec votre certificateur.",
  },
  {
    q: "Pourquoi un consultant plutôt qu'une agence spécialisée dans les organismes de formation ?",
    a: "Avec moi, la personne du diagnostic est celle qui fait le travail. J'ai passé plus de 5 ans en organisme de formation : je connais les sessions inter et intra, le catalogue, les fiches et les demandes de devis. Mes prix sont tous affichés, le suivi est sans engagement, avec un préavis d'un mois. Une agence peut convenir si vous cherchez aussi une refonte complète du site.",
  },
  {
    q: 'Travaillez-vous avec des organismes hors de Bretagne et de Mayenne ?',
    a: "Oui. Je travaille en visio avec des organismes de toute la France : diagnostic, restitution d'audit, rendez-vous de suivi et formation. Autour de Laval et Rennes, je peux aussi venir dans vos locaux.",
  },
  {
    q: 'Combien de temps avant de recevoir des demandes ?',
    a: "Avec Google Ads, vos annonces s'affichent dès la mise en ligne de la campagne, après validation par Google. En référencement naturel, comptez plusieurs mois : je conseille 3 mois de suivi au minimum avant un premier bilan. Je ne promets ni position, ni citation, ni nombre d'inscrits. Chaque mois, je vous montre ce qui a bougé, formation par formation, et ce que nous faisons ensuite.",
  },
  {
    q: 'Pouvez-vous former notre équipe au référencement ?',
    a: `Oui. La formation SEO et GEO dure une journée, sur votre propre site, pour un groupe jusqu'à 6 personnes : sur place autour de Laval et Rennes, en visio ailleurs. Elle coûte 890 € pour le groupe, préparation comprise. Je n'ai pas la certification Qualiopi : elle n'est donc pas prise en charge par un OPCO ([article L. 6316-1 du Code du travail](${SRC_L6316_1})) et se règle sur le budget de votre organisme.`,
  },
]

const LIENS = [
  { href: '/prestations/consultant-seo-geo#releve', label: 'Relevé de visibilité à 190 € : où vous en êtes' },
  { href: '/prestations/consultant-seo-geo', label: "Audit SEO et GEO : ce qu'il contient, ce qu'il coûte" },
  { href: '/accompagnement-seo', label: 'Accompagnement SEO mensuel : suivi local ou complet' },
  { href: '/consultant-google-ads', label: 'Consultant Google Ads : mise en place et suivi' },
  { href: '/formation-seo', label: 'Formation SEO et GEO pour votre équipe' },
]

const CONVOCATION: [string, string][] = [
  ['Objet', 'Diagnostic offert de votre visibilité'],
  ['Durée', '30 minutes'],
  ['Lieu', 'Visio ou téléphone'],
  ['À prévoir', 'Vos formations prioritaires et vos prochaines sessions'],
]

const REPARTEZ = [
  'Où sortent vos formations prioritaires, sur Google et dans les IA',
  "Les deux ou trois actions qui comptent d'abord",
  'Si le référencement ou Google Ads vous sert le plus vite, et à quel prix',
]

const SCHEMA = {
  '@type': 'Service',
  name: 'Session Complète',
  alternateName: H1,
  serviceType: 'Référencement (SEO et GEO) et Google Ads pour les organismes de formation',
  areaServed: PROVIDER_AREA,
  audience: { '@type': 'BusinessAudience', audienceType: 'Organismes de formation' },
  offers: [
    offrePrix('Relevé de visibilité', 190),
    {
      ...offrePrix('Audit SEO et GEO', 790),
      description: "Catalogue jusqu'à 30 fiches formation, dont 10 relues en détail ; au-delà, 30 formations choisies avec le client.",
    },
    offreMensuelle('Suivi SEO local', 390, SUIVI_LOCAL_DESCRIPTION),
    offreMensuelle('Suivi SEO complet', 790, SUIVI_COMPLET_DESCRIPTION),
    offrePrix('Mise en place Google Ads sans 3 mois de suivi (offerte avec au moins 3 mois de suivi)', 290),
    offreMensuelle("Suivi Google Ads, budget publicitaire jusqu'à 1 500 € par mois", 290),
    offreMensuelle('Suivi Google Ads, budget publicitaire de 1 500 à 4 000 € par mois', 450),
    offrePrix("Formation SEO et GEO, la journée, groupe jusqu'à 6 personnes", 890),
  ],
}

// ---------- Morceaux ----------

function Reserver({ variante, court = false }: { variante: 'primaire' | 'sombre' | 'secondaire'; court?: boolean }) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-${variante}`}>
      {court ? 'Réserver le diagnostic' : 'Réserver mon diagnostic offert'}
      <span className={styles.srOnly}>{court ? ' offert' : ''} (ouvre le calendrier de réservation)</span>
    </a>
  )
}

function Places({ places, inscrits }: { places: number; inscrits: number }) {
  return (
    <span className={styles.places} aria-hidden="true">
      {Array.from({ length: places }, (_, i) => (
        <span key={i} className={i < inscrits ? styles.placePrise : styles.placeLibre} />
      ))}
    </span>
  )
}

function Planning() {
  return (
    <figure className={styles.planning}>
      <div className={styles.planningTete}>
        <span className={styles.planningTitre}>Planning des sessions</span>
        <span className={styles.planningMois}>Mars</span>
      </div>
      <ul className={styles.planningListe}>
        {PLANNING.map((s) => (
          <li key={s.formation} className={`${styles.planningLigne} ${s.complet ? styles.planningComplet : ''}`}>
            <div className={styles.planningInfo}>
              <span className={styles.planningFormation}>{s.formation}</span>
              <span className={styles.planningModalite}>{s.modalite}</span>
            </div>
            <Places places={s.places} inscrits={s.inscrits} />
            <span className={styles.planningEtat}>
              {s.complet ? (
                <span className={styles.tampon}>Complet</span>
              ) : (
                `${s.places - s.inscrits} places libres`
              )}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className={styles.planningLegende}>
        Exemple fictif. Je ne promets aucun nombre d&apos;inscrits : je rends vos formations trouvables et je mesure les demandes
        qu&apos;elles reçoivent.
      </figcaption>
    </figure>
  )
}

function Recherche() {
  return (
    <div className={styles.miseEnScene} aria-label="Mise en situation : une recherche sur Google et une question à une IA" role="img">
      <div className={styles.serp}>
        <div className={styles.serpBarre}>
          <Icon name="search" size={18} />
          <span>formation management Rennes</span>
        </div>
        <ol className={styles.serpListe}>
          {RESULTATS.map((r) => (
            <li key={r.url} className={styles.serpResultat}>
              <span className={styles.serpUrl}>{r.url}</span>
              <span className={styles.serpTitre}>{r.titre}</span>
            </li>
          ))}
          <li className={styles.serpAbsent}>Votre organisme ?</li>
        </ol>
      </div>
      <div className={styles.ia}>
        <p className={styles.bulleClient}>Quel organisme choisir pour une formation en management à Rennes ?</p>
        <p className={styles.bulleIa}>
          Trois organismes reviennent souvent : <strong>Organisme A</strong>, <strong>Organisme B</strong> et{' '}
          <strong>Organisme C</strong>.
        </p>
        <p className={styles.iaAbsent}>Votre organisme ? Absent de la réponse.</p>
      </div>
    </div>
  )
}

// ---------- Page ----------

export default function Page() {
  const dates = getContentDates([`app${PATH}/page.tsx`])
  const mainSchema = { ...SCHEMA, '@id': `${URL}#offre`, url: URL, description: plainText(RESUME), provider: personRef }
  const page = webPageNode(PATH, H1, dates, { mainEntity: { '@id': `${URL}#offre` } })
  const crumbs = breadcrumbSchema([{ name: 'Offres', path: '/prestations' }, { name: 'Organismes de formation', path: PATH }])

  return (
    <>
      <Header />
      <JsonLd schema={pageGraph(page, mainSchema, faqNode(FAQ), crumbs)} />
      <main id="contenu" className={styles.main}>
        {/* ---------- Premier écran ---------- */}
        <section className={styles.hero} aria-labelledby="titre">
          <div className={styles.heroInner}>
            <div className={styles.heroTexte}>
              <nav aria-label="Fil d'Ariane" className={styles.fil}>
                <Link href="/">Accueil</Link>
                <span aria-hidden="true">›</span>
                <Link href="/prestations">Offres</Link>
                <span aria-hidden="true">›</span>
                <span aria-current="page">Organismes de formation</span>
              </nav>
              <p className={styles.marque}>
                <span className={styles.marqueNom}>Session Complète</span>
                <span className={styles.marqueSous}>mon offre pour les organismes de formation</span>
              </p>
              <h1 id="titre" className={styles.h1}>{H1}</h1>
              <p className={styles.resume}>{RESUME}</p>
              <div className={styles.actions} data-cta-principal>
                <Reserver variante="primaire" />
                <a href="#programme" className="lien-fleche">
                  Voir le programme et les prix <Icon name="arrow" size={18} />
                </a>
              </div>
              <p className={styles.reassurance}>
                {REASSURANCE} ·{' '}
                <a href={CONTACT.telHref} className={styles.tel}>{CONTACT.telAffiche}</a>
              </p>
              <p className={styles.maj}>
                <Link href="/a-propos">Aurélien Page</Link> · plus de 5 ans en organisme de formation ·{' '}
                <time dateTime={dates.modified}>mis à jour en {formatMonthYear(dates.modified)}</time>
              </p>
            </div>
            <Planning />
          </div>
        </section>

        {/* ---------- Le constat ---------- */}
        <section className={styles.bloc} aria-labelledby="situation">
          <div className={`${styles.inner} ${styles.deuxCol}`}>
            <div>
              <p className={styles.surtitre}>Le constat</p>
              <h2 id="situation" className={styles.h2}>La session démarre dans trois semaines</h2>
              <p className={styles.para}>
                La session inter de mars démarre dans trois semaines. Il reste des places. Vous tapez le titre de la formation
                sur Google, avec votre ville. Vous voyez des comparateurs, Mon Compte Formation, deux concurrents. Pas vous.
              </p>
              <p className={styles.para}>Vous demandez ensuite à ChatGPT quel organisme choisir pour cette formation. Il en cite trois. Toujours pas vous.</p>
              <p className={styles.paraFort}>
                Votre catalogue est bon. Vos formateurs aussi. Le problème n&apos;est pas l&apos;offre :{' '}
                <span className="surligne">c&apos;est qu&apos;on ne la trouve pas au moment où quelqu&apos;un la cherche.</span>
              </p>
            </div>
            <Recherche />
          </div>
        </section>

        {/* ---------- Ce qui bloque ---------- */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="douleurs">
          <div className={styles.inner}>
            <p className={styles.surtitre}>Le diagnostic</p>
            <h2 id="douleurs" className={styles.h2}>Ce qui bloque, le plus souvent</h2>
            <p className={styles.chapeau}>
              {md(
                `La loi interdit de prospecter les titulaires d'un compte CPF par téléphone, message, courriel ou réseaux sociaux ([article L. 6323-8-1 du Code du travail](${SRC_L6323_8_1})). Vos futurs stagiaires doivent donc vous trouver eux-mêmes. Voici ce qui les en empêche.`,
                'douleurs-chapeau',
              )}
            </p>
            <ol className={styles.causes}>
              {DOULEURS.map((d, i) => (
                <li key={d.titre} className={styles.cause}>
                  <span className={styles.causeNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <p>
                    <strong>{d.titre}</strong> {d.texte}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Fiche programme ---------- */}
        <section className={styles.bloc} aria-labelledby="programme">
          <div className={styles.inner}>
            <p className={styles.surtitre}>L&apos;offre</p>
            <h2 id="programme" className={styles.h2}>Le programme et les prix</h2>
            <p className={styles.chapeau}>
              Vous rédigez des fiches programme toute l&apos;année. Voici la mienne. Les mêmes prix que pour toute entreprise, tous
              affichés. Ce qui change, c&apos;est le travail : vos formations, vos sessions, vos demandes de devis, vos règles de
              communication.
            </p>

            <article className={styles.fiche} aria-label="Fiche programme Session Complète">
              <header className={styles.ficheTete}>
                <span className={styles.ficheType}>Fiche programme</span>
                <span className={styles.ficheNom}>Session Complète</span>
                <span className={styles.ficheMaj}>Mise à jour : {formatMonthYear(dates.modified)}</span>
              </header>

              <dl className={styles.rubriques}>
                {RUBRIQUES.map((r) => (
                  <div key={r.titre} className={styles.rubrique}>
                    <dt>{r.titre}</dt>
                    <dd>{r.texte}</dd>
                  </div>
                ))}
              </dl>

              <h3 className={styles.ficheH3}>Contenu et tarifs</h3>
              <ol className={styles.modules}>
                {MODULES.map((m) => (
                  <li key={m.nom} className={`${styles.module} ${m.vedette ? styles.moduleVedette : ''}`}>
                    <div className={styles.moduleTexte}>
                      <p className={styles.moduleBesoin}>{m.besoin}</p>
                      <h4 className={styles.moduleNom}>{m.nom}</h4>
                      <p className={styles.moduleContenu}>{insecables(m.contenu)}</p>
                    </div>
                    <div className={styles.modulePrix}>
                      <span className={styles.prix}>{insecables(m.prix)}</span>
                      {m.detail && <span className={styles.prixDetail}>{insecables(m.detail)}</span>}
                    </div>
                  </li>
                ))}
              </ol>

              <div className={styles.rubrique + ' ' + styles.rubriqueSeule}>
                <h3 className={styles.ficheH3Petit}>Modalités de suivi</h3>
                <p>
                  Un compte rendu chaque mois, formation par formation : recherches, réponses des IA aux mêmes questions, demandes
                  reçues. Sans engagement, préavis d&apos;un mois.
                </p>
              </div>

              <div className={styles.rubrique + ' ' + styles.rubriqueSeule}>
                <h3 className={styles.ficheH3Petit}>Non compris</h3>
                <ul className={styles.nonCompris}>
                  {NON_COMPRIS.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>

              <footer className={styles.fichePied}>
                <p className={styles.mention}>
                  <strong>{TVA}</strong> {LANCEMENT}
                </p>
                <p className={styles.mention}>
                  {md(
                    `**Un prix sans TVA vous coûte ce qui est écrit.** Si votre organisme est exonéré de TVA sur ses formations, il ne récupère pas la TVA payée à ses prestataires ([service-public.fr](${SRC_TVA_EXONERATION})).`,
                    'tva-of',
                  )}
                </p>
                <p className={styles.mention}>
                  Catalogue de plus de 30 fiches : l&apos;audit porte sur 30 formations que nous choisissons ensemble. Le reste du
                  catalogue passe au contrôle technique.
                </p>
                <div className={styles.ficheActions}>
                  <Reserver variante="secondaire" court />
                  <Link href={RELEVE_HREF} className="lien-fleche">
                    {insecables('Commencer par le relevé à 190 €')} <Icon name="arrow" size={18} />
                  </Link>
                </div>
              </footer>
            </article>
          </div>
        </section>

        {/* ---------- Déroulé ---------- */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="methode">
          <div className={styles.inner}>
            <p className={styles.surtitre}>Le déroulé</p>
            <h2 id="methode" className={styles.h2}>Comment je travaille ?</h2>
            <p className={styles.chapeau}>
              Formation par formation, pas page par page. Une demande de devis intra et une demande d&apos;information ne valent pas
              la même chose : je les mesure à part.
            </p>
            <ol className={styles.deroule}>
              {DEROULE.map((d) => (
                <li key={d.module} className={styles.etape}>
                  <span className={styles.etapeModule}>{d.module}</span>
                  <h3 className={styles.etapeTitre}>{d.titre}</h3>
                  <span className={styles.etapeQuand}>{d.quand}</span>
                  <p className={styles.etapeTexte}>{d.texte}</p>
                </li>
              ))}
            </ol>
            <div className={styles.scene}>
              <Illustration
                nom="suivi-mensuel"
                alt="Dessin : Aurélien Page fait le point du mois avec deux personnes, autour d'une table couverte d'un planning coché et d'un graphique."
              >
                <p className={styles.sceneTitre}>Le compte rendu, formation par formation</p>
                <p className={styles.sceneTexte}>
                  Chaque mois, nous regardons ensemble les recherches, les réponses des IA et les demandes reçues. En visio, ou dans
                  vos locaux autour de Laval et Rennes.
                </p>
              </Illustration>
            </div>
          </div>
        </section>

        {/* ---------- Référencement ou Google Ads ---------- */}
        <section className={styles.bloc} aria-labelledby="seo-ou-ads">
          <div className={styles.inner}>
            <p className={styles.surtitre}>Le choix</p>
            <h2 id="seo-ou-ads" className={styles.h2}>Référencement ou Google Ads ?</h2>
            <p className={styles.chapeau}>
              Opposer les deux n&apos;a pas de sens. Une session proche qui manque d&apos;inscrits passe par Google Ads, le catalogue se
              travaille en référencement. Je sais quelles recherches valent un clic payé et lesquelles se gagnent en naturel.
            </p>
            <div className={styles.leviers}>
              {LEVIERS.map((l) => (
                <div key={l.nom} className={styles.levier}>
                  <h3 className={styles.levierNom}>{l.nom}</h3>
                  <p className={styles.levierPour}>{l.pour}</p>
                  <dl className={styles.levierLignes}>
                    {l.lignes.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{insecables(v)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className={styles.budget}>
              <strong>Le budget publicitaire n&apos;est pas compris dans mes honoraires.</strong> Vous le payez directement à Google,
              sur votre propre compte.
            </p>
          </div>
        </section>

        {/* ---------- Bandeau ---------- */}
        <div className={styles.bandeau}>
          <div className={styles.bandeauInner}>
            <p className={styles.bandeauTexte}>Une session à remplir, ou un catalogue que personne ne trouve ? On en parle 30 minutes.</p>
            <Reserver variante="sombre" />
          </div>
        </div>

        {/* ---------- GEO ---------- */}
        <section className={styles.bloc} aria-labelledby="geo">
          <div className={`${styles.inner} ${styles.deuxCol}`}>
            <div>
              <p className={styles.surtitre}>Les IA</p>
              <h2 id="geo" className={styles.h2}>Être cité par les IA</h2>
              <p className={styles.para}>
                Le GEO consiste à être cité dans les réponses de ChatGPT, Perplexity, Gemini ou des AI Overviews de Google. Quand
                un salarié demande à une IA quelle formation suivre, elle nomme quelques organismes. Je relève lesquels, et je
                travaille pour que le vôtre en fasse partie.
              </p>
              <p className={styles.paraNote}>Rien ne garantit une citation. Chaque mois, je repose les mêmes questions et je vous montre les réponses.</p>
            </div>
            <ul className={styles.geoListe}>
              {GEO_ACTIONS.map((g) => (
                <li key={g}>
                  <Icon name="check" size={20} />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Règles ---------- */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="regles">
          <div className={styles.inner}>
            <p className={styles.surtitre}>Le cadre</p>
            <h2 id="regles" className={styles.h2}>Les règles de communication d&apos;un organisme de formation</h2>
            <p className={styles.chapeau}>
              Je ne suis pas juriste et je ne prépare pas votre audit Qualiopi. Mais je connais les règles qui touchent votre site
              et vos annonces. Je les repère, je vous les signale, vous validez.
            </p>
            <div className={styles.regles}>
              <table className={styles.reglesTable}>
                <caption className={styles.srOnly}>Règles de communication et leurs sources officielles, consultées le 02/12/2026</caption>
                <thead>
                  <tr>
                    <th scope="col">Règle</th>
                    <th scope="col">Ce qu&apos;elle touche</th>
                    <th scope="col">Source officielle (consultée le 02/12/2026)</th>
                  </tr>
                </thead>
                <tbody>
                  {REGLES.map((r, i) => (
                    <tr key={i}>
                      <th scope="row">{insecables(r.regle)}</th>
                      <td data-label="Ce qu'elle touche">{r.touche}</td>
                      <td data-label="Source">{md(r.source, `src-${i}`)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={styles.encart}>
              <h3 className={styles.encartTitre}>Et une annonce Google ?</h3>
              <p className={styles.para}>
                {md(
                  `Le texte vise la prospection par téléphone, message, courriel ou réseaux sociaux. Lors des débats à l'Assemblée nationale, le rapporteur a précisé que la loi n'entendait pas interdire la promotion des formations sur internet ([rapport n° 278 de l'Assemblée nationale](${SRC_RAPPORT_AN})). Aucun texte ne dit expressément ce qu'il en est d'une annonce sur un moteur de recherche : en cas de doute, votre conseil tranche.`,
                  'annonce',
                )}
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Pourquoi moi / limites ---------- */}
        <section className={styles.bloc} aria-labelledby="pourquoi-moi">
          <div className={styles.inner}>
            <div className={styles.formateur}>
              <Image src="/aurelien-illustre.jpg" alt="Portrait dessiné d'Aurélien Page" width={96} height={96} className={styles.portrait} />
              <div>
                <p className={styles.surtitre}>Votre interlocuteur</p>
                <h2 id="pourquoi-moi" className={styles.h2}>Pourquoi moi ?</h2>
                <p className={styles.chapeau}>
                  J&apos;ai passé plus de 5 ans en organisme de formation, au web marketing. Je connais vos sessions inter et intra,
                  votre catalogue et vos demandes de devis de l&apos;intérieur. Basé entre Rennes et Laval (Mayenne), je travaille
                  avec des organismes de toute la France en visio.
                </p>
              </div>
            </div>
            <div className={styles.pourContre}>
              <div className={styles.colonne}>
                <h3 className={styles.colonneTitre}>Ce que j&apos;apporte</h3>
                <ul className={styles.coches}>
                  {ATOUTS.map((a, i) => (
                    <li key={i}>
                      <Icon name="check" size={20} />
                      <span>{md(a, `atout-${i}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.colonne}>
                <h3 id="limites" className={styles.colonneTitre}>Ce que je ne fais pas</h3>
                <ul className={styles.croix}>
                  {LIMITES.map((l) => (
                    <li key={l}>
                      <Icon name="close" size={20} />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={`${styles.bloc} ${styles.blocPale}`} aria-labelledby="faq">
          <div className={`${styles.inner} ${styles.innerEtroit}`}>
            <h2 id="faq" className={styles.h2}>Questions fréquentes</h2>
            {FAQ.map((f, i) => (
              <details key={f.q} className="faq">
                <summary>{f.q}</summary>
                <p>{md(f.a, `faq-${i}`)}</p>
              </details>
            ))}
            <h2 id="liens" className={styles.h2Petit}>Pour aller plus loin</h2>
            <ul className={styles.liens}>
              {LIENS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{insecables(l.label)}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CoconNav path={PATH} variante="offre" />

        {/* ---------- Convocation finale ---------- */}
        <section className={styles.final} aria-labelledby="final-titre">
          <div className={styles.finalInner}>
            <div>
              <h2 id="final-titre" className={styles.finalTitre}>On en parle 30 minutes ?</h2>
              <p className={styles.finalSous}>Votre convocation est prête. Il ne manque que la date.</p>
              <Reserver variante="sombre" />
              <p className={styles.finalLiens}>
                <Link href={ECRIRE_HREF}>Écrire en deux lignes</Link>
                <a href={CONTACT.telHref}>
                  <Icon name="phone" size={18} /> {CONTACT.telAffiche}
                </a>
              </p>
            </div>
            <div className={styles.convocation}>
              <p className={styles.convocationTitre}>Convocation</p>
              <dl className={styles.convocationLignes}>
                {CONVOCATION.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
                <div>
                  <dt>Prix</dt>
                  <dd>Offert</dd>
                </div>
              </dl>
              <p className={styles.convocationSous}>Vous repartez avec :</p>
              <ul className={styles.convocationListe}>
                {REPARTEZ.map((r) => (
                  <li key={r}>
                    <Icon name="check" size={18} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

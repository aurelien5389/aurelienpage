// Gabarit unique des pages de lieu (refonte 2027, refonte/textes-lot-2b.md, partie A).
// Les pages de lieu passent par OffreLayout (components/FicheLayout.tsx), comme /consultant-seo-rennes.
// Ce fichier réunit les blocs communs (A.2 à A.9) ; chaque page écrit ses blocs propres
// (premier écran, pour qui, exemples, bloc du lieu, consultant ou agence, où j'interviens, FAQ).
// Prix : tarifs de lancement 2027, jamais dans les titles ni les metas (ils expirent le 31/03/2027).
import type { Metadata } from 'next'
import type { OffreCarte, OffreDeroule, OffreLien, OffreQuiRepond, OffreScene, OffreSection } from '@/components/FicheLayout'
import { seoTitle } from '@/lib/titles'
import { robotsFor } from '@/lib/indexation'
import { S } from '@/lib/reponses/sources'
import { SRC, offrePrix, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'

export const LIEU_PARENT = { name: 'Consultant SEO', path: '/prestations/consultant-seo-geo' }
export const LIEU_ECRIRE: OffreLien = { href: '/contact?besoin=seo-geo#ecrire', label: 'Écrire en deux lignes' }

/** Balises d'une page de lieu : title sans prix (seoTitle ajoute la marque si elle tient), meta sans prix */
export function lieuMetadata(path: string, title: string, description: string): Metadata {
  const url = `https://aurelienpage.fr${path}`
  return {
    title: seoTitle(title),
    description,
    alternates: { canonical: url },
    ...robotsFor(path),
    openGraph: { title: seoTitle(title), description, url },
  }
}

// A.2 : carte de prix (le composant ajoute la mention TVA et la phrase LANCEMENT)
const LIGNE_FORMATION = { label: 'Formation SEO et GEO', prix: '890 €', detail: "la journée, jusqu'à 6 personnes" }

export function carteLieu(titre: string, formation = false): OffreCarte {
  return {
    titre,
    groupes: [
      {
        lignes: [
          { label: 'Diagnostic', prix: 'Offert', detail: '30 minutes' },
          { label: 'Relevé de visibilité', prix: '190 €', detail: "déduit de l'audit commandé sous 30 jours" },
          { label: 'Audit SEO et GEO', prix: '790 €' },
          { label: 'Suivi local, site vitrine local', prix: '390 €', detail: 'par mois' },
          { label: 'Suivi complet, site plus grand ou marché plus disputé', prix: '790 €', detail: 'par mois' },
          ...(formation ? [LIGNE_FORMATION] : []),
        ],
      },
    ],
  }
}

// A.3 : tableau des prix, restitution propre au lieu
function tableauPrix(restitution: string, formation: boolean) {
  return {
    colonnes: ['Offre', 'Ce que vous recevez', 'Délai', 'Prix'],
    lignes: [
      ['Diagnostic', '30 minutes en visio ou par téléphone, 2 ou 3 actions prioritaires', 'sous 48 h ouvrées après votre demande', 'Offert'],
      [
        '[Relevé de visibilité](/prestations/consultant-seo-geo#releve)',
        "Positions sur 20 recherches locales, fiche Google, réponses de 3 IA sur 10 questions, comparaison avec 3 concurrents, 5 actions classées. PDF et appel de 30 minutes. Déduit de l'audit commandé sous 30 jours",
        '5 jours ouvrés',
        '190 €',
      ],
      [
        '[Audit SEO et GEO](/prestations/consultant-seo-geo)',
        `Technique, contenus, mots-clés, présence locale, citations dans les IA, plan d'action classé. Restitution ${restitution}`,
        'annoncé pendant le diagnostic offert, avant tout engagement',
        '790 €',
      ],
      [
        '[Accompagnement SEO mensuel](/accompagnement-seo)',
        'Mise en œuvre, contenus, fiche Google, relevé des IA, rapport et appel chaque mois',
        "chaque mois, préavis d'un mois",
        '390 € par mois pour un site vitrine local, 790 € par mois pour un site plus grand ou un marché plus disputé',
      ],
      ...(formation
        ? [[
            '[Formation SEO et GEO](/formation-seo)',
            "Une journée dans vos locaux, sur votre propre site, pour un groupe jusqu'à 6 personnes",
            'date fixée ensemble',
            '890 € la journée',
          ]]
        : []),
    ],
  }
}

const SUITE_PRIX = [
  "**Ce qui n'est pas compris** : la création ou la refonte de votre site, l'achat de liens, la publicité.",
  'TVA non applicable, article 293 B du CGI.',
  "[Ce qui fait varier le prix d'une prestation SEO, et les repères du marché](/cout-prestation-seo)",
]

/** A.9 : encart relevé, pour les pages sans illustration */
export function encartReleve(recherches: string): NonNullable<OffreSection['encart']> {
  return {
    titre: 'Pas prêt pour un audit ? Commencez par le relevé à 190 €.',
    paragraphes: [
      `En 5 jours ouvrés : vos positions sur 20 recherches ${recherches}, votre fiche Google, les réponses de 3 IA sur 10 questions et 5 actions classées. Déduit de l'audit commandé sous 30 jours.`,
    ],
    lien: { href: '/contact?besoin=releve#ecrire', label: 'Commander le relevé à 190 €' },
  }
}

/** Bloc 4 : prix (H2 variable, tableau A.3, scène ou encart) */
export function sectionPrix(o: {
  titre: string
  chapeau: string
  restitution: string
  formation?: boolean
  scene?: OffreScene
  encart?: OffreSection['encart']
}): OffreSection {
  return {
    type: 'section',
    id: 'prix',
    titre: o.titre,
    chapeau: o.chapeau,
    tableau: tableauPrix(o.restitution, Boolean(o.formation)),
    suite: SUITE_PRIX,
    ...(o.scene ? { scene: o.scene } : {}),
    ...(o.encart ? { encart: o.encart } : {}),
  }
}

// A.4 : résultats et délais
const RESULTATS_P1 = `Je ne promets ni position ni délai. Google indique que certaines modifications agissent en quelques heures et d'autres en plusieurs mois, et conseille d'attendre quelques semaines avant de juger un changement ([Google Search Central](${S.googleStarter.href})).`
export const RESULTATS_P3 =
  'Pendant la mission, je mesure quatre choses : les impressions et les clics par page dans la Search Console, les positions sur vos recherches, les demandes reçues, et les citations de votre site dans les réponses des IA. Le détail : [Combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)'

/** Bloc 10 : paragraphe 2 propre au lieu (absent sur la page freelance) */
export function sectionResultats(phraseLocale?: string): OffreSection {
  return {
    type: 'section',
    id: 'resultats',
    titre: 'Quels résultats attendre, et dans quel délai ?',
    paragraphes: [RESULTATS_P1, ...(phraseLocale ? [phraseLocale] : []), RESULTATS_P3],
  }
}

/** Phrase sur le classement local de Google, avec sa source (aide Google Business Profile) */
export const GBP_CRITERES = `Google classe les établissements selon la pertinence, la distance et la notoriété ([aide Google Business Profile](${SRC.gbpLocal.href}))`

// A.5 : déroulé
export function derouleLieu(o: { titre: string; etape1?: string; restitution: string; suiviAjout?: string }): OffreDeroule {
  return {
    type: 'deroule',
    id: 'deroule',
    titre: o.titre,
    etapes: [
      {
        titre: 'Diagnostic offert',
        duree: '30 minutes',
        livrable: '2 ou 3 actions prioritaires',
        texte: o.etape1 ?? 'En visio ou par téléphone. Votre site, vos concurrents, ce que vous visez. Je vous dis si un relevé ou un audit vous serait utile.',
      },
      {
        titre: 'Audit SEO et GEO',
        duree: 'délai annoncé pendant le diagnostic offert',
        livrable: 'rapport, carte des recherches, relevé des IA',
        texte:
          "Exploration du site, indexation, vitesse, accès des robots de Google, de Bing et des IA ; recherches de vos clients ; fiche Google ; qui est cité par ChatGPT, Perplexity, Gemini et Google sur leurs questions.",
      },
      {
        titre: 'Restitution',
        duree: o.restitution,
        livrable: "plan d'action classé par effet et par effort",
        texte: 'Je présente les résultats et les actions. Vous les appliquez seul, avec votre équipe ou avec moi.',
      },
      {
        titre: 'Suivi mensuel (si vous le souhaitez)',
        duree: "chaque mois, préavis d'un mois",
        livrable: 'compte rendu écrit et appel ou rendez-vous',
        texte: `Fiche Google tenue à jour, une page de service ou de ville par mois, contrôle technique, suivi des positions et des citations dans les IA.${o.suiviAjout ? ` ${o.suiviAjout}` : ''} Détail des deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).`,
      },
    ],
  }
}

/** Déroulé d'une mission à distance (Bordeaux, à distance) */
export function derouleDistance(titre: string, concurrents: string, recherches: string): OffreDeroule {
  return {
    type: 'deroule',
    id: 'deroule',
    titre,
    etapes: [
      {
        titre: 'Diagnostic offert en visio',
        duree: '30 minutes',
        livrable: '2 ou 3 actions prioritaires',
        texte: `Écran partagé : votre site, ${concurrents}, ce que vous visez.`,
      },
      {
        titre: 'Accès aux outils',
        duree: 'au démarrage',
        livrable: 'liste des accès nécessaires',
        texte: "Search Console, outil d'audience, gestion du site si j'interviens directement. Je vous envoie la marche à suivre pour chaque accès.",
      },
      {
        titre: 'Audit SEO et GEO',
        duree: 'délai annoncé pendant le diagnostic offert',
        livrable: 'rapport, carte des recherches, relevé des IA',
        texte: `Exploration, indexation, accès des robots de Google, de Bing et des IA, ${recherches}, fiche Google, qui est cité par les IA.`,
      },
      {
        titre: 'Restitution en visio',
        duree: 'une réunion',
        livrable: "plan d'action classé par effet et par effort",
        texte: 'Avec les personnes qui appliqueront les actions. Vous repartez avec un plan écrit.',
      },
      {
        titre: 'Suivi mensuel (si vous le souhaitez)',
        duree: "chaque mois, préavis d'un mois",
        livrable: 'compte rendu écrit et appel en visio',
        texte: 'Détail des deux niveaux : [accompagnement SEO mensuel](/accompagnement-seo).',
      },
    ],
  }
}

// A.6 : qui répond
export function quiRepond(phraseLocale: string, balise = true): OffreQuiRepond {
  return {
    type: 'qui-repond',
    texte: `Aurélien Page, consultant SEO depuis 2020, ancien journaliste web. ${phraseLocale} Chaque recommandation s'appuie sur une source officielle ou sur une mesure faite sur votre site.${balise ? " Pour mesurer les citations dans les IA, j'utilise Balise, un outil que j'ai construit." : ''}`,
  }
}

// A.8 : ligne de renvoi vers la publicité
export const RENVOI_ADS = 'Besoin de demandes plus vite ? La publicité Google Ads a sa page : [consultant Google Ads](/consultant-google-ads).'

/** Données structurées : Service + Offer (prix de lancement, priceValidUntil 2027-03-31), areaServed propre au lieu */
export function schemaLieu(name: string, areaServed: Record<string, unknown>[], formation = false) {
  return {
    '@type': 'Service',
    name,
    serviceType: 'Audit et accompagnement SEO et GEO',
    areaServed,
    offers: [
      offrePrix('Relevé de visibilité', 190),
      offrePrix('Audit SEO et GEO', 790),
      offreMensuelle('Suivi SEO local, site vitrine local', 390, SUIVI_LOCAL_DESCRIPTION),
      offreMensuelle('Suivi SEO complet, site plus grand ou marché plus disputé', 790, SUIVI_COMPLET_DESCRIPTION),
      ...(formation ? [offrePrix('Formation SEO et GEO, la journée', 890)] : []),
    ],
  }
}

export const ville = (name: string) => ({ '@type': 'City', name })
export const zone = (name: string) => ({ '@type': 'AdministrativeArea', name })

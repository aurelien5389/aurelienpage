// Gabarit unique des pages de lieu (refonte 2027, refonte/textes-lot-2b.md, partie A).
// Les pages de lieu passent par OffreLayout (components/FicheLayout.tsx), comme /consultant-seo-rennes.
// Ce fichier ne garde que la structure commune (carte, section prix, déroulé, résultats) ; chaque page
// écrit ses textes, y compris ceux du déroulé, de l'encart relevé et du bloc « Qui répond ? »
// (revue du lot 2 : moins de phrases partagées entre pages de lieu).
// Prix : tarifs de lancement 2027, jamais dans les titles ni les metas (ils expirent le 31/03/2027).
import type { Metadata } from 'next'
import type { OffreCarte, OffreDeroule, OffreLien, OffreQuiRepond, OffreScene, OffreSection } from '@/components/FicheLayout'
import { seoTitle } from '@/lib/titles'
import { robotsFor } from '@/lib/indexation'
import { S } from '@/lib/reponses/sources'
import { SRC, TVA, LANCEMENT, offrePrix, offreMensuelle, SUIVI_LOCAL_DESCRIPTION, SUIVI_COMPLET_DESCRIPTION } from '@/lib/fiche-commun'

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

// A.2 : carte de prix (le composant ajoute la mention TVA et la phrase de lancement).
// Un seul prix en grand (vedette), les autres en liste compacte ; ni diagnostic (le bouton le dit) ni formation.
const AUDIT = { label: 'Audit SEO et GEO', prix: '790 €' }
const RELEVE = { label: 'Relevé de visibilité', prix: '190 €', detail: "déduit de l'audit sous 30 jours" }
const SUIVIS = [
  { label: 'Suivi local', prix: '390 €', detail: 'par mois, site vitrine local' },
  { label: 'Suivi complet', prix: '790 €', detail: 'par mois, site plus grand, marché disputé' },
]

export function carteLieu(titre: string, vedette: 'audit' | 'releve' = 'audit'): OffreCarte {
  const lignes =
    vedette === 'releve'
      ? [{ ...RELEVE, vedette: true }, AUDIT, ...SUIVIS]
      : [{ ...AUDIT, vedette: true }, RELEVE, ...SUIVIS]
  return { titre, groupes: [{ lignes }] }
}

// A.3 : plus de tableau des prix commun (source de duplication entre pages de lieu).
// La carte porte les prix ; la section garde un chapeau propre au lieu et renvoie vers la page des tarifs.
const SUITE_PRIX = [
  "Hors prix : la création ou la refonte du site, l'achat de liens, la publicité.",
  `${TVA} ${LANCEMENT}`,
  "[Ce qui fait varier le prix d'une prestation SEO, et les repères du marché](/cout-prestation-seo)",
]

/** A.9 : encart relevé, texte écrit par chaque page (sans illustration) */
export function encartReleve(titre: string, texte: string): NonNullable<OffreSection['encart']> {
  return {
    titre,
    paragraphes: [texte],
    lien: { href: '/contact?besoin=releve#ecrire', label: 'Commander le relevé à 190 €' },
  }
}

/** Bloc 4 : prix (H2 et chapeau propres au lieu, scène ou encart) */
export function sectionPrix(o: {
  titre: string
  chapeau: string
  paragraphes?: string[]
  scene?: OffreScene
  encart?: OffreSection['encart']
}): OffreSection {
  return {
    type: 'section',
    id: 'prix',
    titre: o.titre,
    chapeau: o.chapeau,
    ...(o.paragraphes ? { paragraphes: o.paragraphes } : {}),
    suite: SUITE_PRIX,
    ...(o.scene ? { scene: o.scene } : {}),
    ...(o.encart ? { encart: o.encart } : {}),
  }
}

// A.4 : résultats et délais (aucune promesse de délai : seule la phrase sourcée de Google est commune)
const RESULTATS_P1 = `Je ne promets ni position ni délai. Google indique que certaines modifications agissent en quelques heures et d'autres en plusieurs mois, et conseille d'attendre quelques semaines avant de juger un changement ([Google Search Central](${S.googleStarter.href})).`
export const RESULTATS_P3 =
  'Pendant la mission, je mesure quatre choses : les impressions et les clics par page dans la Search Console, les positions sur vos recherches, les demandes reçues, et les citations de votre site dans les réponses des IA. Le détail : [Combien de temps pour voir les résultats du SEO ?](/reponses/combien-de-temps-resultats-seo)'

/** Bloc 10 : paragraphe propre au lieu après la phrase sourcée */
export function sectionResultats(phraseLocale: string): OffreSection {
  return {
    type: 'section',
    id: 'resultats',
    titre: 'Quels résultats attendre, et dans quel délai ?',
    paragraphes: [RESULTATS_P1, phraseLocale],
  }
}

/** Phrase sur le classement local de Google, avec sa source (aide Google Business Profile) */
export const GBP_CRITERES = `Google classe les établissements selon la pertinence, la distance et la notoriété ([aide Google Business Profile](${SRC.gbpLocal.href}))`

// A.5 : déroulé. Chaque page écrit le texte, la durée et le livrable de chaque étape.
export type EtapeLieu = { texte: string; duree: string; livrable: string }

export function derouleLieu(
  titre: string,
  e: { diagnostic: EtapeLieu; audit: EtapeLieu; restitution: EtapeLieu; suivi: EtapeLieu },
): OffreDeroule {
  return {
    type: 'deroule',
    id: 'deroule',
    titre,
    etapes: [
      { titre: 'Diagnostic offert', ...e.diagnostic },
      { titre: 'Audit SEO et GEO', ...e.audit },
      { titre: 'Restitution', ...e.restitution },
      { titre: 'Suivi mensuel, si vous le souhaitez', ...e.suivi },
    ],
  }
}

/** Déroulé d'une mission à distance (Bordeaux, à distance) : une étape « accès » en plus */
export function derouleDistance(
  titre: string,
  e: { diagnostic: EtapeLieu; acces: EtapeLieu; audit: EtapeLieu; restitution: EtapeLieu; suivi: EtapeLieu },
): OffreDeroule {
  return {
    type: 'deroule',
    id: 'deroule',
    titre,
    etapes: [
      { titre: 'Diagnostic offert en visio', ...e.diagnostic },
      { titre: 'Accès aux outils', ...e.acces },
      { titre: 'Audit SEO et GEO', ...e.audit },
      { titre: 'Restitution en visio', ...e.restitution },
      { titre: 'Suivi mensuel, si vous le souhaitez', ...e.suivi },
    ],
  }
}

// A.6 : qui répond (texte entièrement propre à chaque page)
export function quiRepond(texte: string): OffreQuiRepond {
  return { type: 'qui-repond', texte }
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

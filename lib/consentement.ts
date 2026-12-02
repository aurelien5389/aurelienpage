// Consentement à la mesure d'audience (Google Analytics 4).
// Règle : GA4 n'est chargé qu'après un clic sur « Accepter ». Sans choix, ou après un refus, aucun
// script Google n'est chargé et aucun cookie de mesure n'est déposé.
// Le choix est conservé 6 mois (recommandation CNIL), puis redemandé.

export const GA_ID = 'G-ZVYC2J060V'
export const CLE_CONSENTEMENT = 'ap_consentement'
export const DUREE_CHOIX_MS = 182 * 24 * 60 * 60 * 1000 // 6 mois
/** Événement du navigateur qui rouvre le bandeau (lien « Gérer les cookies » du pied de page). */
export const EVT_OUVRIR = 'ap-consentement-ouvrir'
/** Événement émis quand le visiteur accepte (SourceTracker mémorise alors la source de la visite). */
export const EVT_ACCEPTE = 'ap-consentement-accepte'
/** Événement émis quand le visiteur refuse ou retire son accord (SourceTracker efface la source mémorisée). */
export const EVT_REFUSE = 'ap-consentement-refuse'

export type Choix = 'accepte' | 'refuse'

export function lireChoix(): Choix | null {
  try {
    const brut = localStorage.getItem(CLE_CONSENTEMENT)
    if (!brut) return null
    const { choix, date } = JSON.parse(brut) as { choix: Choix; date: number }
    if (choix !== 'accepte' && choix !== 'refuse') return null
    if (!date || Date.now() - date > DUREE_CHOIX_MS) return null
    return choix
  } catch {
    return null
  }
}

export function enregistrerChoix(choix: Choix) {
  try {
    localStorage.setItem(CLE_CONSENTEMENT, JSON.stringify({ choix, date: Date.now() }))
  } catch {
    // Stockage indisponible : le bandeau sera redemandé à la prochaine visite
  }
}

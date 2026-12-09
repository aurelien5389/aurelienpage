import type { Metadata } from 'next'
import { robotsFor } from '@/lib/indexation'
import { seoTitle } from '@/lib/titles'
import LandingLocale from '@/components/LandingLocale'
import { LANDING_LAVAL } from '@/lib/landings-locales'

// Page d'atterrissage Google Ads, campagne « SEO Local Laval Rennes St-Malo » (décembre 2026).
const PATH = '/seo-laval'
const TITLE = 'Consultant SEO à Laval (Mayenne)'
const DESCRIPTION = 'Consultant SEO à Laval : soyez trouvé sur Google, Google Maps et dans les IA. Siège à Laval, sans frais de déplacement. Diagnostic offert de 30 minutes.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  ...robotsFor(PATH),
}

export default function Page() {
  return <LandingLocale data={LANDING_LAVAL} />
}

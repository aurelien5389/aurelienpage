import type { Metadata } from 'next'
import { robotsFor } from '@/lib/indexation'
import { seoTitle } from '@/lib/titles'
import LandingLocale from '@/components/LandingLocale'
import { LANDING_SAINT_MALO } from '@/lib/landings-locales'

// Page d'atterrissage Google Ads, campagne « SEO Local Laval Rennes St-Malo » (décembre 2026).
const PATH = '/seo-saint-malo-dinard'
const TITLE = 'Consultant SEO à Saint-Malo et Dinard'
const DESCRIPTION = 'Consultant SEO à Saint-Malo et Dinard : hôtels, restaurants, commerces, soyez trouvés sur Google et dans les IA. Sans frais de déplacement. Diagnostic offert.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  ...robotsFor(PATH),
}

export default function Page() {
  return <LandingLocale data={LANDING_SAINT_MALO} />
}

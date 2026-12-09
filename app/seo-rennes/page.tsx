import type { Metadata } from 'next'
import { robotsFor } from '@/lib/indexation'
import { seoTitle } from '@/lib/titles'
import LandingLocale from '@/components/LandingLocale'
import { LANDING_RENNES } from '@/lib/landings-locales'

// Page d'atterrissage Google Ads, campagne « SEO Local Laval Rennes St-Malo » (décembre 2026).
const PATH = '/seo-rennes'
const TITLE = 'Consultant SEO à Rennes'
const DESCRIPTION = 'Consultant SEO à Rennes : plus de demandes depuis Google, Google Maps et les IA. Rendez-vous dans vos locaux, sans frais. Diagnostic offert de 30 minutes.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  ...robotsFor(PATH),
}

export default function Page() {
  return <LandingLocale data={LANDING_RENNES} />
}

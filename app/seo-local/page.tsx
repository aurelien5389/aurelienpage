import type { Metadata } from 'next'
import { robotsFor } from '@/lib/indexation'
import { seoTitle } from '@/lib/titles'
import LandingLocale from '@/components/LandingLocale'
import { LANDING_LOCAL } from '@/lib/landings-locales'

// Page d'atterrissage Google Ads, campagne « SEO Local Laval Rennes St-Malo » (décembre 2026).
const PATH = '/seo-local'
const TITLE = 'Consultant SEO freelance entre Rennes et Laval'
const DESCRIPTION = 'Consultant SEO freelance entre Rennes et Laval : plus de clients depuis Google et les IA. Prix affichés, un seul interlocuteur. Diagnostic offert de 30 minutes.'

export const metadata: Metadata = {
  title: seoTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `https://aurelienpage.fr${PATH}` },
  ...robotsFor(PATH),
}

export default function Page() {
  return <LandingLocale data={LANDING_LOCAL} />
}

import type { Metadata } from 'next'
import { seoTitle } from '@/lib/titles'
import BlogPostLayout from '@/components/BlogPostLayout'
import { parseDraft } from '@/lib/draft-parser'
import { draftDates } from '@/lib/content-dates'

// « Consultant SEO ou agence : comment choisir ? » (gabarit article, 04-ux.md partie 4.4).
// Textes : refonte/textes-lot-2a.md, partie 6. Absorbera /blog/choisir-consultant-seo-geo au lot 3.
// Le mot « agence » ne sert qu'à comparer.

const SLUG = 'pourquoi-consultant-seo'
const PATH = `/${SLUG}`
const URL = `https://aurelienpage.fr${PATH}`
const draft = parseDraft(`${SLUG}.md`)

export const metadata: Metadata = {
  title: seoTitle(draft.title),
  description: draft.metaDescription,
  alternates: { canonical: URL },
  openGraph: { title: seoTitle(draft.title), description: draft.metaDescription, url: URL },
}

const LIENS = [
  { href: '/cout-prestation-seo', label: 'Combien coûte une prestation SEO ?' },
  { href: '/consultant-seo-freelance', label: 'Consultant SEO freelance : prix et déroulé' },
  { href: '/prestations/consultant-seo-geo', label: 'Audit SEO et GEO' },
]

export default function Page() {
  return (
    <BlogPostLayout
      h1={draft.h1}
      body={draft.body}
      slug={SLUG}
      path={PATH}
      parent={{ name: 'Ressources', path: '/ressources' }}
      fil="Consultant SEO ou agence ?"
      about={['choix d’un prestataire SEO']}
      offre
      secondaire={{ href: '/cout-prestation-seo', label: 'Voir mes prix' }}
      ctaAvantMaillage
      dates={draftDates(SLUG, `app${PATH}/page.tsx`)}
      relatedLinks={LIENS}
    />
  )
}

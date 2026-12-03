import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogDrafts, parseDraft } from '@/lib/draft-parser'
import { getBlogRelatedLinks } from '@/lib/internal-links'
import BlogPostLayout from '@/components/BlogPostLayout'
import { draftDates } from '@/lib/content-dates'
import { robotsFor } from '@/lib/indexation'
import { seoTitle } from '@/lib/titles'

// Seuls les articles listés par generateStaticParams existent : toute autre adresse renvoie une 404
export const dynamicParams = false

interface Props {
  params: { slug: string }
}

// Articles passés au gabarit de la refonte (04-ux.md, partie 4.4) : nom court du fil d'Ariane,
// sujets (Article.about) et bandeau diagnostic avant le maillage. Les autres suivent au lot 3.
const GABARIT_REFONTE: Record<string, { fil: string; about: string[] }> = {
  'audit-seo': { fil: 'Audit SEO', about: ['audit SEO', 'maillage interne', 'netlinking'] },
  'audit-netlinking': { fil: 'Audit netlinking', about: ['netlinking', 'backlinks', 'Google Search Console'] },
  'optimiser-fiche-google-business-profile': {
    fil: 'Fiche Google Business Profile',
    about: ['Google Business Profile', 'référencement local'],
  },
  'google-ads-ou-seo': { fil: 'Google Ads ou SEO', about: ['Google Ads', 'référencement naturel'] },
  'suivi-conversions-google-ads': { fil: 'Suivi des conversions Google Ads', about: ['Google Ads', 'suivi des conversions'] },
  'google-ads-artisans': { fil: 'Google Ads pour artisans', about: ['Google Ads', 'artisans', 'publicité locale'] },
}

export async function generateStaticParams() {
  const drafts = getBlogDrafts()
  return drafts.map((d) => ({
    slug: d.slug.replace('/blog/', ''),
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const filename = `${params.slug}.md`
  try {
    const draft = parseDraft(filename)
    return {
      title: seoTitle(draft.title),
      description: draft.metaDescription || draft.h1,
      alternates: { canonical: `https://aurelienpage.fr/blog/${params.slug}` },
      ...robotsFor(`/blog/${params.slug}`),
      openGraph: {
        title: seoTitle(draft.title),
        description: draft.metaDescription || draft.h1,
        url: `https://aurelienpage.fr/blog/${params.slug}`,
      },
    }
  } catch {
    return { title: 'Blog SEO · Aurélien Page' }
  }
}

export default function BlogPostPage({ params }: Props) {
  let draft
  try {
    draft = parseDraft(`${params.slug}.md`)
  } catch {
    notFound()
  }

  const relatedLinks = getBlogRelatedLinks(params.slug)
  const refonte = GABARIT_REFONTE[params.slug]

  return (
    <BlogPostLayout
      fil={refonte?.fil}
      about={refonte?.about}
      ctaAvantMaillage={Boolean(refonte)}
      h1={draft.h1}
      body={draft.body}
      slug={params.slug}
      relatedLinks={relatedLinks}
      dates={draftDates(params.slug)}
      sponsorise={draft.sponsorise}
    />
  )
}

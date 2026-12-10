import type { Metadata } from 'next'

export const siteUrl = 'https://www.filippodanesi.com'
export const siteName = 'Filippo Danesi'
export const twitterHandle = '@filippodanesi'

// Every page builds its metadata here. Next.js replaces a parent's openGraph
// and twitter objects wholesale instead of merging them, so pages that set
// their own used to lose og:site_name, og:locale and twitter:creator. Building
// all of it in one place keeps those tags on every page.
export function pageMetadata({
  path,
  title,
  description,
  ogImageTitle,
  type = 'website',
}: {
  path: string
  title: string
  description: string
  // Text printed on the generated Open Graph card; the default card if omitted.
  ogImageTitle?: string
  type?: 'website' | 'profile'
}): Metadata {
  const url = path === '/' ? siteUrl : `${siteUrl}${path}`
  const image = ogImageTitle ? `/api/og?title=${encodeURIComponent(ogImageTitle)}` : '/api/og'

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName,
      locale: 'en_US',
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      creator: twitterHandle,
      title,
      description,
      images: [image],
    },
  }
}

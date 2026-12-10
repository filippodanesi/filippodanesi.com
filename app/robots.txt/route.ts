import { siteUrl } from '../site'

// Hand-written rather than app/robots.ts: Next's MetadataRoute.Robots has no
// field for custom directives, and the EntityMap spec discovers the file
// through an `EntityMap:` line here. Lighthouse reports that line as an
// unknown directive; Google and other crawlers ignore lines they don't know.
//
// /_next/ is deliberately NOT disallowed: it holds the CSS and JS that
// Googlebot needs to render the pages.
const body = `User-Agent: *
Allow: /
# /api/og generates the Open Graph cards, so it must stay crawlable
Allow: /api/og
Disallow: /api/

Host: ${siteUrl}
Sitemap: ${siteUrl}/sitemap.xml
EntityMap: ${siteUrl}/entitymap.json
`

export const dynamic = 'force-static'

export function GET() {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}

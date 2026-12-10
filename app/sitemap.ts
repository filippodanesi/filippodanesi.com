import type { MetadataRoute } from 'next'
import { contentDates } from './content-dates'
import { projects } from './projects/projects'
import { siteUrl } from './site'

// changeFrequency and priority are ignored by Google, so only lastModified
// is declared here, and it comes from the real content dates.
const routes: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/about', priority: 0.8 },
  { path: '/projects', priority: 0.7 },
  ...projects
    .filter((p) => p.slug)
    .map((p) => ({ path: `/projects/${p.slug}`, priority: p.archived ? 0.4 : 0.6 })),
  { path: '/contact', priority: 0.5 },
  { path: '/privacy', priority: 0.3 },
  // 0.9 is what the EntityMap spec recommends for its companion page.
  { path: '/entitymap.html', priority: 0.9 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: path === '/' ? siteUrl : `${siteUrl}${path}`,
    lastModified: contentDates[path],
    priority,
  }))
}

// Single source for /projects, the homepage, the sitemap and the collection
// schema. Order is display order.
//
// - slug: the project has its own page at /projects/<slug>.
// - href: no page here, but a public link (a GitHub repository).
// - visibility: no public code. Shown with a label and no link.
// - archived: keeps its page (no 404s for old links), drops off the homepage.
export type Project = {
  name: string
  description: string
  slug?: string
  href?: string
  visibility?: 'private' | 'internal'
  archived?: boolean
}

export const tools: Project[] = [
  {
    slug: 'vision-describe',
    name: 'VisionDescribe',
    description: 'Product copy for e-commerce and marketplaces, written with Claude in 50+ languages.',
  },
  {
    slug: 'seolinkr',
    name: 'SEOLinkr',
    description: 'CLI + web app for automated internal link insertion into blog articles.',
  },
  {
    name: 'SEO Content Engine',
    description:
      'Built for Triumph. Finds category pages losing Search Console clicks and drafts on-brand SEO text and articles for review.',
    visibility: 'internal',
  },
  {
    name: 'LinkedIn Post Generator',
    description: 'Turns notes and links into LinkedIn posts in my voice with Claude, and drafts an image for each post.',
    visibility: 'private',
  },
  {
    slug: 'nlu-analyzer',
    name: 'NLU Analyzer',
    description: 'Analyzes text with IBM Watson NLU, then suggests improvements with Claude.',
  },
  {
    slug: 'web-scraper',
    name: 'Web Scraper',
    description: 'Pulled clean text from any URL for competitor analysis.',
    archived: true,
  },
]

// Remote MCP servers hosted on Railway. Each wraps an existing open-source
// server; the description names it, so the credit is visible in the list.
export const mcpServers: Project[] = [
  {
    slug: 'gsc-mcp-cloud',
    name: 'GSC MCP Cloud',
    description: 'Google Search Console, built on mcp-gsc, plus technical checks, notes and an index watch.',
  },
  {
    name: 'GA4 MCP Cloud',
    description: "Google Analytics 4 reports, read-only, through Google's official Analytics MCP server.",
    visibility: 'private',
  },
  {
    name: 'Google Ads MCP Cloud',
    description: "Read-only Google Ads queries in GAQL, through Google's official Google Ads MCP server.",
    visibility: 'private',
  },
  {
    name: 'Prophet MCP Cloud',
    description:
      "Traffic forecasts with Prophet, built on Suganthan Mohanadasan's Prophet MCP server. Reads Search Console CSV exports as they are.",
    visibility: 'private',
  },
  {
    name: 'YAZIO MCP Cloud',
    description: 'My YAZIO food diary, through the community yazio-mcp-server. A personal one.',
    href: 'https://github.com/filippodanesi/yazio-mcp-cloud',
  },
]

export const projects: Project[] = [...tools, ...mcpServers]

export function projectUrl(p: Project): string | undefined {
  if (p.slug) return `/projects/${p.slug}`
  return p.href
}

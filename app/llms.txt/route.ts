import { lastModified } from '../content-dates'
import { siteUrl } from '../site'

const body = `# Filippo Danesi

> Global SEO & AI Search Manager at Triumph International. Organic search and
> LLM visibility (GEO/AEO) for enterprise fashion e-commerce across EMEA and
> APAC, plus the internal tooling behind it. Based near Zurich, Switzerland.

## Pages

- [Home](${siteUrl}/): What I do, current roles, and an index of the tools I build.
- [About](${siteUrl}/about): Full professional background, experience, education, and skills. Downloadable CV.
- [Projects](${siteUrl}/projects): SEO tools and MCP servers. Public ones have their own page or GitHub repository; private and internal ones are marked.
- [Contact](${siteUrl}/contact): Email and social profiles.

## Projects

- [VisionDescribe](${siteUrl}/projects/vision-describe): Writes product descriptions, bullet points and marketplace copy with Claude for Inriver, Amazon, NEXT, About You and Partoo, in 50+ languages.
- [SEOLinkr](${siteUrl}/projects/seolinkr): CLI and web app that inserts semantically relevant internal links into blog articles, using embeddings, Google Search Console data, and the Claude API.
- [NLU Analyzer](${siteUrl}/projects/nlu-analyzer): Analyzes text with IBM Watson NLU and suggests improvements with Claude.
- [Web Scraper](${siteUrl}/projects/web-scraper): Extracts clean, formatted text from any URL through the Firecrawl API. Archived.
- SEO Content Engine (internal tool at Triumph, no public page): finds category pages losing Search Console clicks and drafts on-brand SEO text and articles for review.
- LinkedIn Post Generator (private): turns notes and links into LinkedIn posts in his voice with Claude, and drafts an image for each post.

## MCP servers

Remote MCP servers he runs on Railway, so these data sources work in Claude on web, desktop and mobile. Each wraps an existing open-source server; he adds the hosting, access through a secret URL and read-only Google access.

- [GSC MCP Cloud](${siteUrl}/projects/gsc-mcp-cloud): Google Search Console. Built on mcp-gsc by Amin Foroutan; adds technical checks (redirects, robots.txt, TLS, DNS, PageSpeed), notes and an index watch.
- GA4 MCP Cloud (private): Google Analytics 4 reports, read-only, through Google's official google-analytics-mcp server.
- Google Ads MCP Cloud (private): read-only Google Ads queries in GAQL, through Google's official google-ads-mcp server.
- Prophet MCP Cloud (private): traffic forecasts with Prophet, built on Suganthan Mohanadasan's prophet-mcp-server. Reads Search Console CSV exports as they are.
- [YAZIO MCP Cloud](https://github.com/filippodanesi/yazio-mcp-cloud): personal. A YAZIO food diary, through the community yazio-mcp-server.

## Full text

- [llms-full.txt](${siteUrl}/llms-full.txt): The whole site as plain text in one fetch, written in the third person.

## Structured data

- [EntityMap](${siteUrl}/entitymap.json): The site's entities (people, organisations, tools, concepts), how they relate, and the passages they come from, in EntityMap v1.0 format. Readable version: ${siteUrl}/entitymap.html

## Key facts

- Role: Global SEO & AI Search Manager at Triumph International (Zurich, Switzerland), since May 2025.
- Scope: organic and generative search across 15+ multilingual e-commerce sites in EMEA and APAC.
- Also Product Owner of Verbalist, an AI content-generation B2B SaaS, at NUR Digital Marketing.
- Specialisms: Generative Engine Optimisation (GEO), Answer Engine Optimisation (AEO), LLM visibility measurement, technical and international SEO, app store optimisation (ASO), AI content pipelines.
- Writes about GEO, AEO, and AI search at https://www.serp-secrets.com. Semrush Ambassador since November 2025.
- Profiles: https://www.linkedin.com/in/filippodanesi, https://github.com/filippodanesi
- Contact: hello@filippodanesi.com

Last updated: ${lastModified('/about')}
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

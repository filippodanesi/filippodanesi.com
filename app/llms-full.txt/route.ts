import { lastModified } from '../content-dates'
import { siteUrl } from '../site'

// Full-text companion to /llms.txt: the whole site in one fetch, in the
// third person, so an assistant can lift a self-contained fact without
// having to crawl nine pages or reword first-person copy.
const body = `# Filippo Danesi — full profile

Filippo Danesi is a Global SEO & AI Search Manager at Triumph International,
based near Zurich, Switzerland. He runs organic and generative search across
15+ multilingual fashion e-commerce sites in EMEA and APAC, and builds the
internal tooling behind that work. His focus is LLM discoverability: making
brand and product content findable, and accurately represented, both on search
engines and inside assistants such as ChatGPT, Perplexity, Gemini, and Claude.

Site: ${siteUrl}
Blog: https://www.serp-secrets.com
Contact: hello@filippodanesi.com

## Current roles

### Global SEO & AI Search Manager — Triumph International (May 2025 – present)

Zurich, Switzerland. Owns organic and generative search across 15+ e-commerce
sites in EMEA and APAC, including Hong Kong and Japan, and sets the standards
the regional teams work to. Built an AI pipeline that writes multilingual
product descriptions for 10,000+ SKUs. Designed and built an in-house
AI-visibility tracker covering 9 markets and four assistants, measuring
discovery, share of voice, citation share, prominence, and sentiment against a
control group; it now feeds leadership reporting alongside traditional KPIs.
Owns app store optimisation for the Triumph app, taken from pre-launch to
publication on the Apple App Store and Google Play.

### Product Owner, Verbalist — NUR Digital Marketing (May 2025 – present)

Mantua, Italy, in parallel with Triumph. Owns the roadmap for an AI
content-generation B2B SaaS, runs pre-sales and customer presentations, and
reworked the pricing model twice.

## Earlier experience

- SEO Specialist, Innovation Lead — NUR Digital Marketing, Mantua (Sep 2022 – Apr 2025).
  Technical SEO on Adobe Experience Manager, Sanity, Magnolia, and WordPress;
  SEO for Fabrick, the open-finance platform of the Sella group; ASO for client apps.
- SEO Specialist — TeseCom, Pisa (Sep 2020 – Sep 2022). Technical audits,
  content strategy, entity optimisation, GA4 and Looker Studio reporting.
- SEO Specialist — Brand-On, Pisa (May 2019 – Sep 2020). Local SEO, on-page,
  link building, JavaScript rendering fixes.

## Specialisms

Generative Engine Optimisation (GEO), Answer Engine Optimisation (AEO), AI
Overviews, AI-visibility measurement (discovery rate, share of voice, citation
share, prominence, sentiment), AI crawler log analysis, llms.txt and Markdown
for agents, entity authority via Wikipedia, Wikidata and sameAs, technical and
international SEO, hreflang, schema markup, JavaScript SEO, Core Web Vitals,
app store optimisation, AI content pipelines, Python, SQL, FastAPI.

## Projects

Tools he built. Public ones have a page on the site and a GitHub repository;
private and internal ones are described here only.

### VisionDescribe
Writes brand-compliant product descriptions, bullet points and marketplace
copy with Claude for Inriver, Amazon (listings and A+ content), NEXT, About You
and Partoo. Long descriptions come out in English plus 11 locales, live or
through Anthropic's Batches API at half price, for catalogues of 1,000+
products.
Page: ${siteUrl}/projects/vision-describe
Repository: https://github.com/triumph-lingerie/vision-describe

### SEOLinkr
CLI and web app that inserts semantically relevant internal links into blog
articles, combining sitemap data, multilingual embeddings, Google Search
Console metrics, and the Claude API. Supports Markdown, DOCX, and XLSX.
Page: ${siteUrl}/projects/seolinkr
Repository: https://github.com/filippodanesi/seolinkr

### NLU Analyzer
Analyzes text with IBM Watson Natural Language Understanding, then suggests
improvements with Claude.
Page: ${siteUrl}/projects/nlu-analyzer
Repository: https://github.com/filippodanesi/nlu-analyzer

### Web Scraper
Extracts clean, formatted text from any URL through the Firecrawl API. Used
for competitor analysis. Archived and no longer maintained.
Page: ${siteUrl}/projects/web-scraper
Repository: https://github.com/filippodanesi/web-scraper

### SEO Content Engine (internal, Triumph)
Finds category pages losing Search Console clicks and drafts on-brand SEO text
and articles for review. Internal tool, no public page or code.

### LinkedIn Post Generator (private)
Turns notes and links into LinkedIn posts in his voice with Claude, and drafts
an image for each post. Private repository.

## MCP servers

Remote MCP servers he runs on Railway, so these data sources work in Claude on
the web, desktop and mobile apps. Each one wraps an existing open-source
server: he adds the hosting and access through a secret URL, keeps Google data
read-only, and for Search Console adds a set of extra tools.

### GSC MCP Cloud
A hosting wrapper around mcp-gsc by Amin Foroutan (installed unmodified), with
the write tools hidden and five technical checks added (redirect chains,
robots.txt, TLS, DNS, PageSpeed Insights), plus notes and an index watch
stored in SQLite.
Page: ${siteUrl}/projects/gsc-mcp-cloud
Repository: https://github.com/filippodanesi/gsc-mcp-cloud

### GA4 MCP Cloud (private)
Google Analytics 4 reports in Claude, read-only, through Google's official
google-analytics-mcp server.

### Google Ads MCP Cloud (private)
Read-only Google Ads queries in GAQL, through Google's official google-ads-mcp
server. Only the read-only tool groups are loaded.

### Prophet MCP Cloud (private)
Traffic forecasts with Prophet, built on prophet-mcp-server by Suganthan
Mohanadasan. Takes CSV content as text, so a Search Console dates export can
be pasted as it is.

### YAZIO MCP Cloud (personal)
A YAZIO food diary in Claude, through the community yazio-mcp-server.
Repository: https://github.com/filippodanesi/yazio-mcp-cloud

## Education

- Executive Master, Global Marketing, Communication & Made in Italy — Centro Studi Comunicare l'Impresa, Rome (2021–2022)
- Executive Master, Data Analytics and Marketing Intelligence — 24ORE Business School, Milan (2021)
- Executive Master, E-commerce: Design and Management — IED European Institute of Design, Pisa (2020–2021)
- Higher Technical Certificate, Web Development & Programming — Istituto Modartech, Pontedera (2018–2019)
- BSc Clinical Psychology — University of Pisa (2013–2017)

## Recognition and languages

Semrush Ambassador since November 2025. Speaks Italian (native), English (C1),
German (A1), French (A1).

## Profiles

- LinkedIn: https://www.linkedin.com/in/filippodanesi
- GitHub: https://github.com/filippodanesi
- X: https://x.com/filippodanesi
- Blog: https://www.serp-secrets.com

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

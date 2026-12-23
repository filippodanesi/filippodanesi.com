import { lastModified } from './content-dates'
import { siteUrl } from './site'

// EntityMap v1.0 (https://entitymap.org/spec/v1.0): an entity-first index of
// the site for AI agents and RAG pipelines. One source of truth, rendered twice:
// /entitymap.json for machines and /entitymap.html as the required companion.
//
// Rules worth keeping in mind when editing:
// - entityId values are permanent. Never renumber or reuse one; retire an
//   entity with status "deprecated" + replacedBy instead.
// - Chunk text is extractive: copy it from the page at sourceUrl, 1–5
//   sentences, max 600 characters, max 5 chunks per entity.
// - Every chunk's publisher must equal PUBLISHER_NAME exactly.
// - AFFILIATED_WITH only from a Person; Tier 3 predicates need `confidence`.

export const PUBLISHER_NAME = 'Filippo Danesi'

export type Chunk = {
  chunkId: string
  text: string
  sourceUrl: string
  pageTitle: string
  publisher: string
  retrieved: string
  contentType?: 'definition' | 'evidence' | 'example' | 'statistic' | 'procedure'
}

export type Relation = {
  predicate: string
  targetName: string
  targetId?: string
  targetUri?: string
  targetDescription?: string
}

export type Entity = {
  entityId: string
  '@type': string
  name: string
  alternateName?: string
  description: string
  sameAs?: string
  relations?: Relation[]
  hasChunks: Chunk[]
}

// Titles as the pages serve them, so pageTitle matches what a crawler sees.
const pages = {
  home: { path: '/', title: 'Filippo Danesi \\ SEO & AI Search: GEO, AEO, LLM Visibility' },
  about: { path: '/about', title: 'About Filippo Danesi \\ SEO & AI Search Manager' },
  projects: { path: '/projects', title: 'Projects: SEO tools and MCP servers \\ Filippo Danesi' },
  visionDescribe: { path: '/projects/vision-describe', title: 'VisionDescribe: AI product copy for e-commerce \\ Filippo Danesi' },
  seolinkr: { path: '/projects/seolinkr', title: 'SEOLinkr: automated internal linking \\ Filippo Danesi' },
  nluAnalyzer: { path: '/projects/nlu-analyzer', title: 'NLU Analyzer: text analysis with Watson NLU \\ Filippo Danesi' },
  webScraper: { path: '/projects/web-scraper', title: 'Web Scraper: clean text from any URL \\ Filippo Danesi' },
  gscMcpCloud: { path: '/projects/gsc-mcp-cloud', title: 'GSC MCP Cloud: Search Console in Claude \\ Filippo Danesi' },
  llmsFull: { path: '/llms-full.txt', title: 'Filippo Danesi — full profile' },
} as const

type PageKey = keyof typeof pages

function chunk(
  chunkId: string,
  page: PageKey,
  text: string,
  contentType: Chunk['contentType'] = 'evidence',
): Chunk {
  const { path, title } = pages[page]
  // llms-full.txt is regenerated from the About content, so it shares its date.
  const datePath = page === 'llmsFull' ? '/about' : path
  return {
    chunkId,
    text,
    sourceUrl: path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`,
    pageTitle: title,
    publisher: PUBLISHER_NAME,
    retrieved: `${lastModified(datePath)}T00:00:00Z`,
    contentType,
  }
}

export const entities: Entity[] = [
  {
    entityId: 'e_001',
    '@type': 'Person',
    name: 'Filippo Danesi',
    description:
      'Global SEO & AI Search Manager at Triumph International, based near Zurich, Switzerland. Runs organic and generative search across 15+ multilingual e-commerce sites in EMEA and APAC and builds the tooling behind it.',
    sameAs: 'https://www.linkedin.com/in/filippodanesi',
    relations: [
      { predicate: 'AFFILIATED_WITH', targetId: 'e_002', targetName: 'Triumph International' },
      { predicate: 'AFFILIATED_WITH', targetId: 'e_003', targetName: 'NUR Digital Marketing' },
      { predicate: 'AFFILIATED_WITH', targetId: 'e_004', targetName: 'Semrush' },
    ],
    hasChunks: [
      chunk(
        'c_001_1',
        'home',
        "I run organic and AI search for global e-commerce brands. Right now for Triumph, across 15+ sites in EMEA and APAC. I make brands visible on Google and inside AI search engines, and build the tools that automate the parts of SEO that don't scale manually.",
      ),
      chunk(
        'c_001_2',
        'about',
        'I also build the tools I need. If a process is too slow or too manual, I write the code to automate it. That has cut content production costs significantly.',
      ),
    ],
  },
  {
    entityId: 'e_002',
    '@type': 'Organization',
    name: 'Triumph International',
    alternateName: 'Triumph',
    description:
      'International lingerie and underwear company. Filippo Danesi has led its organic and AI search across EMEA and APAC since May 2025.',
    sameAs: 'https://www.wikidata.org/wiki/Q671216',
    hasChunks: [
      chunk(
        'c_002_1',
        'about',
        'I run organic and AI search for Triumph across 15+ sites in EMEA and APAC. I built the tracker that tells us whether ChatGPT, Perplexity, Gemini and Claude mention us at all, and who they cite instead. ASO for the app is mine too, from pre-launch to publication on both stores. So is the pipeline that writes product copy for 10,000+ SKUs.',
      ),
    ],
  },
  {
    entityId: 'e_003',
    '@type': 'Organization',
    name: 'NUR Digital Marketing',
    alternateName: 'NUR Digital Marketing Agency',
    description:
      'Digital marketing agency in Mantua, Italy, and the company behind Verbalist. Filippo Danesi was its SEO Specialist and Innovation Lead from 2022 to 2025 and is now Product Owner of Verbalist.',
    hasChunks: [
      chunk(
        'c_003_1',
        'about',
        "SEO strategy for enterprise clients, mostly technical work on Adobe Experience Manager and the other big CMS platforms. I pushed AI and automation into the agency's workflow and led the innovation side of projects.",
      ),
    ],
  },
  {
    entityId: 'e_004',
    '@type': 'Organization',
    name: 'Semrush',
    description:
      'SEO and online visibility software company. Filippo Danesi has been a Semrush Ambassador since November 2025.',
    sameAs: 'https://en.wikipedia.org/wiki/Semrush',
    hasChunks: [
      chunk('c_004_1', 'llmsFull', 'Semrush Ambassador since November 2025.'),
    ],
  },
  {
    entityId: 'e_005',
    '@type': 'SoftwareProduct',
    name: 'Verbalist',
    description:
      'AI content-generation B2B SaaS made by NUR Digital Marketing. Filippo Danesi owns its product roadmap as Product Owner.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_003', targetName: 'NUR Digital Marketing' },
    ],
    hasChunks: [
      chunk(
        'c_005_1',
        'about',
        'I own the roadmap for an AI content-generation SaaS, run the pre-sales calls, and reworked the pricing twice until it made sense.',
      ),
    ],
  },
  {
    entityId: 'e_006',
    '@type': 'SoftwareProduct',
    name: 'VisionDescribe',
    description:
      'Tool that writes product descriptions, bullet points and marketplace copy with Claude for e-commerce and marketplace platforms, built for catalogues of 1,000+ products.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Claude API',
        targetDescription: "Anthropic's API for its Claude language models.",
      },
    ],
    hasChunks: [
      chunk(
        'c_006_1',
        'visionDescribe',
        "Uses Claude to write brand-compliant product descriptions, bullet points and marketplace copy, and tracks what every call costs, prompt-cache rates included. Long descriptions come out in English plus 11 locales, either live or through Anthropic's Batches API at half price. Runs are saved product by product, so a closed tab or an empty credit balance doesn't lose the work: the run picks up where it stopped.",
        'definition',
      ),
    ],
  },
  {
    entityId: 'e_007',
    '@type': 'SoftwareProduct',
    name: 'SEOLinkr',
    description:
      'CLI and web app that inserts semantically relevant internal links into blog articles.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Claude API',
        targetDescription: "Anthropic's API for its Claude language models.",
      },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Google Search Console',
        targetUri: 'https://en.wikipedia.org/wiki/Google_Search_Console',
      },
    ],
    hasChunks: [
      chunk(
        'c_007_1',
        'seolinkr',
        'Uses sitemap data, multilingual embeddings, Google Search Console metrics, and the Claude API to place semantically relevant internal links into blog articles. Supports Markdown, DOCX, and XLSX. Built for multi-market e-commerce content workflows.',
        'definition',
      ),
    ],
  },
  {
    entityId: 'e_008',
    '@type': 'SoftwareProduct',
    name: 'NLU Analyzer',
    description:
      'Tool that analyzes text with IBM Watson Natural Language Understanding and suggests improvements with Claude.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'IBM Watson Natural Language Understanding',
        targetDescription: "IBM's cloud service that extracts keywords, entities, concepts and categories from text.",
      },
    ],
    hasChunks: [
      chunk(
        'c_008_1',
        'nluAnalyzer',
        'Paste any text, get a breakdown of keywords, entities, concepts, and categories from Watson NLU. Then ask Claude for rewrite suggestions based on the analysis.',
        'definition',
      ),
    ],
  },
  {
    entityId: 'e_009',
    '@type': 'SoftwareProduct',
    name: 'Web Scraper',
    description:
      'Tool that extracted clean, formatted text from any URL through the Firecrawl API, used mainly for competitor content analysis. Archived and no longer maintained.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Firecrawl',
        targetDescription: 'Web scraping API that returns the content of a page as clean text or Markdown.',
      },
    ],
    hasChunks: [
      chunk(
        'c_009_1',
        'webScraper',
        'Enter a URL, get the text back without ads, nav, or styling. It runs on the Firecrawl API. I used it mainly for competitor content analysis.',
        'definition',
      ),
    ],
  },
  {
    entityId: 'e_010',
    '@type': 'Concept',
    name: 'Generative Engine Optimization',
    alternateName: 'GEO',
    description:
      "The practice of making brand and product content findable, and accurately represented, inside AI assistants and AI search engines. It is the main focus of Filippo Danesi's work.",
    sameAs: 'https://en.wikipedia.org/wiki/Generative_engine_optimization',
    hasChunks: [
      chunk(
        'c_010_1',
        'about',
        'Google is still part of the job, but lately most of my work is about making brands visible inside AI search systems like ChatGPT, Perplexity, and AI Overviews, and measuring whether any of it actually lands.',
      ),
      chunk(
        'c_010_2',
        'llmsFull',
        'His focus is LLM discoverability: making brand and product content findable, and accurately represented, both on search engines and inside assistants such as ChatGPT, Perplexity, Gemini, and Claude.',
        'definition',
      ),
    ],
  },
  {
    entityId: 'e_011',
    '@type': 'Concept',
    name: 'Answer Engine Optimization',
    alternateName: 'AEO',
    description:
      "Optimizing content so that answer engines and AI Overviews use it to answer questions directly. One of Filippo Danesi's specialisms, alongside GEO.",
    relations: [
      { predicate: 'RELATES_TO', targetId: 'e_010', targetName: 'Generative Engine Optimization' },
    ],
    hasChunks: [
      chunk(
        'c_011_1',
        'llmsFull',
        'Generative Engine Optimisation (GEO), Answer Engine Optimisation (AEO), AI Overviews, AI-visibility measurement (discovery rate, share of voice, citation share, prominence, sentiment), AI crawler log analysis, llms.txt and Markdown for agents, entity authority via Wikipedia, Wikidata and sameAs, technical and international SEO, hreflang, schema markup, JavaScript SEO, Core Web Vitals, app store optimisation, AI content pipelines, Python, SQL, FastAPI.',
      ),
    ],
  },
  {
    entityId: 'e_012',
    '@type': 'Methodology',
    name: 'AI-visibility measurement',
    alternateName: 'LLM visibility tracking',
    description:
      'Measuring whether and how AI assistants mention and cite a brand, through discovery rate, share of voice, citation share, prominence and sentiment. Filippo Danesi built an in-house tracker for it at Triumph.',
    relations: [
      { predicate: 'RELATES_TO', targetId: 'e_010', targetName: 'Generative Engine Optimization' },
    ],
    hasChunks: [
      chunk(
        'c_012_1',
        'llmsFull',
        'Designed and built an in-house AI-visibility tracker covering 9 markets and four assistants, measuring discovery, share of voice, citation share, prominence, and sentiment against a control group; it now feeds leadership reporting alongside traditional KPIs.',
        'definition',
      ),
    ],
  },
  {
    entityId: 'e_013',
    '@type': 'Concept',
    name: 'International SEO',
    description:
      "Search optimization across several countries and languages from one strategy. Filippo Danesi applies it across Triumph's sites in EMEA and APAC.",
    hasChunks: [
      chunk(
        'c_013_1',
        'llmsFull',
        'Owns organic and generative search across 15+ e-commerce sites in EMEA and APAC, including Hong Kong and Japan, and sets the standards the regional teams work to.',
      ),
    ],
  },
  {
    entityId: 'e_014',
    '@type': 'Concept',
    name: 'App Store Optimization',
    alternateName: 'ASO',
    description:
      "Improving an app's visibility and conversion in app stores. Filippo Danesi owns ASO for the Triumph app.",
    sameAs: 'https://en.wikipedia.org/wiki/App_store_optimization',
    hasChunks: [
      chunk(
        'c_014_1',
        'llmsFull',
        'Owns app store optimisation for the Triumph app, taken from pre-launch to publication on the Apple App Store and Google Play.',
      ),
    ],
  },
  {
    entityId: 'e_015',
    '@type': 'SoftwareProduct',
    name: 'GSC MCP Cloud',
    description:
      'Hosted Google Search Console MCP server that makes Search Console data available in Claude on web, desktop and mobile. A wrapper around mcp-gsc by Amin Foroutan, with technical checks, notes and an index watch added.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'mcp-gsc',
        targetUri: 'https://github.com/AminForou/mcp-gsc',
        targetDescription: 'Open-source Google Search Console MCP server by Amin Foroutan, MIT licensed.',
      },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Google Search Console',
        targetUri: 'https://en.wikipedia.org/wiki/Google_Search_Console',
      },
      { predicate: 'DEPENDS_ON', targetId: 'e_022', targetName: 'Model Context Protocol' },
      { predicate: 'DEPENDS_ON', targetId: 'e_023', targetName: 'Railway' },
    ],
    hasChunks: [
      chunk(
        'c_015_1',
        'gscMcpCloud',
        'A hosting wrapper around mcp-gsc, the Search Console MCP server by Amin Foroutan, which it installs unmodified. It serves the tools over streamable HTTP, reads Google credentials from environment variables and hides every tool that writes to Search Console, so you can add it to Claude as a custom connector.',
        'definition',
      ),
      chunk(
        'c_015_2',
        'gscMcpCloud',
        'On top of that it adds five technical checks, plus notes and an index watch that keep their data between requests in SQLite.',
      ),
    ],
  },
  {
    entityId: 'e_016',
    '@type': 'SoftwareProduct',
    name: 'GA4 MCP Cloud',
    description:
      "Remote MCP server that makes Google Analytics 4 reports available in Claude, read-only. A hosting wrapper around Google's official Analytics MCP server, run on Railway.",
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'google-analytics-mcp',
        targetUri: 'https://github.com/googleanalytics/google-analytics-mcp',
        targetDescription: "Google's official MCP server for Google Analytics, Apache 2.0 licensed.",
      },
      { predicate: 'DEPENDS_ON', targetId: 'e_022', targetName: 'Model Context Protocol' },
      { predicate: 'DEPENDS_ON', targetId: 'e_023', targetName: 'Railway' },
    ],
    hasChunks: [chunk('c_016_1', 'projects', "Google Analytics 4 reports, read-only, through Google's official Analytics MCP server.")],
  },
  {
    entityId: 'e_017',
    '@type': 'SoftwareProduct',
    name: 'Google Ads MCP Cloud',
    description:
      "Remote MCP server for read-only Google Ads queries in GAQL from Claude. A hosting wrapper around Google's official Google Ads MCP server, run on Railway.",
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'google-ads-mcp',
        targetUri: 'https://github.com/googleads/google-ads-mcp',
        targetDescription: "Google's official MCP server for the Google Ads API, Apache 2.0 licensed.",
      },
      { predicate: 'DEPENDS_ON', targetId: 'e_022', targetName: 'Model Context Protocol' },
      { predicate: 'DEPENDS_ON', targetId: 'e_023', targetName: 'Railway' },
    ],
    hasChunks: [chunk('c_017_1', 'projects', "Read-only Google Ads queries in GAQL, through Google's official Google Ads MCP server.")],
  },
  {
    entityId: 'e_018',
    '@type': 'SoftwareProduct',
    name: 'Prophet MCP Cloud',
    description:
      "Remote MCP server for traffic forecasts with Prophet in Claude, including from Search Console CSV exports. A hosting wrapper around Suganthan Mohanadasan's Prophet MCP server, run on Railway.",
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'prophet-mcp-server',
        targetUri: 'https://github.com/Suganthan-Mohanadasan/prophet-mcp-server',
        targetDescription: 'MCP server for time-series forecasting with Prophet by Suganthan Mohanadasan, Apache 2.0 licensed.',
      },
      { predicate: 'DEPENDS_ON', targetId: 'e_022', targetName: 'Model Context Protocol' },
      { predicate: 'DEPENDS_ON', targetId: 'e_023', targetName: 'Railway' },
    ],
    hasChunks: [chunk('c_018_1', 'projects', "Traffic forecasts with Prophet, built on Suganthan Mohanadasan's Prophet MCP server. Reads Search Console CSV exports as they are.")],
  },
  {
    entityId: 'e_019',
    '@type': 'SoftwareProduct',
    name: 'YAZIO MCP Cloud',
    description:
      'Remote MCP server that makes a YAZIO food diary available in Claude. A personal hosting wrapper around the community yazio-mcp-server, run on Railway.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'yazio-mcp-server',
        targetUri: 'https://github.com/yazio-community/yazio-mcp-server',
        targetDescription: 'Unofficial MCP server for the YAZIO food diary, by the yazio-community organization, MIT licensed.',
      },
      { predicate: 'DEPENDS_ON', targetId: 'e_022', targetName: 'Model Context Protocol' },
      { predicate: 'DEPENDS_ON', targetId: 'e_023', targetName: 'Railway' },
    ],
    hasChunks: [chunk('c_019_1', 'projects', 'My YAZIO food diary, through the community yazio-mcp-server. A personal one.')],
  },
  {
    entityId: 'e_020',
    '@type': 'SoftwareProduct',
    name: 'SEO Content Engine',
    description:
      'Internal Triumph tool built by Filippo Danesi that finds category pages losing Search Console clicks and drafts on-brand SEO text and articles for review.',
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Google Search Console',
        targetUri: 'https://en.wikipedia.org/wiki/Google_Search_Console',
      },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Claude API',
        targetDescription: "Anthropic's API for its Claude language models.",
      },
    ],
    hasChunks: [
      chunk(
        'c_020_1',
        'projects',
        'Built for Triumph. Finds category pages losing Search Console clicks and drafts on-brand SEO text and articles for review.',
      ),
    ],
  },
  {
    entityId: 'e_021',
    '@type': 'SoftwareProduct',
    name: 'LinkedIn Post Generator',
    description:
      "Private tool that turns notes and links into LinkedIn posts in Filippo Danesi's voice with Claude, and drafts an image for each post.",
    relations: [
      { predicate: 'PRODUCED_BY', targetId: 'e_001', targetName: 'Filippo Danesi' },
      {
        predicate: 'DEPENDS_ON',
        targetName: 'Claude API',
        targetDescription: "Anthropic's API for its Claude language models.",
      },
    ],
    hasChunks: [
      chunk(
        'c_021_1',
        'projects',
        'Turns notes and links into LinkedIn posts in my voice with Claude, and drafts an image for each post.',
      ),
    ],
  },
  {
    entityId: 'e_022',
    '@type': 'Concept',
    name: 'Model Context Protocol',
    alternateName: 'MCP',
    description:
      'Open standard, introduced by Anthropic in November 2024, for connecting AI models to external tools and data sources. Filippo Danesi runs several MCP servers so his SEO data sources work in Claude.',
    sameAs: 'https://en.wikipedia.org/wiki/Model_Context_Protocol',
    hasChunks: [
      chunk(
        'c_022_1',
        'projects',
        'Remote MCP servers I run on Railway, so these data sources work in Claude on the web, desktop and mobile apps. Each one wraps an existing open-source server: I add the hosting and access through a secret URL, keep Google data read-only, and for Search Console add a set of extra tools.',
        'definition',
      ),
    ],
  },
  {
    entityId: 'e_023',
    '@type': 'Platform',
    name: 'Railway',
    description:
      'Cloud platform that deploys services from a repository or a Docker image. Filippo Danesi hosts his MCP servers on it.',
    hasChunks: [chunk('c_023_1', 'gscMcpCloud', 'Docker image, ready to deploy on Railway')],
  },
]

export function buildEntityMap(generated: string) {
  return {
    version: '1.0',
    schema: 'https://entitymap.org/spec/v1.0',
    publisher: {
      name: PUBLISHER_NAME,
      url: siteUrl,
      sameAs: 'https://www.linkedin.com/in/filippodanesi',
    },
    generated,
    verificationStatus: 'self-declared',
    profile: 'core',
    entities,
  }
}

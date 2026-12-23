import Link from 'next/link'
import { BreadcrumbJsonLd, SoftwareSourceCodeJsonLd } from '../../components/JsonLd'
import { pageMetadata, siteUrl } from '../../site'

const repo = 'https://github.com/filippodanesi/gsc-mcp-cloud'
const upstream = 'https://github.com/AminForou/mcp-gsc'
const summary =
  'Runs a Google Search Console MCP server in the cloud, so Search Console data works in Claude on the web, desktop and mobile apps.'

export const metadata = pageMetadata({
  path: '/projects/gsc-mcp-cloud',
  title: 'GSC MCP Cloud: Search Console in Claude \\ Filippo Danesi',
  description:
    'A hosted Search Console MCP server for Claude on web, desktop and mobile. Built on mcp-gsc, with technical checks, notes and an index watch added.',
  ogImageTitle: 'GSC MCP Cloud',
})

const breadcrumbItems = [
  { name: 'Home', url: siteUrl },
  { name: 'Projects', url: `${siteUrl}/projects` },
  { name: 'GSC MCP Cloud', url: `${siteUrl}/projects/gsc-mcp-cloud` },
]

export default function GscMcpCloud() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <SoftwareSourceCodeJsonLd
        name="GSC MCP Cloud"
        description={summary}
        slug="gsc-mcp-cloud"
        codeRepository={repo}
        programmingLanguage={['Python']}
        basedOn={upstream}
      />

      <header className="page-header">
        <Link href="/projects" className="breadcrumb"><span aria-hidden="true">←</span> Projects</Link>
        <h1 className="page-title">GSC MCP Cloud</h1>
        <p className="page-description">{summary}</p>
      </header>

      <section className="section">
        <h2 className="section-title">Overview</h2>
        <div className="section-content">
          <p>A hosting wrapper around <a href={upstream} target="_blank" rel="noopener">mcp-gsc</a>, the Search Console MCP server by Amin Foroutan, which it installs unmodified. It serves the tools over streamable HTTP, reads Google credentials from environment variables and hides every tool that writes to Search Console, so you can add it to Claude as a custom connector.</p>
          <p>On top of that it adds five technical checks, plus notes and an index watch that keep their data between requests in SQLite.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Features</h2>
        <div className="section-content">
          <ul className="feature-list">
            <li>Read-only Search Console tools from mcp-gsc: performance, URL inspection, sitemaps</li>
            <li>Technical checks: redirect chains, robots.txt, TLS certificate, DNS records, PageSpeed Insights</li>
            <li>Notes tied to a property and a day, such as a migration or a campaign</li>
            <li>Index watch: inspects sitemap URLs in rotating batches and reports what changed</li>
            <li>Read-only OAuth scope, access through a secret URL path</li>
            <li>Docker image, ready to deploy on Railway</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Stack</h2>
        <div className="skills-list">
          <span className="skill-tag">Python</span>
          <span className="skill-tag">MCP</span>
          <span className="skill-tag">Google Search Console API</span>
          <span className="skill-tag">SQLite</span>
          <span className="skill-tag">Docker</span>
          <span className="skill-tag">Railway</span>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Links</h2>
        <div className="project-links">
          <a href={repo} target="_blank" rel="noopener" className="project-link">GitHub <span aria-hidden="true">→</span></a>
          <a href={upstream} target="_blank" rel="noopener" className="project-link">mcp-gsc (upstream) <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </>
  )
}

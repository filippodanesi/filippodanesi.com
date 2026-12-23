import Link from 'next/link'
import { BreadcrumbJsonLd, SoftwareSourceCodeJsonLd } from '../../components/JsonLd'
import { pageMetadata, siteUrl } from '../../site'

const repo = 'https://github.com/filippodanesi/web-scraper'
const summary =
  'Extracts clean, formatted text from any URL, stripped of navigation and boilerplate. Useful for competitor analysis and for feeding content into LLMs.'

export const metadata = pageMetadata({
  path: '/projects/web-scraper',
  title: 'Web Scraper: clean text from any URL \\ Filippo Danesi',
  description:
    'Extracts clean, formatted text from any URL through the Firecrawl API, without navigation or boilerplate. No longer maintained; the code is on GitHub.',
  ogImageTitle: 'Web Scraper',
})

const breadcrumbItems = [
  { name: 'Home', url: siteUrl },
  { name: 'Projects', url: `${siteUrl}/projects` },
  { name: 'Web Scraper', url: `${siteUrl}/projects/web-scraper` },
]

export default function WebScraper() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <SoftwareSourceCodeJsonLd
        name="Web Scraper"
        description="Pulls clean text from any URL. Useful for competitor analysis. Archived."
        slug="web-scraper"
        codeRepository={repo}
        programmingLanguage={['TypeScript']}
        archived
      />

      <header className="page-header">
        <Link href="/projects" className="breadcrumb"><span aria-hidden="true">←</span> Projects</Link>
        <h1 className="page-title">Web Scraper</h1>
        <p className="page-description">{summary}</p>
        <p className="project-notice">Archived. The repository is read-only on GitHub and the tool is no longer maintained.</p>
      </header>

      <section className="section">
        <h2 className="section-title">Overview</h2>
        <div className="section-content">
          <p>Enter a URL, get the text back without ads, nav, or styling. It runs on the Firecrawl API. I used it mainly for competitor content analysis.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Features</h2>
        <div className="section-content">
          <ul className="feature-list">
            <li>Clean text extraction from any URL</li>
            <li>Removes ads, navigation, and styling</li>
            <li>Content analysis and statistics</li>
            <li>Export capabilities</li>
            <li>Responsive design</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Stack</h2>
        <div className="skills-list">
          <span className="skill-tag">TypeScript</span>
          <span className="skill-tag">React</span>
          <span className="skill-tag">Vite</span>
          <span className="skill-tag">Firecrawl</span>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Links</h2>
        <div className="project-links">
          <a href={repo} target="_blank" rel="noopener" className="project-link">GitHub <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </>
  )
}

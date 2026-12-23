import Link from 'next/link'
import { BreadcrumbJsonLd, SoftwareSourceCodeJsonLd } from '../../components/JsonLd'
import { pageMetadata, siteUrl } from '../../site'

const repo = 'https://github.com/filippodanesi/nlu-analyzer'
const summary =
  'Analyzes text with IBM Watson Natural Language Understanding, then suggests concrete improvements with Claude. Built for content and SEO work.'

export const metadata = pageMetadata({
  path: '/projects/nlu-analyzer',
  title: 'NLU Analyzer: text analysis with Watson NLU \\ Filippo Danesi',
  description: summary,
  ogImageTitle: 'NLU Analyzer',
})

const breadcrumbItems = [
  { name: 'Home', url: siteUrl },
  { name: 'Projects', url: `${siteUrl}/projects` },
  { name: 'NLU Analyzer', url: `${siteUrl}/projects/nlu-analyzer` },
]

export default function NLUAnalyzer() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <SoftwareSourceCodeJsonLd
        name="NLU Analyzer"
        description="Analyzes text with IBM Watson NLU, then suggests improvements with Claude."
        slug="nlu-analyzer"
        codeRepository={repo}
        programmingLanguage={['TypeScript']}
      />

      <header className="page-header">
        <Link href="/projects" className="breadcrumb"><span aria-hidden="true">←</span> Projects</Link>
        <h1 className="page-title">NLU Analyzer</h1>
        <p className="page-description">{summary}</p>
      </header>

      <section className="section">
        <h2 className="section-title">Overview</h2>
        <div className="section-content">
          <p>Paste any text, get a breakdown of keywords, entities, concepts, and categories from Watson NLU. Then ask Claude for rewrite suggestions based on the analysis.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Features</h2>
        <div className="section-content">
          <ul className="feature-list">
            <li>Text analysis with IBM Watson NLU</li>
            <li>Extract keywords, entities, concepts, and categories</li>
            <li>Rewrite suggestions from Claude, based on the analysis</li>
            <li>Target keyword highlighting</li>
            <li>Export results in JSON or CSV</li>
            <li>Watson region, language and result limits you can set</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Stack</h2>
        <div className="skills-list">
          <span className="skill-tag">TypeScript</span>
          <span className="skill-tag">React</span>
          <span className="skill-tag">Vite</span>
          <span className="skill-tag">IBM Watson</span>
          <span className="skill-tag">Anthropic</span>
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

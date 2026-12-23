import Link from 'next/link'
import { BreadcrumbJsonLd, SoftwareSourceCodeJsonLd } from '../../components/JsonLd'
import { pageMetadata, siteUrl } from '../../site'

const repo = 'https://github.com/triumph-lingerie/vision-describe'
const summary =
  'Writes product copy for e-commerce and marketplace platforms with Claude. Built for catalogues of 1,000+ products.'

export const metadata = pageMetadata({
  path: '/projects/vision-describe',
  title: 'VisionDescribe: AI product copy for e-commerce \\ Filippo Danesi',
  description:
    'Writes product descriptions, bullet points and marketplace copy with Claude for Inriver, Amazon, NEXT, About You and Partoo, in 50+ languages.',
  ogImageTitle: 'VisionDescribe',
})

const breadcrumbItems = [
  { name: 'Home', url: siteUrl },
  { name: 'Projects', url: `${siteUrl}/projects` },
  { name: 'VisionDescribe', url: `${siteUrl}/projects/vision-describe` },
]

export default function VisionDescribe() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <SoftwareSourceCodeJsonLd
        name="VisionDescribe"
        description={summary}
        slug="vision-describe"
        codeRepository={repo}
        programmingLanguage={['TypeScript']}
        license="https://creativecommons.org/licenses/by-nc-sa/4.0/"
      />

      <header className="page-header">
        <Link href="/projects" className="breadcrumb"><span aria-hidden="true">←</span> Projects</Link>
        <h1 className="page-title">VisionDescribe</h1>
        <p className="page-description">{summary}</p>
      </header>

      <section className="section">
        <h2 className="section-title">Overview</h2>
        <div className="section-content">
          <p>Uses Claude to write brand-compliant product descriptions, bullet points and marketplace copy, and tracks what every call costs, prompt-cache rates included. Long descriptions come out in English plus 11 locales, either live or through Anthropic&apos;s Batches API at half price. Runs are saved product by product, so a closed tab or an empty credit balance doesn&apos;t lose the work: the run picks up where it stopped.</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Features</h2>
        <div className="section-content">
          <ul className="feature-list">
            <li>Inriver, Amazon (listings and A+ content), NEXT, About You and Partoo</li>
            <li>Generation and translation in 50+ languages</li>
            <li>Live runs or the Batches API, with an estimate before each run</li>
            <li>Runs saved product by product, resumable after a closed tab</li>
            <li>Code-side style checks on the generated HTML</li>
            <li>Product image analysis with vision</li>
            <li>Deterministic color and size mappings</li>
            <li>Forbidden-word checks and character limits</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Stack</h2>
        <div className="skills-list">
          <span className="skill-tag">TypeScript</span>
          <span className="skill-tag">React</span>
          <span className="skill-tag">Vite</span>
          <span className="skill-tag">Anthropic</span>
          <span className="skill-tag">Supabase</span>
          <span className="skill-tag">Vercel</span>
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

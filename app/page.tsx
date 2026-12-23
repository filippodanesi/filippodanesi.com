import Link from 'next/link'
import Clock from './components/Clock'
import { pageMetadata } from './site'
import { tools } from './projects/projects'

export const metadata = pageMetadata({
  path: '/',
  title: 'Filippo Danesi \\ SEO & AI Search: GEO, AEO, LLM Visibility',
  description:
    'I run organic and AI search for Triumph across 15+ e-commerce sites in EMEA and APAC, and build the tools that make it scale. GEO, AEO, technical SEO.',
})

// Verbalist first (external product), then the tools that have a page, then
// the MCP servers as one entry. Archived and private projects only on /projects.
const projects = [
  { name: 'Verbalist', url: 'https://www.verbalist.it', external: true },
  ...tools
    .filter((p) => p.slug && !p.archived)
    .map((p) => ({ name: p.name, url: `/projects/${p.slug}`, external: false })),
  { name: 'MCP servers', url: '/projects#mcp-servers', external: false },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>I run organic and <em>AI search</em> for global <span>e-commerce</span> brands.</h1>
        <p className="page-description">Right now for Triumph, across 15+ sites in EMEA and APAC. I make brands visible on Google and inside AI search engines, and build the tools that automate the parts of SEO that don't scale manually.</p>
      </section>

      <Clock />

      <section className="currently">
        <p className="currently-label">Currently</p>
        <ul className="currently-list">
          <li className="currently-content">
            SEO & AI Search Manager at <a href="https://en.wikipedia.org/wiki/Triumph_International" target="_blank" rel="noopener">Triumph International</a>
          </li>
          <li className="currently-content">
            Ambassador <a href="https://www.semrush.com" target="_blank" rel="noopener">@Semrush</a>
          </li>
        </ul>
      </section>

      <section className="projects">
        <h2>Projects</h2>
        <div className="project-list">
          {projects.map((project) => (
            project.external ? (
              <a key={project.name} href={project.url} className="project-item" target="_blank" rel="noopener">
                <span className="project-name">{project.name}</span>
                <span className="project-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <Link key={project.name} href={project.url} className="project-item">
                <span className="project-name">{project.name}</span>
                <span className="project-arrow" aria-hidden="true">→</span>
              </Link>
            )
          ))}
        </div>
      </section>
    </>
  )
}

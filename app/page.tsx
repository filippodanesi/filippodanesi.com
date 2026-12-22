import Link from 'next/link'
import Clock from './components/Clock'

const projects = [
  { name: 'Verbalist', url: 'https://www.verbalist.it', external: true },
  { name: 'VisionDescribe', url: '/projects/vision-describe', external: false },
  { name: 'SEOLinkr', url: '/projects/seolinkr', external: false },
  { name: 'NLU Analyzer', url: '/projects/nlu-analyzer', external: false },
  { name: 'Web Scraper', url: '/projects/web-scraper', external: false },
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
                <span className="project-arrow">→</span>
              </a>
            ) : (
              <Link key={project.name} href={project.url} className="project-item">
                <span className="project-name">{project.name}</span>
                <span className="project-arrow">→</span>
              </Link>
            )
          ))}
        </div>
      </section>
    </>
  )
}

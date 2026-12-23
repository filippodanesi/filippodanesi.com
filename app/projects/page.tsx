import Link from 'next/link'
import { BreadcrumbJsonLd, ProjectsCollectionJsonLd } from '../components/JsonLd'
import { pageMetadata, siteUrl } from '../site'
import { mcpServers, projects, projectUrl, tools, type Project } from './projects'

export const metadata = pageMetadata({
  path: '/projects',
  title: 'Projects: SEO tools and MCP servers \\ Filippo Danesi',
  description:
    "Tools I built to automate the parts of SEO that don't scale by hand, and the MCP servers I run on Railway to use Search Console, GA4 and Google Ads in Claude.",
  ogImageTitle: 'Projects',
})

const breadcrumbItems = [
  { name: 'Home', url: siteUrl },
  { name: 'Projects', url: `${siteUrl}/projects` },
]

const labels = { private: 'Private', internal: 'Internal' } as const

function ProjectRow({ project }: { project: Project }) {
  const body = (
    <div>
      <span className="project-name">
        {project.name}
        {project.archived && <span className="project-status">Archived</span>}
        {project.visibility && <span className="project-status">{labels[project.visibility]}</span>}
      </span>
      <p className="project-description">{project.description}</p>
    </div>
  )

  if (project.slug) {
    return (
      <Link href={`/projects/${project.slug}`} className="project-item">
        {body}
        <span className="project-arrow" aria-hidden="true">→</span>
      </Link>
    )
  }
  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noopener" className="project-item">
        {body}
        <span className="project-arrow" aria-hidden="true">↗</span>
      </a>
    )
  }
  // Private or internal: no public page or code to link to.
  return <div className="project-item project-item-static">{body}</div>
}

export default function Projects() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <ProjectsCollectionJsonLd
        projects={projects.map((p) => ({ name: p.name, description: p.description, url: projectUrl(p) }))}
      />

      <header className="page-header">
        <h1 className="page-title">Projects</h1>
        <p className="page-description">
          Tools I built to automate parts of my SEO workflow, and the MCP servers I run to use my data in Claude. Public
          code is on GitHub; private and internal ones are marked.
        </p>
      </header>

      <section className="section">
        <h2 className="section-title">Tools</h2>
        <div className="project-list">
          {tools.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section className="section" id="mcp-servers">
        <h2 className="section-title">MCP servers</h2>
        <p className="section-intro">
          Remote MCP servers I run on Railway, so these data sources work in Claude on the web, desktop and mobile apps.
          Each one wraps an existing open-source server: I add the hosting and access through a secret URL, keep Google
          data read-only, and for Search Console add a set of extra tools.
        </p>
        <div className="project-list">
          {mcpServers.map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>
      </section>
    </>
  )
}

import { BreadcrumbJsonLd, ContactPageJsonLd } from '../components/JsonLd'
import { pageMetadata, siteUrl } from '../site'

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact: SEO and AI search consulting \\ Filippo Danesi',
  description:
    'Get in touch with Filippo Danesi about SEO and AI search consulting, speaking engagements, or general questions, by email, LinkedIn or GitHub.',
  ogImageTitle: 'Contact',
})

export default function ContactPage() {
  const breadcrumbItems = [
    { name: 'Home', url: siteUrl },
    { name: 'Contact', url: `${siteUrl}/contact` },
  ]

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <ContactPageJsonLd />
      <header className="page-header">
        <h1 className="page-title">Contact</h1>
        <p className="page-description">
          Available for consulting, speaking, or general questions.
        </p>
      </header>

      <div className="contact-list">
        <div className="contact-item">
          <span className="contact-label">Email</span>
          <a href="mailto:hello@filippodanesi.com" className="contact-value">
            hello@filippodanesi.com
          </a>
        </div>
        <div className="contact-item">
          <span className="contact-label">LinkedIn</span>
          <a
            href="https://linkedin.com/in/filippodanesi"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-value"
          >
            filippodanesi
          </a>
        </div>
        <div className="contact-item">
          <span className="contact-label">GitHub</span>
          <a
            href="https://github.com/filippodanesi"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-value"
          >
            filippodanesi
          </a>
        </div>
        <div className="contact-item">
          <span className="contact-label">Location</span>
          <span className="contact-value">Zurich, CH</span>
        </div>
      </div>
    </>
  )
}

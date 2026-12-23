import type { Metadata } from 'next'
import Link from 'next/link'

// Explicit noindex (replacing the layout's index,follow, which otherwise sat
// next to Next's own noindex as two conflicting robots tags) and no canonical.
export const metadata: Metadata = {
  title: { absolute: 'Page not found \\ Filippo Danesi' },
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <header className="page-header">
      <h1 className="page-title">Page not found</h1>
      <p className="page-description inline-links">
        This page doesn&apos;t exist or has moved. Try the <Link href="/">homepage</Link> or the{' '}
        <Link href="/projects">projects</Link>.
      </p>
    </header>
  )
}

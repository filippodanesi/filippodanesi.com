import type { Metadata } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import Header from './components/Header'
import Footer from './components/Footer'
import { PersonJsonLd, WebSiteJsonLd } from './components/JsonLd'
import { siteUrl } from './site'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
})

// Applied before first paint, so dark-mode visitors don't see a flash of the
// light theme while ThemeProvider hydrates. Mirrors ThemeProvider's logic.
const themeInitScript = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Filippo Danesi \\ SEO & AI Search: GEO, AEO, LLM Visibility',
    template: '%s \\ Filippo Danesi',
  },
  description: 'I run organic and AI search for Triumph across 15+ e-commerce sites in EMEA and APAC, and build the tools that make it scale. GEO, AEO, technical SEO.',
  authors: [{ name: 'Filippo Danesi', url: siteUrl }],
  creator: 'Filippo Danesi',
  publisher: 'Filippo Danesi',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // No hreflang: the site is English-only. Canonical, Open Graph and Twitter
  // tags are set per page through pageMetadata() in site.ts, never here: a
  // canonical in the root layout is inherited by every route that lacks one,
  // which used to point the 404 page's canonical at the homepage.
  category: 'technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
        {/* EntityMap discovery, required on every page by the v1.0 spec */}
        <link rel="entitymap" type="application/json" href={`${siteUrl}/entitymap.json`} />
        <PersonJsonLd />
        <WebSiteJsonLd />
      </head>
      <body>
        <ThemeProvider>
          <a href="#main" className="skip-link">Skip to content</a>
          <div className="container">
            <Header />
            <main id="main" tabIndex={-1}>{children}</main>
            <Footer buildYear={new Date().getFullYear()} />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

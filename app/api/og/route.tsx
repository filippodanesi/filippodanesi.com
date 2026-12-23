import { ImageResponse } from 'next/og'
import Asterisk from '../../components/Asterisk'

export const runtime = 'edge'

// One card per page, keyed by the ?title= each page's metadata sends.
// The headlines reuse the copy on the page, shortened to fit; *asterisks* mark the blue italic.
// Unknown titles get the home card, so the route can't render arbitrary text.
const homeCard = {
  topic: 'SEO & AI Search',
  headline: 'I run organic and *AI search* for global e-commerce brands.',
}

const cards = new Map([
  ['About', 'SEO & *AI Search* Manager at Triumph International.'],
  ['Projects', 'Tools I built to *automate* parts of my SEO workflow.'],
  ['Contact', 'Available for consulting, *speaking,* or general questions.'],
  ['Privacy', 'No cookies are used and no *personal data* is collected.'],
  ['VisionDescribe', '*Product copy* for e-commerce and marketplaces, written with Claude.'],
  ['SEOLinkr', 'CLI + web app for automated *internal link* insertion into blog articles.'],
  ['NLU Analyzer', '*Analyzes text* with IBM Watson NLU, then suggests improvements.'],
  ['Web Scraper', 'Pulled *clean text* from any URL.'],
  ['GSC MCP Cloud', '*Google Search Console* in Claude, through a remote MCP server.'],
  ['EntityMap', 'The *entities* behind this site, in one map.'],
])

function getCard(title: string | null) {
  const headline = title && cards.get(title)
  return headline ? { topic: title, headline } : homeCard
}

// ImageResponse lays text out with flexbox, so a line can only mix styles
// word by word.
function toWords(headline: string) {
  return headline.split('*').flatMap((part, i) =>
    part.split(' ').filter(Boolean).map((word) => ({ word, accent: i % 2 === 1 }))
  )
}

// ImageResponse can't read the next/font files (woff2), so it needs its own TTFs.
const loadFonts = () =>
  Promise.all([
    fetch(new URL('./fonts/InstrumentSerif-Regular.ttf', import.meta.url)).then((res) => res.arrayBuffer()),
    fetch(new URL('./fonts/InstrumentSerif-Italic.ttf', import.meta.url)).then((res) => res.arrayBuffer()),
    fetch(new URL('./fonts/Geist-Regular.ttf', import.meta.url)).then((res) => res.arrayBuffer()),
  ])

export async function GET(request: Request) {
  const { topic, headline } = getCard(new URL(request.url).searchParams.get('title'))
  const [serif, serifItalic, geist] = await loadFonts()

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#fafafa',
          color: '#686868',
          fontFamily: 'Geist',
          fontSize: 28,
          padding: '64px 80px 56px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#171717' }}>
            <Asterisk size={44} color="#27457a" />
            Filippo Danesi
          </div>
          <span>{`/ ${topic}`}</span>
        </div>

        <h1
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: '18px',
            fontFamily: 'Instrument Serif',
            fontSize: 96,
            fontWeight: 400,
            color: '#171717',
            margin: 0,
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          {toWords(headline).map(({ word, accent }, i) => (
            <span key={i} style={accent ? { fontStyle: 'italic', color: '#27457a' } : {}}>
              {word}
            </span>
          ))}
        </h1>

        <div
          style={{
            display: 'flex',
            borderTop: '2px solid #e5e5e5',
            paddingTop: '28px',
          }}
        >
          filippodanesi.com
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Instrument Serif', data: serif, weight: 400, style: 'normal' },
        { name: 'Instrument Serif', data: serifItalic, weight: 400, style: 'italic' },
        { name: 'Geist', data: geist, weight: 400, style: 'normal' },
      ],
    }
  )
}

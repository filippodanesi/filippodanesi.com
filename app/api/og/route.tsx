import { ImageResponse } from 'next/og'
import Asterisk from '../../components/Asterisk'

export const runtime = 'edge'

// ImageResponse can't read the next/font files (woff2), so it needs its own TTFs.
const loadFonts = () =>
  Promise.all([
    fetch(new URL('./fonts/InstrumentSerif-Regular.ttf', import.meta.url)).then((res) => res.arrayBuffer()),
    fetch(new URL('./fonts/InstrumentSerif-Italic.ttf', import.meta.url)).then((res) => res.arrayBuffer()),
    fetch(new URL('./fonts/Geist-Regular.ttf', import.meta.url)).then((res) => res.arrayBuffer()),
  ])

export async function GET() {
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
          <Asterisk size={56} color="#27457a" />
          <div style={{ display: 'flex', gap: '20px' }}>
            <span>SEO</span>
            <span>·</span>
            <span>AI Search</span>
            <span>·</span>
            <span>Automation</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <h1
            style={{
              display: 'flex',
              gap: '36px',
              fontFamily: 'Instrument Serif',
              fontSize: 168,
              fontWeight: 400,
              color: '#171717',
              margin: 0,
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            <span>Filippo</span>
            <span style={{ fontStyle: 'italic', color: '#27457a' }}>Danesi</span>
          </h1>
          <p
            style={{
              fontSize: 36,
              margin: 0,
            }}
          >
            SEO & AI Search Manager
          </p>
        </div>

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

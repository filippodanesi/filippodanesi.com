import { ImageResponse } from 'next/og'

export const runtime = 'edge'

// Pages pass ?title=… (see pageMetadata in site.ts). With a title the card
// shows that page's name; without one it is the plain name card.
export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get('title')
  const pageTitle = raw ? raw.trim().slice(0, 60) : ''
  const heading = pageTitle || 'Filippo Danesi'
  const subheading = pageTitle ? 'Filippo Danesi · SEO & AI Search Manager' : 'SEO & AI Search Manager'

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
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <p
            style={{
              fontSize: 24,
              color: '#a3a3a3',
              margin: 0,
              letterSpacing: '0.05em',
            }}
          >
            filippodanesi.com
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <h1
            style={{
              fontSize: 72,
              fontWeight: 500,
              color: '#171717',
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            {heading}
          </h1>
          <p
            style={{
              fontSize: 32,
              color: '#737373',
              margin: 0,
            }}
          >
            {subheading}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '32px',
            fontSize: 20,
            color: '#a3a3a3',
          }}
        >
          <span>SEO</span>
          <span>·</span>
          <span>AI Search</span>
          <span>·</span>
          <span>Automation</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}

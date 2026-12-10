import { buildEntityMap } from '../entitymap-data'

// Static at build time: `generated` is the build timestamp, which is what the
// spec asks for ("update on every rebuild").
export const dynamic = 'force-static'

export function GET() {
  const body = JSON.stringify(buildEntityMap(new Date().toISOString()), null, 2)

  return new Response(body, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'Access-Control-Allow-Origin': '*',
    },
  })
}

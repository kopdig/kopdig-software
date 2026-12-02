import type { NextConfig } from 'next'

// Origin of the hub's backend, used by the health probe. Unset means no rewrite, so /api/health stays a 404.
function backendOrigin(): string | undefined {
  const raw = process.env.BACKEND_ORIGIN?.trim()
  if (!raw) return undefined
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    throw new Error(`BACKEND_ORIGIN is not an absolute URL: ${raw}`)
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`BACKEND_ORIGIN must use http or https: ${raw}`)
  }
  return url.origin
}

const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-Frame-Options', value: 'DENY' },
        ],
      },
    ]
  },
  async rewrites() {
    const origin = backendOrigin()
    if (!origin) return []
    return [{ source: '/api/health', destination: `${origin}/health` }]
  },
}

export default config

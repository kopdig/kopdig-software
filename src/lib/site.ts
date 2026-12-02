// The public origin and the site facts that metadata, robots, sitemap and JSON-LD all read.
// Origin order: NEXT_PUBLIC_SITE_URL, then VERCEL_PROJECT_PRODUCTION_URL (a bare host that Vercel
// always sets, previews included), then localhost for local runs.
const LOCAL_ORIGIN = 'http://localhost:3000'

function originFromEnv(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (explicit) {
    // Fail the build on a malformed value rather than publish a wrong canonical.
    try {
      return new URL(explicit).origin
    } catch {
      throw new Error(`NEXT_PUBLIC_SITE_URL is not an absolute URL: ${explicit}`)
    }
  }
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (host) return `https://${host}`
  return LOCAL_ORIGIN
}

export const SITE_ORIGIN = originFromEnv()
export const SITE_NAME = 'KOPDIG'
export const SITE_TITLE = 'KOPDIG: Portal Perangkat'
export const SITE_DESCRIPTION =
  'Portal KOPDIG: satu URL untuk membuka aplikasi Web, Desktop, dan Mobile serta memeriksa status backend.'

// Preview and development deployments are public URLs, so they stay out of search.
export const IS_INDEXABLE = process.env.VERCEL_ENV !== 'preview' && process.env.VERCEL_ENV !== 'development'

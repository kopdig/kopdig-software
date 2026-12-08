import { CONFIG } from '../config'

// The public origin and the site facts that metadata, robots, sitemap and JSON-LD all read.
// Origin order: NEXT_PUBLIC_SITE_URL, then VERCEL_PROJECT_PRODUCTION_URL (a bare host that Vercel
// always sets, previews included), then localhost for local runs.
const LOCAL_ORIGIN = 'http://localhost:3000'

function originFromEnv(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (explicit) {
    // Fail the build on a malformed value rather than publish a wrong canonical.
    let url: URL
    try {
      url = new URL(explicit)
    } catch {
      throw new Error(`NEXT_PUBLIC_SITE_URL is not an absolute URL: ${explicit}`)
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error(`NEXT_PUBLIC_SITE_URL must use http or https: ${explicit}`)
    }
    return url.origin
  }
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (host) return `https://${host}`
  if (process.env.NODE_ENV === 'production') {
    // Fail fast: a localhost canonical in production would silently keep the hub out of search.
    throw new Error(
      'site: production build needs NEXT_PUBLIC_SITE_URL or VERCEL_PROJECT_PRODUCTION_URL',
    )
  }
  return LOCAL_ORIGIN
}

export const SITE_ORIGIN = originFromEnv()
export const SITE_NAME = 'KOPDIG'
export const SITE_TITLE = 'KOPDIG: Portal Aplikasi Web, Desktop, dan Mobile'
export const SITE_DESCRIPTION =
  'Satu halaman untuk membuka aplikasi KOPDIG Web, Desktop, dan Mobile sesuai peran Anda, lalu memeriksa status backend.'

// The hub is not listed until every app link points at a real app, so search never shows empty or placeholder apps.
// ponytail: placeholder = staging host or a link back at this hub origin; replace config URLs in Fase 0 to lift this.
function isAppUrlReady(raw: string): boolean {
  if (!raw.trim()) return false
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return false
  }
  if (url.hostname.includes('staging')) return false
  if (url.origin === SITE_ORIGIN) return false
  return true
}

const CLIENTS_READY = [CONFIG.WEB_URL, CONFIG.DESKTOP_URL, CONFIG.MOBILE_URL].every(isAppUrlReady)

// Only a real origin with all app links is indexable. Preview and development deployments are public URLs and stay out of search.
export const IS_INDEXABLE =
  CLIENTS_READY &&
  SITE_ORIGIN !== LOCAL_ORIGIN &&
  process.env.VERCEL_ENV !== 'preview' &&
  process.env.VERCEL_ENV !== 'development'

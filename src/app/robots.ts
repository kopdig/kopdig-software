import type { MetadataRoute } from 'next'
import { IS_INDEXABLE, SITE_ORIGIN } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  }
}

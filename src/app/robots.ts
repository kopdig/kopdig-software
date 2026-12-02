import type { MetadataRoute } from 'next'
import { IS_INDEXABLE, SITE_ORIGIN } from '@/lib/site'

// Outside the index, crawling stays open: a robots disallow would hide the noindex meta tag from crawlers.
export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE) return { rules: { userAgent: '*', allow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  }
}

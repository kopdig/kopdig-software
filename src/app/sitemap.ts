import type { MetadataRoute } from 'next'
import { IS_INDEXABLE, SITE_ORIGIN } from '@/lib/site'

// The hub is one page. The not-found route is not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_INDEXABLE) return []
  return [{ url: SITE_ORIGIN, lastModified: new Date() }]
}

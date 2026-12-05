import type { MetadataRoute } from 'next'
import { SITE_URL } from '../lib/api'

export default function robots(): MetadataRoute.Robots {
  return {
    // Everything is open except the site's own endpoints (/api/revalidate),
    // which are not pages.
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

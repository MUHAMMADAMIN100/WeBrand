import type { Metadata } from 'next'
import HomeContent from '../components/HomeContent'
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from '../lib/seo'

// Rendered once and served from the cache; refreshed when the admin saves
// something and re-checked every five minutes (see lib/api.ts, REVALIDATE).
export const revalidate = 300

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/',
})

export default function Page() {
  return <HomeContent />
}

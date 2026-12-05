import type { Metadata } from 'next'
import HomeContent from '../../components/HomeContent'
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from '../../lib/seo'

// /smmprojects is a client-side filter of the same home content, so its
// canonical points at the home page (matching the Vite app's <Seo path="/">).
// Cached like the home page it mirrors (see app/page.tsx).
export const revalidate = 300

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/',
})

export default function Page() {
  return <HomeContent />
}

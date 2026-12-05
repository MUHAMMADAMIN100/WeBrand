import type { Metadata } from 'next'
import ServicePage from '../../components/service/ServicePage'
import SmmProjects from '../../components/SmmProjects'
import SmmReels from '../../components/SmmReels'
import SmmPartners from '../../components/SmmPartners'
import { SERVICE_PAGES } from '../../data/servicePages'
import { getPartners, getReels, getSmmProjects } from '../../lib/api'
import { pageMetadata } from '../../lib/seo'

// Rendered once and served from the cache; refreshed when the admin saves
// something and re-checked every five minutes (see lib/api.ts, REVALIDATE).
export const revalidate = 300

// The SMM service page and the SMM portfolio in one: the service up top, then
// the proof the header nav («Работы по SMM») has always led here for — top
// cases and the rest, the reels — then what the service includes, the
// partners, and the rest of a service page.
const page = SERVICE_PAGES.smm

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
})

export default async function Page() {
  const [projects, reels, partners] = await Promise.all([getSmmProjects(), getReels(), getPartners()])

  return (
    <ServicePage
      page={page}
      proof={
        <>
          {/* Top cases + the rest (each card opens the live account). */}
          <SmmProjects projects={projects.data} error={projects.error} />
          {/* Reels — hides itself when there are none. */}
          <SmmReels reels={reels.data} />
        </>
      }
      // Partner cards — hide themselves when there are none.
      extra={<SmmPartners partners={partners.data} />}
    />
  )
}

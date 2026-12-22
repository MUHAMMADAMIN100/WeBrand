import type { Metadata } from 'next'
import ServicePage from '../../components/service/ServicePage'
import { SERVICE_PAGES } from '../../data/servicePages'
import { getProjects } from '../../lib/api'
import { pageMetadata } from '../../lib/seo'

// Rendered once and served from the cache; refreshed when the admin saves
// something and re-checked every five minutes (see lib/api.ts, REVALIDATE).
export const revalidate = 300

const page = SERVICE_PAGES.context

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
})

export default async function Page() {
  const { data: projects } = await getProjects()
  return <ServicePage page={page} projects={projects} />
}

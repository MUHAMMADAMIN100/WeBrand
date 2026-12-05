import type { Metadata } from 'next'
import ServicePage from '../../components/service/ServicePage'
import { SERVICE_PAGES } from '../../data/servicePages'
import { pageMetadata } from '../../lib/seo'

// No cases of its own (payments are part of the sites we build), so nothing to
// fetch: a fully static page.
const page = SERVICE_PAGES.payments

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
})

export default function Page() {
  return <ServicePage page={page} />
}

import SiteShell from './SiteShell'
import Hero from './Hero'
import ServicesTicker from './ServicesTicker'
import AgencyIntro from './AgencyIntro'
import JsonLd from './JsonLd'
import { About, CTA, Faq, Partners, Portfolio, Process, Services } from './HomeSections'
import { getProjects } from '../lib/api'
import { faqJsonLd, organizationJsonLd, websiteJsonLd } from '../lib/jsonLd'
import { faq } from '../data/content'

// Shared by /, /devprojects, /designprojects and /smmprojects — they render
// identical content; only the active portfolio filter (derived client-side from
// the pathname) differs. Projects are fetched server-side for SEO.
export default async function HomeContent() {
  const { data: projects, error } = await getProjects()

  return (
    <SiteShell>
      {/* Who the agency is (name, address, services) and what the site is
          called in search results — once, on the home page. The FAQ data is
          built from the same `faq` array the section renders. */}
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), faqJsonLd(faq)]} />
      <main>
        <Hero />
        <ServicesTicker />
        <About />
        <Services />
        <Process />
        <Portfolio initialProjects={projects} initialError={error} />
        <Partners />
        <AgencyIntro />
        <Faq />
        <CTA />
      </main>
    </SiteShell>
  )
}

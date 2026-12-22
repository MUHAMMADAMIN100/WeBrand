import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import Breadcrumbs from '../../components/Breadcrumbs'
import ContactChannels from '../../components/ContactChannels'
import CTA from '../../components/CTA'
import JsonLd from '../../components/JsonLd'
import SiteShell from '../../components/SiteShell'
import { SERVICE_H1 } from '../../components/service/headings'
import { contacts } from '../../data/content'
import { CONTACTS_PATH } from '../../data/serviceLinks'
import { agencyPageJsonLd, breadcrumbJsonLd, organizationJsonLd } from '../../lib/jsonLd'
import { pageMetadata } from '../../lib/seo'

// The one page that states where the agency is, when it is open and how to
// reach it. The same address, hours and phone as on the Google Business Profile
// card and in the structured data: search engines and assistants trust facts
// that agree with each other.

export const metadata: Metadata = pageMetadata({
  title: 'Контакты WebRand в Душанбе — адрес, телефон, часы работы',
  description:
    'Офис WebRand: Душанбе, ул. Шириншох Шотемура, 21. Пн–Сб с 9:00 до 18:00. Телефон +992 988 64 55 43, WhatsApp, Telegram, Instagram, info@webrand.tj.',
  path: CONTACTS_PATH,
})

const CRUMBS = [
  { name: 'Главная', path: '/' },
  { name: 'Контакты', path: CONTACTS_PATH },
]

// Searches by address, not links to a place: the agency's own card on the maps
// is still being confirmed. Swap them for the card's links once it is live.
const query = encodeURIComponent('Душанбе, улица Шириншох Шотемура, 21')
const MAPS = [
  { label: 'Открыть в Google Картах', href: `https://www.google.com/maps/search/?api=1&query=${query}` },
  { label: 'Открыть в Яндекс Картах', href: `https://yandex.ru/maps/?text=${query}` },
]

export default function Page() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          organizationJsonLd(),
          agencyPageJsonLd('ContactPage', 'Контакты WebRand', CONTACTS_PATH),
          breadcrumbJsonLd(CRUMBS),
        ]}
      />
      <main>
        <section className="relative isolate overflow-x-clip pb-14 pt-28 md:pb-20 md:pt-36">
          <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
            <Breadcrumbs crumbs={CRUMBS} />
            <h1 className={`${SERVICE_H1} mt-6 text-ink-950`}>Контакты</h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink-600 lg:text-lg">
              Позвоните, напишите в мессенджер или приходите в офис в Душанбе. В рабочее время отвечаем в
              течение пары часов, первая консультация бесплатная.
            </p>

            <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <h2 className="sr-only">Телефон, мессенджеры и почта</h2>
                <ContactChannels />
              </div>

              <div className="self-start rounded-[2rem] bg-ink-950 p-7 text-paper sm:p-9 lg:col-span-5">
                <h2 className="font-display text-2xl font-black tracking-tight lg:text-3xl">Офис в Душанбе</h2>
                <dl className="mt-7 space-y-6">
                  <div>
                    <dt className="text-sm text-paper/65">Адрес</dt>
                    <dd className="mt-1 text-lg font-semibold leading-snug">{contacts.address}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-paper/65">Часы работы</dt>
                    <dd className="mt-1 text-lg font-semibold leading-snug">{contacts.hours}</dd>
                    <dd className="mt-1 text-base text-paper/65">Воскресенье — выходной</dd>
                  </div>
                </dl>
                <ul className="mt-8 flex flex-col items-start gap-3 border-t border-white/15 pt-7">
                  {MAPS.map((m) => (
                    <li key={m.label}>
                      <a
                        href={m.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-11 items-center gap-2 rounded text-base font-semibold text-paper transition-colors duration-300 hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-4 focus-visible:ring-offset-ink-950"
                      >
                        {m.label}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:rotate-45" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <CTA />
      </main>
    </SiteShell>
  )
}

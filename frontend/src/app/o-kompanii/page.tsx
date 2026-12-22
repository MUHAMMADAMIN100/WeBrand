import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Breadcrumbs from '../../components/Breadcrumbs'
import CTA from '../../components/CTA'
import JsonLd from '../../components/JsonLd'
import Partners from '../../components/Partners'
import ProjectIndex from '../../components/ProjectIndex'
import SiteShell from '../../components/SiteShell'
import RevealText from '../../components/motion/RevealText'
import ProcessSteps from '../../components/service/ProcessSteps'
import ServiceList from '../../components/service/ServiceList'
import { SECTION_H2, SERVICE_H1 } from '../../components/service/headings'
import IntentLink from '../../components/ui/IntentLink'
import { contacts } from '../../data/content'
import { ABOUT_PATH, CONTACTS_PATH } from '../../data/serviceLinks'
import { getProjects } from '../../lib/api'
import { agencyPageJsonLd, breadcrumbJsonLd, organizationJsonLd } from '../../lib/jsonLd'
import { pageMetadata } from '../../lib/seo'

// Who the agency is, as plain facts in one place: what an assistant asked «что
// такое WebRand» or a client checking a contractor needs. Only what the site
// states elsewhere — no founding year, no team size, no awards until the owner
// gives them. The page is not aimed at «маркетинговое агентство в Душанбе»:
// that search belongs to the home page.

// The list of projects comes from the API: cached, refreshed when the admin saves
// something and re-checked every five minutes (see lib/api.ts, REVALIDATE).
export const revalidate = 300

export const metadata: Metadata = pageMetadata({
  title: 'О компании WebRand — кто мы и как работаем | Душанбе',
  description:
    'WebRand — агентство полного цикла из Душанбе: сайты, приложения, реклама, SMM и брендинг. 30+ компаний среди клиентов. Чем занимаемся, как работаем, где находимся.',
  path: ABOUT_PATH,
})

const CRUMBS = [
  { name: 'Главная', path: '/' },
  { name: 'О компании', path: ABOUT_PATH },
]

const FACTS: { label: string; value: ReactNode }[] = [
  { label: 'Кто мы', value: 'Маркетинговое и рекламное агентство полного цикла' },
  { label: 'Клиенты', value: '30+ компаний: медицина, образование, e-commerce, рестораны, мебель, строительство и услуги' },
  { label: 'Офис', value: contacts.address },
  { label: 'Часы работы', value: contacts.hours },
  {
    label: 'Телефон',
    value: (
      <a
        href={`tel:${contacts.phoneRaw}`}
        className="rounded underline decoration-ink-300 underline-offset-4 transition-colors hover:decoration-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
      >
        {contacts.phone}
      </a>
    ),
  },
  { label: 'Юридическое лицо', value: contacts.legal.ru },
]

const PRINCIPLES = [
  { title: 'Одна команда', text: 'Разработчики, дизайнеры и маркетологи работают вместе. Вам не нужно сводить нескольких подрядчиков.' },
  { title: 'Сначала брифинг', text: 'Изучаем бизнес, аудиторию и конкурентов, а потом предлагаем решение. Первая консультация бесплатно.' },
  { title: 'Согласованные этапы', text: 'Вы видите и утверждаете результат по ходу работы, а не в самом конце.' },
  { title: 'После запуска', text: 'Не исчезаем: сопровождаем проект, считаем заявки и помогаем расти.' },
]

export default async function Page() {
  const { data: projects } = await getProjects()

  return (
    <SiteShell>
      <JsonLd
        data={[
          organizationJsonLd(),
          agencyPageJsonLd('AboutPage', 'О компании WebRand', ABOUT_PATH),
          breadcrumbJsonLd(CRUMBS),
        ]}
      />
      <main>
        <section className="relative isolate overflow-x-clip pb-14 pt-28 md:pb-20 md:pt-36">
          <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
            <Breadcrumbs crumbs={CRUMBS} />
            <h1 className={`${SERVICE_H1} mt-6 max-w-5xl text-balance text-ink-950`}>О компании WebRand</h1>
            <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-ink-700 lg:text-xl">
              WebRand — маркетинговое и рекламное агентство полного цикла из Душанбе. Мы разрабатываем сайты и
              мобильные приложения, создаём бренды, ведём соцсети, снимаем видео и запускаем рекламу для
              компаний Таджикистана.
            </p>

            <dl className="mt-12 border-t border-ink-200 md:mt-16">
              {FACTS.map((f) => (
                <div key={f.label} className="grid gap-1 border-b border-ink-200 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8 lg:py-6">
                  <dt className="text-base text-ink-600">{f.label}</dt>
                  <dd className="text-pretty text-lg font-semibold leading-snug text-ink-950">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-base leading-relaxed text-ink-600">
              Все способы связаться и адрес на карте — на странице{' '}
              <IntentLink
                href={CONTACTS_PATH}
                className="rounded font-semibold text-brand-600 underline decoration-brand-300 underline-offset-2 transition-colors hover:text-brand-700 hover:decoration-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
              >
                «Контакты»
              </IntentLink>
              .
            </p>
          </div>
        </section>

        <section className="relative border-y border-ink-200 bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
            <RevealText as="h2" className={`${SECTION_H2} max-w-4xl text-ink-950`}>
              На чём держится работа
            </RevealText>
            <dl className="mt-10 grid gap-x-10 border-t border-ink-200 md:mt-14 lg:grid-cols-2">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="border-b border-ink-200 py-6 lg:py-7">
                  <dt className="font-display text-xl font-bold tracking-tight text-ink-950">{p.title}</dt>
                  <dd className="mt-2 max-w-xl text-base leading-relaxed text-ink-600">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="relative py-16 md:py-24">
          <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
            <RevealText as="h2" className={`${SECTION_H2} text-ink-950`}>
              Чем мы занимаемся
            </RevealText>
            <ServiceList className="mt-10 md:mt-14" />
          </div>
        </section>

        <ProcessSteps />

        {projects.length > 0 && (
          <section className="relative py-16 md:py-24">
            <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
              <RevealText as="h2" className={`${SECTION_H2} text-ink-950`}>
                Все проекты
              </RevealText>
              <ProjectIndex projects={projects} />
            </div>
          </section>
        )}

        <Partners />
        <CTA />
      </main>
    </SiteShell>
  )
}

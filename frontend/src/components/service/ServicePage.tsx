import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react'
import SiteShell from '../SiteShell'
import ArticleCard from '../ArticleCard'
import Breadcrumbs from '../Breadcrumbs'
import CTA from '../CTA'
import Faq from '../Faq'
import JsonLd from '../JsonLd'
import RevealText from '../motion/RevealText'
import Button from '../ui/Button'
import IntentLink from '../ui/IntentLink'
import ProcessSteps from './ProcessSteps'
import RichText from './RichText'
import ServiceCaseCard from './ServiceCaseCard'
import { SECTION_H2, SERVICE_H1 } from './headings'
import { contacts, type PortfolioItem } from '../../data/content'
import { serviceLink, type ServiceKey } from '../../data/serviceLinks'
import type { CaseBlock, ServicePageData } from '../../data/servicePages'
import { getAllNews, type NewsListItem } from '../../lib/api'
import { articlesForService } from '../../lib/articleTopics'
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, type Crumb } from '../../lib/jsonLd'

// One service page: what the service is, what it includes, proof, how we work,
// questions, the other services, and the way to get in touch.
//
// Everything here is server-rendered and visible in the HTML from the first
// byte — the text is what the page is for, to visitors and to search engines.
// The only client parts are the ones that answer a click (FAQ, the CTA, the
// links that prefetch on intent) and the heading reveals, which are CSS.

type Props = {
  page: ServicePageData
  /** Published projects (getProjects): the page picks its own cases from them. */
  projects?: PortfolioItem[]
  /** Replaces the cases block and comes straight after the header: the SMM
   *  page's own showcase (top cases, reels). */
  proof?: ReactNode
  /** After the «why us» block: the SMM page's partners. */
  extra?: ReactNode
}

export default async function ServicePage({ page, projects = [], proof, extra }: Props) {
  const cases = proof ? null : pickCases(page, projects)
  // One cached request for the whole list, shared with the sitemap and the articles.
  const { data: news } = await getAllNews()
  const articles = articlesForService(page.key, news)
  const crumbs: Crumb[] = [
    { name: 'Главная', path: '/' },
    { name: page.name, path: page.path },
  ]

  return (
    <SiteShell>
      <JsonLd
        data={[
          serviceJsonLd({
            name: page.name,
            serviceType: page.serviceType,
            description: page.metaDescription,
            path: page.path,
            offers: page.formats.map((f) => ({ name: f.title, description: f.text })),
          }),
          breadcrumbJsonLd(crumbs),
          faqJsonLd(page.faq),
        ]}
      />
      <main>
        <Header page={page} crumbs={crumbs} hasWork={Boolean(proof || cases)} />
        {proof && (
          <div id="cases" className="anchor-target">
            {proof}
          </div>
        )}
        <Formats page={page} />
        {cases && <Cases block={cases.block} items={cases.items} />}
        <About page={page} />
        {extra}
        <ProcessSteps />
        <Faq items={page.faq} title={page.faqTitle} directions={[page.direction]} />
        {articles.length > 0 && <Articles items={articles} />}
        <OtherServices keys={page.related} />
        <CTA />
      </main>
    </SiteShell>
  )
}

/** This page's own cases; until it has any, the nearest category's, under a
 *  heading that says what they are. Null when there is nothing to show. */
function pickCases(page: ServicePageData, projects: PortfolioItem[]) {
  if (!page.cases) return null
  for (const block of [page.cases.own, page.cases.fallback]) {
    if (!block) continue
    const items = projects.filter((p) => p.category === block.category).slice(0, block.limit)
    if (items.length) return { block, items }
  }
  return null
}

const container = 'mx-auto max-w-[88rem] px-5 lg:px-10'

function Header({ page, crumbs, hasWork }: { page: ServicePageData; crumbs: Crumb[]; hasWork: boolean }) {
  return (
    <section className="relative isolate overflow-x-clip pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className={container}>
        <Breadcrumbs crumbs={crumbs} />

        {/* The page's LCP element: plain markup, nothing here waits for JS.
            Sized so the longest single word of any service name
            («Таргетированная», no place to break) fits a 320px screen
            (see headings.ts). */}
        <h1 className={`${SERVICE_H1} mt-6 max-w-5xl text-balance text-ink-950`}>
          {page.h1}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink-600 lg:text-lg">{page.lead}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={`/brief?direction=${page.direction}`}
            className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-ink-950 px-8 text-base font-semibold text-white transition-colors duration-300 ease-expo hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Обсудить проект
            <ArrowRight className="h-5 w-5 transition-transform duration-300 ease-expo group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          {hasWork ? (
            <Button href="#cases" variant="outline" size="lg">
              Смотреть работы
            </Button>
          ) : (
            <Button href={`tel:${contacts.phoneRaw}`} variant="outline" size="lg">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {contacts.phone}
            </Button>
          )}
        </div>

        <dl className="mt-12 grid border-t border-ink-200 sm:grid-cols-3 md:mt-16">
          {page.facts.map((f) => (
            <div key={f.label} className="border-b border-ink-200 py-4 sm:border-b-0 sm:py-6 sm:pr-8">
              <dt className="text-sm text-ink-600">{f.label}</dt>
              <dd className="mt-1 font-display text-lg font-bold tracking-tight text-ink-950 lg:text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <RevealText as="h2" className={`${SECTION_H2} max-w-3xl text-ink-950`}>
        {title}
      </RevealText>
      {lead && <p className="max-w-sm text-base leading-relaxed text-ink-600 lg:pb-2 lg:text-right">{lead}</p>}
    </div>
  )
}

function Formats({ page }: { page: ServicePageData }) {
  return (
    <section className="relative py-16 md:py-24">
      <div className={container}>
        <SectionHead title={page.formatsTitle} lead={page.formatsLead} />
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {page.formats.map((f) => (
            <article key={f.title} className="flex flex-col rounded-[2rem] border border-ink-200 bg-white p-6 sm:p-8 lg:p-10">
              <h3 className="font-display text-2xl font-black tracking-tight text-ink-950 lg:text-3xl">{f.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink-600">{f.text}</p>
              {/* One column while the cards stand two abreast but are still narrow (md):
                  «UX-исследование», «Перераспределение» do not fit half of one. */}
              <ul className="mb-8 mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {f.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-snug text-ink-800">
                    <Check className="mt-px h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              {f.link && (
                <IntentLink
                  href={serviceLink(f.link.to).path}
                  className="mb-6 self-start rounded text-base font-semibold text-ink-950 underline decoration-ink-300 underline-offset-4 transition-colors duration-300 hover:decoration-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
                >
                  {f.link.text}
                </IntentLink>
              )}
              {(f.timeline || f.bestFor) && (
                <dl className="mt-auto grid gap-4 border-t border-ink-200 pt-5 sm:grid-cols-[minmax(7rem,auto)_1fr] sm:gap-8">
                  {f.timeline && (
                    <div>
                      <dt className="text-sm text-ink-600">Срок</dt>
                      <dd className="mt-1 font-display text-base font-bold tracking-tight text-ink-950">{f.timeline}</dd>
                    </div>
                  )}
                  {f.bestFor && (
                    <div>
                      <dt className="text-sm text-ink-600">Кому подходит</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-800">{f.bestFor}</dd>
                    </div>
                  )}
                </dl>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cases({ block, items }: { block: CaseBlock; items: PortfolioItem[] }) {
  return (
    <section id="cases" className="anchor-target relative py-16 md:py-24">
      <div className={container}>
        <SectionHead title={block.title} lead={block.lead} />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-8">
          {items.map((item) => (
            <ServiceCaseCard key={item.id} item={item} />
          ))}
        </div>
        {block.all && (
          <Link
            href={block.all.href}
            className="group mt-12 inline-flex items-center gap-2 rounded text-base font-semibold text-ink-950 underline decoration-ink-300 underline-offset-4 transition-colors duration-300 hover:decoration-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            {block.all.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  )
}

function About({ page }: { page: ServicePageData }) {
  return (
    <section className="relative border-y border-ink-200 bg-white py-16 md:py-24 lg:py-32">
      {/* The heading runs the full width above the text: «Таджикистане» or
          «фирменного» at the site's section size is wider than a 5/12 column. */}
      <div className={container}>
        <RevealText as="h2" className={`${SECTION_H2} max-w-5xl text-ink-950`}>
          {page.about.title}
        </RevealText>

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-ink-700 lg:col-span-6 lg:text-lg">
            {page.about.paragraphs.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="font-display text-2xl font-black tracking-tight text-ink-950 lg:text-3xl">
              {page.benefitsTitle}
            </h3>
            <dl className="mt-6 border-t border-ink-200">
              {page.benefits.map((b) => (
                <div
                  key={b.title}
                  className="grid gap-1 border-b border-ink-200 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 lg:grid-cols-1 lg:gap-1 lg:py-6 xl:grid-cols-[11rem_1fr] xl:gap-6"
                >
                  <dt className="font-display text-lg font-bold tracking-tight text-ink-950">{b.title}</dt>
                  <dd className="text-base leading-relaxed text-ink-600">{b.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/** What the blog has on this subject. Hidden while it has nothing. */
function Articles({ items }: { items: NewsListItem[] }) {
  return (
    <section className="relative pb-16 md:pb-24">
      <div className={container}>
        <RevealText as="h2" className={`${SECTION_H2} text-ink-950`}>
          Статьи по теме
        </RevealText>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-x-8">
          {items.map((item) => (
            <ArticleCard key={item.slug} item={item} titleLevel="h3" showDate={false} />
          ))}
        </div>
      </div>
    </section>
  )
}

function OtherServices({ keys }: { keys: ServiceKey[] }) {
  return (
    <section className="relative pb-16 md:pb-24">
      <div className={container}>
        <RevealText as="h2" className={`${SECTION_H2} text-ink-950`}>
          Другие услуги
        </RevealText>
        {/* Four in a row only from xl: at 1024 a quarter is too narrow for «Таргетированная». */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 xl:grid-cols-4">
          {keys.map(serviceLink).map((s) => (
            <li key={s.key}>
              <IntentLink
                href={s.path}
                className="group flex h-full flex-col justify-between gap-8 rounded-[1.75rem] border border-ink-200 bg-white p-6 transition-colors duration-300 ease-expo hover:border-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-paper lg:p-7"
              >
                <span>
                  <span className="block font-display text-xl font-bold tracking-tight text-ink-950">{s.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-600">{s.short}</span>
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink-950 text-white transition-colors duration-300 ease-expo group-hover:bg-brand-600">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 ease-expo group-hover:rotate-45" aria-hidden="true" />
                </span>
              </IntentLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

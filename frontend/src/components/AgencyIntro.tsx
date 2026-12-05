import { ArrowUpRight } from 'lucide-react'
import { SERVICE_LINKS } from '../data/serviceLinks'
import RevealText from './motion/RevealText'
import { SECTION_H2 } from './service/headings'
import IntentLink from './ui/IntentLink'

/** «Маркетинговое агентство в Душанбе» — the home page in words: who we are,
 *  where, for whom, how we work, and a way into each service's own page. What
 *  someone searching for an agency in Dushanbe needs to read, and the text a
 *  search engine needs to understand that this page answers them.
 *
 *  Every claim restates the site: the niches are the portfolio's, the process
 *  is «Как мы работаем», the after-launch care is the FAQ's. Server-rendered,
 *  no state — the HTML is the section. */
export default function AgencyIntro() {
  return (
    <section id="agency" className="anchor-target relative py-16 md:py-24 lg:py-32">
      {/* The heading runs the full width above the columns: «Маркетинговое» at
          the site's section size is wider than a 5/12 column. */}
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <RevealText as="h2" className={`${SECTION_H2} max-w-5xl text-ink-950`}>
          Маркетинговое агентство в Душанбе
        </RevealText>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-ink-700 lg:col-span-6 lg:text-lg">
            <p>
              WebRand — маркетинговое агентство полного цикла из Душанбе. Мы берём на себя всё, что
              нужно бизнесу, чтобы его находили и выбирали: сайт, фирменный стиль, ведение соцсетей и
              рекламу. Разработчики, дизайнеры и маркетологи работают в одной команде — вам не нужно
              искать подрядчиков по отдельности и сводить их работу.
            </p>
            <p>
              С нами работают компании из Таджикистана самых разных сфер: медицина, образование,
              e-commerce, рестораны, мебель, строительство и услуги. Начинаем с брифинга — изучаем
              бизнес, аудиторию и конкурентов, — затем предлагаем стратегию и делаем всё на
              согласованных этапах. После запуска не исчезаем: сопровождаем проект, считаем заявки и
              помогаем расти.
            </p>
          </div>

          <ul className="self-start border-t border-ink-200 lg:col-span-5 lg:col-start-8">
            {SERVICE_LINKS.map((s) => (
              <li key={s.key} className="border-b border-ink-200">
                <IntentLink
                  href={s.path}
                  className="group flex items-center gap-4 rounded-xl px-2 py-4 transition-colors duration-300 ease-expo hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 lg:gap-6 lg:px-4 lg:py-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold tracking-tight text-ink-950 lg:text-2xl">
                      {s.name}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-ink-600 lg:text-base">{s.short}</span>
                  </span>
                  <ArrowUpRight
                    className="h-6 w-6 shrink-0 text-ink-950 opacity-50 transition-[transform,opacity] duration-300 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </IntentLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

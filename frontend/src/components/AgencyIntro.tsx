import { ABOUT_PATH, CONTACTS_PATH } from '../data/serviceLinks'
import RevealText from './motion/RevealText'
import { SECTION_H2 } from './service/headings'
import ServiceList from './service/ServiceList'
import IntentLink from './ui/IntentLink'

const inlineLink =
  'rounded font-semibold text-brand-600 underline decoration-brand-300 underline-offset-2 transition-colors hover:text-brand-700 hover:decoration-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600'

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

        {/* Two columns of text over a full-width list: ten services in one
            column would run three times the height of the words beside them. */}
        <div className="mt-10 grid gap-x-10 gap-y-5 text-base leading-relaxed text-ink-700 md:mt-14 lg:grid-cols-2 lg:text-lg">
          <p>
            WebRand — маркетинговое и рекламное агентство полного цикла из Душанбе. Мы берём на себя
            всё, что нужно бизнесу, чтобы его находили и выбирали: сайт, фирменный стиль, ведение
            соцсетей и рекламу. Разработчики, дизайнеры и маркетологи работают в одной команде — вам не
            нужно искать подрядчиков по отдельности и сводить их работу. Подробнее — на странице{' '}
            <IntentLink href={ABOUT_PATH} className={inlineLink}>
              о компании
            </IntentLink>
            .
          </p>
          <p>
            С нами работают компании из Таджикистана самых разных сфер: медицина, образование,
            e-commerce, рестораны, мебель, строительство и услуги. Начинаем с брифинга — изучаем бизнес,
            аудиторию и конкурентов, — затем предлагаем стратегию и делаем всё на согласованных этапах.
            После запуска не исчезаем: сопровождаем проект, считаем заявки и помогаем расти. Обсудить
            задачу можно и лично —{' '}
            <IntentLink href={CONTACTS_PATH} className={inlineLink}>
              адрес и часы работы офиса
            </IntentLink>
            .
          </p>
        </div>

        <ServiceList className="mt-10 md:mt-14" />
      </div>
    </section>
  )
}

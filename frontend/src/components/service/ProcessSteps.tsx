import RevealText from '../motion/RevealText'
import { SECTION_H2 } from './headings'
import { processSteps } from '../../data/content'
import { cn } from '../../lib/utils'

/** The home page's «Как мы работаем», without its scroll-driven scene: on a service page
 *  or «О компании» it is one section among many, not the page's centrepiece. */
export default function ProcessSteps() {
  return (
    <section className="relative isolate bg-ink-950 py-16 text-paper md:py-24">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <RevealText as="h2" className={SECTION_H2}>
            Как мы работаем
          </RevealText>
          <p className="max-w-sm text-base leading-relaxed text-paper/65 lg:pb-2 lg:text-right">
            Прозрачный процесс — от первой встречи до запуска и масштабирования.
          </p>
        </div>
        {/* Four in a row only from xl: at 1024 a quarter is too narrow for «Реализация». */}
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 xl:grid-cols-4">
          {processSteps.map((step, i) => {
            const last = i === processSteps.length - 1
            return (
              <li
                key={step.num}
                className={cn(
                  'flex min-h-[14rem] flex-col justify-between overflow-hidden rounded-[2rem] p-7',
                  last ? 'bg-lime text-ink-950' : 'border border-white/10 bg-white/[0.04]',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'hollow font-display text-[clamp(3.5rem,7vw,5.5rem)] font-black leading-none tracking-[-0.05em]',
                    last ? 'text-ink-950/50' : 'text-paper/35',
                  )}
                >
                  {step.num}
                </span>
                <div className="mt-8">
                  <h3 className="font-display text-2xl font-black tracking-tight">
                    <span className="sr-only">Шаг {i + 1}. </span>
                    {step.title}
                  </h3>
                  <p className={cn('mt-3 text-base leading-relaxed', last ? 'text-ink-950/75' : 'text-paper/65')}>
                    {step.desc}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

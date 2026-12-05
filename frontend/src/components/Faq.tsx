'use client'

import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { faq as homeFaq, type FaqItem } from '../data/content'
import { useModal } from '../context/ModalContext'
import { cn } from '../lib/utils'
import Button from './ui/Button'
import RevealText from './motion/RevealText'
import { SECTION_H2 } from './service/headings'

/** The questions block. The home page shows the general questions; a service
 *  page passes its own, with a heading that names the service. That heading is
 *  set at the service page's section size and runs the full width above the
 *  columns: «таргетированной» or «SMM-продвижении» is wider than the 5/12 column
 *  the home page's short «Частые вопросы» sits in. Whichever list is shown here
 *  is also the page's FAQPage structured data — keep them one. */
export default function Faq({
  items = homeFaq,
  title,
  directions,
}: {
  items?: FaqItem[]
  title?: string
  /** Lead-form directions to pre-select when «Задать вопрос» opens the form. */
  directions?: string[]
}) {
  const { open: openModal } = useModal()
  const uid = useId()
  // One answer open at a time; the first starts open so the pattern is obvious.
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="anchor-target relative py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
        {title && (
          <RevealText as="h2" className={`${SECTION_H2} mb-10 max-w-5xl text-ink-950 md:mb-14`}>
            {title}
          </RevealText>
        )}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              {!title && (
                <RevealText as="h2" className="font-display text-display-xl font-black text-ink-950">
                  Частые вопросы
                </RevealText>
              )}
              <p className={cn('max-w-sm text-base leading-relaxed text-ink-600', !title && 'mt-6')}>
                Не нашли ответ? Напишите — расскажем про ваш случай.
              </p>
              <div className="mt-7">
                <Button variant="outline" size="lg" onClick={() => openModal(directions)}>
                  Задать вопрос
                </Button>
              </div>
            </div>
          </div>

          <ul className="border-t border-ink-200 lg:col-span-7">
            {items.map((item, i) => {
              const expanded = open === i
              const panelId = `${uid}-panel-${i}`
              const buttonId = `${uid}-button-${i}`
              return (
                <li key={item.q} className="border-b border-ink-200">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpen(expanded ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 rounded-lg py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 focus-visible:ring-offset-paper lg:py-6"
                    >
                      <span className="font-display text-lg font-bold leading-snug tracking-tight text-ink-950 lg:text-xl">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-500 ease-expo',
                          expanded
                            ? 'rotate-45 border-ink-950 bg-ink-950 text-lime'
                            : 'border-ink-200 bg-white text-ink-950 group-hover:border-ink-950',
                        )}
                      >
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                  </h3>
                  {/* Collapsed answers stay in the HTML (height 0), they are not
                      unmounted: crawlers read them, and the FAQPage structured data
                      on the home page must match text that is really on the page.
                      The height animates as a grid row going 0fr → 1fr: pure CSS,
                      no measuring, and it opens before any script has loaded state. */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!expanded}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-[450ms] ease-expo motion-reduce:transition-none',
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-2xl pb-6 pr-14 text-base leading-relaxed text-ink-600 lg:pb-7 lg:text-lg">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

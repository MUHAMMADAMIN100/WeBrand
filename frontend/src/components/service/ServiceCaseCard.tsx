import { ArrowUpRight } from 'lucide-react'
import type { PortfolioItem } from '../../data/content'
import CasePoster from '../portfolio/CasePoster'
import IntentLink from '../ui/IntentLink'

/** A case on a service page. The portfolio grid's card without its layout
 *  animation: that one is server-rendered invisible and waits for the script to
 *  fade it in, which only suits a grid the visitor re-filters. Here the card is
 *  in its final state in the HTML. The whole card opens the case page. */
export default function ServiceCaseCard({ item }: { item: PortfolioItem }) {
  const href = item.slug ? `/portfolio/${item.slug}` : null

  return (
    <article className="group/case relative flex flex-col">
      <div className="relative">
        <CasePoster item={item} className="aspect-[4/3] rounded-[1.75rem]" />
        {href && (
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white text-ink-950 shadow-lg transition-[background-color,transform] duration-500 ease-expo group-hover/case:scale-110 group-hover/case:bg-lime"
          >
            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 ease-expo group-hover/case:rotate-45" />
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col px-1">
        <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-ink-950 lg:text-2xl">{item.name}</h3>
        {item.subtitle && <p className="mt-1.5 text-base leading-snug text-ink-600">{item.subtitle}</p>}
        {item.tags?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.slice(0, 4).map((t) => (
              <li key={t} className="rounded-full border border-ink-200 px-2.5 py-1 text-xs font-medium text-ink-600">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      {href && (
        <IntentLink
          href={href}
          aria-label={`Смотреть кейс: ${item.name}`}
          data-cursor="Смотреть"
          className="absolute inset-0 z-10 rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
        />
      )}
    </article>
  )
}

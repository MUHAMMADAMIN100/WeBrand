import type { PortfolioItem } from '../data/content'
import IntentLink from './ui/IntentLink'

const GROUPS: { category: PortfolioItem['category']; title: string }[] = [
  { category: 'Разработка', title: 'Сайты и разработка' },
  { category: 'SMM', title: 'SMM' },
  { category: 'Дизайн', title: 'Дизайн' },
  { category: 'Реклама', title: 'Реклама' },
]

/** Every published case as a plain link, grouped by category. The portfolio on
 *  the home page shows twelve at a time and turns its pages with buttons, which
 *  a crawler does not press: this list is the one place all of them are linked
 *  from. The line under a name tells apart cases that share it (the same
 *  client's site and SMM, for one). */
export default function ProjectIndex({ projects }: { projects: PortfolioItem[] }) {
  return (
    <div className="mt-10 space-y-12 md:mt-14 lg:space-y-16">
      {GROUPS.map(({ category, title }) => {
        const items = projects.filter((p) => p.slug && p.category === category)
        if (!items.length) return null
        return (
          <div key={category}>
            <h3 className="font-display text-xl font-bold tracking-tight text-ink-950 lg:text-2xl">{title}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 border-t border-ink-200 md:grid-cols-3 lg:gap-x-10 xl:grid-cols-4">
              {items.map((p) => (
                <li key={p.id} className="min-w-0 border-b border-ink-200">
                  <IntentLink
                    href={`/portfolio/${p.slug}`}
                    className="group block h-full rounded-lg py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                  >
                    <span className="block break-words text-base font-semibold leading-snug text-ink-950 transition-colors duration-300 group-hover:text-brand-600">
                      {p.name}
                    </span>
                    {p.subtitle && p.subtitle !== p.name && (
                      <span className="mt-0.5 line-clamp-1 break-all text-sm text-ink-600">{p.subtitle}</span>
                    )}
                  </IntentLink>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

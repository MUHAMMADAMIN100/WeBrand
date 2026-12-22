import { ArrowUpRight } from 'lucide-react'
import { SERVICE_LINKS } from '../../data/serviceLinks'
import { cn } from '../../lib/utils'
import IntentLink from '../ui/IntentLink'

/** Every service with a line about it, each opening its own page: the agency
 *  block on the home page and «О компании». */
export default function ServiceList({ className }: { className?: string }) {
  return (
    <ul className={cn('grid border-t border-ink-200 lg:grid-cols-2 lg:gap-x-10', className)}>
      {SERVICE_LINKS.map((s) => (
        <li key={s.key} className="border-b border-ink-200">
          <IntentLink
            href={s.path}
            className="group flex h-full items-center gap-4 rounded-xl px-2 py-4 transition-colors duration-300 ease-expo hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 lg:gap-6 lg:px-4 lg:py-5"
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
  )
}

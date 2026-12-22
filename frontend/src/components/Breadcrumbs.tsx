import Link from 'next/link'
import type { Crumb } from '../lib/jsonLd'

/** The path to this page, above its h1. The same list the page gives to
 *  `breadcrumbJsonLd` — keep them one. */
export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Навигационная цепочка">
      <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink-600">
        {crumbs.map((c, i) =>
          i === crumbs.length - 1 ? (
            <li key={c.path} aria-current="page" className="text-ink-950">
              {c.name}
            </li>
          ) : (
            <li key={c.path} className="flex items-center gap-2">
              <Link
                href={c.path}
                className="rounded transition-colors duration-200 hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                {c.name}
              </Link>
              <span aria-hidden="true" className="text-ink-300">
                /
              </span>
            </li>
          ),
        )}
      </ol>
    </nav>
  )
}

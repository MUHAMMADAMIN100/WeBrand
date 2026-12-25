import { ArrowUpRight } from 'lucide-react'
import IntentLink from './ui/IntentLink'
import { formatDate, type NewsListItem } from '../lib/api'
import MediaImage from './ui/MediaImage'

/** A post in the blog feed. A plain server component: the blog is for reading
 *  and for crawlers, so it ships no animation library — the hover is CSS.
 *  Titles are set in Manrope, not the display face: real headlines run long,
 *  and a wide grotesque turns them into a wall. */
export default function ArticleCard({
  item,
  index = 99,
  titleLevel: Title = 'h2',
  showDate = true,
}: {
  item: NewsListItem
  index?: number
  /** `h3` where the cards sit under a section heading of their own. */
  titleLevel?: 'h2' | 'h3'
  /** Off on a service page: Google took the date of the first article for the
   *  date of the page and printed it in the search result. */
  showDate?: boolean
}) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-paper-2">
        {item.cover ? (
          <MediaImage
            src={item.cover}
            alt=""
            width={800}
            height={500}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
            // The first cover is what the page is judged by; the first row is on
            // screen at once. Everything below waits until it is scrolled to.
            priority={index === 0}
            loading={index < 3 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
          />
        ) : (
          <span aria-hidden="true" className="grid h-full w-full place-items-center font-display text-5xl font-black tracking-tight text-ink-950/10">
            webrand
          </span>
        )}
        <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-ink-950/10" />
      </div>

      <div className="mt-5 flex flex-1 flex-col px-1">
        {showDate && (
          <time className="mb-2 text-sm font-semibold text-ink-600" dateTime={item.published_at}>
            {formatDate(item.published_at)}
          </time>
        )}
        <Title className="line-clamp-3 text-xl font-extrabold leading-snug tracking-tight text-ink-950 lg:text-[1.375rem]">
          {/* Stretched link: the whole card is the target, the title is its name. */}
          <IntentLink
            href={`/news/${item.slug}`}
            className="rounded after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand-600 focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-paper"
          >
            {item.title}
          </IntentLink>
        </Title>
        <p className="mt-3 line-clamp-3 text-base leading-relaxed text-ink-600">{item.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-ink-950" aria-hidden="true">
          Читать статью
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:rotate-45" />
        </span>
      </div>
    </article>
  )
}

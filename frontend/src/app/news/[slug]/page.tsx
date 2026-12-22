import type { Metadata } from 'next'
import { cache } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ArticleCard from '../../../components/ArticleCard'
import JsonLd from '../../../components/JsonLd'
import SiteShell from '../../../components/SiteShell'
import IntentLink from '../../../components/ui/IntentLink'
import MediaImage from '../../../components/ui/MediaImage'
import { serviceLink } from '../../../data/serviceLinks'
import { SITE_URL, formatDate, getAllNews, getNewsArticle, type NewsArticle, type NewsListItem } from '../../../lib/api'
import { relatedArticles, serviceForArticle } from '../../../lib/articleTopics'
import { breadcrumbJsonLd, organizationRef } from '../../../lib/jsonLd'
import { pageMetadata } from '../../../lib/seo'

// Rendered once and served from the cache; refreshed when the admin saves
// something and re-checked every five minutes (see lib/api.ts, REVALIDATE).
export const revalidate = 300

// React.cache dedupes the fetch across generateMetadata + the page render.
const getArticle = cache(getNewsArticle)

type Params = { slug: string }

// Articles are not built ahead of time: each costs the API a request of its
// own, and fifty at once during a build would trip its rate limit. An article
// is rendered on its first visit and cached from then on. (An empty list is
// what tells Next the route is static.)
export function generateStaticParams(): Params[] {
  return []
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const { data: article, status } = await getArticle(slug)
  if (status === 'notfound' || !article) {
    return { title: 'Страница не найдена — WebRand', robots: { index: false } }
  }
  return pageMetadata({
    title: article.meta_title || article.title,
    description: article.meta_description || article.excerpt,
    path: `/news/${article.slug}`,
    type: 'article',
    image: article.cover || undefined,
    keywords: article.keywords?.length ? article.keywords.join(', ') : undefined,
    publishedTime: article.published_at,
    modifiedTime: article.updated_at || article.published_at,
  })
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const { data: article, status } = await getArticle(slug)

  // A missing article is a real 404 — render the standalone NotFound (also 404 SEO).
  if (status === 'notfound') notFound()

  // The whole feed is one cached request, shared with the sitemap.
  const related = article ? relatedArticles(article, (await getAllNews()).data) : []

  return (
    <SiteShell>
      {status === 'ready' && article && <ArticleJsonLd article={article} />}

      <main className="mx-auto max-w-3xl px-5 pb-20 pt-28 md:px-6 md:pb-28 md:pt-36 lg:px-8">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Все статьи
        </Link>

        {status === 'error' ? (
          <div className="mt-8 rounded-[1.75rem] border border-ink-200 bg-white px-6 py-20 text-center">
            <p className="font-display text-lg font-bold text-ink-950">Не удалось загрузить статью</p>
            <p className="mt-2 text-sm text-ink-600">Попробуйте обновить страницу позже.</p>
          </div>
        ) : article ? (
          <article className="mt-6">
            <time
              className="text-sm font-semibold text-ink-600"
              dateTime={article.published_at}
            >
              {formatDate(article.published_at)}
            </time>
            <h1 className="mt-3 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight text-ink-950 md:text-[2.75rem]">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">{article.excerpt}</p>

            {article.cover && (
              <MediaImage
                src={article.cover}
                alt={article.title}
                width={1600}
                height={900}
                sizes="(min-width: 768px) 44rem, 92vw"
                priority
                className="mt-9 aspect-[16/9] h-auto w-full rounded-[1.75rem] object-cover ring-1 ring-inset ring-ink-950/10"
              />
            )}

            <div
              className="article-body mt-10"
              // Body is editorial HTML authored in the admin / seed — rendered as-is.
              dangerouslySetInnerHTML={{ __html: article.body }}
            />

            <ArticleService article={article} />

            <div className="mt-10">
              <Link
                href="/news"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink-950 px-6 text-sm font-semibold text-white transition-colors duration-300 ease-expo hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Читать другие статьи
              </Link>
            </div>
          </article>
        ) : null}
      </main>

      {related.length > 0 && <Related items={related} />}
    </SiteShell>
  )
}

/** The way from reading about a subject to the people who do it: the service this
 *  article is about, picked by `serviceForArticle`. */
function ArticleService({ article }: { article: NewsArticle }) {
  const service = serviceLink(serviceForArticle(article))
  return (
    <aside aria-labelledby="article-service" className="mt-14 rounded-[1.75rem] bg-ink-950 p-7 text-paper sm:p-9">
      <p id="article-service" className="font-display text-2xl font-black tracking-tight">
        {service.name} в Душанбе
      </p>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/65">
        {service.short} Расскажите о задаче — первая консультация бесплатно.
      </p>
      <IntentLink
        href={service.path}
        className="group mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink-950 transition-colors duration-300 ease-expo hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
      >
        Подробнее об услуге
        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" aria-hidden="true" />
      </IntentLink>
    </aside>
  )
}

function Related({ items }: { items: NewsListItem[] }) {
  return (
    <section aria-labelledby="related" className="mx-auto max-w-[88rem] px-5 pb-20 md:pb-28 lg:px-10">
      <h2 id="related" className="border-t border-ink-200 pt-12 text-3xl font-extrabold tracking-tight text-ink-950 md:pt-16">
        Читайте также
      </h2>
      <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-x-8">
        {items.map((item) => (
          <ArticleCard key={item.slug} item={item} titleLevel="h3" />
        ))}
      </div>
    </section>
  )
}

/** Per-article JSON-LD NewsArticle schema, server-rendered into the page. */
function ArticleJsonLd({ article }: { article: NewsArticle }) {
  const url = `${SITE_URL}/news/${article.slug}`
  const description = article.meta_description || article.excerpt
  const image = article.cover || `${SITE_URL}/og-image.png`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description,
    image: [image],
    datePublished: article.published_at,
    dateModified: article.updated_at || article.published_at,
    inLanguage: 'ru-RU',
    author: organizationRef(),
    publisher: {
      ...organizationRef(),
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logos/favicon-logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }

  const crumbs = [
    { name: 'Главная', path: '/' },
    { name: 'Блог', path: '/news' },
    { name: article.title, path: `/news/${article.slug}` },
  ]
  return <JsonLd data={[jsonLd, breadcrumbJsonLd(crumbs)]} />
}

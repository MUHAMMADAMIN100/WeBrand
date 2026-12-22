import type { MetadataRoute } from 'next'
import { SITE_URL, getAllNews, getProjects } from '../lib/api'
import { ABOUT_PATH, CONTACTS_PATH, SERVICE_LINKS } from '../data/serviceLinks'

// The core pages, the service pages, every published article and case. Cached
// like the pages themselves (see lib/api.ts): refreshed when the admin saves
// something and re-checked every five minutes. Resilient — the helpers never
// fail a build, so with the API unreachable it still lists the static pages.
export const revalidate = 300

// `priority` is a hint Yandex reads (Google ignores it): the home page and the
// service pages are what a client searching for an agency should land on.
const CORE: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  ...SERVICE_LINKS.map((s) => ({ path: s.path, priority: 0.9 })),
  { path: ABOUT_PATH, priority: 0.7 },
  { path: CONTACTS_PATH, priority: 0.7 },
  { path: '/brief', priority: 0.6 },
  { path: '/vacancies', priority: 0.5 },
  { path: '/news', priority: 0.6 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // No `lastModified` on pages that have no real date: a «now» stamped on every
  // regeneration teaches search engines to ignore the site's dates altogether,
  // the articles' true ones included.
  const entries: MetadataRoute.Sitemap = CORE.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    priority,
  }))

  const [news, projects] = await Promise.all([getAllNews(), getProjects()])

  for (const a of news.data) {
    if (a.is_published === false) continue
    const raw = a.published_at || ''
    entries.push({
      url: `${SITE_URL}/news/${a.slug}`,
      ...(raw ? { lastModified: new Date(raw) } : {}),
      priority: 0.5,
    })
  }

  // Project case pages (/portfolio/<slug>) — published projects only.
  for (const p of projects.data as Array<{ slug?: string; is_published?: boolean }>) {
    if (!p.slug || p.is_published === false) continue
    entries.push({ url: `${SITE_URL}/portfolio/${p.slug}`, priority: 0.5 })
  }

  return entries
}

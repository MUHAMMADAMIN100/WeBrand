import { SITE_BASE } from './config'
import { getAccess } from './tokens'

// The public site renders each page once and serves it from a cache, so a
// change saved here would otherwise wait for the site's own five-minute
// re-check. This tells the site to drop its cache right away.
//
// It sends the admin's own access token; the site asks the API whether that
// token belongs to a staff user before it does anything (POST /api/revalidate
// on the site). No secret is shared with this bundle.
//
// Best effort by design: if the call fails — the site is down, the network
// hiccups — nothing is shown and nothing breaks; the change simply appears with
// the next re-check instead of at once.

let timer: number | undefined
let changed = new Set<string>()

/** The public page a successful write changed, for the site to report to search
 *  engines (Bing and Yandex, see `lib/indexNow.ts` there). Null when there is
 *  nothing to report: a reorder leaves every page as it was, a draft has no page,
 *  and a deleted project answers without its address. */
export async function changedPage(
  path: string,
  method: string,
  body: BodyInit | null | undefined,
  res: Response,
): Promise<string | null> {
  if (typeof body === 'string' && /^\{"sort_order":\d+\}$/.test(body)) return null
  const [, , resource, id] = path.split('/')
  if (resource === 'vacancies') return '/vacancies'
  if (resource === 'reels' || resource === 'partners') return '/smm'
  if (method === 'DELETE') return resource === 'news' && id ? `/news/${id}` : null
  const saved = await res.json().catch(() => null)
  if (!saved?.slug || saved.is_published === false) return null
  return `/${resource === 'news' ? 'news' : 'portfolio'}/${saved.slug}`
}

/** Ask the site to rebuild its pages. Calls made close together collapse into
 *  one: a drag-and-drop reorder saves several rows in a burst. */
export function notifySite(page: Promise<string | null>): void {
  page.then((p) => p && changed.add(p)).catch(() => {})
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    const token = getAccess()
    if (!token) return
    const paths = [...changed]
    changed = new Set()
    fetch(`${SITE_BASE}/api/revalidate`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ paths }),
      // Finish even if the tab is closed or navigates right after the save.
      keepalive: true,
    }).catch(() => {})
  }, 400)
}

// IndexNow: telling Bing and Yandex that a page is new or changed, so they come
// for it in hours instead of whenever they next happen by. (Google does not take
// part; it learns from the sitemap.) https://www.indexnow.org/documentation
//
// The key is public by design. It proves nothing but control of this host: the
// search engine fetches /<key>.txt and expects to find the key in it. The file
// is in public/ and the one-off submit of the whole site reads the same key
// (scripts/indexnow.mjs). Change it in all three places or not at all.

import { SITE_URL } from './api'

const KEY = '7e79a291603f12264ae9fdc9fedc1e97'

/** Only the live site reports its pages: a preview build or a local run would be
 *  announcing changes nobody can see. The variable is for testing against a stub. */
const ENDPOINT =
  process.env.INDEXNOW_ENDPOINT || (process.env.VERCEL_ENV === 'production' ? 'https://api.indexnow.org/indexnow' : '')

/** The addresses content is edited at. Anything else in a request is dropped. */
const CONTENT_PATH = /^\/(?:(?:news|portfolio)\/[a-z0-9_-]{1,140}|vacancies|smm)$/i
const MAX_PATHS = 100

/** The changed pages named in an admin's request, checked. Tolerates any body: an
 *  older admin build sends none. */
export function changedPaths(body: unknown): string[] {
  const paths = (body as { paths?: unknown } | null)?.paths
  if (!Array.isArray(paths)) return []
  return [...new Set(paths.filter((p): p is string => typeof p === 'string' && CONTENT_PATH.test(p)))].slice(0, MAX_PATHS)
}

/** Best effort: a search engine that is down or refuses is not our visitor's
 *  problem, nor the admin's. */
export async function submitToIndexNow(paths: string[]): Promise<void> {
  if (!ENDPOINT || paths.length === 0) return
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, urlList: paths.map((p) => SITE_URL + p) }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) console.warn(`[indexnow] HTTP ${res.status} for ${paths.length} page(s)`)
  } catch (error) {
    console.warn('[indexnow]', error instanceof Error ? error.message : error)
  }
}

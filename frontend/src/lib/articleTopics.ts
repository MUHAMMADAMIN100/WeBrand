// Which service an article is about, and which articles belong next to it.
//
// An article comes from the admin with a title and keywords and no
// category, so the service is read off those words. The rules are tried in
// order and the first match wins: the narrow subjects come before the broad
// ones («Instagram» alone means SMM; «реклама в Instagram» means ads). The title
// is asked first and the keywords only when it says nothing — keywords mention
// neighbouring subjects in passing.
//
// `\b` knows only Latin letters: next to a Cyrillic word it never matches, hence
// the lookarounds.

import type { NewsListItem } from './api'
import type { ServiceKey } from '../data/serviceLinks'

type Topical = Pick<NewsListItem, 'slug' | 'title' | 'keywords'>

const RULES: [ServiceKey, RegExp][] = [
  // Titles that name two subjects and are about one of them: «Зачем свой сайт,
  // когда есть Instagram», «Соцсети вместо Google».
  ['dev', /сво[йе]\S* сайт/i],
  ['smm', /соцсет\S* вместо/i],
  // The market, choosing an agency, going online: the whole of what we do.
  ['agency', /digital-(рынк|агентств|продвижени)|бизнеса в онлайн/i],
  ['payments', /эквайринг|онлайн-оплат|при[её]м платеж/i],
  ['apps', /мобильн\S* приложени|приложени\S* для (ios|android)/i],
  ['context', /контекстн|google ads|яндекс.?директ/i],
  ['seo', /\bseo\b|\baeo\b|\bgeo\b|локальн\S* (seo|поиск)|google|schema|разметк|трафик|ии-поиск|поисков/i],
  ['reels', /reels|видео|ролик|съ[её]мк|моушн|первые 3 секунды|(?<![а-яё])хук(?![а-яё])/i],
  ['ads', /таргет|реклам|\broi\b|креатив/i],
  ['design', /логотип|айдентик|фирстил|фирменн|брендбук|ребрендинг|типографик|ui\/ux|дизайн/i],
  ['smm', /\bsmm\b|соцсет|instagram|инстаграм|контент|(?<![а-яё])директ(?![а-яё])|\bugc\b|сторис|подписчик/i],
  ['dev', /сайт|лендинг|web|веб|core web vitals|mobile-first|crm|онлайн-запис|автоматизац|чат-бот|мессендж/i],
]

function match(text: string): ServiceKey | null {
  return RULES.find(([, re]) => re.test(text))?.[0] ?? null
}

/** Never null: an article about nothing in particular is about marketing, and
 *  the advertising agency page is the widest of the service pages. */
export function serviceForArticle(article: Topical): ServiceKey {
  return match(article.title) ?? match((article.keywords ?? []).join(' ')) ?? 'agency'
}

// Where to look when a subject has too few articles of its own: the reader of the
// only article on search ads wants the ones on social ads, not whatever is next.
const NEAREST: Record<ServiceKey, ServiceKey[]> = {
  dev: ['seo', 'design', 'apps'],
  apps: ['dev', 'design', 'payments'],
  smm: ['reels', 'ads'],
  reels: ['smm', 'ads'],
  agency: ['ads', 'smm', 'context'],
  ads: ['context', 'smm', 'reels'],
  context: ['ads', 'seo'],
  seo: ['dev', 'context'],
  design: ['dev', 'smm'],
  payments: ['dev', 'apps'],
}

/** What to read next: articles on the same subject (then on the nearest ones),
 *  and last the one that follows in the feed whatever it is about. Both wrap round, so every article is
 *  somebody's «next» — none is left without a link to it, a lone article on its
 *  subject included. */
export function relatedArticles<T extends Topical>(article: Topical, all: T[], limit = 3): T[] {
  const at = all.findIndex((a) => a.slug === article.slug)
  const following = at < 0 ? all : [...all.slice(at + 1), ...all.slice(0, at)]
  if (following.length <= limit) return following
  const [next, ...others] = following
  const service = serviceForArticle(article)
  const close = [service, ...NEAREST[service]].flatMap((s) => others.filter((a) => serviceForArticle(a) === s))
  const rest = others.filter((a) => !close.includes(a))
  return [...[...close, ...rest].slice(0, limit - 1), next]
}

/** The first articles about a service, for its page. */
export function articlesForService<T extends Topical>(service: ServiceKey, all: T[], limit = 3): T[] {
  return all.filter((a) => serviceForArticle(a) === service).slice(0, limit)
}

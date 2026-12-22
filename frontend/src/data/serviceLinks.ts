// The service pages, as the rest of the site links to them: the footer, the
// service cards on the home page, the agency block above the FAQ, the «Другие
// услуги» row at the bottom of every service page and the block that closes an
// article.
//
// Kept tiny and free of page copy on purpose: client components import it, and
// the long texts in servicePages.ts must not ride along into their chunks.

export type ServiceKey =
  | 'dev'
  | 'apps'
  | 'smm'
  | 'reels'
  | 'agency'
  | 'ads'
  | 'context'
  | 'seo'
  | 'design'
  | 'payments'

export type ServiceLink = {
  key: ServiceKey
  path: string
  name: string
  short: string
}

export const SERVICE_LINKS: ServiceLink[] = [
  {
    key: 'dev',
    path: '/razrabotka-saytov',
    name: 'Разработка сайтов',
    short: 'Лендинги, корпоративные сайты, интернет-магазины и web-приложения.',
  },
  {
    key: 'apps',
    path: '/mobilnye-prilozheniya',
    name: 'Мобильные приложения',
    short: 'Приложения для iOS и Android: от прототипа до публикации.',
  },
  {
    key: 'smm',
    path: '/smm',
    name: 'SMM-продвижение',
    short: 'Контент-план, визуал, Reels, таргет и аналитика для соцсетей.',
  },
  {
    key: 'reels',
    path: '/semka-reels',
    name: 'Съёмка Reels',
    short: 'Идея, сценарий, съёмка и монтаж коротких видео.',
  },
  {
    key: 'agency',
    path: '/reklamnoe-agentstvo',
    name: 'Рекламное агентство',
    short: 'Реклама в интернете, ролики и креативы в одной команде.',
  },
  {
    key: 'ads',
    path: '/targetirovannaya-reklama',
    name: 'Таргетированная реклама',
    short: 'Реклама в Instagram и Facebook, настроенная на заявки.',
  },
  {
    key: 'context',
    path: '/kontekstnaya-reklama',
    name: 'Контекстная реклама',
    short: 'Google Ads и Яндекс Директ для тех, кто уже ищет вашу услугу.',
  },
  {
    key: 'seo',
    path: '/seo-prodvizhenie',
    name: 'SEO-продвижение',
    short: 'Google, Яндекс, карты и ответы ИИ: чтобы вас находили.',
  },
  {
    key: 'design',
    path: '/dizayn-i-brending',
    name: 'Дизайн и брендинг',
    short: 'Логотип, фирменный стиль, брендбук и дизайн интерфейсов.',
  },
  {
    key: 'payments',
    path: '/onlayn-ekvayring',
    name: 'Онлайн-эквайринг',
    short: 'Приём оплаты на сайте: карты, Алиф, Душанбе Сити, ESHATA.',
  },
]

/** The two pages about the agency itself, linked from the footer. */
export const ABOUT_PATH = '/o-kompanii'
export const CONTACTS_PATH = '/kontakty'

export function serviceLink(key: ServiceKey): ServiceLink {
  const link = SERVICE_LINKS.find((s) => s.key === key)
  if (!link) throw new Error(`Unknown service: ${key}`)
  return link
}

/** The home page's service cards (`services[].id` in content.ts) → their page. */
export const SERVICE_PAGE_BY_CARD: Record<number, string> = {
  1: '/razrabotka-saytov',
  2: '/onlayn-ekvayring',
  3: '/dizayn-i-brending',
  4: '/smm',
}

/** A portfolio category → the service page its cases belong to. */
export const SERVICE_BY_CATEGORY: Record<string, ServiceKey> = {
  Разработка: 'dev',
  SMM: 'smm',
  Дизайн: 'design',
  Реклама: 'ads',
}

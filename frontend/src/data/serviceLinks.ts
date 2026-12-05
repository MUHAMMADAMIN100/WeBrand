// The five service pages, as the rest of the site links to them: the footer,
// the service cards on the home page, the agency block above the FAQ and the
// «Другие услуги» row at the bottom of every service page.
//
// Kept tiny and free of page copy on purpose: client components import it, and
// the long texts in servicePages.ts must not ride along into their chunks.

export type ServiceKey = 'dev' | 'smm' | 'ads' | 'design' | 'payments'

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
    key: 'smm',
    path: '/smm',
    name: 'SMM-продвижение',
    short: 'Контент-план, визуал, Reels, таргет и аналитика для соцсетей.',
  },
  {
    key: 'ads',
    path: '/targetirovannaya-reklama',
    name: 'Таргетированная реклама',
    short: 'Реклама в Instagram и Facebook, настроенная на заявки.',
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

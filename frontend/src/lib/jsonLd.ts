// Structured data (schema.org JSON-LD) the pages render for search engines.
//
// One source for who the agency is, so the home page, the service pages, the
// cases and the articles all describe the same business with the same name,
// address and contacts. Every fact here is one the site already states in its
// visible copy (contacts in data/content.ts) — structured data that disagrees
// with the page is ignored at best.

import { contacts, type FaqItem } from '../data/content'
import { SERVICE_LINKS } from '../data/serviceLinks'
import { SITE_URL } from './api'
import { GOOGLE_MAPS_URL } from './mapLinks'
import { BRAND } from './seo'

/** How people also spell it — the Latin «Webrand» and the Cyrillic forms
 *  clients type into a search box. Structured data only: the visible footer
 *  keeps the one spelling Meta checks. */
const ALTERNATE_NAMES = ['Webrand', 'ВиБренд', 'Вибренд', 'Веб Бренд']

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

const ADDRESS = {
  '@type': 'PostalAddress',
  // The office, as in `contacts.address` and the Google Business Profile card.
  streetAddress: 'ул. Шириншох Шотемура, 21',
  addressLocality: 'Душанбе',
  addressCountry: 'TJ',
}

/** `contacts.hours` (data/content.ts) for machines. */
const OPENING_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Saturday',
    opens: '09:00',
    closes: '15:00',
  },
]

const AREA_SERVED = [
  { '@type': 'City', name: 'Душанбе' },
  { '@type': 'Country', name: 'Таджикистан' },
]

/** Enough of the business to stand on its own inside another page's data. */
function providerRef() {
  return {
    '@type': 'LocalBusiness',
    '@id': ORG_ID,
    name: BRAND,
    url: `${SITE_URL}/`,
    telephone: contacts.phoneRaw,
    address: ADDRESS,
  }
}

/** The agency itself, in full — on the home page, «О компании» and «Контакты». */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    ...providerRef(),
    alternateName: ALTERNATE_NAMES,
    description:
      'Маркетинговое и рекламное агентство полного цикла в Душанбе: разработка сайтов и мобильных приложений, SMM-продвижение, съёмка Reels, таргетированная и контекстная реклама, SEO, дизайн и брендинг, онлайн-эквайринг.',
    logo: `${SITE_URL}/logos/favicon-logo.png`,
    image: `${SITE_URL}/og-image.png`,
    email: contacts.email,
    openingHoursSpecification: OPENING_HOURS,
    geo: { '@type': 'GeoCoordinates', latitude: contacts.map.lat, longitude: contacts.map.lng },
    hasMap: GOOGLE_MAPS_URL,
    areaServed: AREA_SERVED,
    sameAs: [contacts.socials.instagram, contacts.socials.telegram],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Услуги ${BRAND}`,
      itemListElement: SERVICE_LINKS.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}${s.path}` },
      })),
    },
  }
}

/** The site's name for search results (the line above the title) — home page. */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: BRAND,
    alternateName: ALTERNATE_NAMES,
    inLanguage: 'ru-RU',
    publisher: { '@id': ORG_ID },
  }
}

/** The organisation as the author/publisher of a page (articles, cases). */
export function organizationRef() {
  return { '@type': 'Organization', '@id': ORG_ID, name: BRAND, url: `${SITE_URL}/` }
}

/** A page whose subject is the agency itself. */
export function agencyPageJsonLd(type: 'AboutPage' | 'ContactPage', name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name,
    url: `${SITE_URL}${path}`,
    inLanguage: 'ru-RU',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': ORG_ID },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '/' : c.path}`,
    })),
  }
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
  offers,
}: {
  name: string
  serviceType: string
  description: string
  path: string
  offers: { name: string; description: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: providerRef(),
    areaServed: AREA_SERVED,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name,
      itemListElement: offers.map((o) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: o.name, description: o.description },
      })),
    },
  }
}

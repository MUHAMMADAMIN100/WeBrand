import { contacts } from '../../data/content'
import { ABOUT_PATH, CONTACTS_PATH, SERVICE_LINKS } from '../../data/serviceLinks'
import { SITE_URL, getAllNews, getProjects } from '../../lib/api'

// /llms.txt — the site in one plain-text page, for assistants that read it
// (https://llmstxt.org). Google says it ignores the file, and nobody has shown
// that others weigh it; it costs nothing and contradicts nothing, because it is
// built from the same data as the pages.
//
// Cached and refreshed exactly like the pages (see lib/api.ts, REVALIDATE).
export const dynamic = 'force-static'
export const revalidate = 300

/** One line, whatever the admin typed. */
const line = (s: string) => s.replace(/\s+/g, ' ').trim()

export async function GET() {
  const [projects, news] = await Promise.all([getProjects(), getAllNews()])

  const text = [
    '# WebRand',
    '',
    '> WebRand — маркетинговое и рекламное агентство полного цикла в Душанбе, Таджикистан: сайты, мобильные приложения, SMM, реклама, SEO, дизайн и брендинг.',
    '',
    `- Адрес: ${contacts.address}`,
    `- Часы работы: ${contacts.hours}`,
    `- Телефон: ${contacts.phone}`,
    `- Email: ${contacts.email}`,
    `- Telegram: ${contacts.socials.telegram}`,
    `- Instagram: ${contacts.socials.instagram}`,
    '- Первая консультация бесплатно, точную смету называем после брифинга.',
    '',
    '## Услуги',
    '',
    ...SERVICE_LINKS.map((s) => `- [${s.name} в Душанбе](${SITE_URL}${s.path}): ${s.short}`),
    '',
    '## О компании',
    '',
    `- [О компании](${SITE_URL}${ABOUT_PATH}): кто мы, с кем и как работаем`,
    `- [Контакты](${SITE_URL}${CONTACTS_PATH}): адрес, часы работы, телефон и мессенджеры`,
    `- [Обсудить проект](${SITE_URL}/brief): бриф, ответ в рабочее время в течение пары часов`,
    '',
    '## Работы',
    '',
    ...projects.data.flatMap((p) =>
      p.slug ? [`- [${line(p.name)}](${SITE_URL}/portfolio/${p.slug}): ${line([p.category, p.subtitle].filter(Boolean).join(', '))}`] : [],
    ),
    '',
    '## Статьи',
    '',
    ...news.data.map((a) => `- [${line(a.title)}](${SITE_URL}/news/${a.slug})`),
    '',
  ].join('\n')

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}

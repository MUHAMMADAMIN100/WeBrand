# SEO and GEO: be the answer for «… в Душанбе»

2026-12-22. Branch `seo-geo` (from `main` `53ff660` plus the office address fix).
Approved by the owner in conversation, then «начинай».

## Why

Clients who search for an agency in Dushanbe — in Google, in Yandex, or by asking
ChatGPT, Gemini, Perplexity or Alice — should find WebRand first. No code can
promise a first place; this work removes every reason on the site not to get it.

## What was found (live site, 105 pages, 2026-12-22)

- Technically sound: every page answers 200, unique titles and descriptions, no
  crawler is turned away, no duplicate canonicals.
- «Рекламное агентство», «Google Ads» and «Яндекс Директ» are on no page at all;
  mobile apps are mentioned on one. The home page offers «SEO / Контекстная
  реклама» with nowhere to read about either.
- The text of the 50 articles contains no link to a service.
- No page states the facts about the agency (address, hours, phone, services) in
  one place. The site has no contacts page.
- Case pages carry 23–79 words.
- No other site was found that mentions WebRand.

## Decisions the owner made

| Question | Answer |
|---|---|
| Prices on the site | No. Not even ranges. |
| Cases | Leave alone: neither rewritten nor hidden from search. |
| Languages | Russian only. |
| New service pages | Advertising agency, contextual ads, SEO, mobile apps, Reels |
| What «advertising agency» covers | Internet advertising; commercials and creatives. No outdoor, no print. |
| Office address | «ул. Шириншох Шотемура, 21» |
| Hours | Monday to Saturday, 9:00–18:00 |

## What gets built

1. **Five service pages** on the existing `ServicePage`: `/reklamnoe-agentstvo`,
   `/kontekstnaya-reklama`, `/seo-prodvizhenie`, `/mobilnye-prilozheniya`,
   `/semka-reels`.
2. **`/o-kompanii` and `/kontakty`**, linked from the footer. The header stays.
3. **The home page**: the chip «SEO / Контекстная реклама» becomes two, each
   opening its page; the list of services covers all ten; the FAQ gains the
   questions people ask an assistant about an agency.
4. **Articles**: a block that leads to the service the article is about, related
   articles, breadcrumbs.
5. **Machine-readable facts**: hours and address in `LocalBusiness`, breadcrumbs,
   `llms.txt`, IndexNow (Bing and Yandex) when the admin saves something.
6. **Texts for the owner to place** elsewhere: Google Business Profile, catalogues.

## Rules

- Every fact is the site's own or the owner's. No prices, client results, team
  size, founding year, certificates or timelines nobody gave us. A term we do
  not know reads «называем после брифинга».
- One query, one page. «Маркетинговое агентство» stays the home page's,
  «разработка» stays `/razrabotka-saytov`: a second page for the same words would
  compete with the first.
- Nobody is promised a first place, on the SEO page least of all.
- Everything in `CLAUDE.md` about rendering (static or ISR), the first screen's
  code and server-visible HTML holds for the new pages.

## Not in this work

Prices, cases, other languages, the design, the header's menu.

## Approaches considered

- **Pages for real services on the existing template (chosen).** Each page has
  its own subject, copy and questions. Little new code, the same look and speed.
- **A page per search phrase** («веб-студия», «digital-агентство», «создание
  сайтов» …). More addresses, but near-copies of each other, which search engines
  treat as doorway pages.
- **Only articles.** Cheap, but an article does not answer «закажу в Душанбе».

## Done when

- The type-check and build pass; every page in the sitemap answers 200 with one
  `h1`, its own title, description and canonical, and valid structured data that
  matches the visible text.
- No broken internal link; every new page is reachable from the footer.
- Walked in a real browser on phone and desktop widths: menus, forms, FAQ, links,
  no overflow, no console errors.
- The first screen is no slower than before.

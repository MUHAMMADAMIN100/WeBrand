// Tells Bing and Yandex about every page in the live sitemap, once.
//
//   node scripts/indexnow.mjs            # prints what would be sent
//   node scripts/indexnow.mjs --send     # sends it
//
// For after a deploy that adds or rewrites pages. Day-to-day edits in the admin
// panel are reported on their own (src/lib/indexNow.ts). Do not run it on a
// schedule: search engines answer 429 to sites that keep resending old pages.

const SITE = 'https://www.webrand.tj'
const KEY = '7e79a291603f12264ae9fdc9fedc1e97'

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const keyFile = await fetch(`${SITE}/${KEY}.txt`)
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) {
  console.error(`The key file ${SITE}/${KEY}.txt is not live yet: deploy first.`)
  process.exit(1)
}

console.log(`${urlList.length} pages`)
if (!process.argv.includes('--send')) {
  console.log(urlList.join('\n'))
  process.exit(0)
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, urlList }),
})
console.log(`HTTP ${res.status}`, res.status === 200 || res.status === 202 ? '— accepted' : await res.text())

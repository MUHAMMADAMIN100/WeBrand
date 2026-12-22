// Uploaded media (project logos and covers, news covers, partner logos) lives
// on the API host. The image optimiser may fetch from there and nowhere else.
const api = new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000')
if (process.env.VERCEL && !process.env.NEXT_PUBLIC_API_URL) {
  // Without it the site has no data at all, and the optimiser would only trust
  // localhost: every image would fail once and fall back to its original file.
  console.warn('[webrand] NEXT_PUBLIC_API_URL is not set for this Vercel build — content and optimised images will not load.')
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // No test/lint gate in this repo (parity with the Vite app); `next build`'s
  // type-check is the correctness gate. Skip ESLint during build.
  eslint: { ignoreDuringBuilds: true },
  // Metadata always in <head>, for every user agent. By default Next streams it
  // into <body> for clients it believes run JavaScript, and /brief was served
  // that way: no <title>, description or canonical in <head> for any crawler
  // outside Next's built-in list. Our metadata costs nothing to resolve up
  // front, so there is no first-byte win to give up.
  htmlLimitedBots: /.*/,
  // Production builds compile from scratch. Vercel restores the previous
  // build's webpack cache, and a preview build once came out with two modules'
  // ids swapped while a module importing both kept its cached code: on /smm
  // the CTA heading rendered as the Mail icon and the icon as the heading
  // (React then failed hydration). Cold compiles cost a few seconds per build.
  webpack(config, { dev }) {
    if (!dev) config.cache = false
    return config
  },
  images: {
    remotePatterns: [
      { protocol: api.protocol.replace(':', ''), hostname: api.hostname, port: api.port, pathname: '/media/**' },
    ],
    // An upload keeps its URL for life (a replacement gets a new file name), so
    // an optimised copy can be kept for a month instead of the default minute.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  // Addresses that are gone from the site but not from bookmarks, other people's
  // links and Google's memory: each lands on the page that took its place.
  async redirects() {
    // The previous site had Russian, English (/en) and Tajik (/tj) versions.
    // Only pages with a real successor are listed; the rest stay a 404, because
    // a search engine reads a blanket redirect to the home page as one anyway.
    const previousSite = {
      about: '/o-kompanii',
      services: '/#services',
      portfolio: '/#portfolio',
      constructor: '/razrabotka-saytov',
      contacts: '/kontakty',
    }
    return [
      // A retired portfolio filter.
      { source: '/adsprojects', destination: '/#portfolio', permanent: true },
      { source: '/:lang(en|tj)', destination: '/', permanent: true },
      ...Object.entries(previousSite).map(([page, destination]) => ({
        source: `/:lang(en|tj)?/${page}`,
        destination,
        permanent: true,
      })),
    ]
  },
  // Two public addresses carry a query string that changes what the page shows.
  // A page that reads its query string cannot be cached — it would be rendered
  // on the server for every visit — so each variant is a static route of its
  // own and the public address is mapped onto it here. The address bar, the
  // canonical and every link keep the `?…` form.
  // `beforeFiles`, because both sources are also real pages (/news, /brief).
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/news',
          has: [{ type: 'query', key: 'page', value: '(?<page>[1-9][0-9]{0,4})' }],
          destination: '/news/p/:page',
        },
        {
          source: '/brief',
          // Mirrors LOCKABLE_DIRECTIONS (app/brief/metadata.ts, BriefForm.tsx).
          has: [{ type: 'query', key: 'direction', value: '(?<direction>smm|design|dev|ads)' }],
          destination: '/brief/d/:direction',
        },
      ],
    }
  },
}

export default nextConfig

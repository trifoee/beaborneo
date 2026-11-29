/**
 * Robots.txt Configuration
 *
 * Dynamic robots.txt route for Next.js 14+ App Router.
 * Tells search engines which pages to crawl and which to ignore.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/backend/',
          '/_next/static/',
          '/_next/image',
          '/admin/',
          '/*.json$',
        ],
      },
    ],
    sitemap: 'https://www.beaborneo.com/sitemap.xml',
    host: 'https://www.beaborneo.com',
  };
}

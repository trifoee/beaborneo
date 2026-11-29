import { siteConfig } from '@/lib/seo';
import { locales, localeHtmlLang } from '@/lib/i18n';
import { getAllTourSlugs } from '@/lib/sanity.queries';

const baseUrl = siteConfig.baseUrl;

const staticRoutes = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/tours', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/car-rental', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/events', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'monthly' },
];

function buildAlternates(path) {
  const languages = {};
  locales.forEach((locale) => {
    languages[localeHtmlLang[locale]] = `${baseUrl}/${locale}${path}`;
  });
  return { languages };
}

export default async function sitemap() {
  const staticEntries = locales.flatMap((locale) =>
    staticRoutes.map((route) => ({
      url: `${baseUrl}/${locale}${route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: buildAlternates(route.path),
    }))
  );

  let tourEntries = [];
  try {
    const slugs = await getAllTourSlugs();
    tourEntries = (slugs || []).flatMap(({ slug, _updatedAt }) =>
      locales.map((locale) => ({
        url: `${baseUrl}/${locale}/tours/${slug}`,
        lastModified: _updatedAt ? new Date(_updatedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: buildAlternates(`/tours/${slug}`),
      }))
    );
  } catch {
    // Sanity unavailable at build time — tour pages omitted from sitemap
  }

  return [...staticEntries, ...tourEntries];
}

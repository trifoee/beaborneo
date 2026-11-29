import { getAllTours } from '@/lib/sanity.queries';
import { generateMetadata as generateSeoMetadata, siteConfig } from '@/lib/seo';
import { generateOrganizationSchema } from '@/lib/seo-schemas';
import StructuredData from '@/components/seo/StructuredData';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import ToursPageClient from './ToursPageClient';

const toursContent = {
  breadcrumb: {
    en: 'Tours',
    bm: 'Pelancongan',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;

  return generateSeoMetadata({
    locale,
    path: '/tours',
    pageType: 'tours-listing',
  });
}

export default async function ToursPage({ params }) {
  const { locale } = await params;

  let tours = [];
  try {
    tours = (await getAllTours()) || [];
  } catch (err) {
    console.error('Failed to fetch tours from Sanity:', err);
  }

  // Generate structured data
  const organizationSchema = generateOrganizationSchema(locale);

  // Build breadcrumbs
  const breadcrumbItems = [
    {
      label: { en: 'Home', bm: 'Laman Utama' },
      href: `${siteConfig.baseUrl}/${locale}`,
    },
    {
      label: toursContent.breadcrumb,
      href: `${siteConfig.baseUrl}/${locale}/tours`,
    },
  ];

  return (
    <>
      {/* Structured Data for SEO */}
      <StructuredData data={organizationSchema} identifier="tours-listing" />

      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbItems} locale={locale} className="container mx-auto px-4 py-4" />

      <ToursPageClient locale={locale} tours={tours} />
    </>
  );
}

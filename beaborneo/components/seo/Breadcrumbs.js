/**
 * Breadcrumbs Component
 *
 * Renders visual breadcrumb navigation with structured data.
 * Includes accessibility features (ARIA labels).
 *
 * @example
 * <Breadcrumbs
 *   items={[
 *     { label: 'Home', href: '/en' },
 *     { label: 'Tours', href: '/en/tours' },
 *     { label: 'Mount Kinabalu Trek', href: '/en/tours/mount-kinabalu' }
 *   ]}
 *   locale="en"
 * />
 */

import Link from 'next/link';
import { getLocalizedValue } from '@/lib/i18n';
import { generateBreadcrumbSchema } from '@/lib/seo-schemas';
import StructuredData from './StructuredData';

/**
 * Breadcrumbs Component
 *
 * @param {Array} items - Breadcrumb items [{label, href}]
 * @param {string} locale - Current locale ('en' or 'bm')
 * @param {string} className - Optional CSS class name
 * @returns {JSX.Element|null}
 */
export default function Breadcrumbs({ items, locale = 'en', className = '' }) {
  // Return null if no items or only one item (homepage)
  if (!items || items.length === 0) return null;

  // Generate structured data schema
  const breadcrumbSchema = generateBreadcrumbSchema(
    items.map((item) => ({
      name: item.label,
      url: item.href,
    })),
    locale
  );

  return (
    <>
      {/* Structured Data for SEO */}
      <StructuredData data={breadcrumbSchema} identifier="breadcrumbs" />

      {/* Visual Breadcrumb Navigation - COMMENTED OUT */}
      {/* <nav
        aria-label={locale === 'en' ? 'Breadcrumb' : 'Navigasi Breadcrumb'}
        className={`breadcrumbs pt-24 md:pt-28 ${className}`}
      >
        <ol
          className="flex flex-wrap items-center gap-2 text-sm text-gray-600"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const label = getLocalizedValue(item.label, locale);

            return (
              <li
                key={index}
                className="flex items-center gap-2"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                {!isLast ? (
                  <>
                    <Link
                      href={item.href}
                      className="hover:text-blue-600 transition-colors"
                      itemProp="item"
                    >
                      <span itemProp="name">{label}</span>
                    </Link>
                    <meta itemProp="position" content={String(index + 1)} />
                    <span
                      className="text-gray-400"
                      aria-hidden="true"
                    >
                      /
                    </span>
                  </>
                ) : (
                  <>
                    <span
                      className="text-gray-900 font-medium"
                      itemProp="name"
                      aria-current="page"
                    >
                      {label}
                    </span>
                    <meta itemProp="position" content={String(index + 1)} />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav> */}
    </>
  );
}

/**
 * StructuredData Component
 *
 * Renders JSON-LD structured data for SEO.
 * Server Component - no client hooks.
 *
 * @example
 * <StructuredData data={organizationSchema} />
 * <StructuredData data={[schema1, schema2]} />
 */

import { sanitizeJsonLd } from '@/lib/seo-utils';

/**
 * StructuredData Component
 *
 * @param {Object|Array} data - JSON-LD schema object or array of schemas
 * @param {string} identifier - Optional identifier for debugging
 * @returns {JSX.Element|null}
 */
export default function StructuredData({ data, identifier }) {
  // Return null if no data provided
  if (!data) return null;

  // Handle array of schemas
  if (Array.isArray(data)) {
    // Filter out null/undefined schemas
    const validSchemas = data.filter((schema) => schema !== null && schema !== undefined);

    if (validSchemas.length === 0) return null;

    // Render multiple script tags
    return (
      <>
        {validSchemas.map((schema, index) => (
          <script
            key={identifier ? `${identifier}-${index}` : index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(sanitizeJsonLd(schema)),
            }}
          />
        ))}
      </>
    );
  }

  // Handle single schema object
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(sanitizeJsonLd(data)),
      }}
    />
  );
}

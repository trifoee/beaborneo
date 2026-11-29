/**
 * SEO Structured Data Schemas
 *
 * Generates JSON-LD structured data for various schema types.
 * Used for rich snippets in Google Search Results.
 *
 * All schemas follow Schema.org standards and include proper validation.
 */

import { getLocalizedValue } from './i18n';
import { siteConfig } from './seo';
import { ensureHttps, formatISO8601Duration, sanitizeJsonLd } from './seo-utils';

/**
 * Validate required fields for a schema
 * @param {Object} schema - Schema object
 * @param {string[]} requiredFields - Array of required field paths (e.g., ['name', 'address.streetAddress'])
 * @returns {boolean} - True if all required fields are present
 */
function validateSchema(schema, requiredFields = []) {
  return requiredFields.every((field) => {
    const parts = field.split('.');
    let value = schema;

    for (const part of parts) {
      if (!value || typeof value !== 'object') return false;
      value = value[part];
    }

    return value !== undefined && value !== null && value !== '';
  });
}

/**
 * Generate Organization schema (TravelAgency)
 *
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object} JSON-LD schema
 */
export function generateOrganizationSchema(locale = 'en') {
  const org = siteConfig.organization;

  const schema = {
    '@context': 'https://schema.org',
    '@type': org.schemaType,
    name: getLocalizedValue(org.name, locale),
    description: getLocalizedValue(siteConfig.siteDescription, locale),
    url: ensureHttps(siteConfig.baseUrl),
    logo: {
      '@type': 'ImageObject',
      url: ensureHttps(`${siteConfig.baseUrl}/images/logo.png`),
      width: 600,
      height: 600,
    },
    image: {
      '@type': 'ImageObject',
      url: ensureHttps(`${siteConfig.baseUrl}/images/logo.png`),
      width: 600,
      height: 600,
    },
    telephone: org.phone.schemaFormat,
    email: org.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: org.address.streetAddress,
      addressLocality: org.address.addressLocality,
      addressRegion: org.address.addressRegion,
      postalCode: org.address.postalCode,
      addressCountry: org.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: org.geo.latitude,
      longitude: org.geo.longitude,
    },
    areaServed: [
      {
        '@type': 'City',
        name: getLocalizedValue(org.serviceArea.city, locale),
      },
      {
        '@type': 'State',
        name: getLocalizedValue(org.serviceArea.region, locale),
      },
      {
        '@type': 'Country',
        name: getLocalizedValue(org.serviceArea.country, locale),
      },
    ],
    sameAs: [
      ensureHttps(org.social.facebook),
      ensureHttps(org.social.instagram),
      ensureHttps(org.social.tiktok),
    ],
    priceRange: org.priceRange,
    openingHours: 'Mo-Su 09:00-18:00',
  };

  return sanitizeJsonLd(schema);
}

/**
 * Generate Tour schema (TouristTrip)
 *
 * @param {Object} tour - Tour data from CMS
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object|null} JSON-LD schema
 */
export function generateTourSchema(tour, locale = 'en') {
  if (!tour) return null;

  const org = siteConfig.organization;
  const tourUrl = ensureHttps(
    `${siteConfig.baseUrl}/${locale}/tours/${tour.slug?.current || ''}`
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: getLocalizedValue(tour.title, locale),
    description: getLocalizedValue(
      tour.description || tour.shortDescription,
      locale
    ),
    url: tourUrl,
    provider: {
      '@type': org.schemaType,
      name: getLocalizedValue(org.name, locale),
      url: ensureHttps(siteConfig.baseUrl),
    },
  };

  // Add images if available
  if (tour.images && tour.images.length > 0) {
    schema.image = tour.images
      .filter((img) => img?.asset?.url)
      .map((img) => ensureHttps(img.asset.url));
  }

  // Add duration in ISO 8601 format (e.g., "3D2N" → "P3D")
  if (tour.duration) {
    const durationMatch = tour.duration.match(/(\d+)D/);
    if (durationMatch) {
      const days = parseInt(durationMatch[1], 10);
      schema.touristType = 'Tourist';
      schema.duration = formatISO8601Duration(days);
    }
  }

  // Add itinerary as ItemList if available
  if (tour.itinerary && tour.itinerary.length > 0) {
    schema.itinerary = {
      '@type': 'ItemList',
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: getLocalizedValue(item.title, locale) || `Day ${index + 1}`,
        description: getLocalizedValue(item.description, locale),
      })),
    };
  }

  // Add pricing and availability
  if (tour.pricing && tour.pricing.length > 0) {
    const lowestPrice = Math.min(
      ...tour.pricing.map((p) => p.pricePerPerson || Infinity)
    );

    if (lowestPrice !== Infinity) {
      schema.offers = {
        '@type': 'Offer',
        price: lowestPrice,
        priceCurrency: 'MYR',
        availability: 'https://schema.org/InStock',
        validFrom: new Date().toISOString().split('T')[0],
        url: tourUrl,
      };
    }
  }

  // Add location if available
  if (tour.location) {
    schema.touristDestination = {
      '@type': 'Place',
      name: getLocalizedValue(tour.location, locale),
      addressLocality: getLocalizedValue(org.serviceArea.city, locale),
      addressRegion: getLocalizedValue(org.serviceArea.region, locale),
      addressCountry: getLocalizedValue(org.serviceArea.country, locale),
    };
  }

  return sanitizeJsonLd(schema);
}

/**
 * Generate Car Rental Product schema
 *
 * @param {Object} vehicle - Vehicle data from CMS
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object|null} JSON-LD schema
 */
export function generateCarRentalProductSchema(vehicle, locale = 'en') {
  if (!vehicle) return null;

  const org = siteConfig.organization;
  const productUrl = ensureHttps(`${siteConfig.baseUrl}/${locale}/car-rental`);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: getLocalizedValue(vehicle.name || vehicle.title, locale),
    description: getLocalizedValue(vehicle.description, locale),
    brand: {
      '@type': 'Brand',
      name: vehicle.brand || vehicle.make || 'Various',
    },
    category: 'Car Rental',
    provider: {
      '@type': org.schemaType,
      name: getLocalizedValue(org.name, locale),
    },
  };

  // Add image if available
  if (vehicle.image?.asset?.url) {
    schema.image = ensureHttps(vehicle.image.asset.url);
  }

  // Add pricing
  if (vehicle.dailyRate || vehicle.pricePerDay) {
    const price = vehicle.dailyRate || vehicle.pricePerDay;
    schema.offers = {
      '@type': 'Offer',
      price: price,
      priceCurrency: 'MYR',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: price,
        priceCurrency: 'MYR',
        unitText: 'DAY',
      },
      url: productUrl,
    };
  }

  // Add additional properties for vehicle details
  const additionalProperties = [];

  if (vehicle.transmission) {
    additionalProperties.push({
      '@type': 'PropertyValue',
      name: 'Transmission',
      value: vehicle.transmission,
    });
  }

  if (vehicle.rentalType) {
    additionalProperties.push({
      '@type': 'PropertyValue',
      name: 'Rental Type',
      value: vehicle.rentalType,
    });
  }

  if (vehicle.capacity || vehicle.seats) {
    additionalProperties.push({
      '@type': 'PropertyValue',
      name: 'Capacity',
      value: vehicle.capacity || vehicle.seats,
    });
  }

  if (additionalProperties.length > 0) {
    schema.additionalProperty = additionalProperties;
  }

  return sanitizeJsonLd(schema);
}

/**
 * Generate Service schema (for private transfers/tours)
 *
 * @param {Object} service - Service data
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object|null} JSON-LD schema
 */
export function generateServiceSchema(service, locale = 'en') {
  if (!service) return null;

  const org = siteConfig.organization;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.serviceType || 'Travel Service',
    name: getLocalizedValue(service.name || service.title, locale),
    description: getLocalizedValue(service.description, locale),
    provider: {
      '@type': org.schemaType,
      name: getLocalizedValue(org.name, locale),
      url: ensureHttps(siteConfig.baseUrl),
    },
    areaServed: {
      '@type': 'State',
      name: getLocalizedValue(org.serviceArea.region, locale),
    },
  };

  // Add price range if available
  if (service.priceRange) {
    schema.priceRange = service.priceRange;
  }

  // Add specific offer if price is available
  if (service.price) {
    schema.offers = {
      '@type': 'Offer',
      price: service.price,
      priceCurrency: 'MYR',
      availability: 'https://schema.org/InStock',
    };
  }

  return sanitizeJsonLd(schema);
}

/**
 * Generate Breadcrumb schema
 *
 * @param {Array} items - Array of breadcrumb items [{name, url}]
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object|null} JSON-LD schema
 */
export function generateBreadcrumbSchema(items, locale = 'en') {
  if (!items || items.length === 0) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: getLocalizedValue(item.name, locale),
      item: ensureHttps(item.url),
    })),
  };

  return sanitizeJsonLd(schema);
}

/**
 * Generate Website schema with SearchAction
 *
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object} JSON-LD schema
 */
export function generateWebsiteSchema(locale = 'en') {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: getLocalizedValue(siteConfig.siteName, locale),
    url: ensureHttps(siteConfig.baseUrl),
    inLanguage: ['en', 'ms'],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: ensureHttps(
          `${siteConfig.baseUrl}/${locale}/tours?search={search_term_string}`
        ),
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return sanitizeJsonLd(schema);
}

/**
 * Generate FAQ schema
 *
 * @param {Array} questions - Array of Q&A objects [{question, answer}]
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object|null} JSON-LD schema
 */
export function generateFAQSchema(questions, locale = 'en') {
  if (!questions || questions.length === 0) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((qa) => ({
      '@type': 'Question',
      name: getLocalizedValue(qa.question, locale),
      acceptedAnswer: {
        '@type': 'Answer',
        text: getLocalizedValue(qa.answer, locale),
      },
    })),
  };

  return sanitizeJsonLd(schema);
}

/**
 * Generate AggregateRating schema (from testimonials)
 *
 * @param {Array} testimonials - Array of testimonial objects with rating field
 * @returns {Object|null} JSON-LD schema (to be embedded in organization)
 */
export function generateAggregateRatingSchema(testimonials) {
  // Requirement: At least 3 reviews needed
  if (!testimonials || testimonials.length < 3) return null;

  // Filter testimonials with valid ratings
  const ratingsData = testimonials
    .filter((t) => t.rating && t.rating >= 1 && t.rating <= 5)
    .map((t) => t.rating);

  if (ratingsData.length < 3) return null;

  // Calculate average rating
  const sum = ratingsData.reduce((acc, rating) => acc + rating, 0);
  const averageRating = sum / ratingsData.length;

  const schema = {
    '@type': 'AggregateRating',
    ratingValue: averageRating.toFixed(1),
    reviewCount: ratingsData.length,
    bestRating: 5,
    worstRating: 1,
  };

  return sanitizeJsonLd(schema);
}

/**
 * Generate Review schema (individual testimonial)
 *
 * @param {Object} testimonial - Testimonial object
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object|null} JSON-LD schema
 */
export function generateReviewSchema(testimonial, locale = 'en') {
  if (!testimonial) return null;

  const schema = {
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: testimonial.authorName || 'Anonymous',
    },
    reviewBody: getLocalizedValue(testimonial.text || testimonial.content, locale),
  };

  // Add rating if available
  if (testimonial.rating) {
    schema.reviewRating = {
      '@type': 'Rating',
      ratingValue: testimonial.rating,
      bestRating: 5,
      worstRating: 1,
    };
  }

  // Add date if available
  if (testimonial.date || testimonial._createdAt) {
    schema.datePublished = (testimonial.date || testimonial._createdAt).split('T')[0];
  }

  return sanitizeJsonLd(schema);
}

/**
 * Generate LocalBusiness schema (alternative to TravelAgency for local SEO)
 *
 * @param {string} locale - Current locale ('en' or 'bm')
 * @param {Array} testimonials - Optional testimonials for aggregate rating
 * @returns {Object} JSON-LD schema
 */
export function generateLocalBusinessSchema(locale = 'en', testimonials = null) {
  const org = siteConfig.organization;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: getLocalizedValue(org.name, locale),
    description: getLocalizedValue(siteConfig.siteDescription, locale),
    url: ensureHttps(siteConfig.baseUrl),
    logo: {
      '@type': 'ImageObject',
      url: ensureHttps(`${siteConfig.baseUrl}/images/logo.png`),
      width: 600,
      height: 600,
    },
    image: {
      '@type': 'ImageObject',
      url: ensureHttps(`${siteConfig.baseUrl}/images/logo.png`),
      width: 600,
      height: 600,
    },
    telephone: org.phone.schemaFormat,
    email: org.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: org.address.streetAddress,
      addressLocality: org.address.addressLocality,
      addressRegion: org.address.addressRegion,
      postalCode: org.address.postalCode,
      addressCountry: org.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: org.geo.latitude,
      longitude: org.geo.longitude,
    },
    openingHours: 'Mo-Su 09:00-18:00',
    priceRange: org.priceRange,
    sameAs: [
      ensureHttps(org.social.facebook),
      ensureHttps(org.social.instagram),
      ensureHttps(org.social.tiktok),
    ],
  };

  // Add aggregate rating if testimonials are provided
  const aggregateRating = generateAggregateRatingSchema(testimonials);
  if (aggregateRating) {
    schema.aggregateRating = aggregateRating;
  }

  return sanitizeJsonLd(schema);
}

/**
 * Generate Event schema
 *
 * @param {Object} event - Event data from CMS
 * @param {string} locale - Current locale ('en' or 'bm')
 * @returns {Object|null} JSON-LD schema
 */
export function generateEventSchema(event, locale = 'en') {
  if (!event) return null;

  const org = siteConfig.organization;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: getLocalizedValue(event.title || event.name, locale),
    description: getLocalizedValue(event.description, locale),
    organizer: {
      '@type': org.schemaType,
      name: getLocalizedValue(org.name, locale),
      url: ensureHttps(siteConfig.baseUrl),
    },
  };

  // Add start and end dates
  if (event.startDate) {
    schema.startDate = event.startDate;
  }

  if (event.endDate) {
    schema.endDate = event.endDate;
  }

  // Add location
  if (event.location) {
    schema.location = {
      '@type': 'Place',
      name: getLocalizedValue(event.location, locale),
      address: {
        '@type': 'PostalAddress',
        addressLocality: getLocalizedValue(org.serviceArea.city, locale),
        addressRegion: getLocalizedValue(org.serviceArea.region, locale),
        addressCountry: getLocalizedValue(org.serviceArea.country, locale),
      },
    };
  }

  // Add image if available
  if (event.image?.asset?.url) {
    schema.image = ensureHttps(event.image.asset.url);
  }

  // Add offers if pricing is available
  if (event.price) {
    schema.offers = {
      '@type': 'Offer',
      price: event.price,
      priceCurrency: 'MYR',
      availability: 'https://schema.org/InStock',
      url: ensureHttps(`${siteConfig.baseUrl}/${locale}/events`),
    };
  }

  return sanitizeJsonLd(schema);
}

/**
 * Validate schema before rendering
 *
 * @param {Object} schema - JSON-LD schema
 * @param {string} schemaType - Expected @type (e.g., 'Organization', 'TouristTrip')
 * @returns {boolean} - True if schema is valid
 */
export function validateSchemaType(schema, schemaType) {
  if (!schema || typeof schema !== 'object') return false;
  if (!schema['@context'] || !schema['@type']) return false;
  if (schema['@type'] !== schemaType) return false;

  // Check HTTPS URLs in common fields
  const urlFields = ['url', 'logo', 'image'];
  for (const field of urlFields) {
    if (schema[field] && typeof schema[field] === 'string') {
      if (!schema[field].startsWith('https://')) return false;
    }
  }

  return true;
}

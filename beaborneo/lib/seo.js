/**
 * SEO Utilities
 *
 * Helper functions for generating SEO metadata.
 * Works with Next.js 13+ metadata API.
 */

import { locales, localeHtmlLang, getLocalizedValue } from './i18n';
import { truncateText, ensureHttps, normalizePath } from './seo-utils';

/**
 * Default site metadata
 */
export const siteConfig = {
  siteName: {
    en: 'Bea Borneo Travel',
    bm: 'Bea Borneo Travel',
  },

  siteDescription: {
    en: 'Discover the beauty of Borneo with our curated travel experiences. Explore pristine rainforests, meet diverse wildlife, and immerse yourself in local cultures.',
    bm: 'Temui keindahan Borneo dengan pengalaman perjalanan pilihan kami. Terokai hutan hujan yang masih asli, temui hidupan liar yang pelbagai, dan tenggelam dalam budaya tempatan.',
  },

  /**
   * IMPORTANT:
   * Use ONLY ONE canonical domain.
   * Recommended: https://www.beaborneo.com
   */
  baseUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://www.beaborneo.com',

  defaultImage: '/images/og-default.jpg',

  twitterHandle: '@beaborneo',

  /**
   * Organization Information (NAP + Contact)
   * Used for structured data schemas and local SEO
   */
  organization: {
    // Legal business name
    name: {
      en: 'Bea Borneo Travel & Tours Sdn. Bhd.',
      bm: 'Bea Borneo Travel & Tours Sdn. Bhd.',
    },

    // NAP (Name, Address, Phone) Information
    address: {
      streetAddress: 'Lot B13-2A-2, Block B, 1st Floor, Kepayan Perdana',
      addressLocality: 'Penampang',
      addressRegion: 'Sabah',
      postalCode: '88300',
      addressCountry: 'MY',
      // Full formatted address
      formatted: {
        en: 'Lot B13-2A-2, Block B, 1st Floor, Kepayan Perdana, 88300 Penampang, Sabah, Malaysia',
        bm: 'Lot B13-2A-2, Block B, Tingkat 1, Kepayan Perdana, 88300 Penampang, Sabah, Malaysia',
      },
    },

    // Phone numbers
    phone: {
      primary: '+60 88 212 982',
      mobile: '+60 18 210 3921',
      // Formatted for Schema.org (no spaces or dashes)
      schemaFormat: [
        '+60-88-212982',
        '+60-18-2103921',
      ],
    },

    // Email
    email: 'contact@beaborneo.com',

    // Geographic coordinates (Sabah office location)
    geo: {
      latitude: 5.9714,
      longitude: 116.0533,
    },

    // Service area
    serviceArea: {
      city: {
        en: 'Kota Kinabalu',
        bm: 'Kota Kinabalu',
      },
      region: {
        en: 'Sabah',
        bm: 'Sabah',
      },
      country: {
        en: 'Malaysia',
        bm: 'Malaysia',
      },
      island: {
        en: 'Borneo',
        bm: 'Borneo',
      },
    },

    // Social media URLs
    social: {
      facebook: 'https://facebook.com/beaborneotravel',
      instagram: 'https://instagram.com/beaborneotravel',
      tiktok: 'https://tiktok.com/@beaborneotravel',
    },

    // Business type for Schema.org
    schemaType: 'TravelAgency',

    // Price range indicator
    priceRange: '$$',
  },
};

/**
 * Generate canonical URL
 */
function generateCanonicalUrl({
  locale,
  path = '',
  seo,
}) {
  // Use manual canonical override from CMS if available
  if (seo?.canonicalUrl) {
    return seo.canonicalUrl;
  }

  const normalizedPath = normalizePath(path);

  /**
   * Homepage handling
   *
   * Avoid duplicate homepage:
   * /
   * /en
   * /bm
   *
   * Recommended:
   * Redirect / -> /en
   */

  if (!normalizedPath || normalizedPath === '/') {
    return `${siteConfig.baseUrl}/${locale}`;
  }

  return `${siteConfig.baseUrl}/${locale}${normalizedPath}`;
}

/**
 * Page-type-specific title templates
 * Used to generate CTR-optimized titles with location keywords
 */
const titleTemplates = {
  home: {
    en: 'Bea Borneo Travel - Sabah Tours, Car Rentals & Packages',
    bm: 'Bea Borneo Travel - Pakej Pelancongan Sabah, Sewa Kereta',
  },
  'tours-listing': {
    en: 'Borneo Tour Packages | Sabah Adventure Tours - Bea Borneo',
    bm: 'Pakej Pelancongan Borneo | Tour Sabah - Bea Borneo',
  },
  'tour-detail': {
    en: '{name} | {duration} Sabah Tour - Bea Borneo',
    bm: '{name} | Pakej {duration} Sabah - Bea Borneo',
  },
  'car-rental': {
    en: 'Car Rental Sabah | Self-Drive & Driver Services',
    bm: 'Sewa Kereta Sabah | Perkhidmatan Pemandu',
  },
  about: {
    en: 'About Us | Leading Travel Agency in Sabah, Borneo',
    bm: 'Tentang Kami | Agensi Pelancongan Terkemuka Sabah',
  },
  contact: {
    en: 'Contact Us | Bea Borneo Travel Kota Kinabalu, Sabah',
    bm: 'Hubungi Kami | Bea Borneo Travel Kota Kinabalu, Sabah',
  },
  events: {
    en: 'Events & Offers | Bea Borneo Travel Sabah',
    bm: 'Acara & Tawaran | Bea Borneo Travel Sabah',
  },
};

/**
 * Page-type-specific description templates
 * CTR-optimized with action verbs and location keywords
 */
const descriptionTemplates = {
  home: {
    en: 'Plan your Borneo adventure with Bea Borneo Travel in Sabah. Book tour packages, car rentals, and private transfers. Explore the best of Borneo today!',
    bm: 'Rancang pengembaraan Borneo anda dengan Bea Borneo Travel di Sabah. Tempah pakej pelancongan, sewa kereta, dan perkhidmatan peribadi. Terokai Borneo sekarang!',
  },
  'tours-listing': {
    en: 'Discover Sabah with our curated Borneo tour packages. From Mount Kinabalu to island adventures, explore the best of Borneo. Book now with Bea Borneo Travel.',
    bm: 'Terokai Sabah dengan pakej pelancongan Borneo kami. Dari Gunung Kinabalu ke pulau-pulau, temui yang terbaik di Borneo. Tempah dengan Bea Borneo Travel.',
  },
  'tour-detail': {
    en: '{tagline} {duration} tour in {location}, Sabah. {highlights} Book with Bea Borneo Travel.',
    bm: '{tagline} Pakej {duration} di {location}, Sabah. {highlights} Tempah dengan Bea Borneo Travel.',
  },
  'car-rental': {
    en: 'Book reliable car rentals in Sabah, Borneo. Self-drive and with-driver options available. Explore Kota Kinabalu and beyond at your own pace.',
    bm: 'Tempah sewa kereta yang dipercayai di Sabah, Borneo. Pilihan memandu sendiri dan dengan pemandu tersedia. Terokai Kota Kinabalu dengan selesa.',
  },
  about: {
    en: 'Learn about Bea Borneo Travel, Sabah\'s leading travel agency. Discover our passion for showcasing Borneo\'s natural beauty and cultural heritage.',
    bm: 'Ketahui lebih lanjut tentang Bea Borneo Travel, agensi pelancongan terkemuka di Sabah. Temui semangat kami untuk mempamerkan keindahan alam Borneo.',
  },
  contact: {
    en: 'Contact Bea Borneo Travel in Kota Kinabalu, Sabah. Plan your perfect Borneo adventure with our expert team. Get in touch today!',
    bm: 'Hubungi Bea Borneo Travel di Kota Kinabalu, Sabah. Rancang pengembaraan Borneo anda dengan pasukan pakar kami. Hubungi kami sekarang!',
  },
  events: {
    en: 'Explore exclusive events and special offers from Bea Borneo Travel. Book your Sabah adventure at the best rates. Discover amazing deals today!',
    bm: 'Terokai acara eksklusif dan tawaran istimewa dari Bea Borneo Travel. Tempah pengembaraan Sabah anda dengan harga terbaik. Temui tawaran menarik!',
  },
};

/**
 * Generate optimized title with templates and truncation
 */
function generateOptimizedTitle({
  pageType,
  title,
  locale,
  metadata = {},
}) {
  // Use template if pageType is provided
  if (pageType && titleTemplates[pageType]) {
    let template = titleTemplates[pageType][locale] || titleTemplates[pageType].en;

    // Replace placeholders for tour-detail
    if (pageType === 'tour-detail' && metadata.name) {
      template = template.replace('{name}', metadata.name);
      if (metadata.duration) {
        template = template.replace('{duration}', metadata.duration);
      } else {
        template = template.replace(' | {duration}', '').replace('{duration} ', '');
      }
    }

    // Truncate to 60 characters
    return truncateText(template, 60);
  }

  // Fallback to provided title or site name
  const fallbackTitle = getLocalizedValue(title, locale) ||
    getLocalizedValue(siteConfig.siteName, locale);

  return truncateText(fallbackTitle, 60);
}

/**
 * Generate optimized description with CTAs and location keywords
 */
function generateOptimizedDescription({
  pageType,
  description,
  locale,
  metadata = {},
}) {
  // Use template if pageType is provided
  if (pageType && descriptionTemplates[pageType]) {
    let template = descriptionTemplates[pageType][locale] || descriptionTemplates[pageType].en;

    // Replace placeholders for tour-detail
    if (pageType === 'tour-detail') {
      if (metadata.tagline) {
        template = template.replace('{tagline}', metadata.tagline);
      } else {
        template = template.replace('{tagline} ', '');
      }

      if (metadata.duration) {
        template = template.replace('{duration}', metadata.duration);
      } else {
        template = template.replace('{duration} ', '');
      }

      if (metadata.location) {
        template = template.replace('{location}', metadata.location);
      } else {
        template = template.replace(' in {location}', '').replace('{location}, ', '');
      }

      if (metadata.highlights) {
        template = template.replace('{highlights}', metadata.highlights);
      } else {
        template = template.replace('{highlights} ', '');
      }

      // Add starting price if available
      if (metadata.price) {
        const priceText = locale === 'en'
          ? ` Starting from RM${metadata.price}.`
          : ` Bermula RM${metadata.price}.`;
        // Try to insert before "Book with"
        const bookText = locale === 'en' ? 'Book with' : 'Tempah dengan';
        template = template.replace(bookText, priceText + ' ' + bookText);
      }
    }

    // Truncate to 150-160 character range (target 155)
    return truncateText(template, 160);
  }

  // Fallback to provided description or site description
  const fallbackDescription = getLocalizedValue(description, locale) ||
    getLocalizedValue(siteConfig.siteDescription, locale);

  // Ensure action verbs are present in fallback descriptions
  const actionVerbs = ['Book', 'Discover', 'Plan', 'Explore', 'Tempah', 'Terokai', 'Rancang'];
  const hasActionVerb = actionVerbs.some(verb => fallbackDescription.includes(verb));

  let finalDescription = fallbackDescription;

  // If no action verb, add a CTA prefix
  if (!hasActionVerb) {
    const ctaPrefix = locale === 'en'
      ? 'Discover the beauty of Sabah, Borneo. '
      : 'Temui keindahan Sabah, Borneo. ';
    finalDescription = ctaPrefix + fallbackDescription;
  }

  return truncateText(finalDescription, 160);
}

/**
 * Generate metadata for a page
 *
 * Enhanced version with CTR optimization, bilingual support, and length enforcement.
 *
 * @param {Object} options - Metadata options
 * @param {string|Object} options.title - Page title (can be localized object)
 * @param {string|Object} options.description - Page description (can be localized object)
 * @param {string} options.locale - Current locale ('en' or 'bm')
 * @param {string} options.path - Page path without locale prefix
 * @param {string} options.image - Page image URL
 * @param {Object} options.seo - CMS SEO overrides
 * @param {string} options.pageType - Page type for template selection (home, tours-listing, tour-detail, car-rental, about, contact, events)
 * @param {Object} options.metadata - Additional metadata for templates (name, duration, location, price, highlights, tagline)
 * @returns {Object} Next.js metadata object
 */
export function generateMetadata({
  title,
  description,
  locale = 'en',
  path = '',
  image,
  seo,
  pageType,
  metadata = {},
} = {}) {
  /**
   * CMS Override Priority (Requirement 2.7)
   * CMS values take precedence over everything else
   */
  let pageTitle;
  let pageDescription;

  if (seo?.title) {
    // CMS override for title
    pageTitle = truncateText(getLocalizedValue(seo.title, locale), 60);
  } else {
    // Generate optimized title
    pageTitle = generateOptimizedTitle({
      pageType,
      title,
      locale,
      metadata,
    });
  }

  if (seo?.description) {
    // CMS override for description
    pageDescription = truncateText(getLocalizedValue(seo.description, locale), 160);
  } else {
    // Generate optimized description
    pageDescription = generateOptimizedDescription({
      pageType,
      description,
      locale,
      metadata,
    });
  }

  /**
   * Image
   */
  const pageImage =
    seo?.ogImage?.asset?.url ||
    image ||
    `${siteConfig.baseUrl}${siteConfig.defaultImage}`;

  /**
   * Canonical
   */
  const canonicalUrl = generateCanonicalUrl({
    locale,
    path,
    seo,
  });

  /**
   * Alternate languages (Requirements 2.10, 16.6)
   */
  const normalizedPath = normalizePath(path);

  const languages = {};

  locales.forEach((loc) => {
    if (!normalizedPath || normalizedPath === '/') {
      languages[localeHtmlLang[loc]] =
        `${siteConfig.baseUrl}/${loc}`;
    } else {
      languages[localeHtmlLang[loc]] =
        `${siteConfig.baseUrl}/${loc}${normalizedPath}`;
    }
  });

  return {
    metadataBase: new URL(siteConfig.baseUrl),

    title: {
      default: pageTitle,
      template: `%s | ${getLocalizedValue(
        siteConfig.siteName,
        locale
      )}`,
    },

    description: pageDescription,

    alternates: {
      canonical: canonicalUrl,
      languages,
    },

    openGraph: {
      title: pageTitle,

      description: pageDescription,

      url: canonicalUrl,

      siteName: getLocalizedValue(
        siteConfig.siteName,
        locale
      ),

      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],

      locale: localeHtmlLang[locale],

      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',

      title: pageTitle,

      description: pageDescription,

      images: [pageImage],

      site: siteConfig.twitterHandle,
    },

    robots: {
      index: seo?.noIndex ? false : true,

      follow: seo?.noIndex ? false : true,

      googleBot: {
        index: seo?.noIndex ? false : true,

        follow: seo?.noIndex ? false : true,

        'max-video-preview': -1,

        'max-image-preview': 'large',

        'max-snippet': -1,
      },
    },
  };
}

/**
 * Generate JSON-LD structured data for organization
 */
export function generateOrganizationSchema(locale = 'en') {
  const org = siteConfig.organization;

  return {
    '@context': 'https://schema.org',

    '@type': org.schemaType,

    name: getLocalizedValue(org.name, locale),

    description: getLocalizedValue(
      siteConfig.siteDescription,
      locale
    ),

    url: siteConfig.baseUrl,

    logo: `${siteConfig.baseUrl}/images/logo.png`,

    image: `${siteConfig.baseUrl}/images/logo.png`,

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

    sameAs: [
      org.social.facebook,
      org.social.instagram,
      org.social.tiktok,
    ],

    priceRange: org.priceRange,
  };
}

/**
 * Generate JSON-LD structured data for a tour
 */
export function generateTourSchema(
  tour,
  locale = 'en'
) {
  if (!tour) return null;

  const org = siteConfig.organization;

  return {
    '@context': 'https://schema.org',

    '@type': 'TouristTrip',

    name: getLocalizedValue(
      tour.title,
      locale
    ),

    description: getLocalizedValue(
      tour.description || tour.shortDescription,
      locale
    ),

    provider: {
      '@type': org.schemaType,

      name: getLocalizedValue(org.name, locale),

      url: siteConfig.baseUrl,
    },

    url: `${siteConfig.baseUrl}/${locale}/tours/${tour.slug?.current || ''}`,
  };
}
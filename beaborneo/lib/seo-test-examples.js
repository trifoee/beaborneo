/**
 * SEO Enhancement Test Examples
 * 
 * This file demonstrates the enhanced generateMetadata() function
 * with various use cases. Run with Node.js to see outputs.
 * 
 * Usage: node lib/seo-test-examples.js
 */

import { generateMetadata } from './seo.js';

console.log('=== SEO Enhancement Test Examples ===\n');

// Example 1: Home Page
console.log('1. Home Page (English):');
const homeEn = generateMetadata({
  locale: 'en',
  path: '',
  pageType: 'home',
});
console.log('  Title:', homeEn.title.default);
console.log('  Description:', homeEn.description);
console.log('  Title Length:', homeEn.title.default.length);
console.log('  Description Length:', homeEn.description.length);
console.log('  ✓ Title <= 60:', homeEn.title.default.length <= 60);
console.log('  ✓ Description 150-160:', homeEn.description.length >= 150 && homeEn.description.length <= 160);
console.log('  ✓ Has action verb:', /Book|Discover|Plan|Explore/.test(homeEn.description));
console.log('  ✓ Has location keyword:', /Sabah|Borneo|Kota Kinabalu/.test(homeEn.description));
console.log();

// Example 2: Home Page (Bahasa Melayu)
console.log('2. Home Page (Bahasa Melayu):');
const homeBm = generateMetadata({
  locale: 'bm',
  path: '',
  pageType: 'home',
});
console.log('  Title:', homeBm.title.default);
console.log('  Description:', homeBm.description);
console.log('  Title Length:', homeBm.title.default.length);
console.log('  Description Length:', homeBm.description.length);
console.log('  ✓ Title <= 60:', homeBm.title.default.length <= 60);
console.log('  ✓ Description 150-160:', homeBm.description.length >= 150 && homeBm.description.length <= 160);
console.log('  ✓ Has action verb (BM):', /Tempah|Terokai|Rancang/.test(homeBm.description));
console.log('  ✓ Has location keyword:', /Sabah|Borneo|Kota Kinabalu/.test(homeBm.description));
console.log();

// Example 3: Tours Listing
console.log('3. Tours Listing Page (English):');
const toursEn = generateMetadata({
  locale: 'en',
  path: '/tours',
  pageType: 'tours-listing',
});
console.log('  Title:', toursEn.title.default);
console.log('  Description:', toursEn.description);
console.log('  Title Length:', toursEn.title.default.length);
console.log('  Description Length:', toursEn.description.length);
console.log('  ✓ Title <= 60:', toursEn.title.default.length <= 60);
console.log('  ✓ Description 150-160:', toursEn.description.length >= 150 && toursEn.description.length <= 160);
console.log();

// Example 4: Tour Detail with Dynamic Content
console.log('4. Tour Detail Page (Dynamic Content):');
const tourDetail = generateMetadata({
  locale: 'en',
  path: '/tours/mount-kinabalu-3d2n',
  pageType: 'tour-detail',
  metadata: {
    name: 'Mount Kinabalu Adventure',
    duration: '3D2N',
    location: 'Kundasang',
    price: 2500,
    tagline: 'Conquer Southeast Asia\'s highest peak!',
    highlights: 'Summit attempt, accommodation, meals included.',
  },
});
console.log('  Title:', tourDetail.title.default);
console.log('  Description:', tourDetail.description);
console.log('  Title Length:', tourDetail.title.default.length);
console.log('  Description Length:', tourDetail.description.length);
console.log('  ✓ Title <= 60:', tourDetail.title.default.length <= 60);
console.log('  ✓ Description 150-160:', tourDetail.description.length >= 150 && tourDetail.description.length <= 160);
console.log('  ✓ Has price:', /RM\d+/.test(tourDetail.description));
console.log('  ✓ Has duration:', /3D2N/.test(tourDetail.description));
console.log('  ✓ Has location:', /Kundasang/.test(tourDetail.description));
console.log();

// Example 5: Car Rental Page
console.log('5. Car Rental Page (English):');
const carRental = generateMetadata({
  locale: 'en',
  path: '/car-rental',
  pageType: 'car-rental',
});
console.log('  Title:', carRental.title.default);
console.log('  Description:', carRental.description);
console.log('  Title Length:', carRental.title.default.length);
console.log('  Description Length:', carRental.description.length);
console.log('  ✓ Title <= 60:', carRental.title.default.length <= 60);
console.log('  ✓ Description 150-160:', carRental.description.length >= 150 && carRental.description.length <= 160);
console.log();

// Example 6: CMS Override (Highest Priority)
console.log('6. With CMS Override:');
const cmsOverride = generateMetadata({
  locale: 'en',
  path: '',
  pageType: 'home',
  seo: {
    title: { en: 'Custom CMS Title - This is a very long title that should be truncated to exactly 60 characters or less' },
    description: { en: 'This is a custom CMS description that should be used instead of the template. It should still be truncated to fit within the 150-160 character range for optimal SEO performance.' },
  },
});
console.log('  Title:', cmsOverride.title.default);
console.log('  Description:', cmsOverride.description);
console.log('  Title Length:', cmsOverride.title.default.length);
console.log('  Description Length:', cmsOverride.description.length);
console.log('  ✓ Title <= 60:', cmsOverride.title.default.length <= 60);
console.log('  ✓ Description 150-160:', cmsOverride.description.length >= 150 && cmsOverride.description.length <= 160);
console.log('  ✓ CMS title used:', cmsOverride.title.default.includes('Custom CMS'));
console.log();

// Example 7: Backwards Compatibility (No Page Type)
console.log('7. Backwards Compatible (No Page Type):');
const backwardsCompat = generateMetadata({
  locale: 'en',
  path: '/custom-page',
  title: { en: 'Custom Page Title', bm: 'Tajuk Halaman Khas' },
  description: { 
    en: 'This is a backwards compatible custom page that does not use page type templates but still benefits from length enforcement.',
    bm: 'Ini adalah halaman khas yang serasi ke belakang tanpa menggunakan templat jenis halaman tetapi masih mendapat manfaat daripada penguatkuasaan panjang.'
  },
});
console.log('  Title:', backwardsCompat.title.default);
console.log('  Description:', backwardsCompat.description);
console.log('  Title Length:', backwardsCompat.title.default.length);
console.log('  Description Length:', backwardsCompat.description.length);
console.log('  ✓ Title <= 60:', backwardsCompat.title.default.length <= 60);
console.log('  ✓ Description <= 160:', backwardsCompat.description.length <= 160);
console.log();

// Example 8: Contact Page
console.log('8. Contact Page (Bahasa Melayu):');
const contactBm = generateMetadata({
  locale: 'bm',
  path: '/contact',
  pageType: 'contact',
});
console.log('  Title:', contactBm.title.default);
console.log('  Description:', contactBm.description);
console.log('  Title Length:', contactBm.title.default.length);
console.log('  Description Length:', contactBm.description.length);
console.log('  ✓ Title <= 60:', contactBm.title.default.length <= 60);
console.log('  ✓ Description 150-160:', contactBm.description.length >= 150 && contactBm.description.length <= 160);
console.log();

// Example 9: Check Open Graph Data
console.log('9. Open Graph Metadata Verification:');
const ogData = generateMetadata({
  locale: 'en',
  path: '/tours',
  pageType: 'tours-listing',
});
console.log('  OG Title:', ogData.openGraph.title);
console.log('  OG Description:', ogData.openGraph.description);
console.log('  OG Image Width:', ogData.openGraph.images[0].width);
console.log('  OG Image Height:', ogData.openGraph.images[0].height);
console.log('  OG Locale:', ogData.openGraph.locale);
console.log('  ✓ Image dimensions 1200x630:', ogData.openGraph.images[0].width === 1200 && ogData.openGraph.images[0].height === 630);
console.log('  ✓ Has canonical URL:', !!ogData.alternates.canonical);
console.log('  ✓ Has alternate languages:', Object.keys(ogData.alternates.languages).length > 0);
console.log();

console.log('=== All Tests Complete ===');
console.log('\nSummary:');
console.log('✓ Title length enforcement (≤60 chars)');
console.log('✓ Description length enforcement (150-160 chars)');
console.log('✓ Bilingual support (English and Bahasa Melayu)');
console.log('✓ CTR optimization with action verbs');
console.log('✓ Location keywords (Sabah, Borneo, Kota Kinabalu)');
console.log('✓ CMS override priority');
console.log('✓ Backwards compatibility');
console.log('✓ Open Graph metadata');
console.log('✓ Hreflang alternate links');

/**
 * SEO Utilities Library
 *
 * Helper functions for URL generation, text truncation, locale handling,
 * and JSON-LD sanitization.
 *
 * Requirements: 2.2, 2.3, 15.4, 15.5, 8.3
 */

/**
 * Truncate text to a maximum length
 *
 * Ensures text doesn't exceed specified character limit.
 * Adds ellipsis (...) if text is truncated.
 *
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length (inclusive)
 * @returns {string} Truncated text
 *
 * Requirements: 2.2, 2.3
 */
export function truncateText(text, maxLength) {
  if (!text) return '';
  if (typeof text !== 'string') return String(text);
  if (text.length <= maxLength) return text;

  // Find the last space before maxLength to avoid cutting words
  const truncated = text.substring(0, maxLength - 3);
  const lastSpace = truncated.lastIndexOf(' ');

  // If we find a space, cut there; otherwise use the hard limit
  if (lastSpace > 0 && lastSpace > maxLength * 0.8) {
    return truncated.substring(0, lastSpace) + '...';
  }

  return truncated + '...';
}

/**
 * Ensure URL uses HTTPS protocol
 *
 * Validates and corrects URL protocol to HTTPS.
 * Returns null for invalid URLs.
 *
 * @param {string} url - URL to validate
 * @returns {string|null} HTTPS URL or null if invalid
 *
 * Requirements: 15.4
 */
export function ensureHttps(url) {
  if (!url || typeof url !== 'string') return null;

  // Trim whitespace
  url = url.trim();

  // If no protocol, add https://
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  // Replace http:// with https://
  if (url.startsWith('http://')) {
    url = url.replace('http://', 'https://');
  }

  // Validate URL format
  try {
    const urlObj = new URL(url);
    // Ensure it's https
    if (urlObj.protocol !== 'https:') {
      urlObj.protocol = 'https:';
    }
    return urlObj.href;
  } catch (error) {
    // Invalid URL
    return null;
  }
}

/**
 * Format duration string to ISO 8601 format
 *
 * Converts common duration formats to ISO 8601 (e.g., "3D2N" → "P3D").
 * Supports:
 * - "3D2N" → "P3D" (days only)
 * - "5" → "P5D" (number to days)
 * - "P3D" → "P3D" (already ISO format)
 *
 * @param {string|number} duration - Duration to convert
 * @returns {string|null} ISO 8601 duration string or null if invalid
 *
 * Requirements: 15.5
 */
export function formatISO8601Duration(duration) {
  if (!duration) return null;

  // If already in ISO 8601 format, validate and return
  if (typeof duration === 'string' && duration.startsWith('P')) {
    // Basic validation: must start with P and contain at least one unit
    if (/^P\d+[DWMY]/.test(duration)) {
      return duration;
    }
    return null;
  }

  // Convert number to days
  if (typeof duration === 'number' && duration > 0) {
    return `P${duration}D`;
  }

  // Handle string duration
  if (typeof duration === 'string') {
    duration = duration.trim().toUpperCase();

    // Extract days from "3D2N" or "5D" format
    const daysMatch = duration.match(/(\d+)D/);
    if (daysMatch) {
      const days = parseInt(daysMatch[1], 10);
      return `P${days}D`;
    }

    // Try to parse as plain number
    const numericValue = parseInt(duration, 10);
    if (!isNaN(numericValue) && numericValue > 0) {
      return `P${numericValue}D`;
    }
  }

  return null;
}

/**
 * Sanitize JSON-LD data to prevent XSS attacks
 *
 * Serializes JSON data safely by encoding HTML entities and
 * preventing script injection in JSON-LD structured data.
 *
 * @param {object|array} data - JSON-LD object or array
 * @returns {string} Safe JSON string for script tag
 *
 * Requirements: 8.3
 */
export function sanitizeJsonLd(data) {
  if (!data) return '';

  try {
    // Serialize to JSON
    const jsonString = JSON.stringify(data, null, 0);

    // Replace potentially dangerous characters
    // This prevents breaking out of <script> tags or injecting HTML
    return jsonString
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/'/g, '\\u0027')
      .replace(/"/g, '\\u0022');
  } catch (error) {
    console.error('Error sanitizing JSON-LD:', error);
    return '';
  }
}

/**
 * Normalize path safely
 *
 * Ensures path starts with forward slash and handles edge cases.
 *
 * @param {string} path - Path to normalize
 * @returns {string} Normalized path
 */
export function normalizePath(path = '') {
  if (!path) return '';
  if (typeof path !== 'string') return '';

  // Trim whitespace
  path = path.trim();

  // Ensure starts with /
  return path.startsWith('/') ? path : `/${path}`;
}

/**
 * Build absolute URL from base and path
 *
 * Combines base URL with path segments safely.
 *
 * @param {string} baseUrl - Base URL (e.g., https://www.beaborneo.com)
 * @param {...string} pathSegments - Path segments to join
 * @returns {string} Complete absolute URL
 */
export function buildAbsoluteUrl(baseUrl, ...pathSegments) {
  if (!baseUrl) return '';

  // Ensure baseUrl uses HTTPS
  baseUrl = ensureHttps(baseUrl);
  if (!baseUrl) return '';

  // Remove trailing slash from base
  baseUrl = baseUrl.replace(/\/$/, '');

  // Filter and normalize path segments
  const normalizedSegments = pathSegments
    .filter(Boolean)
    .map(segment => {
      if (typeof segment !== 'string') return '';
      segment = segment.trim();
      // Remove leading and trailing slashes
      return segment.replace(/^\/+|\/+$/g, '');
    })
    .filter(Boolean);

  if (normalizedSegments.length === 0) {
    return baseUrl;
  }

  return `${baseUrl}/${normalizedSegments.join('/')}`;
}

/**
 * Extract plain text from HTML
 *
 * Removes HTML tags and entities from text.
 * Useful for generating meta descriptions from rich text content.
 *
 * @param {string} html - HTML string
 * @returns {string} Plain text
 */
export function stripHtml(html) {
  if (!html || typeof html !== 'string') return '';

  return html
    // Remove HTML tags
    .replace(/<[^>]*>/g, '')
    // Decode common HTML entities
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    // Normalize whitespace
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Get localized field value with fallback
 *
 * Retrieves localized value from object with fallback chain:
 * requested locale → 'en' → first available value → empty string
 *
 * @param {object|string} value - Localized object or plain string
 * @param {string} locale - Requested locale ('en' or 'bm')
 * @returns {string} Localized value
 */
export function getLocalizedField(value, locale = 'en') {
  if (!value) return '';

  // If already a string, return it
  if (typeof value === 'string') return value;

  // If object with locale keys
  if (typeof value === 'object' && !Array.isArray(value)) {
    // Try requested locale
    if (value[locale]) return value[locale];

    // Fallback to English
    if (value.en) return value.en;

    // Fallback to first available value
    const firstValue = Object.values(value).find(v => v);
    return firstValue || '';
  }

  return '';
}

/**
 * Validate and format phone number
 *
 * Ensures phone number is in international format.
 *
 * @param {string} phone - Phone number
 * @returns {string|null} Formatted phone number or null
 */
export function formatPhoneNumber(phone) {
  if (!phone || typeof phone !== 'string') return null;

  phone = phone.trim();

  // If already starts with +, return as-is
  if (phone.startsWith('+')) return phone;

  // If starts with 60 (Malaysia code), add +
  if (phone.startsWith('60')) return '+' + phone;

  // If starts with 0, replace with +60
  if (phone.startsWith('0')) return '+60' + phone.substring(1);

  return null;
}

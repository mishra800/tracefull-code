import DOMPurify from 'dompurify';

export const ALLOWED_RICH_TAGS = [
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'sub', 'sup',
  'ul', 'ol', 'li', 'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'blockquote', 'img', 'span', 'div', 'pre', 'code', 'hr',
  'table', 'thead', 'tbody', 'tr', 'th', 'td', 'font',
];

export const ALLOWED_RICH_ATTRS = [
  'href', 'src', 'alt', 'title', 'target', 'rel', 'style', 'class', 'color',
];

export const ALLOWED_URI_REGEX = /^(?:https?:|mailto:|\/|#)/i;

const DOMPURIFY_CONFIG = {
  ALLOWED_TAGS: ALLOWED_RICH_TAGS,
  ALLOWED_ATTR: ALLOWED_RICH_ATTRS,
  ALLOWED_URI_REGEXP: ALLOWED_URI_REGEX,
  ALLOW_DATA_ATTR: false,
  FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math', 'form', 'input', 'textarea', 'select', 'button'],
};

/**
 * Validate a URL for safe use in href/src attributes (blocks javascript:, data:, vbscript:).
 */
export function safeHref(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (!trimmed) return null;
  // Strip ASCII control characters and whitespace before scheme check
  // eslint-disable-next-line no-control-regex
  const normalized = trimmed.replace(/[\u0000-\u0020]+/g, '');
  if (/^(?:https?:|mailto:|\/|#)/i.test(normalized)) {
    return trimmed;
  }
  return null;
}

/**
 * Sanitize untrusted HTML to a clean HTML string using DOMPurify allow-lists.
 */
export function sanitizeRichHtml(html) {
  if (!html) return '';
  return DOMPurify.sanitize(String(html), DOMPURIFY_CONFIG);
}

/**
 * Sanitize untrusted HTML directly into a DocumentFragment (never executes scripts or loads images).
 */
export function sanitizeToFragment(html) {
  if (!html) return document.createDocumentFragment();
  return DOMPurify.sanitize(String(html), {
    ...DOMPURIFY_CONFIG,
    RETURN_DOM_FRAGMENT: true,
  });
}

/**
 * Safely extract plain text from HTML without executing scripts or triggering resource loads.
 */
export function stripHtml(html) {
  if (!html) return '';
  try {
    const clean = sanitizeRichHtml(html);
    const doc = new DOMParser().parseFromString(clean, 'text/html');
    return (doc.body?.textContent || '').replace(/\s+/g, ' ').trim();
  } catch {
    return String(html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }
}

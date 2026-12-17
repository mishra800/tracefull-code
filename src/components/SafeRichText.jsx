import React, { useMemo } from 'react';
import { sanitizeToFragment, safeHref, ALLOWED_RICH_TAGS } from '../utils/sanitizeHtml';

const ALLOWED_TAG_SET = new Set(ALLOWED_RICH_TAGS);
const VOID_TAGS = new Set(['br', 'hr', 'img']);

const SAFE_COLOR_NAMES = {
  black: [0, 0, 0],
  darkgray: [169, 169, 169],
  darkgrey: [169, 169, 169],
  dimgray: [105, 105, 105],
  dimgrey: [105, 105, 105],
  gray: [128, 128, 128],
  grey: [128, 128, 128],
};

function parseColorToRgb(colorStr) {
  if (!colorStr) return null;
  const trimmed = colorStr.trim().toLowerCase();
  if (trimmed.startsWith('rgb')) {
    const match = trimmed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (match) return [parseInt(match[1], 10), parseInt(match[2], 10), parseInt(match[3], 10)];
  }
  if (trimmed.startsWith('#')) {
    const hex = trimmed.substring(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length === 6) {
      return [
        parseInt(hex.substring(0, 2), 16),
        parseInt(hex.substring(2, 4), 16),
        parseInt(hex.substring(4, 6), 16),
      ];
    }
  }
  return SAFE_COLOR_NAMES[trimmed] || null;
}

function extractSafeStyle(el) {
  if (!el.style || el.style.length === 0) return undefined;
  const style = {};

  const color = el.style.color;
  if (color && !/url\(|expression\(/i.test(color)) {
    const rgb = parseColorToRgb(color);
    if (rgb) {
      const [r, g, b] = rgb;
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      style.color = brightness < 120 ? 'inherit' : color;
    } else {
      style.color = color;
    }
  }

  const bgColor = el.style.backgroundColor;
  if (bgColor && !/url\(|expression\(/i.test(bgColor)) {
    const rgb = parseColorToRgb(bgColor);
    if (rgb) {
      const [r, g, b] = rgb;
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      style.backgroundColor = brightness > 200 ? 'transparent' : bgColor;
    } else {
      style.backgroundColor = bgColor;
    }
  }

  const textAlign = el.style.textAlign;
  if (textAlign && /^(left|right|center|justify)$/i.test(textAlign.trim())) {
    style.textAlign = textAlign.trim().toLowerCase();
  }

  const fontWeight = el.style.fontWeight;
  if (fontWeight && /^(normal|bold|bolder|lighter|[1-9]00)$/i.test(fontWeight.trim())) {
    style.fontWeight = fontWeight.trim();
  }

  const fontStyle = el.style.fontStyle;
  if (fontStyle && /^(normal|italic|oblique)$/i.test(fontStyle.trim())) {
    style.fontStyle = fontStyle.trim();
  }

  const textDecoration = el.style.textDecoration || el.style.textDecorationLine;
  if (textDecoration && /^(none|underline|line-through|overline)$/i.test(textDecoration.trim())) {
    style.textDecoration = textDecoration.trim();
  }

  return Object.keys(style).length > 0 ? style : undefined;
}

function domNodeToReact(node, key) {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.nodeValue;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const rawTag = node.tagName.toLowerCase();
  const tag = rawTag === 'font' ? 'span' : rawTag;
  if (!ALLOWED_TAG_SET.has(tag)) {
    return Array.from(node.childNodes).map((child, idx) => domNodeToReact(child, `${key}-${idx}`));
  }

  const props = { key };

  const classAttr = node.getAttribute('class');
  if (classAttr) {
    props.className = classAttr;
  }

  const titleAttr = node.getAttribute('title');
  if (titleAttr) {
    props.title = titleAttr;
  }

  if (tag === 'a') {
    const href = safeHref(node.getAttribute('href'));
    if (href) {
      props.href = href;
      const target = node.getAttribute('target');
      if (target === '_blank') {
        props.target = '_blank';
        props.rel = 'noopener noreferrer';
      }
    }
  }

  if (tag === 'img') {
    const src = safeHref(node.getAttribute('src'));
    if (!src) return null;
    props.src = src;
    props.alt = node.getAttribute('alt') || '';
    props.loading = 'lazy';
  }

  const safeStyle = extractSafeStyle(node);
  if (safeStyle) {
    props.style = safeStyle;
  }

  if (VOID_TAGS.has(tag)) {
    return React.createElement(tag, props);
  }

  const children = Array.from(node.childNodes)
    .map((child, idx) => domNodeToReact(child, `${key}-${idx}`))
    .filter((child) => child !== null && child !== undefined);

  return React.createElement(tag, props, ...children);
}

/**
 * Element-emitting rich-text renderer backed by DOMPurify.
 * Emits React virtual DOM nodes directly while preserving formatted blog/event content.
 */
export default function SafeRichText({ html, className }) {
  const elements = useMemo(() => {
    if (!html || typeof document === 'undefined') return null;
    const fragment = sanitizeToFragment(html);
    return Array.from(fragment.childNodes)
      .map((node, idx) => domNodeToReact(node, `rt-${idx}`))
      .filter((child) => child !== null && child !== undefined);
  }, [html]);

  return <div className={className}>{elements}</div>;
}

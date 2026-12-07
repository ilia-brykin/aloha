import {
  isBrowser,
} from "../../utils/isBrowser";

/**
 * The element from a selector or the element itself.
 */
export function resolveElement(value, fallback) {
  if (!isBrowser()) {
    return undefined;
  }
  if (!value) {
    return fallback;
  }
  if (typeof value === "string") {
    return document.querySelector(value) || fallback;
  }
  return value;
}

export function slugify(text) {
  return `${ text }`
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "_")
    .replace(/^_+|_+$/g, "");
}

/**
 * The heading is hidden (display: none or the attribute hidden) itself or in one of its parents up to the container.
 */
export function isElementHidden(element, container) {
  let current = element;
  while (current && current !== container?.parentElement) {
    if (current.hidden || globalThis.getComputedStyle(current).display === "none") {
      return true;
    }
    current = current.parentElement;
  }
  return false;
}

export function getLabel(element) {
  const CLONE = element.cloneNode(true);
  CLONE.querySelectorAll(".a_sr_only").forEach(item => item.remove());
  // a count like "(21)" in its own element: a space before it, "Props (21)"
  CLONE.querySelectorAll("*").forEach(item => {
    if (item.previousSibling && /^\s*\(/.test(item.textContent)) {
      item.before(" ");
    }
  });
  return `${ CLONE.textContent }`.replace(/\s+/g, " ").trim();
}

/**
 * Removes the dividers at the start, at the end and the dividers that follow each other,
 * e.g. when the headings between them are hidden.
 */
export function cleanDividers(items) {
  const RESULT = [];
  items.forEach(item => {
    if (item.divider && (!RESULT.length || RESULT[RESULT.length - 1].divider)) {
      return;
    }
    RESULT.push(item);
  });
  if (RESULT.length && RESULT[RESULT.length - 1].divider) {
    RESULT.pop();
  }
  return RESULT;
}

export function getLevel(element) {
  const MATCH = /^h([1-6])$/i.exec(element.tagName);
  return MATCH ? Number(MATCH[1]) : 2;
}

export function getElementById(id, container) {
  if (!isBrowser() || !id) {
    return undefined;
  }
  return (container || document).querySelector(`[id="${ `${ id }`.replace(/["\\]/g, "\\$&") }"]`) ||
    document.getElementById(id);
}

export function isReducedMotion() {
  return isBrowser() &&
    typeof globalThis.matchMedia === "function" &&
    globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

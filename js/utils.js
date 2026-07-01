/**
 * utils.js — Generic helper functions used across the app
 */

/**
 * Debounce a function call.
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export function debounce(fn, delay) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Truncate a string to a max length, appending an ellipsis.
 */
export function truncate(str, maxLength = 120) {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trim() + '…';
}

/**
 * Format a date string (YYYY-MM-DD) to a readable form.
 */
export function formatDate(dateStr) {
  if (!dateStr) return 'Date inconnue';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return 'Date inconnue';
  return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
}

/**
 * Extract the year from a date string.
 */
export function getYear(dateStr) {
  if (!dateStr) return '—';
  const year = new Date(dateStr).getFullYear();
  return isNaN(year) ? '—' : year;
}

/**
 * Format minutes into "Xh Ymin".
 */
export function formatRuntime(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}min` : `${m}min`;
}

/**
 * Format a vote average (0-10) to one decimal.
 */
export function formatRating(value) {
  if (value === undefined || value === null) return 'N/A';
  return Number(value).toFixed(1);
}

/**
 * Escape HTML special characters to prevent injection when interpolating text.
 */
export function escapeHTML(str) {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Read a JSON value from localStorage safely.
 */
export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.warn(`Impossible de lire la clé "${key}" du localStorage`, err);
    return fallback;
  }
}

/**
 * Write a JSON value to localStorage safely.
 */
export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Impossible d'écrire la clé "${key}" dans le localStorage`, err);
    return false;
  }
}

/**
 * Simple unique-id generator for DOM elements.
 */
export function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

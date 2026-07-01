/**
 * search.js — Instant, case-insensitive search & search history management
 */
import { CONFIG } from './config.js';
import { readStorage, writeStorage } from './utils.js';

/**
 * Filter movies by title/overview, case-insensitive, accent-insensitive.
 */
export function searchMovies(movies, query) {
  const normalized = normalizeText(query);
  if (!normalized) return movies;
  return movies.filter((m) => {
    const title = normalizeText(m.title);
    const overview = normalizeText(m.overview);
    return title.includes(normalized) || overview.includes(normalized);
  });
}

/**
 * Lowercase + strip diacritics for robust comparisons.
 */
function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Retrieve stored search history (array of strings, most recent first).
 */
export function getSearchHistory() {
  return readStorage(CONFIG.STORAGE_KEYS.SEARCH_HISTORY, []);
}

/**
 * Add a query to search history, deduplicated and capped in length.
 */
export function addToSearchHistory(query) {
  const trimmed = query.trim();
  if (!trimmed) return getSearchHistory();
  let history = getSearchHistory().filter((q) => q.toLowerCase() !== trimmed.toLowerCase());
  history.unshift(trimmed);
  history = history.slice(0, CONFIG.MAX_SEARCH_HISTORY);
  writeStorage(CONFIG.STORAGE_KEYS.SEARCH_HISTORY, history);
  return history;
}

/**
 * Clear the search history.
 */
export function clearSearchHistory() {
  writeStorage(CONFIG.STORAGE_KEYS.SEARCH_HISTORY, []);
}

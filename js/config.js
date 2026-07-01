/**
 * config.js — Global configuration & constants
 */
export const CONFIG = {
  // Set your TMDB API key here to enable live data. Leave empty to use local fallback (data/movies.json).
  TMDB_API_KEY: '',
  TMDB_BASE_URL: 'https://api.themoviedb.org/3',
  TMDB_IMAGE_BASE: 'https://image.tmdb.org/t/p/w500',
  TMDB_IMAGE_BASE_HD: 'https://image.tmdb.org/t/p/original',
  LOCAL_DATA_PATH: 'data/movies.json',
  ITEMS_PER_PAGE: 8,
  DEBOUNCE_DELAY: 350,
  TOAST_DURATION: 3000,
  STORAGE_KEYS: {
    FAVORITES: 'movieapp_favorites',
    SEARCH_HISTORY: 'movieapp_search_history',
  },
  MAX_SEARCH_HISTORY: 6,
};

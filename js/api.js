/**
 * api.js — Data access layer.
 * Tries the TMDB API first (if a key is configured); otherwise — or on any
 * network/API failure — falls back transparently to the local JSON dataset.
 */
import { CONFIG } from './config.js';
import { normalizeFromTMDB, normalizeFromLocal } from './data.js';

/**
 * Fetch popular movies, either from TMDB or from the local fallback file.
 * @returns {Promise<{movies: Array, source: 'tmdb'|'local'}>}
 */
export async function fetchMovies() {
  if (CONFIG.TMDB_API_KEY) {
    try {
      const movies = await fetchFromTMDB();
      return { movies, source: 'tmdb' };
    } catch (err) {
      console.warn('TMDB API indisponible, utilisation du fallback local.', err);
      return { movies: await fetchFromLocal(), source: 'local' };
    }
  }
  return { movies: await fetchFromLocal(), source: 'local' };
}

/**
 * Fetch several pages of popular movies from TMDB and normalize them.
 */
async function fetchFromTMDB() {
  const pages = [1, 2];
  const requests = pages.map((page) =>
    fetch(`${CONFIG.TMDB_BASE_URL}/movie/popular?api_key=${CONFIG.TMDB_API_KEY}&language=fr-FR&page=${page}`)
  );
  const responses = await Promise.all(requests);

  for (const res of responses) {
    if (!res.ok) throw new Error(`Erreur TMDB: ${res.status}`);
  }

  const payloads = await Promise.all(responses.map((res) => res.json()));
  const rawMovies = payloads.flatMap((p) => p.results || []);
  return rawMovies.map(normalizeFromTMDB);
}

/**
 * Load and normalize the local JSON dataset (data/movies.json).
 */
async function fetchFromLocal() {
  const res = await fetch(CONFIG.LOCAL_DATA_PATH);
  if (!res.ok) throw new Error('Impossible de charger le fichier local data/movies.json');
  const json = await res.json();
  return (json.movies || []).map(normalizeFromLocal);
}

/**
 * Build a full poster URL given a path, depending on the data source.
 */
export function getPosterUrl(movie, hd = false) {
  if (movie.isLocal) {
    return movie.posterPath || 'assets/images/placeholder-poster.svg';
  }
  if (!movie.posterPath) return 'assets/images/placeholder-poster.svg';
  const base = hd ? CONFIG.TMDB_IMAGE_BASE_HD : CONFIG.TMDB_IMAGE_BASE;
  return `${base}${movie.posterPath}`;
}

/**
 * Build a full backdrop URL given a path, depending on the data source.
 */
export function getBackdropUrl(movie) {
  if (movie.isLocal) {
    return movie.backdropPath || movie.posterPath || 'assets/images/placeholder-poster.svg';
  }
  if (!movie.backdropPath) return getPosterUrl(movie, true);
  return `${CONFIG.TMDB_IMAGE_BASE_HD}${movie.backdropPath}`;
}

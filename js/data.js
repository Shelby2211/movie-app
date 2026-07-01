/**
 * data.js — Static reference data & normalization helpers
 */

/** TMDB genre id → name mapping (used when consuming the TMDB API) */
export const GENRE_MAP = {
  28: 'Action',
  12: 'Aventure',
  16: 'Animation',
  35: 'Comédie',
  80: 'Crime',
  99: 'Documentaire',
  18: 'Drame',
  10751: 'Famille',
  14: 'Fantastique',
  36: 'Histoire',
  27: 'Horreur',
  10402: 'Musique',
  9648: 'Mystère',
  10749: 'Romance',
  878: 'Science-Fiction',
  10770: 'Téléfilm',
  53: 'Thriller',
  10752: 'Guerre',
  37: 'Western',
};

/** Ordered list of genres used to populate the genre filter <select> */
export const GENRE_LIST = Object.values(GENRE_MAP).sort((a, b) => a.localeCompare(b));

/**
 * Normalize a TMDB API movie object into the app's internal shape.
 */
export function normalizeFromTMDB(movie) {
  return {
    id: movie.id,
    title: movie.title || movie.original_title || 'Titre inconnu',
    overview: movie.overview || 'Aucune description disponible.',
    releaseDate: movie.release_date || null,
    genres: (movie.genre_ids || []).map((id) => GENRE_MAP[id]).filter(Boolean),
    rating: movie.vote_average ?? 0,
    voteCount: movie.vote_count ?? 0,
    popularity: movie.popularity ?? 0,
    language: movie.original_language || 'n/a',
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
    runtime: movie.runtime || null,
  };
}

/**
 * Normalize a local JSON movie object (data/movies.json) into the app's internal shape.
 * Local items already match most fields; this guarantees consistent typing.
 */
export function normalizeFromLocal(movie) {
  return {
    id: movie.id,
    title: movie.title || 'Titre inconnu',
    overview: movie.overview || 'Aucune description disponible.',
    releaseDate: movie.releaseDate || null,
    genres: movie.genres || [],
    rating: movie.rating ?? 0,
    voteCount: movie.voteCount ?? 0,
    popularity: movie.popularity ?? 0,
    language: movie.language || 'fr',
    posterPath: movie.posterPath || null,
    backdropPath: movie.backdropPath || null,
    runtime: movie.runtime || null,
    isLocal: true,
  };
}

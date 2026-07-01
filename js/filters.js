/**
 * filters.js — Genre filtering & sorting logic
 */

/**
 * Filter a list of movies by genre name. 'all' returns the full list.
 */
export function filterByGenre(movies, genre) {
  if (!genre || genre === 'all') return movies;
  return movies.filter((m) => (m.genres || []).includes(genre));
}

/**
 * Sort movies according to a sort key.
 * Supported keys: 'title-az', 'title-za', 'date-desc', 'date-asc', 'rating-desc'
 */
export function sortMovies(movies, sortKey) {
  const list = [...movies];
  switch (sortKey) {
    case 'title-az':
      return list.sort((a, b) => a.title.localeCompare(b.title));
    case 'title-za':
      return list.sort((a, b) => b.title.localeCompare(a.title));
    case 'date-desc':
      return list.sort((a, b) => new Date(b.releaseDate || 0) - new Date(a.releaseDate || 0));
    case 'date-asc':
      return list.sort((a, b) => new Date(a.releaseDate || 0) - new Date(b.releaseDate || 0));
    case 'rating-desc':
      return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    default:
      return list;
  }
}

/**
 * Build the <option> list for the genre filter select element.
 */
export function populateGenreFilter(selectEl, genreList) {
  selectEl.innerHTML = '<option value="all">Tous les genres</option>';
  genreList.forEach((genre) => {
    const opt = document.createElement('option');
    opt.value = genre;
    opt.textContent = genre;
    selectEl.appendChild(opt);
  });
}

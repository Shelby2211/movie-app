/**
 * ui.js — DOM rendering: movie cards, toasts, empty/error states
 */
import { getPosterUrl } from './api.js';
import { truncate, getYear, formatRating, formatRuntime, escapeHTML } from './utils.js';
import { CONFIG } from './config.js';

/**
 * Build the HTML markup for a single movie card.
 */
export function renderMovieCard(movie, isFavorite) {
  const poster = getPosterUrl(movie);
  const genres = (movie.genres || []).slice(0, 2);
  const runtime = formatRuntime(movie.runtime);

  const card = document.createElement('article');
  card.className = 'movie-card';
  card.setAttribute('data-id', movie.id);
  card.innerHTML = `
    <div class="movie-card__poster-wrap">
      <img
        class="movie-card__poster"
        src="${poster}"
        alt="Affiche du film ${escapeHTML(movie.title)}"
        loading="lazy"
        onerror="this.src='assets/images/placeholder-poster.svg'"
      />
      <span class="movie-card__rating" aria-label="Note: ${formatRating(movie.rating)} sur 10">
        <i class="fa-solid fa-star" aria-hidden="true"></i> ${formatRating(movie.rating)}
      </span>
      <button
        class="movie-card__favorite ${isFavorite ? 'is-active' : ''}"
        data-action="toggle-favorite"
        data-id="${movie.id}"
        aria-pressed="${isFavorite}"
        aria-label="${isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}"
      >
        <i class="fa-solid fa-heart" aria-hidden="true"></i>
      </button>
    </div>
    <div class="movie-card__body">
      <h3 class="movie-card__title" title="${escapeHTML(movie.title)}">${escapeHTML(movie.title)}</h3>
      <div class="movie-card__meta">
        <span><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${getYear(movie.releaseDate)}</span>
        ${runtime ? `<span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${runtime}</span>` : ''}
      </div>
      <div class="movie-card__genres">
        ${genres.map((g) => `<span class="tag">${escapeHTML(g)}</span>`).join('') || '<span class="tag">Genre inconnu</span>'}
      </div>
      <p class="movie-card__desc">${escapeHTML(truncate(movie.overview, 110))}</p>
      <div class="movie-card__footer">
        <button class="movie-card__more" data-action="open-modal" data-id="${movie.id}" aria-haspopup="dialog">
          Voir plus <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  `;
  return card;
}

/**
 * Render a list of movies into the grid container, replacing its content.
 */
export function renderMovieGrid(gridEl, movies, favoriteIds) {
  gridEl.innerHTML = '';
  if (!movies.length) {
    gridEl.appendChild(renderEmptyState());
    return;
  }
  const frag = document.createDocumentFragment();
  movies.forEach((movie) => {
    frag.appendChild(renderMovieCard(movie, favoriteIds.has(movie.id)));
  });
  gridEl.appendChild(frag);
}

/**
 * Append additional movie cards to an existing grid (used by "Load more").
 */
export function appendMovieCards(gridEl, movies, favoriteIds) {
  const frag = document.createDocumentFragment();
  movies.forEach((movie) => {
    frag.appendChild(renderMovieCard(movie, favoriteIds.has(movie.id)));
  });
  gridEl.appendChild(frag);
}

/**
 * Build an "empty results" placeholder element.
 */
export function renderEmptyState() {
  const div = document.createElement('div');
  div.className = 'empty-state';
  div.innerHTML = `
    <i class="fa-solid fa-clapperboard-play" aria-hidden="true"></i>
    <h3>Aucun résultat</h3>
    <p>Essayez un autre titre, genre ou critère de tri.</p>
  `;
  return div;
}

/**
 * Build an error banner element.
 */
export function renderErrorBanner(message) {
  const div = document.createElement('div');
  div.className = 'error-banner';
  div.setAttribute('role', 'alert');
  div.innerHTML = `<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> ${escapeHTML(message)}`;
  return div;
}

/**
 * Show a toast notification. type: 'success' | 'error'
 */
export function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'status');
  const icon = type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check';
  toast.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, CONFIG.TOAST_DURATION);
}

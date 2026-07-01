/**
 * modal.js — Movie detail modal: open/close, focus trap, keyboard handling
 */
import { getPosterUrl } from './api.js';
import { formatDate, formatRuntime, formatRating, escapeHTML } from './utils.js';

let lastFocusedElement = null;

/**
 * Populate and open the modal with the given movie's details.
 */
export function openMovieModal(movie) {
  const overlay = document.getElementById('movie-modal-overlay');
  const modal = document.getElementById('movie-modal');
  if (!overlay || !modal) return;

  const poster = getPosterUrl(movie, true);
  const runtime = formatRuntime(movie.runtime);

  modal.innerHTML = `
    <button class="modal__close" data-action="close-modal" aria-label="Fermer la fenêtre">
      <i class="fa-solid fa-xmark" aria-hidden="true"></i>
    </button>
    <div class="modal__hero">
      <img src="${poster}" alt="Affiche HD de ${escapeHTML(movie.title)}" onerror="this.src='assets/images/placeholder-poster.svg'"/>
    </div>
    <div class="modal__body">
      <h2 class="modal__title" id="modal-title">${escapeHTML(movie.title)}</h2>
      <div class="modal__meta">
        <span><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${formatDate(movie.releaseDate)}</span>
        <span><i class="fa-solid fa-star" aria-hidden="true"></i> ${formatRating(movie.rating)} / 10 (${movie.voteCount || 0} votes)</span>
        <span><i class="fa-solid fa-fire" aria-hidden="true"></i> Popularité: ${Math.round(movie.popularity || 0)}</span>
        <span><i class="fa-solid fa-language" aria-hidden="true"></i> ${(movie.language || 'n/a').toUpperCase()}</span>
        ${runtime ? `<span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${runtime}</span>` : ''}
      </div>
      <div class="modal__genres">
        ${(movie.genres || []).map((g) => `<span class="tag">${escapeHTML(g)}</span>`).join('') || '<span class="tag">Genre inconnu</span>'}
      </div>
      <p class="modal__synopsis">${escapeHTML(movie.overview)}</p>
      <button class="btn btn--ghost" data-action="close-modal">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i> Fermer
      </button>
    </div>
  `;

  lastFocusedElement = document.activeElement;
  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');

  const closeBtn = modal.querySelector('.modal__close');
  closeBtn?.focus();
}

/**
 * Close the modal and restore focus to the previously focused element.
 */
export function closeMovieModal() {
  const overlay = document.getElementById('movie-modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/**
 * Wire up global modal interactions: ESC key, outside click, close button.
 */
export function initModalBehavior() {
  const overlay = document.getElementById('movie-modal-overlay');
  if (!overlay) return;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeMovieModal();
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeMovieModal();
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target.closest('[data-action="close-modal"]')) {
      closeMovieModal();
    }
  });
}

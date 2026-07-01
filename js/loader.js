/**
 * loader.js — Page loader & skeleton card rendering
 */

/**
 * Hide the full-page loader overlay.
 */
export function hidePageLoader() {
  const loader = document.getElementById('page-loader');
  if (loader) {
    loader.classList.add('is-hidden');
    setTimeout(() => loader.remove(), 600);
  }
}

/**
 * Render `count` skeleton placeholder cards inside the given grid element.
 */
export function renderSkeletons(gridEl, count = 8) {
  gridEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const card = document.createElement('div');
    card.className = 'movie-card-skeleton';
    card.innerHTML = `
      <div class="movie-card-skeleton__poster skeleton"></div>
      <div class="movie-card-skeleton__line skeleton"></div>
      <div class="movie-card-skeleton__line movie-card-skeleton__line--sm skeleton"></div>
    `;
    frag.appendChild(card);
  }
  gridEl.appendChild(frag);
}

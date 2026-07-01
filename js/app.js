/**
 * app.js — Application entry point. Wires together state, events, and rendering.
 */
import { CONFIG } from './config.js';
import { fetchMovies } from './api.js';
import { GENRE_LIST } from './data.js';
import { renderSkeletons, hidePageLoader } from './loader.js';
import {
  renderMovieGrid,
  appendMovieCards,
  renderErrorBanner,
  showToast,
} from './ui.js';
import { openMovieModal, closeMovieModal, initModalBehavior } from './modal.js';
import { filterByGenre, sortMovies, populateGenreFilter } from './filters.js';
import { searchMovies, getSearchHistory, addToSearchHistory, clearSearchHistory } from './search.js';
import { debounce, readStorage, writeStorage } from './utils.js';

/* ------------------------------------------------------------------ */
/* Application state                                                  */
/* ------------------------------------------------------------------ */
const state = {
  allMovies: [],
  filteredMovies: [],
  favorites: new Set(readStorage(CONFIG.STORAGE_KEYS.FAVORITES, [])),
  query: '',
  genre: 'all',
  sort: 'default',
  page: 1,
};

/* ------------------------------------------------------------------ */
/* DOM references                                                     */
/* ------------------------------------------------------------------ */
const dom = {
  grid: document.getElementById('movie-grid'),
  searchInput: document.getElementById('search-input'),
  searchClear: document.getElementById('search-clear'),
  searchHistory: document.getElementById('search-history'),
  genreSelect: document.getElementById('genre-filter'),
  sortSelect: document.getElementById('sort-filter'),
  resetBtn: document.getElementById('reset-filters'),
  loadMoreBtn: document.getElementById('load-more'),
  loadMoreWrap: document.getElementById('load-more-wrap'),
  resultsCount: document.getElementById('results-count'),
  heroDiscoverBtn: document.getElementById('hero-discover'),
  backToTopBtn: document.getElementById('back-to-top'),
};

/* ------------------------------------------------------------------ */
/* Initialization                                                     */
/* ------------------------------------------------------------------ */
async function init() {
  populateGenreFilter(dom.genreSelect, GENRE_LIST);
  renderSkeletons(dom.grid, CONFIG.ITEMS_PER_PAGE);
  bindEvents();
  initModalBehavior();

  try {
    const { movies, source } = await fetchMovies();
    state.allMovies = movies;
    applyFiltersAndRender();
    if (source === 'local') {
      console.info('Movie App: données chargées depuis le fichier local (fallback).');
    }
  } catch (err) {
    console.error(err);
    dom.grid.innerHTML = '';
    dom.grid.appendChild(renderErrorBanner('Impossible de charger les films. Vérifiez votre connexion et réessayez.'));
    showToast('Erreur lors du chargement des films', 'error');
  } finally {
    hidePageLoader();
  }
}

/* ------------------------------------------------------------------ */
/* Core rendering pipeline                                            */
/* ------------------------------------------------------------------ */
function applyFiltersAndRender() {
  let result = state.allMovies;
  result = searchMovies(result, state.query);
  result = filterByGenre(result, state.genre);
  result = sortMovies(result, state.sort);

  state.filteredMovies = result;
  state.page = 1;

  const pageSlice = result.slice(0, CONFIG.ITEMS_PER_PAGE * state.page);
  renderMovieGrid(dom.grid, pageSlice, state.favorites);
  updateResultsCount(result.length);
  updateLoadMoreVisibility();
}

function loadNextPage() {
  state.page += 1;
  const start = (state.page - 1) * CONFIG.ITEMS_PER_PAGE;
  const nextSlice = state.filteredMovies.slice(start, start + CONFIG.ITEMS_PER_PAGE);
  appendMovieCards(dom.grid, nextSlice, state.favorites);
  updateLoadMoreVisibility();
}

function updateLoadMoreVisibility() {
  const shown = state.page * CONFIG.ITEMS_PER_PAGE;
  const hasMore = shown < state.filteredMovies.length;
  dom.loadMoreWrap.classList.toggle('hidden', !hasMore);
}

function updateResultsCount(count) {
  if (!dom.resultsCount) return;
  dom.resultsCount.textContent = `${count} film${count === 1 ? '' : 's'} trouvé${count === 1 ? '' : 's'}`;
}

/* ------------------------------------------------------------------ */
/* Favorites                                                          */
/* ------------------------------------------------------------------ */
function toggleFavorite(id) {
  const numericId = Number(id);
  if (state.favorites.has(numericId)) {
    state.favorites.delete(numericId);
    showToast('Retiré des favoris', 'success');
  } else {
    state.favorites.add(numericId);
    showToast('Ajouté aux favoris', 'success');
  }
  writeStorage(CONFIG.STORAGE_KEYS.FAVORITES, Array.from(state.favorites));

  const btn = dom.grid.querySelector(`.movie-card__favorite[data-id="${id}"]`);
  if (btn) {
    const isActive = state.favorites.has(numericId);
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
    btn.setAttribute('aria-label', isActive ? 'Retirer des favoris' : 'Ajouter aux favoris');
  }
}

/* ------------------------------------------------------------------ */
/* Search history dropdown                                            */
/* ------------------------------------------------------------------ */
function renderSearchHistory() {
  const history = getSearchHistory();
  if (!history.length) {
    dom.searchHistory.classList.remove('is-open');
    dom.searchHistory.innerHTML = '';
    return;
  }
  dom.searchHistory.innerHTML = history
    .map(
      (q) => `<button type="button" class="search-history__item" data-query="${q}">
        <i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i> ${q}
      </button>`
    )
    .join('');
}

function openSearchHistory() {
  renderSearchHistory();
  if (dom.searchHistory.innerHTML.trim()) {
    dom.searchHistory.classList.add('is-open');
  }
}

function closeSearchHistory() {
  dom.searchHistory.classList.remove('is-open');
}

/* ------------------------------------------------------------------ */
/* Event bindings                                                     */
/* ------------------------------------------------------------------ */
function bindEvents() {
  const debouncedSearch = debounce((value) => {
    state.query = value;
    applyFiltersAndRender();
  }, CONFIG.DEBOUNCE_DELAY);

  dom.searchInput.addEventListener('input', (e) => {
    const value = e.target.value;
    dom.searchClear.classList.toggle('is-visible', value.length > 0);
    debouncedSearch(value);
  });

  dom.searchInput.addEventListener('focus', openSearchHistory);

  dom.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && dom.searchInput.value.trim()) {
      addToSearchHistory(dom.searchInput.value.trim());
      closeSearchHistory();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-bar')) {
      closeSearchHistory();
    }
  });

  dom.searchHistory.addEventListener('click', (e) => {
    const item = e.target.closest('.search-history__item');
    if (!item) return;
    const query = item.getAttribute('data-query');
    dom.searchInput.value = query;
    dom.searchClear.classList.add('is-visible');
    state.query = query;
    applyFiltersAndRender();
    closeSearchHistory();
  });

  dom.searchClear.addEventListener('click', () => {
    dom.searchInput.value = '';
    dom.searchClear.classList.remove('is-visible');
    state.query = '';
    applyFiltersAndRender();
    dom.searchInput.focus();
  });

  dom.genreSelect.addEventListener('change', (e) => {
    state.genre = e.target.value;
    applyFiltersAndRender();
  });

  dom.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    applyFiltersAndRender();
  });

  dom.resetBtn.addEventListener('click', () => {
    state.query = '';
    state.genre = 'all';
    state.sort = 'default';
    dom.searchInput.value = '';
    dom.searchClear.classList.remove('is-visible');
    dom.genreSelect.value = 'all';
    dom.sortSelect.value = 'default';
    applyFiltersAndRender();
    showToast('Filtres réinitialisés', 'success');
  });

  dom.loadMoreBtn.addEventListener('click', loadNextPage);

  dom.heroDiscoverBtn.addEventListener('click', () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Delegated click handling for dynamically rendered cards
  dom.grid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-action="toggle-favorite"]');
    if (favBtn) {
      toggleFavorite(favBtn.getAttribute('data-id'));
      return;
    }
    const moreBtn = e.target.closest('[data-action="open-modal"]');
    if (moreBtn) {
      const id = Number(moreBtn.getAttribute('data-id'));
      const movie = state.allMovies.find((m) => m.id === id);
      if (movie) openMovieModal(movie);
    }
  });

  // Back to top button
  window.addEventListener('scroll', () => {
    const shouldShow = window.scrollY > 400;
    dom.backToTopBtn.classList.toggle('is-visible', shouldShow);
  });
  dom.backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', init);

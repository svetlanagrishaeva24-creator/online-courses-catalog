const state = {
    query: '',
    category: 'all',
    visibleCount: 9,
};

const cards = document.querySelectorAll('.card');
const filterButtons = document.querySelectorAll('.filters__item');
const searchInput = document.querySelector('.search__input');
const loadMoreBtn = document.querySelector('.load-more__btn');

const render = () => {
    let visibleCount = 0;

    cards.forEach((card) => {
        const badge = card.querySelector('.card__badge');
        const category = badge.classList[1].replace('card__badge--', '');
        const title = card.querySelector('.card__title').textContent.toLowerCase();

        const matchesCategory = state.category === 'all' || category === state.category;
        const matchesQuery = title.includes(state.query.toLowerCase());

        if (matchesCategory && matchesQuery && visibleCount < state.visibleCount) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    loadMoreBtn.style.display = visibleCount < state.visibleCount ? 'none' : 'inline-flex';
};

const initFilters = () => {
    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterButtons.forEach((btn) => btn.classList.remove('filters__item--active'));
            button.classList.add('filters__item--active');

            state.category = button.dataset.category;
            state.visibleCount = 9;
            render();
        });
    });
};

const initSearch = () => {
    let timer;

    searchInput.addEventListener('input', (e) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            state.query = e.target.value.trim();
            state.visibleCount = 9;
            render();
        }, 250);
    });
};

const initLoadMore = () => {
    loadMoreBtn.addEventListener('click', () => {
        state.visibleCount += 6;
        render();
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initSearch();
    initLoadMore();
    render();
});
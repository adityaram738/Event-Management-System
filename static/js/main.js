'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('eventSearch');
  const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
  const eventCards = Array.from(document.querySelectorAll('.event-item'));
  const emptyState = document.getElementById('emptyState');

  if (!searchInput || filterButtons.length === 0 || eventCards.length === 0) return;

  let activeFilter = 'all';

  function filterEvents() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    eventCards.forEach((card) => {
      const category = (card.dataset.category || '').toLowerCase();
      const searchableText = `${card.dataset.search || ''} ${card.textContent}`.toLowerCase();
      const matchesCategory = activeFilter === 'all' || category === activeFilter;
      const matchesSearch = query === '' || searchableText.includes(query);
      const shouldShow = matchesCategory && matchesSearch;

      card.classList.toggle('d-none', !shouldShow);
      if (shouldShow) visibleCount += 1;
    });

    if (emptyState) emptyState.classList.toggle('d-none', visibleCount !== 0);
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });
      filterEvents();
    });
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  });

  searchInput.addEventListener('input', filterEvents);
  filterEvents();
});

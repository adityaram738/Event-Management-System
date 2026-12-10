document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('eventSearch');
  const searchButton = document.getElementById('searchButton');
  const sortSelect = document.getElementById('sortEvents');
  const eventGrid = document.getElementById('eventGrid');
  const resultCount = document.getElementById('resultCount');
  const emptyState = document.getElementById('emptyState');
  const clearFilters = document.getElementById('clearFilters');
  const chips = [...document.querySelectorAll('.filter-chip')];
  const cards = [...document.querySelectorAll('.event-item')];
  let activeCategory = 'all';

  function updateEvents() {
    const term = searchInput.value.trim().toLowerCase();
    let visible = cards.filter(card => {
      const categoryMatch = activeCategory === 'all' || card.dataset.category === activeCategory;
      const textMatch = card.textContent.toLowerCase().includes(term);
      const visibleCard = categoryMatch && textMatch;
      card.classList.toggle('d-none', !visibleCard);
      return visibleCard;
    });

    const sortMode = sortSelect.value;
    visible.sort((a, b) => {
      if (sortMode === 'name') return a.dataset.name.localeCompare(b.dataset.name);
      const dateA = new Date(a.dataset.date);
      const dateB = new Date(b.dataset.date);
      return sortMode === 'latest' ? dateB - dateA : dateA - dateB;
    });
    visible.forEach(card => eventGrid.appendChild(card));
    resultCount.textContent = visible.length;
    emptyState.classList.toggle('d-none', visible.length !== 0);
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(item => item.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category;
      updateEvents();
    });
  });

  searchInput.addEventListener('input', updateEvents);
  searchButton.addEventListener('click', updateEvents);
  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') updateEvents();
  });
  sortSelect.addEventListener('change', updateEvents);
  clearFilters.addEventListener('click', () => {
    searchInput.value = '';
    activeCategory = 'all';
    chips.forEach(chip => chip.classList.toggle('active', chip.dataset.category === 'all'));
    sortSelect.value = 'soonest';
    updateEvents();
  });
  updateEvents();
});

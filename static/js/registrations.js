const statusFilter = document.getElementById('statusFilter');
const cards = [...document.querySelectorAll('.registration-card')];
const emptyState = document.getElementById('emptyState');

function filterRegistrations() {
  const selected = statusFilter.value;
  let visibleCount = 0;

  cards.forEach(card => {
    const matches = selected === 'all' || card.dataset.status === selected;
    card.hidden = !matches;
    if (matches) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
}

statusFilter.addEventListener('change', filterRegistrations);

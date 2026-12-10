document.addEventListener('DOMContentLoaded', () => {
  const table = document.getElementById('eventsTable');
  const search = document.getElementById('searchInput');
  const statusFilter = document.getElementById('statusFilter');
  const categoryFilter = document.getElementById('categoryFilter');
  const emptyState = document.getElementById('emptyState');
  const resultCount = document.getElementById('resultCount');
  const modal = document.getElementById('editModal');
  const form = document.getElementById('editForm');
  const toast = document.getElementById('toast');
  let activeRow = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function updateStats() {
    const rows = [...table.querySelectorAll('tr')];
    document.getElementById('totalCount').textContent = rows.length;
    document.getElementById('publishedCount').textContent = rows.filter(r => r.dataset.status === 'Published').length;
    document.getElementById('draftCount').textContent = rows.filter(r => r.dataset.status === 'Draft').length;
  }

  function filterRows() {
    const term = search.value.trim().toLowerCase();
    const status = statusFilter.value;
    const category = categoryFilter.value;
    let visible = 0;
    [...table.querySelectorAll('tr')].forEach(row => {
      const matches = row.dataset.name.toLowerCase().includes(term) &&
        (status === 'all' || row.dataset.status === status) &&
        (category === 'all' || row.dataset.category === category);
      row.hidden = !matches;
      if (matches) visible++;
    });
    emptyState.hidden = visible !== 0;
    resultCount.textContent = `Showing ${visible} of ${table.querySelectorAll('tr').length} events`;
  }

  [search, statusFilter, categoryFilter].forEach(control => control.addEventListener('input', filterRows));

  table.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const row = button.closest('tr');
    if (button.dataset.action === 'delete') {
      const name = row.dataset.name;
      if (window.confirm(`Delete "${name}" from this demo list?`)) {
        row.remove();
        filterRows();
        updateStats();
        showToast('Event removed from the demo list.');
      }
      return;
    }
    if (button.dataset.action === 'edit') {
      activeRow = row;
      document.getElementById('editName').value = row.dataset.name;
      document.getElementById('editCategory').value = row.dataset.category;
      document.getElementById('editDate').value = row.cells[2].textContent.trim();
      document.getElementById('editStatus').value = row.dataset.status;
      modal.hidden = false;
      document.getElementById('editName').focus();
    }
  });

  function closeModal() { modal.hidden = true; activeRow = null; }
  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('cancelEdit').addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!activeRow) return;
    const name = document.getElementById('editName').value.trim();
    const category = document.getElementById('editCategory').value;
    const date = document.getElementById('editDate').value.trim();
    const status = document.getElementById('editStatus').value;
    activeRow.dataset.name = name;
    activeRow.dataset.category = category;
    activeRow.dataset.status = status;
    activeRow.cells[0].querySelector('strong').textContent = name;
    activeRow.cells[1].textContent = category;
    activeRow.cells[2].textContent = date;
    const statusPill = activeRow.cells[4].querySelector('.status');
    statusPill.textContent = status;
    statusPill.className = `status ${status.toLowerCase()}`;
    closeModal();
    filterRows();
    updateStats();
    showToast('Event details updated in this demo.');
  });

  const sidebar = document.getElementById('sidebar');
  document.getElementById('menuToggle').addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelectorAll('.side-link').forEach(link => link.addEventListener('click', () => sidebar.classList.remove('open')));
  updateStats();
  filterRows();
});

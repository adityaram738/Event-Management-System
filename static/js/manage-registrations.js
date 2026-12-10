document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.getElementById('registrationRows');
  const search = document.getElementById('searchInput');
  const eventFilter = document.getElementById('eventFilter');
  const statusFilter = document.getElementById('statusFilter');
  const empty = document.getElementById('emptyState');
  const resultCount = document.getElementById('resultCount');
  const modal = document.getElementById('detailsModal');
  const toast = document.getElementById('toast');
  let selectedRow = null;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function updateStats() {
    const rows = [...tbody.querySelectorAll('tr')];
    document.getElementById('totalCount').textContent = rows.length;
    document.getElementById('confirmedCount').textContent = rows.filter(r => r.dataset.status === 'Confirmed').length;
    document.getElementById('pendingCount').textContent = rows.filter(r => r.dataset.status === 'Pending').length;
    document.getElementById('cancelledCount').textContent = rows.filter(r => r.dataset.status === 'Cancelled').length;
  }

  function filterRows() {
    const term = search.value.trim().toLowerCase();
    let shown = 0;
    [...tbody.querySelectorAll('tr')].forEach(row => {
      const searchable = `${row.dataset.student} ${row.dataset.usn} ${row.dataset.event} ${row.dataset.email}`.toLowerCase();
      const match = searchable.includes(term) &&
        (eventFilter.value === 'all' || row.dataset.event === eventFilter.value) &&
        (statusFilter.value === 'all' || row.dataset.status === statusFilter.value);
      row.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
    resultCount.textContent = `Showing ${shown} of ${tbody.querySelectorAll('tr').length} registrations`;
  }

  [search, eventFilter, statusFilter].forEach(control => control.addEventListener('input', filterRows));

  tbody.addEventListener('click', event => {
    const button = event.target.closest('.view-btn');
    if (!button) return;
    selectedRow = button.closest('tr');
    document.getElementById('detailName').textContent = selectedRow.dataset.student;
    document.getElementById('detailUsn').textContent = selectedRow.dataset.usn;
    document.getElementById('detailEmail').textContent = selectedRow.dataset.email;
    document.getElementById('detailDept').textContent = selectedRow.dataset.dept;
    document.getElementById('detailEvent').textContent = selectedRow.dataset.event;
    document.getElementById('detailStatus').value = selectedRow.dataset.status;
    modal.hidden = false;
  });

  function closeModal() { modal.hidden = true; selectedRow = null; }
  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('dismissModal').addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });

  document.getElementById('saveStatus').addEventListener('click', () => {
    if (!selectedRow) return;
    const status = document.getElementById('detailStatus').value;
    selectedRow.dataset.status = status;
    const pill = selectedRow.querySelector('.status');
    pill.textContent = status;
    pill.className = `status ${status.toLowerCase()}`;
    closeModal();
    updateStats();
    filterRows();
    notify('Registration status updated in this demo.');
  });

  const sidebar = document.getElementById('sidebar');
  document.getElementById('menuToggle').addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => sidebar.classList.remove('open')));
  updateStats();
  filterRows();
});
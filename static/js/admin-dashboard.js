document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  const toast = document.getElementById('toastMessage');

  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));

  document.querySelectorAll('.side-link[href^="#"]').forEach(link => {
    link.addEventListener('click', () => sidebar.classList.remove('open'));
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  document.getElementById('createEventButton').addEventListener('click', () => {
    showToast('Create Event form will be available on the next admin page.');
  });

  document.querySelectorAll('.table-action').forEach(button => {
    button.addEventListener('click', () => {
      showToast(`Selected: ${button.dataset.event}. Event editing will be connected during integration.`);
    });
  });
});

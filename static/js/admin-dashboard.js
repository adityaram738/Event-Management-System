document.addEventListener('DOMContentLoaded', () => {

  const sidebar = document.getElementById('sidebar');

  const menuToggle = document.getElementById('menuToggle');

  // Open and close admin sidebar
  if (menuToggle && sidebar) {

    menuToggle.addEventListener('click', () => {

      sidebar.classList.toggle('open');

    });

  }

  // Close sidebar after selecting a page
  document.querySelectorAll('.side-link').forEach(link => {

    link.addEventListener('click', () => {

      if (sidebar) {

        sidebar.classList.remove('open');

      }

    });

  });

  // Open Manage Events when View is clicked
  document.querySelectorAll('.table-action').forEach(button => {

    button.addEventListener('click', () => {

      window.location.href = 'manage_events.html';

    });

  });

});
document.addEventListener('DOMContentLoaded', () => {

  const menuToggle = document.getElementById('menuToggle');

  const sidebar = document.getElementById('dashboardSidebar');

  // Open and close mobile sidebar
  if (menuToggle && sidebar) {

    menuToggle.addEventListener('click', () => {

      sidebar.classList.toggle('open');

    });

  }

  // Close sidebar after selecting a navigation item
  if (sidebar) {

    const navigationLinks =
      sidebar.querySelectorAll('.sidebar-link');

    navigationLinks.forEach(link => {

      link.addEventListener('click', () => {

        sidebar.classList.remove('open');

      });

    });

  }

});
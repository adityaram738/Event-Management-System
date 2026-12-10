const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('dashboardSidebar');

if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

// Close the mobile menu after selecting a navigation item.
sidebar?.querySelectorAll('.sidebar-link').forEach(link => {
  link.addEventListener('click', () => sidebar.classList.remove('open'));
});

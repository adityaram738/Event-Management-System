document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('toast');
  const profileForm = document.getElementById('profileForm');

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  profileForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!profileForm.reportValidity()) return;
    const name = document.getElementById('adminName').value.trim();
    document.getElementById('previewName').textContent = name;
    document.getElementById('avatarPreview').textContent = name ? name.charAt(0).toUpperCase() : 'A';
    notify('Profile preview updated. Database saving will be connected later.');
  });

  profileForm.addEventListener('reset', () => {
    setTimeout(() => {
      document.getElementById('previewName').textContent = document.getElementById('adminName').value;
      document.getElementById('avatarPreview').textContent = document.getElementById('adminName').value.trim().charAt(0).toUpperCase() || 'A';
      notify('Profile form reset.');
    }, 0);
  });

  document.getElementById('passwordButton').addEventListener('click', () => {
    notify('Password management will be enabled by the backend team.');
  });

  document.getElementById('savePreferences').addEventListener('click', () => {
    const selected = [...document.querySelectorAll('#notifications input[type="checkbox"]')].filter(input => input.checked).length;
    notify(`Preferences preview updated. ${selected} notification option(s) enabled.`);
  });

  document.querySelectorAll('.settings-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.settings-tab').forEach(item => item.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  const sidebar = document.getElementById('sidebar');
  document.getElementById('menuToggle').addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => sidebar.classList.remove('open')));
});
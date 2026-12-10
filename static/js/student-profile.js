document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('profileForm');
  const toast = document.getElementById('toast');
  const fullName = document.getElementById('fullName');
  const usn = document.getElementById('usn');
  const email = document.getElementById('email');
  const department = document.getElementById('department');

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    document.getElementById('displayName').textContent = fullName.value.trim();
    document.getElementById('displayUsn').textContent = usn.value.trim();
    document.getElementById('displayEmail').textContent = email.value.trim();
    document.getElementById('displayDepartment').textContent = department.value;
    const initials = fullName.value.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
    document.getElementById('avatarPreview').textContent = initials || 'S';
    showToast('Profile preview updated. Database saving will be added during integration.');
  });

  form.addEventListener('reset', () => {
    setTimeout(() => showToast('Form reset to the original sample values.'), 0);
  });
});
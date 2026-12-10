document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('adminLoginForm');

  const email = document.getElementById('adminEmail');
  const password = document.getElementById('adminPassword');

  const emailError = document.getElementById('adminEmailError');
  const passwordError = document.getElementById('adminPasswordError');
  const message = document.getElementById('adminMessage');

  const togglePassword = document.getElementById('toggleAdminPassword');

  // Show or hide admin password
  togglePassword.addEventListener('click', function () {

    const show = password.type === 'password';

    password.type = show ? 'text' : 'password';

    this.textContent = show ? 'Hide' : 'Show';

  });

  // Admin login validation
  form.addEventListener('submit', function (event) {

    event.preventDefault();

    emailError.textContent = '';
    passwordError.textContent = '';
    message.textContent = '';

    let valid = true;

    const emailValue = email.value.trim();

    // Validate email
    if (!emailValue) {

      emailError.textContent =
        'Enter your admin email address.';

      valid = false;

    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {

      emailError.textContent =
        'Enter a valid email address.';

      valid = false;

    }

    // Validate password
    if (!password.value) {

      passwordError.textContent =
        'Enter your password.';

      valid = false;

    }

    // Demo login
    if (valid) {

      message.style.color = '#27845f';

      message.textContent =
        'Demo login accepted. Redirecting to admin dashboard...';

      setTimeout(() => {

        window.location.href = 'admin_dashboard.html';

      }, 500);

    }

  });

});
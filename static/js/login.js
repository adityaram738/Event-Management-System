document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('studentLoginForm');
  const email = document.getElementById('email');
  const password = document.getElementById('password');

  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const message = document.getElementById('formMessage');

  const togglePassword = document.getElementById('togglePassword');
  const forgotPassword = document.getElementById('forgotPassword');

  // Show or hide password
  togglePassword.addEventListener('click', function () {

    const show = password.type === 'password';

    password.type = show ? 'text' : 'password';

    this.textContent = show ? 'Hide' : 'Show';

  });

  // Forgot password
  forgotPassword.addEventListener('click', function (event) {

    event.preventDefault();

    message.style.color = '#77758b';

    message.textContent =
      'Password reset will be available after backend integration.';

  });

  // Student login validation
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
        'Please enter your email address.';

      valid = false;

    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {

      emailError.textContent =
        'Enter a valid email address.';

      valid = false;

    }

    // Validate password
    if (!password.value) {

      passwordError.textContent =
        'Please enter your password.';

      valid = false;

    }

    // Demo login
    if (valid) {

      message.style.color = '#27845f';

      message.textContent =
        'Demo login accepted. Redirecting to dashboard...';

      setTimeout(() => {

        window.location.href = 'student_dashboard.html';

      }, 500);

    }

  });

});
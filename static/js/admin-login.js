const form = document.getElementById('adminLoginForm');
const email = document.getElementById('adminEmail');
const password = document.getElementById('adminPassword');
const emailError = document.getElementById('adminEmailError');
const passwordError = document.getElementById('adminPasswordError');
const message = document.getElementById('adminMessage');

document.getElementById('toggleAdminPassword').addEventListener('click', function () {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  this.textContent = show ? 'Hide' : 'Show';
});

form.addEventListener('submit', function (event) {
  event.preventDefault();
  emailError.textContent = '';
  passwordError.textContent = '';
  message.textContent = '';
  let valid = true;

  if (!email.value.trim()) {
    emailError.textContent = 'Enter your admin email address.';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    emailError.textContent = 'Enter a valid email address.';
    valid = false;
  }

  if (!password.value) {
    passwordError.textContent = 'Enter your password.';
    valid = false;
  }

  if (valid) {
    message.style.color = '#27845f';
    message.textContent = 'Frontend validation passed. Admin authentication will be connected by the backend team.';
  }
});

const form = document.getElementById('studentRegisterForm');
const fields = {
  fullName: document.getElementById('fullName'),
  usn: document.getElementById('usn'),
  department: document.getElementById('department'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirmPassword'),
  terms: document.getElementById('terms')
};
const errors = {
  fullName: document.getElementById('nameError'),
  usn: document.getElementById('usnError'),
  department: document.getElementById('departmentError'),
  email: document.getElementById('emailError'),
  password: document.getElementById('passwordError'),
  confirmPassword: document.getElementById('confirmError'),
  terms: document.getElementById('termsError')
};
const message = document.getElementById('registerMessage');

document.querySelectorAll('.toggle-password').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.target);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = show ? 'Hide' : 'Show';
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  Object.values(errors).forEach(node => node.textContent = '');
  message.textContent = '';
  let valid = true;

  if (fields.fullName.value.trim().length < 2) {
    errors.fullName.textContent = 'Enter your full name.';
    valid = false;
  }
  if (!fields.usn.value.trim()) {
    errors.usn.textContent = 'Enter your USN.';
    valid = false;
  }
  if (!fields.department.value) {
    errors.department.textContent = 'Select your department.';
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) {
    errors.email.textContent = 'Enter a valid email address.';
    valid = false;
  }
  if (fields.password.value.length < 8) {
    errors.password.textContent = 'Use at least 8 characters.';
    valid = false;
  }
  if (fields.confirmPassword.value !== fields.password.value || !fields.confirmPassword.value) {
    errors.confirmPassword.textContent = 'Passwords do not match.';
    valid = false;
  }
  if (!fields.terms.checked) {
    errors.terms.textContent = 'Please accept the terms to continue.';
    valid = false;
  }

  if (valid) {
    message.style.color = '#27845f';
    message.textContent = 'Form validation passed. Account creation will be connected by the backend team.';
  }
});

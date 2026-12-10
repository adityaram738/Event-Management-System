
const form = document.getElementById('studentLoginForm');

const email = document.getElementById('email');
const password = document.getElementById('password');

const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const message = document.getElementById('formMessage');

// SHOW / HIDE PASSWORD
document.getElementById('togglePassword').addEventListener('click', function () {
    const show = password.type === 'password';

    password.type = show ? 'text' : 'password';
    this.textContent = show ? 'Hide' : 'Show';
});

// FORGOT PASSWORD
document.getElementById('forgotPassword').addEventListener('click', function (e) {
    e.preventDefault();

    message.style.color = '#77758b';
    message.textContent =
        'Password reset will be available after backend integration.';
});

// STUDENT LOGIN FORM
form.addEventListener('submit', function (e) {

    e.preventDefault();

    // Clear previous errors
    emailError.textContent = '';
    passwordError.textContent = '';
    message.textContent = '';

    let valid = true;

    const emailValue = email.value.trim();

    // Validate email
    if (!emailValue) {
        emailError.textContent = 'Please enter your email address.';
        valid = false;
    }
    else if (!/^\S+@\S+\.\S+$/.test(emailValue)) {
        emailError.textContent = 'Enter a valid email address.';
        valid = false;
    }

    // Validate password
    if (!password.value) {
        passwordError.textContent = 'Please enter your password.';
        valid = false;
    }

    // If validation succeeds
    if (valid) {

        message.style.color = '#27845f';
        message.textContent = 'Login successful! Redirecting to dashboard...';

        // Redirect to student dashboard
        setTimeout(() => {
            window.location.href = 'student_dashboard.html';
        }, 700);
    }

});

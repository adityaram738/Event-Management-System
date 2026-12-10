document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('studentLoginForm');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const message = document.getElementById('formMessage');

    const togglePassword = document.getElementById('togglePassword');
    const forgotPassword = document.getElementById('forgotPassword');

    const SESSION_KEY = 'eventhub_student_demo_session';

    // If already signed in during this browser tab, open dashboard.
    if (sessionStorage.getItem(SESSION_KEY) === 'active') {
        window.location.replace('student_dashboard.html');
        return;
    }

    // Show or hide password.
    if (togglePassword) {
        togglePassword.addEventListener('click', function () {
            const show = password.type === 'password';
            password.type = show ? 'text' : 'password';
            this.textContent = show ? 'Hide' : 'Show';
        });
    }

    // Forgot password.
    if (forgotPassword) {
        forgotPassword.addEventListener('click', function (event) {
            event.preventDefault();
            message.style.color = '#77758b';
            message.textContent =
                'Password reset will be available after backend integration.';
        });
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        emailError.textContent = '';
        passwordError.textContent = '';
        message.textContent = '';

        let valid = true;
        const emailValue = email.value.trim();

        if (!emailValue) {
            emailError.textContent = 'Please enter your email address.';
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
            emailError.textContent = 'Enter a valid email address.';
            valid = false;
        }

        if (!password.value) {
            passwordError.textContent = 'Please enter your password.';
            valid = false;
        }

        if (valid) {
            // Temporary frontend demo session.
            sessionStorage.setItem(SESSION_KEY, 'active');

            message.style.color = '#27845f';
            message.textContent = 'Demo sign-in successful. Redirecting...';

            const allowedPages = [
                'student_dashboard.html',
                'my_registrations.html',
                'student_profile.html'
            ];

            const requestedPage =
                new URLSearchParams(window.location.search).get('next');

            const destination = allowedPages.includes(requestedPage)
                ? requestedPage
                : 'student_dashboard.html';

            setTimeout(() => {
                window.location.replace(destination);
            }, 400);
        }
    });
});
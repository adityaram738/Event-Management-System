document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('adminLoginForm');
    const email = document.getElementById('adminEmail');
    const password = document.getElementById('adminPassword');

    const emailError = document.getElementById('adminEmailError');
    const passwordError = document.getElementById('adminPasswordError');
    const message = document.getElementById('adminMessage');

    const togglePassword = document.getElementById('toggleAdminPassword');

    const SESSION_KEY = 'eventhub_admin_demo_session';

    // If already signed in during this browser tab, open admin dashboard.
    if (sessionStorage.getItem(SESSION_KEY) === 'active') {
        window.location.replace('admin_dashboard.html');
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

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        emailError.textContent = '';
        passwordError.textContent = '';
        message.textContent = '';

        let valid = true;
        const emailValue = email.value.trim();

        if (!emailValue) {
            emailError.textContent = 'Enter your admin email address.';
            valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
            emailError.textContent = 'Enter a valid email address.';
            valid = false;
        }

        if (!password.value) {
            passwordError.textContent = 'Enter your password.';
            valid = false;
        }

        if (valid) {
            // Temporary frontend demo session.
            sessionStorage.setItem(SESSION_KEY, 'active');

            message.style.color = '#27845f';
            message.textContent =
                'Demo sign-in successful. Redirecting...';

            const allowedPages = [
                'admin_dashboard.html',
                'create_event.html',
                'manage_events.html',
                'manage_registrations.html',
                'reports_analytics.html',
                'admin_settings.html'
            ];

            const requestedPage =
                new URLSearchParams(window.location.search).get('next');

            const destination = allowedPages.includes(requestedPage)
                ? requestedPage
                : 'admin_dashboard.html';

            setTimeout(() => {
                window.location.replace(destination);
            }, 400);
        }
    });
});
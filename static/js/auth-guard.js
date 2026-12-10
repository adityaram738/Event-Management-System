(function () {
    const currentPage = window.location.pathname
        .split('/')
        .pop()
        .toLowerCase();

    const studentPages = [
        'student_dashboard.html',
        'my_registrations.html',
        'student_profile.html'
    ];

    const adminPages = [
        'admin_dashboard.html',
        'create_event.html',
        'manage_events.html',
        'manage_registrations.html',
        'reports_analytics.html',
        'admin_settings.html'
    ];

    let role = null;
    let sessionKey = null;
    let loginPage = null;

    if (studentPages.includes(currentPage)) {
        role = 'student';
        sessionKey = 'eventhub_student_demo_session';
        loginPage = 'login.html';
    }

    if (adminPages.includes(currentPage)) {
        role = 'admin';
        sessionKey = 'eventhub_admin_demo_session';
        loginPage = 'admin-login.html';
    }

    // Public page: no authentication check required.
    if (!role) return;

    // Redirect to login when the required demo session is absent.
    if (sessionStorage.getItem(sessionKey) !== 'active') {
        const destination =
            loginPage + '?next=' + encodeURIComponent(currentPage);

        window.location.replace(destination);
        return;
    }

    // Handle logout.
    document.addEventListener('DOMContentLoaded', () => {
        let logoutLinks;

        if (role === 'admin') {
            // Existing admin logout links point to admin-login.html.
            logoutLinks = document.querySelectorAll(
                'a[href="admin-login.html"]'
            );
        } else {
            logoutLinks = document.querySelectorAll(
                '[data-logout="student"]'
            );
        }

        logoutLinks.forEach(link => {
            link.addEventListener('click', event => {
                event.preventDefault();

                sessionStorage.removeItem(sessionKey);

                window.location.replace('index.html');
            });
        });
    });
})();
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. DYNAMIC NAVBAR STYLING ON SCROLL ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const animatedElements = document.querySelectorAll('section > .container > *, .grid-item, .testimonial-card, .product-card, .feedback-form');
    animatedElements.forEach(el => el.classList.add('animate-on-scroll'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 
        });

    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });


    const mainContent = document.getElementById('main-content');
    const authOverlay = document.getElementById('auth-overlay');
    const loginFormView = document.getElementById('login-form-view');
    const dashboardView = document.getElementById('dashboard-view');
    const loginForm = document.getElementById('loginForm');
    const logoutButton = document.getElementById('logoutButton');
    const authErrorMessage = document.getElementById('auth-error-message');
    const dashboardUsername = document.getElementById('dashboard-username');
    const loginNavBtn = document.getElementById('login-nav-btn');


    function showAuthOverlay() {
        authOverlay.classList.remove('hidden');
        if (localStorage.getItem('isLoggedIn') === 'true') {
            showDashboard();
        } else {
            showLoginForm();
        }
    }

    function hideAuthOverlay() {
        authOverlay.classList.add('hidden');
        authErrorMessage.textContent = '';
    }

    function showLoginForm() {
        loginFormView.classList.remove('hidden');
        dashboardView.classList.add('hidden');
    }

    function showDashboard() {
        loginFormView.classList.add('hidden');
        dashboardView.classList.remove('hidden');
        dashboardUsername.textContent = localStorage.getItem('username') || 'User';
    }

    // Event Listeners for Auth
    loginNavBtn.addEventListener('click', function(event) {
        event.preventDefault();
        showAuthOverlay();
    });

    authOverlay.addEventListener('click', function(event) {
        if (event.target === authOverlay) {
            hideAuthOverlay();
        }
    });

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;

        
        if (username === 'Nila' && password === 'surya') {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', username);
            showDashboard();
        } else {
            authErrorMessage.textContent = 'Invalid username or password.';
        }
    });

    logoutButton.addEventListener('click', function() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        loginForm.reset();
        hideAuthOverlay();
    });

    // Check login status on initial load
    (function checkLoginStatusOnLoad() {
        if (localStorage.getItem('isLoggedIn') === 'true') {
            dashboardUsername.textContent = localStorage.getItem('username') || 'User';
        }
    })();

    // Demo Form Submission Alerts
    document.querySelector('.feedback-form form').addEventListener('submit', function(event) {
        event.preventDefault();
        alert('Thank you for your feedback! (This is a demo submission.)');
        this.reset();
    });

    document.querySelectorAll('#order .btn').forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            alert('Thank you for your interest! (This is a demo order.)');
        });
    });
});
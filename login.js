// Login Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        window.location.href = 'dashboard.html';
    }

    // Load remembered email if exists
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        emailInput.value = rememberedEmail;
        rememberMeCheckbox.checked = true;
    }

    // Form submission handler
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Clear previous error message
        errorMessage.textContent = '';
        errorMessage.classList.remove('show');

        // Basic validation
        if (!email || !password) {
            showError('Please fill in all fields');
            return;
        }

        // Email validation
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            return;
        }

        // Password validation (minimum 6 characters)
        if (password.length < 6) {
            showError('Password must be at least 6 characters long');
            return;
        }

        // Simulate login (in a real app, this would be an API call)
        performLogin(email, password);
    });

    function performLogin(email, password) {
        // Simulate API call with a timeout
        showError('Logging in...');
        errorMessage.style.color = '#667eea';
        errorMessage.classList.add('show');

        setTimeout(() => {
            // Simulate successful login
            // In a real application, you would validate credentials with a backend

            // Store login state
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);

            // Extract name from email (before @)
            const userName = email.split('@')[0];
            localStorage.setItem('userName', userName);

            // Handle "Remember Me" functionality
            if (rememberMeCheckbox.checked) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        }, 1000);
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.color = '#e74c3c';
        errorMessage.classList.add('show');
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Add input event listeners to clear error on typing
    emailInput.addEventListener('input', function() {
        if (errorMessage.classList.contains('show')) {
            errorMessage.classList.remove('show');
        }
    });

    passwordInput.addEventListener('input', function() {
        if (errorMessage.classList.contains('show')) {
            errorMessage.classList.remove('show');
        }
    });
});

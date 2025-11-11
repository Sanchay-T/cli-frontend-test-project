// Dashboard Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        // Redirect to login page if not logged in
        window.location.href = 'login.html';
        return;
    }

    // Load user information
    loadUserInfo();

    // Setup navigation
    setupNavigation();

    // Setup logout functionality
    setupLogout();
});

function loadUserInfo() {
    const userEmail = localStorage.getItem('userEmail') || 'user@example.com';
    const userName = localStorage.getItem('userName') || 'User';

    // Update user info in the sidebar
    const userNameElement = document.getElementById('userName');
    const userEmailElement = document.getElementById('userEmail');

    if (userNameElement) {
        userNameElement.textContent = capitalize(userName);
    }

    if (userEmailElement) {
        userEmailElement.textContent = userEmail;
    }
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all items
            navItems.forEach(navItem => {
                navItem.classList.remove('active');
            });

            // Add active class to clicked item
            this.classList.add('active');

            // Get the href attribute
            const href = this.querySelector('a').getAttribute('href');
            const section = href.replace('#', '');

            // Update content based on navigation (placeholder functionality)
            updateContent(section);
        });
    });
}

function updateContent(section) {
    // This is a placeholder function
    // In a real application, you would load different content based on the section
    console.log(`Navigated to: ${section}`);

    // You could update the page title or content here
    const contentHeader = document.querySelector('.content-header h1');
    if (contentHeader) {
        const sectionTitles = {
            'home': 'Welcome to Your Dashboard',
            'analytics': 'Analytics Overview',
            'projects': 'Your Projects',
            'tasks': 'Task Management',
            'messages': 'Messages',
            'settings': 'Settings'
        };

        contentHeader.textContent = sectionTitles[section] || 'Dashboard';
    }
}

function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            // Confirm logout
            if (confirm('Are you sure you want to logout?')) {
                performLogout();
            }
        });
    }
}

function performLogout() {
    // Clear login state but keep remembered email if it exists
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');

    // Redirect to login page
    window.location.href = 'login.html';
}

// Add smooth animations for stat cards
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';

    setTimeout(() => {
        card.style.transition = 'opacity 0.5s, transform 0.5s';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, index * 100);
});

// Add smooth animations for activity items
const activityItems = document.querySelectorAll('.activity-item');
activityItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';

    setTimeout(() => {
        item.style.transition = 'opacity 0.5s, transform 0.5s';
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
    }, 400 + (index * 100));
});

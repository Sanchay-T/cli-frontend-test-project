document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const errorMessage = document.getElementById('error-message');

  if (!form) {
    return;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value.trim();

    if (!email || !password) {
      showError('Please provide both email and password.');
      return;
    }

    if (!validateEmail(email)) {
      showError('Enter a valid email address.');
      return;
    }

    // Persist the email so the dashboard can greet the user.
    window.localStorage.setItem('demoUserEmail', email);

    window.location.href = 'dashboard.html';
  });

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
  }

  function validateEmail(value) {
    // Simple email validation pattern for demo purposes.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value);
  }
});

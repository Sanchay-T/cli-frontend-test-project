document.addEventListener('DOMContentLoaded', () => {
  const emailTarget = document.querySelector('[data-user-email]');
  const logoutButton = document.getElementById('logout-button');
  const storedEmail = window.localStorage.getItem('demoUserEmail');

  if (storedEmail && emailTarget) {
    emailTarget.textContent = storedEmail;
  }

  if (logoutButton) {
    logoutButton.addEventListener('click', () => {
      window.localStorage.removeItem('demoUserEmail');
      window.location.href = 'login.html';
    });
  }
});

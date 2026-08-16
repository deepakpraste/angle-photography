/* ==========================================================================
   DEEPAK PHOTOGRAPHY - AUTHENTICATION JAVASCRIPT
   Admin Login, Password Toggle, Session Protection & Logout
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const togglePasswordBtn = document.getElementById('toggle-password');
  const forgotPasswordLink = document.getElementById('forgot-password-link');
  const logoutBtn = document.getElementById('admin-logout-btn');

  // Check Page Protection if on admin.html
  if (window.location.pathname.includes('admin.html')) {
    checkAdminAuth();
  }

  // Handle Login Submission
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const usernameInput = document.getElementById('username').value.trim();
      const passwordInput = document.getElementById('password').value.trim();
      const rememberMe = document.getElementById('remember-me').checked;

      // Default Admin Credentials Check
      if ((usernameInput === 'admin' || usernameInput === 'deepak@photography.com') && passwordInput === 'deepak@123') {
        const authData = {
          loggedIn: true,
          username: usernameInput,
          loginTime: new Date().toISOString()
        };

        if (rememberMe) {
          localStorage.setItem('deepak_admin_logged_in', 'true');
          localStorage.setItem('deepak_admin_user', usernameInput);
        } else {
          sessionStorage.setItem('deepak_admin_logged_in', 'true');
          sessionStorage.setItem('deepak_admin_user', usernameInput);
        }

        if (window.showToast) {
          window.showToast('Login successful! Redirecting to dashboard...', 'fa-check-circle');
        }

        setTimeout(() => {
          window.location.href = 'admin.html';
        }, 1000);
      } else {
        if (window.showToast) {
          window.showToast('Invalid Username or Password!', 'fa-exclamation-triangle');
        } else {
          alert('Invalid Username or Password!');
        }
      }
    });
  }

  // Toggle Password Eye Icon
  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener('click', () => {
      const passwordInput = document.getElementById('password');
      const icon = togglePasswordBtn.querySelector('i');
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.className = 'fas fa-eye-slash';
      } else {
        passwordInput.type = 'password';
        icon.className = 'fas fa-eye';
      }
    });
  }

  // Forgot Password Prompt
  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Default admin password is "admin123". You can change this setting in js/auth.js.');
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logoutAdmin();
    });
  }
});

/**
 * Session Auth Guard for admin.html
 */
function checkAdminAuth() {
  const isLocalStorageAuth = localStorage.getItem('deepak_admin_logged_in') === 'true';
  const isSessionStorageAuth = sessionStorage.getItem('deepak_admin_logged_in') === 'true';

  if (!isLocalStorageAuth && !isSessionStorageAuth) {
    window.location.href = 'login.html';
  }
}

/**
 * Logout Admin
 */
function logoutAdmin() {
  localStorage.removeItem('deepak_admin_logged_in');
  localStorage.removeItem('deepak_admin_user');
  sessionStorage.removeItem('deepak_admin_logged_in');
  sessionStorage.removeItem('deepak_admin_user');

  if (window.showToast) {
    window.showToast('Logged out successfully.', 'fa-info-circle');
  }

  setTimeout(() => {
    window.location.href = 'login.html';
  }, 600);
}

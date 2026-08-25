// ==========================================================================
// ЛОГИКА ОКНА АВТОРИЗАЦИИ
// ==========================================================================

import '../styles/main.scss';

document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggle();
  initFormHandler();
});
// Показать / скрыть пароль с переключением SVG иконок
function initPasswordToggle() {
  const toggleBtn = document.getElementById('toggle-password-btn');
  const passwordInput = document.getElementById('password');
  const eyeOpen = document.getElementById('eye-icon-open');
  const eyeClosed = document.getElementById('eye-icon-closed');

  if (toggleBtn && passwordInput && eyeOpen && eyeClosed) {
    toggleBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';

      if (isPassword) {
        eyeOpen.style.display = 'none';
        eyeClosed.style.display = 'block';
        toggleBtn.title = 'Скрыть пароль';
      } else {
        eyeOpen.style.display = 'block';
        eyeClosed.style.display = 'none';
        toggleBtn.title = 'Показать пароль';
      }
    });
  }
}

// Обработка отправки формы входа
function initFormHandler() {
  const form = document.getElementById('auth-form');
  const submitBtn = document.getElementById('submit-btn');

  if (form && submitBtn) {
    form.addEventListener('submit', (e) => {
      const usernameInput = document.getElementById('username');
      const passwordInput = document.getElementById('password');

      if (!usernameInput.value.trim() || !passwordInput.value.trim()) {
        e.preventDefault();
        alert('Пожалуйста, заполните логин и пароль.');
        return;
      }

      console.log('Попытка входа:', { username: usernameInput.value });
    });
  }
}

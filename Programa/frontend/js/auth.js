// auth.js - compartido por login y register
const API = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('login-btn');
  const regBtn = document.getElementById('reg-btn');

  if (loginBtn) {
    loginBtn.addEventListener('click', async () => {
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value;
      const msg = document.getElementById('login-msg');
      msg.textContent = '...';
      try {
        const res = await fetch(API + '/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (res.ok) {
          msg.textContent = 'Bienvenido ' + data.user.username;
          // Guardar user simple en localStorage (no seguro para producción)
          localStorage.setItem('precalc_user', JSON.stringify(data.user));
          setTimeout(() => window.location.href = 'index.html', 700);
        } else {
          msg.textContent = data.error || 'Error';
        }
      } catch (e) {
        msg.textContent = 'Error de conexión';
      }
    });
  }

  if (regBtn) {
    regBtn.addEventListener('click', async () => {
      const username = document.getElementById('reg-username').value.trim();
      const password = document.getElementById('reg-password').value;
      const msg = document.getElementById('reg-msg');
      msg.textContent = '...';
      try {
        const res = await fetch(API + '/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (res.ok) {
          msg.textContent = 'Cuenta creada. Puedes iniciar sesión.';
          setTimeout(() => window.location.href = 'login.html', 800);
        } else {
          msg.textContent = data.error || 'Error';
        }
      } catch (e) {
        msg.textContent = 'Error de conexión';
      }
    });
  }
});

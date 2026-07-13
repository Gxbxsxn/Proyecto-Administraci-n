// main.js - funcionalidades generales
// limpia datos si usuario hace logout etc (puedes agregar botón y usar esto)
function logout() {
  localStorage.removeItem('precalc_user');
  window.location.href = 'index.html';
}

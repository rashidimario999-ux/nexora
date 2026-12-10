/* Nexora logout: the Log out button clears the stay-logged-in flag and opens the login page */
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-a="out"]');
  if (!b) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  try { localStorage.removeItem('nx_user'); } catch (x) {}
  window.location.href = '/login.html';
}, true);

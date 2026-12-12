/* Nexora: the X button in the Seller Center closes it and returns to the home page */
/* Listens on window, so it runs before the older .bl "Top up" handler in index.html */
window.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('#nxd [data-a="full"]');
  if (!b) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (typeof go === 'function') go('home');
  else window.location.href = '/';
}, true);

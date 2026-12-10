/* Nexora curtain: keeps the app hidden (silver background) until themes and products are ready, then fades it in */
(function () {
  var d = document.documentElement, done = false;
  var st = document.createElement('style');
  st.textContent =
    'html.nxw body{background:#f7f7fa!important}' +
    'html.nxw #app{opacity:0}' +
    'html.nxr #app{transition:opacity .35s ease}';
  document.head.appendChild(st);
  d.classList.add('nxw');

  function show() {
    if (done) return;
    done = true;
    d.classList.add('nxr');
    requestAnimationFrame(function () {
      d.classList.remove('nxw');
      setTimeout(function () { d.classList.remove('nxr'); }, 600);
    });
  }

  var of = window.fetch;
  if (of) {
    window.fetch = function (u) {
      var p = of.apply(this, arguments);
      try {
        var s = typeof u === 'string' ? u : (u && u.url) || '';
        if (s.indexOf('/api/products') > -1) {
          p.then(function () { setTimeout(show, 300); }, function () { show(); });
        }
      } catch (e) {}
      return p;
    };
  }
  setTimeout(show, 1800);
})();

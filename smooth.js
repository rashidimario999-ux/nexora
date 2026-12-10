(function () {
  var app = document.getElementById('app');
  if (!app) return;

  var css = document.createElement('style');
  css.textContent =
    '*{-webkit-tap-highlight-color:transparent}' +
    'button,a,.card,.chip,.nv{touch-action:manipulation}' +
    'main{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}' +
    '@media (prefers-reduced-motion:no-preference){' +
    'button{transition:transform .15s ease,background-color .25s ease,box-shadow .25s ease,opacity .25s ease}' +
    'button:active{transform:scale(.95)}' +
    '#head{max-height:200px;overflow:hidden;transition:max-height .4s cubic-bezier(.4,0,.2,1),padding .4s cubic-bezier(.4,0,.2,1),opacity .3s ease}' +
    '#head .lt{max-width:200px;overflow:hidden;white-space:nowrap;transition:opacity .3s ease,max-width .4s cubic-bezier(.4,0,.2,1)}' +
    '#app .sb{width:100%;height:54px;box-sizing:border-box;overflow:hidden;transition:width .4s cubic-bezier(.4,0,.2,1),padding .4s cubic-bezier(.4,0,.2,1),gap .4s ease}' +
    '#app .sb input{transition:opacity .25s ease}' +
    '#app .sb .btn,#app .sb .sg1{overflow:hidden;transition:width .4s cubic-bezier(.4,0,.2,1),opacity .2s ease,margin .4s ease}' +
    '#cp{transition:opacity .35s ease,transform .35s cubic-bezier(.4,0,.2,1)!important}' +
    '#main.nx-in{animation:nxIn .32s cubic-bezier(.2,.7,.3,1)}' +
    '@keyframes nxIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}' +
    '}' +
    '#app.hc #head{max-height:0;padding-top:0;padding-bottom:0;opacity:0;pointer-events:none}' +
    '#app.sc #head .lt{opacity:0;max-width:0}' +
    '#app.sc .sb{width:54px;margin-inline-start:auto;padding:0;gap:0;justify-content:center;cursor:pointer}' +
    '#app.sc .sb input{flex:0 0 0;width:0;opacity:0;pointer-events:none}' +
    '#app.sc .sb .btn,#app.sc .sb .sg1{width:0;min-width:0;margin:0;opacity:0;pointer-events:none;box-shadow:none}' +
    '#cp:not(.nx-show){opacity:0;transform:translateY(18px);pointer-events:none}' +
    '#cp.nx-show{opacity:1;transform:none}';
  document.head.appendChild(css);

  var lastClick = 0, lastTop = 0;

  function collapse() {
    var a = document.activeElement;
    if (a && a.id === 'q' && a.value) return;
    app.classList.add('sc');
  }
  function expand(focus) {
    app.classList.remove('sc');
    if (focus) setTimeout(function () { var q = document.getElementById('q'); if (q) q.focus(); }, 220);
  }

  document.addEventListener('click', function (e) {
    lastClick = Date.now();
    var inBar = e.target.closest && e.target.closest('.sb');
    if (inBar) { if (app.classList.contains('sc')) { e.preventDefault(); expand(true); } }
    else collapse();
  }, true);

  var lock = 0;
  document.addEventListener('scroll', function (e) {
    var m = e.target;
    if (!m || m.id !== 'main') return;
    var top = m.scrollTop, dy = top - lastTop;
    lastTop = top;
    if (Date.now() < lock) return;
    if (Date.now() - lastClick < 500) return;
    if (dy > 6 && top > 30) {
      if (!app.classList.contains('hc') && m.scrollHeight - m.clientHeight > 260) {
        app.classList.add('hc');
        lock = Date.now() + 700;
      }
      collapse();
    } else if (dy < -10 || top <= 5) {
      if (app.classList.contains('hc')) {
        app.classList.remove('hc');
        lock = Date.now() + 700;
      }
      expand(false);
    }
  }, true);

  var mainEl = document.getElementById('main'), animAt = 0;
  if (mainEl) {
    new MutationObserver(function () {
      var a = document.activeElement;
      if (a && a.id === 'q') return;
      if (Date.now() - animAt < 350) return;
      animAt = Date.now();
      mainEl.classList.remove('nx-in');
      void mainEl.offsetWidth;
      mainEl.classList.add('nx-in');
    }).observe(mainEl, { childList: true });
  }

  var last = 0, timer;
  try { last = cartN(); } catch (x) {}
  var oa = window.after;
  if (typeof oa === 'function') {
    window.after = function () {
      var r = oa.apply(this, arguments);
      try {
        var n = cartN(), b = document.getElementById('cp');
        if (b && n > last) {
          b.classList.add('nx-show');
          clearTimeout(timer);
          timer = setTimeout(function () { b.classList.remove('nx-show'); }, 3000);
        }
        last = n;
      } catch (x) {}
      return r;
    };
  }
})();

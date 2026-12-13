/* Nexora: marketplace-style home page */
(function () {
  if (typeof V === 'undefined' || typeof card !== 'function') return;
  // Remove demo content: products under id 1000, demo orders, chats, notices, coupons and badge numbers
  for (var i = P.length - 1; i >= 0; i--) if (P[i].id < 1000) P.splice(i, 1);
  S.w = S.w.filter(function (id) { return id >= 1000; });
  Object.keys(S.cart).forEach(function (id) { if (+id < 1000) delete S.cart[id]; });
  S.orders = S.orders.filter(function (o) { return o.id !== 'NX10482' && o.id !== 'NX10517'; });
  delete S.th.tech;
  if (S.th.sup) { S.th.sup.u = 0; S.th.sup.m = S.th.sup.m.filter(function (m) { return !/voucher|within a few minutes/i.test(m[1]); }); }
  NT.length = 0; CP.length = 0; S.claimed = []; S.cc = ''; S.nt = 0;
  save(); save2();
  var cp = document.getElementById('cp');
  if (cp && !cartN()) cp.hidden = true;

  var css = document.createElement('style');
  css.textContent =
    '#main>[class^="hx-"]{flex-shrink:0}' +
    '.hx-tabs{display:flex;gap:20px;overflow-x:auto;padding:4px 0 10px;white-space:nowrap}' +
    '.hx-tabs button,.hx-chips button,.hx-cut button,.hx-h button,.hx-ai{border:0;background:none;color:inherit;font:inherit;cursor:pointer}' +
    '.hx-tabs button{font-weight:700;padding:6px 0;border-bottom:3px solid transparent}' +
    '.hx-tabs button:first-child{border-color:#FF7A1A;font-size:18px}' +
    '.hx-chips,.hx-cut,.hx-rail{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}' +
    '.hx-chips button{white-space:nowrap;padding:8px 14px;border-radius:99px;background:rgba(128,128,150,.14)}' +
    '.hx-cut{margin:10px 0}.hx-cut button{flex:0 0 46%;display:flex;gap:10px;align-items:center;text-align:start;padding:14px;border-radius:14px;background:rgba(128,128,150,.14);font-weight:700}' +
    '.hx-cut i{font-style:normal;font-size:28px}' +
    '.hx-h{display:flex;justify-content:space-between;align-items:center;margin:18px 0 8px}.hx-h h2{margin:0;font-size:19px}.hx-h button{font-size:22px}' +
    '.hx-rail>.card{flex:0 0 44%}' +
    '.hx-trust{display:flex;justify-content:space-around;margin:12px 0;font-size:12px;opacity:.8}' +
    '#app .hx-ai{position:absolute;right:14px;bottom:146px;width:52px;height:52px;border-radius:50%;background:#FF7A1A;color:#fff;font-weight:800;z-index:9;box-shadow:0 4px 14px rgba(0,0,0,.3)}';
  document.head.appendChild(css);

  function link(v, x, inner) { return '<button data-a="go" data-v="' + v + '" data-x="' + x + '">' + inner + '</button>'; }
  function rail(title, list, x) {
    if (!list.length) return '';
    return '<div class="hx-h"><h2>' + title + '</h2>' + link('list', x, '→') + '</div><div class="hx-rail">' + list.map(card).join('') + '</div>';
  }

  V.home = function () {
    var fresh = P.filter(function (p) { return p.id >= 1000; }).reverse();
    var deals = P.filter(function (p) { return p.d >= 60; });
    return '<div class="hx-tabs">' + link('home', '', 'For You') + link('page', 'ai', 'AI Mode') + link('list', 'hot', 'Products') + link('list', 'flash', 'Deals') + link('page', 'sell', 'Sellers') + '</div>' +
      '<div class="hx-chips">' + link('list', 'hot', 'All') + CATS.map(function (c) { return link('list', c[0], c[0]); }).join('') + '</div>' +
      '<div class="hx-cut">' + link('cats', '', '<i>🗂️</i>Shop by category') + link('page', 'ai', '<i>✨</i>Ask Nexora AI') + link('page', 'sell', '<i>🏪</i>Sell on Nexora') + link('page', 'orders', '<i>📦</i>Track my order') + '</div>' +
      '<div class="hx-trust"><span>🤖 AI help</span><span>🏪 Real sellers</span><span>📦 Order tracking</span></div>' +
      rail('New from sellers', fresh, 'hot') + rail('⚡ Deals', deals, 'flash') +
      '<div class="hx-h"><h2>Recommended for you</h2></div>' + grid(P);
  };

  nav = function () {
    var items = [['home', '', 'home', 'Home'], ['cats', '', 'grid', 'Categories'], ['page', 'msgs', 'chat', 'Messages'], ['page', 'cart', 'cart', 'Cart'], ['acct', '', 'user', 'My Nexora']];
    var n = cartN();
    document.getElementById('nav').innerHTML = items.map(function (m) {
      var on = S.v === m[0] && (m[0] !== 'page' || S.x === m[1]);
      return '<button class="nv' + (on ? ' on' : '') + '" data-a="go" data-v="' + m[0] + '" data-x="' + m[1] + '"><span class="p">' + ic(m[2]) + '</span>' + m[3] + (m[1] === 'cart' && n ? '<span class="bd">' + n + '</span>' : '') + '</button>';
    }).join('');
  };

  var ai = document.createElement('button');
  ai.className = 'hx-ai'; ai.textContent = '✦AI'; ai.dataset.a = 'go'; ai.dataset.v = 'page'; ai.dataset.x = 'ai';
  document.getElementById('app').appendChild(ai);
  new MutationObserver(function () { ai.hidden = S.v !== 'home'; }).observe(document.getElementById('main'), { childList: true });

  all();
})();

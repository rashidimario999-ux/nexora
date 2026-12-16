(function () {
  var S = { data: null, page: 'dash', menu: false, photo: '', note: '', full: true };
  var NAV = [
    ['dash', 'Dashboard', '🏠'], ['products', 'My Products', '🛍️'], ['orders', 'Orders', '📦'],
    ['customers', 'Customers', '👥'], ['analytics', 'Analytics', '📊'], ['marketing', 'Marketing', '📣'],
    ['wallet', 'Wallet', '👛'], ['settings', 'Store Settings', '⚙️'], ['support', 'Support', '🎧'],
    ['notes', 'Notifications', '🔔']
  ];
  var STAGE = { customers: 4, analytics: 4, wallet: 4, marketing: 5, settings: 5, support: 5, notes: 5 };

  function $(s) { return document.querySelector(s); }
  var CATS_OPT = ["Phones & Accessories", "Laptops & Computers", "Electronics", "Fashion & Clothing", "Home & Living", "Beauty & Health", "Sports & Outdoors"].map(function (c) { return '<option>' + c.replace(/&/g, '&amp;') + '</option>'; }).join('');
  var CUR_OPT = (function () {
    var list = ['ZMW', 'USD', 'EUR', 'GBP', 'ZAR', 'KES', 'NGN', 'GHS', 'TZS', 'UGX', 'BWP', 'MWK', 'CNY', 'INR', 'AED'];
    try { list = Intl.supportedValuesOf('currency'); } catch (e) {}
    var nm = function (c) { try { return new Intl.DisplayNames('en', { type: 'currency' }).of(c); } catch (e) { return c; } };
    return list.map(function (c) { return '<option value="' + c + '"' + (c === 'ZMW' ? ' selected' : '') + '>' + c + ' - ' + nm(c) + '</option>'; }).join('');
  })();
  function val(id) { var e = $('#' + id); return e ? e.value : ''; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(n) { return (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  async function post(url, body) {
    try {
      var r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      return await r.json();
    } catch (e) { return { error: 'Could not connect.' }; }
  }
  function cred() { return { email: S.email || val('nxe'), password: S.password || val('nxp') }; }

  var CSS = '<style>' +
    '#nxd{--p:#7c3aed;--bg:#0b0b14;--cd:#14141f;--ln:#262636;--mu:#a6a6bd;position:relative;background:var(--bg);color:#fff;border-radius:16px;overflow:hidden;min-height:560px;font-size:14px}' +
    '#nxd *{box-sizing:border-box}#nxd button{font:inherit;cursor:pointer}' +
    '#nxd div,#nxd b,#nxd span,#nxd h2,#nxd h3,#nxd small,#nxd p,#nxd label{color:inherit}' +
    '#nxd.fs{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483000;border-radius:0;overflow-y:auto;overscroll-behavior:contain;min-height:0}' +
    '#nxd.fs .sb,#nxd.fs .ov{position:fixed}' +
    '#nxd .tb{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--ln);position:sticky;top:0;background:var(--bg);z-index:4}' +
    '#nxd .tb .sp{flex:1}#nxd .hb,#nxd .bl{background:none;border:0;color:#fff;font-size:22px;position:relative}' +
    '#nxd .bd{position:absolute;top:-4px;right:-6px;background:#ef4444;border-radius:9px;font-size:10px;padding:1px 5px}' +
    '#nxd .av{width:34px;height:34px;border-radius:50%;background:var(--p);display:flex;align-items:center;justify-content:center;font-weight:800}' +
    '#nxd .ov{display:none;position:absolute;inset:0;background:rgba(0,0,0,.6);z-index:5}#nxd.mo .ov{display:block}' +
    '#nxd .sb{position:absolute;top:0;bottom:0;left:0;width:250px;background:#0f0f1a;border-right:1px solid var(--ln);padding:16px 12px;z-index:6;transform:translateX(-105%);transition:transform .2s;overflow:auto}' +
    '#nxd.mo .sb{transform:none}#nxd .lg{text-align:center;margin-bottom:14px}#nxd .lg b{font-size:26px}#nxd .lg span{display:block;font-size:11px;color:var(--mu)}' +
    '#nxd .ni{display:flex;width:100%;align-items:center;gap:10px;background:none;border:0;color:#fff;padding:11px 12px;border-radius:12px;text-align:left}' +
    '#nxd .ni.on{background:var(--p)}#nxd .ni i{font-style:normal;width:22px}' +
    '#nxd .pro{margin:14px 0;border:1px solid var(--p);border-radius:14px;padding:12px;text-align:center}' +
    '#nxd .bt{background:var(--p);border:0;color:#fff;padding:11px 16px;border-radius:12px;font-weight:700}' +
    '#nxd .bt.g{background:#1d1d2e;border:1px solid var(--ln)}#nxd .bt.w{width:100%}' +
    '#nxd .mn{padding:14px}#nxd h2{margin:0 0 4px;font-size:20px}#nxd .mu{color:var(--mu)}#nxd h2 em{color:#a78bfa;font-style:normal}' +
    '#nxd .gr{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}' +
    '#nxd .st{border-radius:14px;padding:12px;border:1px solid var(--ln)}#nxd .st b{display:block;font-size:22px;margin-top:6px}' +
    '#nxd .s1{background:linear-gradient(135deg,#3b1d7a,#14141f)}#nxd .s2{background:linear-gradient(135deg,#0f5a37,#14141f)}' +
    '#nxd .s3{background:linear-gradient(135deg,#7a4a0f,#14141f)}#nxd .s4{background:linear-gradient(135deg,#1d3a8a,#14141f)}' +
    '#nxd .cd{background:var(--cd);border:1px solid var(--ln);border-radius:14px;padding:14px;margin-bottom:12px}' +
    '#nxd .cd h3{margin:0 0 8px;font-size:16px}#nxd .row{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--ln)}' +
    '#nxd .row:first-of-type{border-top:0}#nxd .row .f{flex:1;min-width:0}#nxd .row .f small{display:block;color:var(--mu)}' +
    '#nxd .th{width:42px;height:42px;border-radius:10px;background:#222236;object-fit:cover;flex:none}' +
    '#nxd .tg{padding:3px 9px;border-radius:9px;font-size:12px;background:#3a3a52}#nxd .tg.ok{background:#0f4d2e;color:#4ade80}#nxd .tg.pe{background:#5a3d0a;color:#fbbf24}' +
    '#nxd .qa{display:grid;gap:8px}#nxd .ring{width:96px;height:96px;border-radius:50%;margin:6px auto;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800}' +
    '#nxd label{display:block;margin:10px 0;color:var(--mu)}#nxd input{display:block;width:100%;margin-top:4px;padding:11px;border-radius:10px;border:1px solid var(--ln);background:#0b0b14;color:#fff;font:inherit}' +
    '#nxd .ms{font-weight:700;margin:10px 0;color:#c4b5fd}#nxd .bn{background:linear-gradient(90deg,#4c1d95,#7c3aed);border-radius:14px;padding:14px;margin-top:6px}' +
    '</style>';

  function net(o) { return Number(o.total || 0) - Number(o.commission || 0); }
  function done(o) { return /complet|deliver|done|paid/i.test(String(o.status || '')); }
  function pend(o) { return /pend|new|process/i.test(String(o.status || '')); }
  function dayOf(o) {
    var t = o.created_at; if (!t) return null;
    t = String(t); var d = new Date(t.replace(' ', 'T') + (/Z|\+/.test(t) ? '' : 'Z'));
    return isNaN(d) ? null : d;
  }

  function loginView() {
    var say = "document.getElementById('nxm').textContent='Coming soon.'";
    var eye = "var p=document.getElementById('nxp');p.type=p.type==='password'?'text':'password'";
    var css = '<style>#nxd{background:#f7f7fa;color:#15151d}#nxd .tb .bl{color:#15151d}' +
      '#nxd .sl{max-width:430px;margin:0 auto;padding:8px 24px 32px;text-align:center}' +
      '#nxd .sl .wm{font:italic 800 48px/56px Montserrat,sans-serif;color:#0d0d14}#nxd .sl .tg2{font-size:12px;letter-spacing:2px}' +
      '#nxd .sl h1{font:700 27px/32px Montserrat,sans-serif;margin:26px 0 4px}' +
      '#nxd .sl input{display:block;width:100%;box-sizing:border-box;height:48px;margin-top:12px;padding:0 56px 0 18px;border-radius:18px;border:1px solid #c9cad4;background:#f1f1f5;color:#15151d;font-size:16px}' +
      '#nxd .sl .pw{position:relative}#nxd .sl .pw button{position:absolute;right:6px;bottom:2px;width:44px;height:44px;border:0;background:none;font-size:18px}' +
      '#nxd .sl .gob{width:100%;height:52px;margin-top:16px;border:0;border-radius:18px;background:linear-gradient(180deg,#4d505f,#1a1b26);color:#fff;font:700 19px Montserrat,sans-serif}' +
      '#nxd .sl .ms{color:#b42318;min-height:20px}#nxd .sl .so{display:flex;gap:8px;margin-top:10px}' +
      '#nxd .sl .so button,#nxd .sl .su{flex:1;height:46px;border-radius:18px;border:1px solid #2a2a35;background:#fbfbfd;color:#15151d;font-size:14px}' +
      '#nxd .sl .su{width:100%;margin-top:14px;font-weight:700}</style>';
    return css + '<div class="sl"><svg width="104" height="52" viewBox="0 0 104 52" aria-hidden="true"><defs><linearGradient id="sl1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3c4a"/><stop offset="1" stop-color="#0d0d14"/></linearGradient><linearGradient id="sl2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4d5de"/><stop offset="1" stop-color="#7d7f90"/></linearGradient></defs><circle cx="68" cy="26" r="18" fill="none" stroke="url(#sl2)" stroke-width="7"/><circle cx="36" cy="26" r="18" fill="none" stroke="url(#sl1)" stroke-width="7"/><path d="M53.7 29.1A18 18 0 0 1 48.7 38.7" fill="none" stroke="url(#sl2)" stroke-width="7"/></svg><div class="wm">Nexora</div><div class="tg2">Trade • Shop • Earn • Grow</div>' +
      '<h1>Welcome Back!</h1><div>Log in to your Seller Center</div>' +
      '<input id="nxe" type="email" autocomplete="email" placeholder="Email">' +
      '<div class="pw"><input id="nxp" type="password" autocomplete="current-password" placeholder="Password"><button type="button" onclick="' + eye + '">👁</button></div>' +
      '<button class="gob" data-a="login">Log In</button><p class="ms" id="nxm">' + esc(S.note) + '</p><div>OR</div>' +
      '<div class="so">' + ['Google', 'Apple', 'Telegram'].map(function (n) { return '<button type="button" onclick="' + say + '">' + n + '</button>'; }).join('') + '</div>' +
      '<button class="su" data-a="signup">Create new account</button></div>';
  }

  function shopView() {
    return '<div class="mn"><div class="cd"><h3>Open your shop (once only)</h3>' +
      '<label>Shop name<input id="nxsn" maxlength="40"></label><label>Country<input id="nxc" maxlength="40"></label>' +
      '<button class="bt w" data-a="shop">Open my shop</button><p class="ms" id="nxm">' + esc(S.note) + '</p></div></div>';
  }

  function dashView(d) {
    var os = d.orders, cur = (os[0] && os[0].currency) || (d.products[0] && d.products[0].currency) || 'USD';
    var earn = 0, cust = {}, i, now = Date.now(), DAY = 864e5, b = [], last = 0, prev = 0, doneN = 0;
    for (i = 0; i < 30; i++) b.push(0);
    os.forEach(function (o) {
      earn += net(o); cust[o.buyer_id] = 1; if (done(o)) doneN++;
      var t = dayOf(o); if (!t) return;
      var ago = Math.floor((now - t.getTime()) / DAY);
      if (ago >= 0 && ago < 30) { b[29 - ago] += Number(o.total || 0); last += Number(o.total || 0); }
      else if (ago >= 30 && ago < 60) prev += Number(o.total || 0);
    });
    var pct = prev > 0 ? Math.round((last - prev) / prev * 100) : null;
    var mx = Math.max.apply(null, b.concat([1])), pts = b.map(function (v, k) { return Math.round(k * 300 / 29) + ',' + Math.round(100 - v / mx * 90); }).join(' ');
    var health = os.length ? Math.round(doneN / os.length * 100) : 0;
    var recent = os.slice(0, 4).map(function (o) {
      return '<div class="row"><img class="th" src="/api/seller-data?image=' + o.product_id + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
        '<div class="f"><b>' + esc(o.product_name || 'Product') + '</b><small>#NX-' + o.id + '</small></div>' +
        '<div>' + money(Number(o.total)) + '</div><span class="tg ' + (done(o) ? 'ok' : pend(o) ? 'pe' : '') + '">' + esc(o.status || 'New') + '</span></div>';
    }).join('') || '<p class="mu">No orders yet. They will appear here.</p>';
    return '<div class="mn"><h2>Welcome back, <em>' + esc(d.shop.shop_name) + '</em> 👋</h2><div class="mu">Here is what is happening with your store today.</div>' +
      '<div class="gr"><div class="st s1">🛍️ Total Orders<b>' + os.length + '</b></div>' +
      '<div class="st s2">📈 Total Earnings<b>' + cur + ' ' + money(earn) + '</b></div>' +
      '<div class="st s3">👥 Total Customers<b>' + Object.keys(cust).length + '</b></div>' +
      '<div class="st s4">⭐ Store Rating<b>New</b></div></div>' +
      '<div class="cd"><h3>Sales Overview</h3><b style="font-size:24px">' + cur + ' ' + money(last) + '</b> ' +
      (pct === null ? '<span class="mu">last 30 days</span>' : '<span style="color:' + (pct >= 0 ? '#4ade80' : '#f87171') + '">' + (pct >= 0 ? '↑ ' : '↓ ') + Math.abs(pct) + '%</span> <span class="mu">vs previous 30 days</span>') +
      '<svg viewBox="0 0 300 110" style="width:100%;margin-top:8px"><polyline fill="none" stroke="#a78bfa" stroke-width="2.5" points="' + pts + '"/></svg></div>' +
      '<div class="cd"><h3>⚡ Quick Actions</h3><div class="qa"><button class="bt" data-p="add">＋ Add Product</button>' +
      '<button class="bt g" data-p="orders">Manage Orders</button><button class="bt g" data-p="analytics">View Analytics</button>' +
      '<button class="bt g" data-p="marketing">Promote Store</button></div></div>' +
      '<div class="cd"><h3>Recent Orders</h3>' + recent + '<button class="bt g w" data-p="orders" style="margin-top:8px">View All →</button></div>' +
      '<div class="cd"><h3>🏆 Your Store Performance</h3><div class="ring" style="background:conic-gradient(#7c3aed ' + health + '%,#262636 0)"><span style="background:var(--cd);border-radius:50%;width:76px;height:76px;display:flex;align-items:center;justify-content:center">' + health + '%</span></div>' +
      '<div class="mu" style="text-align:center">Completed orders: ' + doneN + ' of ' + os.length + '</div></div>' +
      '<div class="bn"><b>Grow Your Business on Nexora</b><div>Reach more customers, increase your sales and earn more!</div>' +
      '<button class="bt g" data-p="marketing" style="margin-top:8px">Explore Marketing Tools →</button></div></div>';
  }

  function productsView(d) {
    var rows = d.products.map(function (p) {
      return '<div class="row"><img class="th" src="/api/seller-data?image=' + p.id + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
        '<div class="f"><b>' + esc(p.name) + '</b><small>' + esc(p.currency) + ' ' + money(Number(p.price)) + '</small></div>' +
        '<span class="tg ' + (p.status === 'active' ? 'ok' : '') + '">' + esc(p.status) + '</span></div>';
    }).join('') || '<p class="mu">You have no products yet.</p>';
    return '<div class="mn"><h2>My Products</h2><button class="bt w" data-p="add" style="margin:10px 0">＋ Add Product</button><div class="cd">' + rows + '</div></div>';
  }

  function ordersView(d) {
    var rows = d.orders.map(function (o) {
      return '<div class="row"><div class="f"><b>' + esc(o.product_name || 'Product') + '</b><small>#NX-' + o.id + ' • qty ' + o.quantity + '</small></div>' +
        '<div>' + esc(o.currency) + ' ' + money(Number(o.total)) + '</div><span class="tg ' + (done(o) ? 'ok' : pend(o) ? 'pe' : '') + '">' + esc(o.status || 'New') + '</span></div>';
    }).join('') || '<p class="mu">No orders yet.</p>';
    return '<div class="mn"><h2>Orders</h2><div class="cd">' + rows + '</div></div>';
  }

  function addView() {
    return '<div class="mn"><h2>Add Product</h2><div class="cd">' +
      '<label>Product name<input id="nxn" maxlength="60"></label><label>Description<input id="nxd2" maxlength="300"></label>' +
      '<label>Price<input id="nxpr" type="number" step="0.01" min="0.01"></label><label>Category<select id="nxcat">'+CATS_OPT+'</select></label><label>Currency<select id="nxcu">'+CUR_OPT+'</select></label>' +
      '<label>Photo (optional)<input id="nxf" type="file" accept="image/*"></label>' +
      '<img id="nxi" alt="" style="display:none;width:100%;max-height:200px;object-fit:cover;border-radius:12px;margin:8px 0">' +
      '<button class="bt w" data-a="add">Publish product</button><p class="ms" id="nxm">' + esc(S.note) + '</p></div></div>';
  }

  function soonView(id) {
    var n = NAV.filter(function (x) { return x[0] === id; })[0];
    return '<div class="mn"><h2>' + n[2] + ' ' + n[1] + '</h2><div class="cd"><p class="mu">This page is coming in stage ' + (STAGE[id] || 4) + '.</p></div></div>';
  }

  function render() {
    var box = $('#nxd'); if (!box) return;
    var d = S.data, body, top = '', side = '';
    var fbtn = '<button class="bl" data-a="full">' + (S.full ? '✕' : '⤢') + '</button>';
    if (!d) body = loginView();
    else if (d.noshop) body = shopView();
    else {
      body = S.page === 'dash' ? dashView(d) : S.page === 'products' ? productsView(d) : S.page === 'orders' ? ordersView(d) : S.page === 'add' ? addView() : soonView(S.page);
      var pn = d.orders.filter(pend).length;
      top = '<div class="tb"><button class="hb" data-a="menu">☰</button><div class="sp"></div>' + fbtn + '<button class="bl" data-p="orders">🔔' + (pn ? '<span class="bd">' + pn + '</span>' : '') + '</button><div class="av">' + esc(d.email.charAt(0).toUpperCase()) + '</div></div>';
      side = '<div class="ov" data-a="menu"></div><div class="sb"><div class="lg"><b>∞ Nexora</b><span>Sell • Grow • Earn</span></div>' +
        NAV.map(function (n) { return '<button class="ni' + (S.page === n[0] ? ' on' : '') + '" data-p="' + n[0] + '"><i>' + n[2] + '</i>' + n[1] + '</button>'; }).join('') +
        '<div class="pro"><b>👑 Nexora Pro</b><div class="mu">Unlock advanced seller tools</div><button class="bt" data-a="pro" style="margin-top:8px">Upgrade Now →</button></div>' +
        '<button class="ni" data-a="logout"><i>🚪</i>Logout</button></div>';
    }
    if (!top) top = '<div class="tb"><div class="sp"></div>' + fbtn + '</div>';
    box.className = (S.menu ? 'mo ' : '') + (S.full ? 'fs' : '');
    box.innerHTML = CSS + top + side + body;
  }

  async function load(e, p) {
    var r = await post('/api/seller-data', { email: e, password: p });
    if (!r.ok) { S.note = r.error || 'Could not log in.'; render(); return false; }
    S.email = e; S.password = p; S.data = r; S.note = ''; render(); return true;
  }

  function msg(t) { S.note = t; var m = $('#nxm'); if (m) m.textContent = t; }

  function resize(file) {
    var img = new Image(), url, pv = $('#nxi');
    S.photo = ''; if (pv) pv.style.display = 'none'; if (!file) return;
    msg('Preparing photo...'); url = URL.createObjectURL(file);
    img.onload = function () {
      var sc = Math.min(1, 600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      var q = 0.8, d = c.toDataURL('image/jpeg', q);
      while (d.length > 200000 && q > 0.3) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
      URL.revokeObjectURL(url);
      if (d.length > 280000) { msg('This photo is too big. Try another one.'); return; }
      S.photo = d; if (pv) { pv.src = d; pv.style.display = 'block'; } msg('Photo is ready.');
    };
    img.onerror = function () { msg('Could not read this photo. Try another one.'); };
    img.src = url;
  }

  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'nxf' && $('#nxd')) resize(e.target.files[0]); });

  document.addEventListener('click', async function (e) {
    if (!$('#nxd')) return;
    var b = e.target.closest ? e.target.closest('#nxd [data-a],#nxd [data-p]') : null;
    if (!b) return;
    var a = b.getAttribute('data-a'), p = b.getAttribute('data-p'), r;
    if (p) { S.page = p; S.menu = false; S.note = ''; render(); return; }
    if (a === 'menu') { S.menu = !S.menu; var bx = $('#nxd'); if (bx) bx.className = (S.menu ? 'mo ' : '') + (S.full ? 'fs' : ''); return; }
    if (a === 'full') { window.location.href = '/'; return; }
    if (a === 'logout') { S.data = null; S.email = ''; S.password = ''; S.menu = false; S.page = 'dash'; render(); return; }
    if (a === 'pro') { S.page = 'wallet'; S.menu = false; render(); return; }
    msg('Please wait...');
    if (a === 'login') { await load(val('nxe'), val('nxp')); }
    else if (a === 'signup') {
      var e1 = val('nxe'), p1 = val('nxp');
      r = await post('/api/signup', { email: e1, password: p1 });
      if (r.ok) await load(e1, p1); else msg(r.error || 'Could not create account.');
    } else if (a === 'shop') {
      r = await post('/api/open-shop', { email: S.email, password: S.password, shop_name: val('nxsn'), country: val('nxc') });
      if (r.ok) await load(S.email, S.password); else msg(r.error);
    } else if (a === 'add') {
      r = await post('/api/add-product', { email: S.email, password: S.password, name: val('nxn'), description: val('nxd2'), price: val('nxpr'), currency: val('nxcu'), category: val('nxcat'), image: S.photo });
      if (r.ok) { S.photo = ''; S.page = 'products'; await load(S.email, S.password); } else msg(r.error);
    }
  });

  function inject() {
    var f = $('#sf2');
    if (f && !$('#nxd')) {
      f.style.display = 'none';
      f.insertAdjacentHTML('beforebegin', '<div id="nxd"></div>');
      S.full = true;
      render();
    }
  }
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  inject();
})();

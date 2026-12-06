(function () {
  var photo = '';
  function $(s) { return document.querySelector(s); }
  function val(id) { var e = $('#' + id); return e ? e.value : ''; }
  function msg(t) { var m = $('#nxm'); if (m) m.textContent = t; }
  function cred() { return { email: val('nxe'), password: val('nxp') }; }

  var H3 = '<h3 class="h3" style="margin-top:18px">';
  var HTML = '<section class="sec fm" id="nxs">' +
    '<h3 class="h3">1. Your account</h3>' +
    '<label>Email<input id="nxe" type="email" autocomplete="email"></label>' +
    '<label>Password (8 or more characters)<input id="nxp" type="password" autocomplete="current-password"></label>' +
    '<button type="button" class="go" data-nx="login">Log in</button> ' +
    '<button type="button" class="chip" data-nx="signup">Create account</button>' +
    H3 + '2. Your shop (once only)</h3>' +
    '<label>Shop name<input id="nxsn" maxlength="40"></label>' +
    '<label>Country<input id="nxc" maxlength="40"></label>' +
    '<button type="button" class="go" data-nx="shop">Open my shop</button>' +
    H3 + '3. Add a product</h3>' +
    '<label>Product name<input id="nxn" maxlength="60"></label>' +
    '<label>Description<input id="nxd" maxlength="300"></label>' +
    '<label>Price<input id="nxpr" type="number" step="0.01" min="0.01"></label>' +
    '<label>Currency<input id="nxcu" value="USD" maxlength="3"></label>' +
    '<label>Photo (optional)<input id="nxf" type="file" accept="image/*"></label>' +
    '<img id="nxi" alt="" style="display:none;width:100%;max-height:200px;object-fit:cover;border-radius:12px;margin:8px 0">' +
    '<button type="button" class="go" data-nx="add">Publish product</button>' +
    '<p id="nxm" style="font-weight:700;margin:12px 0 0"></p>' +
    '<button type="button" class="chip" data-nx="reload" style="margin-top:10px">Refresh store</button>' +
    '</section>';

  async function post(url, body) {
    try {
      var r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      return await r.json();
    } catch (e) { return { error: 'Could not connect.' }; }
  }

  function resize(file) {
    var img = new Image(), url, pv = $('#nxi');
    photo = '';
    if (pv) pv.style.display = 'none';
    if (!file) return;
    msg('Preparing photo...');
    url = URL.createObjectURL(file);
    img.onload = function () {
      var sc = Math.min(1, 600 / Math.max(img.width, img.height));
      var c = document.createElement('canvas');
      c.width = Math.round(img.width * sc);
      c.height = Math.round(img.height * sc);
      var x = c.getContext('2d');
      x.fillStyle = '#fff';
      x.fillRect(0, 0, c.width, c.height);
      x.drawImage(img, 0, 0, c.width, c.height);
      var q = 0.8, d = c.toDataURL('image/jpeg', q);
      while (d.length > 200000 && q > 0.3) { q -= 0.1; d = c.toDataURL('image/jpeg', q); }
      URL.revokeObjectURL(url);
      if (d.length > 280000) { msg('This photo is too big. Try another one.'); return; }
      photo = d;
      if (pv) { pv.src = d; pv.style.display = 'block'; }
      msg('Photo is ready.');
    };
    img.onerror = function () { msg('Could not read this photo. Try another one.'); };
    img.src = url;
  }

  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'nxf') resize(e.target.files[0]);
  });

  document.addEventListener('click', async function (e) {
    var b = e.target.closest ? e.target.closest('[data-nx]') : null;
    if (!b) return;
    var a = b.getAttribute('data-nx'), r;
    if (a === 'reload') { location.reload(); return; }
    msg('Please wait...');
    if (a === 'login') {
      r = await post('/api/login', cred());
      msg(r.ok ? 'Logged in as ' + r.email + '. Open your shop (step 2) or add a product (step 3).' : r.error);
    } else if (a === 'signup') {
      r = await post('/api/signup', cred());
      msg(r.ok ? 'Account created. Now open your shop (step 2).' : r.error);
    } else if (a === 'shop') {
      var o = cred(); o.shop_name = val('nxsn'); o.country = val('nxc');
      r = await post('/api/open-shop', o);
      msg(r.ok ? 'Shop opened: ' + r.shop_name + '. Now add a product (step 3).' : r.error);
    } else if (a === 'add') {
      var p = cred();
      p.name = val('nxn'); p.description = val('nxd'); p.price = val('nxpr'); p.currency = val('nxcu'); p.image = photo;
      r = await post('/api/add-product', p);
      if (r.ok) {
        msg('Product published: ' + r.name + '. Tap Refresh store to see it.');
        photo = '';
        ['nxn', 'nxd', 'nxpr', 'nxf'].forEach(function (i) { var f = $('#' + i); if (f) f.value = ''; });
        var pv = $('#nxi'); if (pv) pv.style.display = 'none';
      } else { msg(r.error); }
    }
  });

  function inject() {
    var f = $('#sf2');
    if (f && !$('#nxs')) {
      f.style.display = 'none';
      f.insertAdjacentHTML('beforebegin', HTML);
    }
  }
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  inject();
})();

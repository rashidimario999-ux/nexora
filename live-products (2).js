(function () {
  /* ---- Currency engine: every product keeps its seller's currency; buyers pick the currency they see ---- */
  var DEFAULT = 'ZMW', rates = null;
  try { rates = JSON.parse(localStorage.getItem('nx_rates') || 'null'); } catch (e) {}
  window.nxCur = (function () { try { return localStorage.getItem('nx_cur') || DEFAULT; } catch (e) { return DEFAULT; } })();
  window.nxCodes = function () { var r = rates && rates.r; return r ? Object.keys(r).sort() : ['ZMW', 'USD', 'EUR', 'GBP', 'ZAR', 'KES', 'NGN', 'GHS', 'TZS', 'UGX', 'BWP', 'MWK', 'CNY', 'INR', 'AED']; };
  window.nxName = function (c) { try { return new Intl.DisplayNames('en', { type: 'currency' }).of(c); } catch (e) { return c; } };
  window.nxConvert = function (amount, from, to) {
    if (from === to || !rates || !rates.r[from] || !rates.r[to]) return Number(amount);
    return Number(amount) / rates.r[from] * rates.r[to];
  };
  window.nxMoney = function (n, code) {
    code = code || window.nxCur;
    if (code === 'ZMW') return 'K' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' }).format(n); }
    catch (e) { return code + ' ' + Number(n).toFixed(2); }
  };
  function reprice() {
    P.forEach(function (p) { if (p.base != null) { p.p = Math.round(window.nxConvert(p.base, p.cur, window.nxCur) * 100) / 100; } });
  }
  window.nxSet = function (code) {
    window.nxCur = code; try { localStorage.setItem('nx_cur', code); } catch (e) {}
    reprice(); if (typeof all === 'function') all();
  };
  async function loadRates() {
    if (rates && Date.now() - rates.t < 12 * 3600 * 1000) return;
    try {
      var res = await fetch('https://open.er-api.com/v6/latest/USD');
      var d = await res.json();
      if (d && d.rates) { rates = { t: Date.now(), r: d.rates }; try { localStorage.setItem('nx_rates', JSON.stringify(rates)); } catch (e) {} reprice(); if (typeof all === 'function') all(); }
    } catch (e) {}
  }
  var originalArt = window.art;

  window.art = function (p) {
    if (p && p.img) {
      return '<img src="' + p.img + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:14px;display:block">';
    }
    return originalArt(p);
  };

  function addLive(list) {
    list.forEach(function (x) {
      var id = 1000 + Number(x.id);
      if (P.some(function (p) { return p.id === id; })) return;
      P.push({
        id: id,
        n: x.name,
        p: Number(x.price),
        base: Number(x.price),
        cur: String(x.currency || 'ZMW').toUpperCase(),
        o: 0,
        d: 0,
        r: 0,
        k: 'New',
        a: 'phone',
        c: x.category || 'Other',
        desc: x.description || '',
        shop: x.shop_name || '',
        country: x.country || '',
        img: x.image || ''
      });
    });
  }

  async function load() {
    try {
      var res = await fetch('/api/products');
      var data = await res.json();
      if (data.ok && data.products.length) {
        addLive(data.products);
        reprice();
        all();
      }
    } catch (e) {}
  }

  new MutationObserver(function () {
    document.querySelectorAll('.off').forEach(function (e) {
      if (e.textContent === '-0%') e.remove();
    });
    document.querySelectorAll('.pr s').forEach(function (e) {
      if (/^[^\d]*0\.00$/.test(e.textContent)) e.remove();
    });
  }).observe(document.body, { childList: true, subtree: true });

  load();
  loadRates();
})();

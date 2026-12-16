(function () {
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
        all();
      }
    } catch (e) {}
  }

  new MutationObserver(function () {
    document.querySelectorAll('.off').forEach(function (e) {
      if (e.textContent === '-0%') e.remove();
    });
    document.querySelectorAll('.pr s').forEach(function (e) {
      if (e.textContent === 'K0.00') e.remove();
    });
  }).observe(document.body, { childList: true, subtree: true });

  load();
})();

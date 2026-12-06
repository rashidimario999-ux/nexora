(function () {
  var THEMES = {
    silver: { name: 'Silver', dot: '#B9BCC5', meta: '#E6E7EB', v: {
      bg:'#E6E7EB', hg:'#D3D5DB', card:'#F7F7F9', ink:'#1B1C21', mut:'#646873', acc:'#3B3E47', tint:'#E0E2E8',
      ot:'#E3E4E9', line:'#CDD0D7', pur:'#2A2C33', bt:'#E0E2E8', bc:'#3B3E47', sh:'0 6px 18px rgba(0,0,0,.12)',
      a:'#1B1C21', onA:'#FFFFFF', g1:'#E4E5E9', g2:'#C7CAD1', g3:'#A9ACB5', hi:'#1B1C21', em:'#3B3E47', glow:'rgba(0,0,0,.18)' } },
    gold: { name: 'Gold', dot: '#F5B301', meta: '#0B0906', v: {
      bg:'#0B0906', hg:'#1B1508', card:'#17130B', ink:'#FBF3DC', mut:'#BFB08A', acc:'#F5B301', tint:'#2A2110',
      ot:'#2E2410', line:'#3E3216', pur:'#F5B301', bt:'#1F1A0C', bc:'#F5C842', sh:'0 6px 18px rgba(0,0,0,.5)',
      a:'#F5B301', onA:'#1A1200', g1:'#0B0906', g2:'#2A1D05', g3:'#7A5507', hi:'#FFFFFF', em:'#F5C842', glow:'rgba(245,179,1,.25)' } },
    neon: { name: 'Purple', dot: '#A24BFF', meta: '#0E0620', v: {
      bg:'#0E0620', hg:'#2A0F66', card:'#1A0D3A', ink:'#F6F1FF', mut:'#BDB0E8', acc:'#B35CFF', tint:'#2A1A5C',
      ot:'#2E1655', line:'#43267F', pur:'#B35CFF', bt:'#14163F', bc:'#8AB4FF', sh:'0 6px 18px rgba(120,40,255,.35)',
      a:'#A24BFF', onA:'#FFFFFF', g1:'#12062E', g2:'#3B0F8C', g3:'#7B2CFF', hi:'#FFFFFF', em:'#D7A6FF', glow:'rgba(123,44,255,.45)' } },
    emerald: { name: 'Green', dot: '#2EDB5B', meta: '#04120A', v: {
      bg:'#04120A', hg:'#0B2A17', card:'#0A1D11', ink:'#EAFBEF', mut:'#98C9A6', acc:'#39E667', tint:'#12301C',
      ot:'#14301B', line:'#1F4A2C', pur:'#39E667', bt:'#0B2A2A', bc:'#6FE7C8', sh:'0 6px 18px rgba(0,0,0,.5)',
      a:'#2EDB5B', onA:'#03130A', g1:'#04170B', g2:'#0B3D1C', g3:'#168B3A', hi:'#FFFFFF', em:'#6BFF8F', glow:'rgba(46,219,91,.3)' } },
    amber: { name: 'Orange', dot: '#FF8A1F', meta: '#120804', v: {
      bg:'#120804', hg:'#2A1204', card:'#1D0F06', ink:'#FFF1E6', mut:'#D1AE94', acc:'#FF8A1F', tint:'#31190A',
      ot:'#3A1D0A', line:'#4E2A10', pur:'#FF8A1F', bt:'#2A1608', bc:'#FFB366', sh:'0 6px 18px rgba(0,0,0,.5)',
      a:'#FF8A1F', onA:'#1D0F06', g1:'#160905', g2:'#4A1E06', g3:'#C2570B', hi:'#FFFFFF', em:'#FFB366', glow:'rgba(255,138,31,.3)' } },
    ocean: { name: 'Blue', dot: '#1F5FD0', meta: '#040D1F', v: {
      bg:'#040D1F', hg:'#0A2150', card:'#0A1630', ink:'#EAF2FF', mut:'#9DB4DC', acc:'#F5B301', tint:'#112650',
      ot:'#1A2548', line:'#1E3A70', pur:'#7DB3FF', bt:'#0E2A55', bc:'#7DD3FC', sh:'0 6px 18px rgba(0,0,0,.5)',
      a:'#F5B301', onA:'#1A1200', g1:'#061330', g2:'#0B2A6B', g3:'#1F5FD0', hi:'#FFFFFF', em:'#F5C842', glow:'rgba(31,95,208,.4)' } }
  };

  var ART = {
    silver: '<defs><linearGradient id="nsa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F5F7"/><stop offset="1" stop-color="#8E919B"/></linearGradient></defs>' +
      '<path d="M62 70c0-22 10-34 33-34s33 12 33 34" fill="none" stroke="#6B6E78" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M44 66h102l8 98H36z" fill="url(#nsa)" stroke="#5E616B" stroke-width="2"/>' +
      '<path d="M78 118c0-8 6-13 13-13 9 0 12 20 22 20 7 0 12-5 12-11s-5-11-12-11c-10 0-13 20-22 20-7 0-13-5-13-11z" fill="none" stroke="#3B3E47" stroke-width="6" stroke-linecap="round"/>',
    gold: '<defs><linearGradient id="nga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#B7790A"/></linearGradient></defs>' +
      '<rect x="40" y="82" width="110" height="82" rx="6" fill="#1A1305" stroke="url(#nga)" stroke-width="4"/>' +
      '<rect x="32" y="62" width="126" height="26" rx="6" fill="#241907" stroke="url(#nga)" stroke-width="4"/>' +
      '<rect x="88" y="62" width="14" height="102" fill="url(#nga)"/>' +
      '<path d="M95 62c-10-26-38-26-34-10 3 12 24 10 34 10zM95 62c10-26 38-26 34-10-3 12-24 10-34 10z" fill="none" stroke="url(#nga)" stroke-width="5" stroke-linejoin="round"/>' +
      '<circle cx="95" cy="122" r="16" fill="none" stroke="#F5C842" stroke-width="3" opacity=".8"/>',
    neon: '<defs><filter id="npf"><feGaussianBlur stdDeviation="3"/></filter></defs>' +
      '<ellipse cx="95" cy="168" rx="62" ry="12" fill="#7B2CFF" opacity=".5" filter="url(#npf)"/>' +
      '<ellipse cx="95" cy="166" rx="56" ry="9" fill="none" stroke="#C58BFF" stroke-width="3"/>' +
      '<g fill="none" stroke="#6FC8FF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M26 40h20l14 76h76l14-54H54"/><path d="M64 84h86M70 102h78M80 62v54M104 62v54M128 62v54"/>' +
      '<circle cx="76" cy="136" r="8"/><circle cx="136" cy="136" r="8"/></g>',
    emerald: '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="30" y="126" width="26" height="38" rx="4" fill="#0F5A28" stroke="#39E667" stroke-width="3"/>' +
      '<rect x="68" y="104" width="26" height="60" rx="4" fill="#12702F" stroke="#39E667" stroke-width="3"/>' +
      '<rect x="106" y="80" width="26" height="84" rx="4" fill="#168B3A" stroke="#6BFF8F" stroke-width="3"/>' +
      '<rect x="144" y="54" width="26" height="110" rx="4" fill="#1FB04A" stroke="#6BFF8F" stroke-width="3"/>' +
      '<path d="M26 112l42-26 32 14 62-62" stroke="#6BFF8F" stroke-width="6"/><path d="M142 38h22v22" stroke="#6BFF8F" stroke-width="6"/></g>',
    amber: '<defs><linearGradient id="naa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A1A08"/><stop offset="1" stop-color="#0E0502"/></linearGradient></defs>' +
      '<path d="M96 70c0-20 8-32 28-32s28 12 28 32" fill="none" stroke="#FF8A1F" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M84 66h80l8 98H76z" fill="url(#naa)" stroke="#FF8A1F" stroke-width="3"/>' +
      '<path d="M36 90c0-20 8-32 28-32s28 12 28 32" fill="none" stroke="#FFB366" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M24 86h80l8 80H16z" fill="url(#naa)" stroke="#FFB366" stroke-width="3"/>' +
      '<path d="M44 130c0-6 4-9 9-9 7 0 9 14 16 14 5 0 8-3 8-7s-3-7-8-7c-7 0-9 14-16 14-5 0-9-3-9-5z" fill="none" stroke="#FF8A1F" stroke-width="4" stroke-linecap="round"/>',
    ocean: '<defs><radialGradient id="noa" cx="35%" cy="30%"><stop offset="0" stop-color="#7DD3FC"/><stop offset="1" stop-color="#16348F"/></radialGradient></defs>' +
      '<circle cx="95" cy="95" r="68" fill="url(#noa)"/>' +
      '<g fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"><ellipse cx="95" cy="95" rx="30" ry="68"/><path d="M27 95h136M36 62h118M36 128h118"/></g>' +
      '<ellipse cx="95" cy="95" rx="88" ry="26" fill="none" stroke="#F5B301" stroke-width="4" transform="rotate(-24 95 95)"/>'
  };

  var INF = '<svg viewBox="0 0 48 24" width="40" height="24" aria-hidden="true"><path d="M12 12c0-3.3 2.4-6 5.5-6 5.5 0 7 12 13 12 3.1 0 5.5-2.7 5.5-6s-2.4-6-5.5-6c-6 0-7.5 12-13 12C14.4 18 12 15.3 12 12z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var css = '';
  Object.keys(THEMES).forEach(function (k) {
    var v = THEMES[k].v, s = 'html[data-theme="' + k + '"]{';
    Object.keys(v).forEach(function (n) { s += '--' + n + ':' + v[n] + ';'; });
    css += s + '}';
  });
  css +=
    'html.nxt .hero{background:linear-gradient(135deg,var(--g1),var(--g2) 55%,var(--g3));color:var(--hi);box-shadow:0 14px 30px var(--glow)}' +
    'html.nxt .vip,html.nxt .gl{background:linear-gradient(120deg,var(--g1),var(--g3));color:var(--hi)}' +
    'html.nxt .vc{background:linear-gradient(135deg,var(--g1),var(--g3));color:var(--hi)}' +
    'html.nxt .dh{background:linear-gradient(135deg,var(--g2),var(--g3));color:var(--hi)}' +
    'html.nxt .hero h1 em,html.nxt .hero li svg,html.nxt .vip b em,html.nxt .vc2,html.nxt .gl svg,html.nxt .dh .lt span{color:var(--em)}' +
    'html.nxt .go,html.nxt .sg1,html.nxt .off,html.nxt .vip button,html.nxt .vc .pl,html.nxt .bl button,html.nxt .add{background:var(--a);color:var(--onA)}' +
    'html.nxt .dots i.a{background:var(--a)}' +
    'html.nxt button:focus-visible,html.nxt input:focus-visible{outline-color:var(--a)}' +
    'html.nxt .mk{background:none;box-shadow:none;width:46px;color:var(--a)}' +
    'html.nxt .dh .mk{color:var(--hi)}' +
    'html.nxt .bb.u{color:var(--onA)}' +
    '.nxdot{display:inline-block;width:16px;height:16px;border-radius:50%;margin-inline-end:8px;vertical-align:-3px;border:1px solid rgba(128,128,128,.5)}';

 css += '.sg{flex-wrap:wrap}.sg .opt{flex:1 1 calc(50% - 8px)}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var root = document.documentElement;
  var busy = false;

  function current() { return root.dataset.theme || ''; }

  function applyTheme() {
    var k = current(), T = THEMES[k];
    root.classList.toggle('nxt', !!T);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m && T) m.setAttribute('content', T.meta);
  }

  function decorate() {
    if (busy) return;
    busy = true;
    try {
      var k = current(), T = THEMES[k];
      if (T) {
        document.querySelectorAll('.hero svg.globe').forEach(function (g) {
          if (g.getAttribute('data-nx') !== k) {
            var n = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            n.setAttribute('class', 'globe');
            n.setAttribute('width', '190');
            n.setAttribute('height', '190');
            n.setAttribute('viewBox', '0 0 190 190');
            n.setAttribute('aria-hidden', 'true');
            n.setAttribute('data-nx', k);
            n.innerHTML = ART[k];
            g.replaceWith(n);
          }
        });
        document.querySelectorAll('.mk').forEach(function (mk) {
          if (mk.getAttribute('data-nx') !== 'inf') {
            mk.innerHTML = INF;
            mk.setAttribute('data-nx', 'inf');
          }
        });
      } else {
        document.querySelectorAll('.mk[data-nx]').forEach(function (mk) {
          mk.textContent = 'N';
          mk.removeAttribute('data-nx');
        });
      }
      document.querySelectorAll('.sg').forEach(function (sg) {
        var first = sg.querySelector('button[data-a="theme"]');
        if (!first || sg.querySelector('[data-nxb]')) return;
        Object.keys(THEMES).forEach(function (key) {
          var b = document.createElement('button');
          b.className = 'opt';
          b.setAttribute('data-a', 'theme');
          b.setAttribute('data-v', key);
          b.setAttribute('data-nxb', '1');
          b.setAttribute('aria-pressed', String(current() === key));
          b.innerHTML = '<span class="nxdot" style="background:' + THEMES[key].dot + '"></span>' + THEMES[key].name;
          sg.appendChild(b);
        });
      });
    } catch (e) {}
    busy = false;
  }

  new MutationObserver(function () { applyTheme(); decorate(); })
    .observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  new MutationObserver(function () { decorate(); })
    .observe(document.body, { childList: true, subtree: true });

  applyTheme();
  decorate();
})();

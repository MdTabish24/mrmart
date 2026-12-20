(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rs = n => '₹' + n.toLocaleString('en-IN');
const SITE = 'https://themrmart.com/';
const P = [
  { id: 'jowar', name: 'Rathod Premium Quality Jowar', short: 'Jowar', brand: 'Rathod', type: 'Millet', price: 1750, mrp: 1950,
    line: '100% natural, gluten-free grain', url: 'products/rathod-premium-quality-jowar-30-kg', bg: '#ffe9b8',
    about: '100% natural, gluten-free Indian Jowar rich in dietary fiber, protein, and minerals with no added chemicals or preservatives.',
    points: ['Pure & natural: no added preservatives', 'High nutrition: rich in fibre, protein and minerals', 'Gluten free: good for heart and digestive health', 'Natural grain: no added chemicals', 'Sustainable farming: supports farmers and healthy soil'] },
  { id: 'ir64', name: 'Rathod IR64 Long Grain Rice · Silky Sortex', short: 'IR64 Rice', brand: 'Rathod', type: 'Rice', price: 1650, mrp: 1850,
    line: 'Long, slender, soft and non-sticky', url: 'products/rathod-ir64-length-rice-silky-sortex-30-kg', bg: '#dff0d6',
    about: 'Long, slender Indian IR64 grains cleaned with advanced sortex technology for a soft, non-sticky texture and natural aroma.',
    points: ['Long, slender grains with excellent cooking quality', 'Silky Sortex: clean, pure and uniform grains', 'Aromatic, non-sticky and soft texture', 'No added colour, no impurities', 'For everyday meals and special occasions'] },
  { id: 'sona', name: 'NPR Sona Masoori Rice', short: 'Sona Masoori', brand: 'NPR', type: 'Rice', price: 2100, mrp: 2300,
    line: 'Aromatic, light and fluffy', url: 'products/npr-national-permit-rice-sona-masoori-rice-30-kg', bg: '#ffdccd',
    about: 'A speciality of Karnataka, Andhra Pradesh & Telangana. Aromatic, lightweight rice with a soft and fluffy texture.',
    points: ['Aromatic, lightweight, soft and fluffy', 'Silky Sortex: clean, pure and uniform grains', '100% pure, no added colour, no impurities', 'Easy to digest and ideal for everyday meals', 'For South Indian dishes and many recipes'] }
];

/* ---------- cart ---------- */
let cart;
try { cart = JSON.parse(localStorage.getItem('mrmart-bags')); } catch {}
if (!Array.isArray(cart) || cart.length !== P.length) cart = [0, 0, 0];
const clean = n => Math.min(999, Math.max(0, parseInt(n, 10) || 0));
const bags = () => cart.reduce((a, b) => a + b, 0);
const total = () => cart.reduce((s, n, i) => s + n * P[i].price, 0);
const saved = () => cart.reduce((s, n, i) => s + n * (P[i].mrp - P[i].price), 0);
function set(i, n) { cart[i] = clean(n); localStorage.setItem('mrmart-bags', JSON.stringify(cart)); paint(); }

const control = i => `<div class="ctl" data-i="${i}"><button type="button" class="add" data-step="1">Add</button><span class="step"><button type="button" data-step="-1" aria-label="One less ${P[i].short}">−</button><input type="number" min="0" max="999" inputmode="numeric" aria-label="${P[i].short} bags"><button type="button" data-step="1" aria-label="One more ${P[i].short}">+</button></span></div>`;
const card = p => `<article class="card"><a class="pic" href="product.html?p=${p.id}"><img src="img/${p.id}-front.webp" alt="${p.name} 30 kg pack"><span class="off">₹${p.mrp - p.price} OFF</span></a>
  <p class="brandname">${p.brand}</p><h3><a href="product.html?p=${p.id}">${p.name}</a></h3><p class="line">${p.line}</p><span class="pack">30 kg bag</span>
  <div class="buy"><p class="price"><b>${rs(p.price)}</b><s>${rs(p.mrp)}</s><small>${rs(Math.round(p.price / 30))} per kg</small></p>${control(P.indexOf(p))}</div></article>`;
const meter = () => { const t = total(); return `<p>${t > 5000 ? 'Your order qualifies for <b>free delivery</b>*' : t ? `Add more than <b>${rs(5000 - t)}</b> for free delivery*` : 'Free delivery on qualifying orders above ₹5,000*'}</p><progress max="5000" value="${Math.min(t, 5000)}" aria-label="Progress to free delivery"></progress>`; };
const lines = () => cart.map((n, i) => n ? `<li><img src="img/${P[i].id}-front.webp" alt=""><div><b>${P[i].name}</b><small>30 kg · ${rs(P[i].price)}</small>${control(i)}</div><strong></strong></li>` : '').join('') || '<li class="empty">Your cart is empty.&nbsp;<a href="products.html">Browse the products</a></li>';

/* ---------- shell ---------- */
const page = document.body.dataset.page;
const tabs = [['index.html', 'Home'], ['products.html', 'All 30 kg Packs'], ['products.html?type=Millet', 'Jowar & Millets'], ['product.html?p=ir64', 'IR64 Long Grain Rice'], ['product.html?p=sona', 'Sona Masoori Rice'], ['about.html', 'About Us'], ['faq.html', 'FAQ'], ['contact.html', 'Contact']];
const here = (location.pathname.split('/').pop() || 'index.html') + location.search;
document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a>
<div class="strip"><span>Customer care &amp; bulk orders: <a href="tel:+918139922222">+91 8139922222</a></span><span>Mon – Sat, 10:00 – 19:00</span><a href="${SITE}orders/tracking">Track order</a></div>
<header class="bar"><div class="wrap">
  <a class="brand" href="index.html"><img src="img/mr-mart-logo.png" alt="" width="52" height="47"><b>MR MART<small>Pure Grain, Pure Trust</small></b></a>
  <a class="where" href="contact.html"><small>Dispatched from</small><b>Vashi &amp; Kalyan</b></a>
  <form class="search" action="products.html" role="search"><input name="q" type="search" placeholder="Search jowar, IR64, Sona Masoori…" aria-label="Search products" autocomplete="off"><button>Search</button><ul id="suggest" hidden></ul></form>
  <a class="login" href="${SITE}login">Login / Sign up</a>
  <button class="cartbtn" type="button" id="open" aria-label="Open cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h3l2.4 12h11l2.6-9H6"/><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/></svg><span id="count">0</span><b id="total">₹0</b></button>
</div></header>
<nav class="tabs" aria-label="Categories"><div class="wrap">${tabs.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div></nav>`);
document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap cols">
<div><p class="sign">MR MART</p><p>MRMART IMPEX PRIVATE LIMITED (MR MART). Pure Grain, Pure Trust. Suppliers of Rathod Premium Quality Jowar, Rathod IR64 Silky Sortex Rice &amp; NPR Sona Masoori Rice in 30 kg packs.</p></div>
<div><h2>Offices</h2><p><b>Vashi</b><br>Office No. 501, 5th Floor, SATRA PLAZA, Sector 19D, Vashi, Navi Mumbai - 400703, India</p><p><b>Kalyan</b><br>301 A Wing, Sadguru Apartment, Chikanghar, Kalyan West, Thane, Maharashtra - 421301</p></div>
<div><h2>Reach us</h2><p><a href="tel:+918139922222">+91 8139922222</a><br><a href="mailto:mrmartimpexpvtltd94@gmail.com">mrmartimpexpvtltd94@gmail.com</a><br><a href="mailto:rathodmart@gmail.com">rathodmart@gmail.com</a><br>Mon – Sat, 10:00 – 19:00</p></div>
<div><h2>Information</h2><ul>${[['about', 'About Us'], ['faq', 'FAQ'], ['contact', 'Contact Us'], ['shipping', 'Shipping & Delivery'], ['returns', 'Returns & Exchanges'], ['terms', 'Terms & Conditions'], ['privacy', 'Privacy Policy'], ['cookies', 'Cookie Policy']].map(([f, t]) => `<li><a href="${f}.html">${t}</a></li>`).join('')}</ul></div>
</div><p class="copy wrap">Copyright © 2026 MRMART IMPEX PRIVATE LIMITED (MR MART). All rights reserved.<br>Design demo, not the official website. Official site: <a href="${SITE}">themrmart.com</a></p></footer>
<dialog id="drawer" aria-label="Your cart"><div class="dhead"><h2>Your cart</h2><button type="button" id="close" aria-label="Close cart">✕</button></div><div class="meter"></div><ul class="lines"></ul><div class="dfoot"><p><span>Total</span><b class="sum"></b></p><a class="btn" href="checkout.html">Proceed to checkout</a></div></dialog>`);

/* ---------- page content ---------- */
if ($('#grid-home')) $('#grid-home').innerHTML = P.map(card).join('');

if (page === 'list') {
  const q = new URLSearchParams(location.search), f = $('#filters');
  f.elements.q.value = q.get('q') || '';
  $$('[type=checkbox]', f).forEach(c => c.checked = q.get(c.name) === c.value);
  const render = () => {
    const d = new FormData(f), term = d.get('q').trim().toLowerCase(), types = d.getAll('type'), brands = d.getAll('brand');
    const list = P.filter(p => (!term || `${p.name} ${p.brand} ${p.type} ${p.line}`.toLowerCase().includes(term)) && (!types.length || types.includes(p.type)) && (!brands.length || brands.includes(p.brand)));
    const sort = $('#sort').value;
    if (sort) list.sort((a, b) => (a.price - b.price) * (sort === 'low' ? 1 : -1));
    $('#grid').innerHTML = list.map(card).join('') || '<p class="empty">No product matches. Clear the filters to see all three packs.</p>';
    $('#found').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
    paint();
  };
  f.addEventListener('input', render); f.addEventListener('submit', e => e.preventDefault());
  f.addEventListener('reset', e => { e.preventDefault(); f.elements.q.value = ''; $$('[type=checkbox]', f).forEach(c => c.checked = false); render(); });
  $('#sort').addEventListener('change', render);
  queueMicrotask(render);
}

if (page === 'product') {
  const i = Math.max(0, P.findIndex(p => p.id === new URLSearchParams(location.search).get('p'))), p = P[i];
  document.title = p.name + ' 30 kg | MR MART';
  const table = rows => `<table>${rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table>`;
  $('#main').innerHTML = `<div class="wrap"><p class="crumb"><a href="index.html">Home</a> / <a href="products.html">Products</a> / ${p.short}</p>
  <div class="pdp panel"><div class="gallery"><div class="thumbs">${['front', 'back'].map((s, k) => `<button type="button" aria-pressed="${!k}" data-src="img/${p.id}-${s}.webp"><img src="img/${p.id}-${s}.webp" alt="Show ${s} of pack"></button>`).join('')}</div><div class="zoom" style="background:${p.bg}"><img id="big" src="img/${p.id}-front.webp" alt="${p.name}, 30 kg pack"></div></div>
  <div><p class="brandname">${p.brand}</p><h1>${p.name} (30 kg)</h1><p>${p.about}</p>
  <p class="bigprice"><b>${rs(p.price)}</b> <s>${rs(p.mrp)}</s> <span class="off">You save ${rs(p.mrp - p.price)}</span><small>${rs(Math.round(p.price / 30))} per kg</small></p>${control(i)}
  <ul class="ticks">${p.points.map(x => `<li>${x}</li>`).join('')}</ul>
  <ul class="facts"><li><b>Delivery</b>Free on qualifying orders above ₹5,000*</li><li><b>Payment</b>Cash on Delivery or Bank Transfer</li><li><b>Damaged bag?</b>Report within 48 hours</li></ul>
  <p><a href="${SITE}${p.url}">View this product on themrmart.com</a></p></div></div>
  ${p.type === 'Rice' ? `<section class="panel two"><div><h2>Quality specification</h2>${table([['Rice', '100%'], ['Moisture', 'Max 14%'], ['Broken', 'Max 5%'], ['Foreign matter', 'Nil'], ['Impurities', 'Nil'], ['Aroma', 'Natural'], ['Texture', 'Soft & non-sticky']])}</div><div><h2>Nutrition per 100 g raw rice (approx.)</h2>${table([['Energy', '347 kcal'], ['Carbohydrate', '78 g'], ['Protein', '7.2 g'], ['Fat', '0.6 g'], ['Dietary fibre', '1.2 g']])}<h2>How to cook</h2><ol><li>Wash rice 2–3 times.</li><li>Add 1 cup rice and 2 cups water.</li><li>Cook on medium flame for 15–20 minutes.</li><li>Fluffy and delicious rice is ready.</li></ol></div></section>` : ''}
  <section><h2>More from MR MART</h2><div class="grid">${P.filter(x => x !== p).map(card).join('')}</div></section></div>`;
  $$('.thumbs button').forEach(b => b.addEventListener('click', () => { $('#big').src = b.dataset.src; $$('.thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b)); }));
  const z = $('.zoom');
  z.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = z.getBoundingClientRect(); $('#big').style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; });
}

/* ---------- weighing scale (home) ---------- */
let span = 0;
function weigh() {
  if (!$('#needle')) return;
  const kg = bags() * 30, next = [300, 1500, 3000, 15000, 30000, 90000].find(s => kg <= s);
  if (next !== span) {
    span = next;
    const at = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [150 + Math.cos(a) * r, 150 + Math.sin(a) * r]; };
    let h = '';
    for (let i = 0; i <= 50; i++) {
      const d = -135 + i * 5.4, big = i % 10 === 0, [a, b] = at(d, 128), [c, e] = at(d, big ? 112 : 120);
      h += `<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="#14231b" stroke-width="${big ? 2.5 : 1}"/>`;
      if (big) { const [x, y] = at(d, 94); h += `<text x="${x}" y="${y + 5}" text-anchor="middle">${span * i / 50}</text>`; }
    }
    $('#face').innerHTML = h;
  }
  $('#needle').style.transform = `rotate(${-135 + 270 * kg / span}deg)`;
  $('#kg').textContent = kg.toLocaleString('en-IN') + ' kg';
}

/* ---------- repaint everything that shows the cart ---------- */
function paint() {
  $('#count').textContent = bags(); $('#total').textContent = rs(total());
  // rebuild a cart list only when products enter or leave it, so focus survives +/-
  $$('.lines').forEach(u => { const key = cart.map(n => n > 0).join(); if (u.dataset.key !== key) { u.innerHTML = lines(); u.dataset.key = key; } $$('li', u).forEach(li => { const c = $('.ctl', li); if (c) $('strong', li).textContent = rs(cart[c.dataset.i] * P[c.dataset.i].price); }); });
  $$('.ctl').forEach(c => { const n = cart[c.dataset.i], inp = $('input', c); c.classList.toggle('has', n > 0); if (document.activeElement !== inp) inp.value = n; });
  $$('.meter').forEach(m => m.innerHTML = meter());
  $$('.sum').forEach(e => e.textContent = rs(total()));
  $$('.saved').forEach(e => e.textContent = rs(saved()));
  $$('.nbags').forEach(e => e.textContent = `${bags()} ${bags() === 1 ? 'bag' : 'bags'} · ${bags() * 30} kg`);
  weigh();
}

document.addEventListener('click', e => {
  const s = e.target.closest('[data-step]');
  if (s) { const c = s.closest('.ctl'), i = +c.dataset.i; set(i, cart[i] + +s.dataset.step); if (s.classList.contains('add')) $('.step [data-step="1"]', c)?.focus(); }
  if (e.target.closest('#combo')) { cart.forEach((n, i) => set(i, n + 1)); $('#drawer').showModal(); }
  if (e.target.closest('#open')) $('#drawer').showModal();
  if (e.target.closest('#close') || e.target.id === 'drawer') $('#drawer').close();
  const nav = e.target.closest('[data-slide]');
  if (nav) { const t = $('.slides'), k = t.children.length, n = Math.round(t.scrollLeft / t.clientWidth) + +nav.dataset.slide; t.scrollTo({ left: ((n + k) % k) * t.clientWidth }); }
});
document.addEventListener('change', e => { const c = e.target.closest('.ctl'); if (c) { set(+c.dataset.i, e.target.value); e.target.value = cart[c.dataset.i]; } });
addEventListener('storage', () => location.reload());

const search = $('.search input'), sug = $('#suggest');
search.value = new URLSearchParams(location.search).get('q') || '';
search.addEventListener('input', () => {
  const t = search.value.trim().toLowerCase(), hits = t ? P.filter(p => `${p.name} ${p.type}`.toLowerCase().includes(t)) : [];
  sug.hidden = !hits.length;
  sug.innerHTML = hits.map(p => `<li><a href="product.html?p=${p.id}"><img src="img/${p.id}-front.webp" alt=""><span>${p.name}</span><b>${rs(p.price)}</b></a></li>`).join('');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') sug.hidden = true; });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.search')) sug.hidden = true; });

/* ---------- forms: no server yet, so they open the visitor's email app ---------- */
const mail = (subject, body) => location.href = `mailto:mrmartimpexpvtltd94@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
$('#contact')?.addEventListener('submit', e => { e.preventDefault(); const d = new FormData(e.target); mail(d.get('Subject'), [...d].filter(([k]) => k !== 'Subject').map(([k, v]) => `${k}: ${v}`).join('\n')); });
$('#checkout')?.addEventListener('submit', e => {
  e.preventDefault();
  if (!bags()) { $('#err').textContent = 'Your cart is empty. Add at least one bag to place an order.'; return; }
  const items = cart.map((n, i) => n ? `${P[i].name} (30 kg) x ${n} = ${rs(n * P[i].price)}` : '').filter(Boolean);
  mail(`Order request: ${bags() * 30} kg`, `${items.join('\n')}\n\nTotal: ${rs(total())} (before any shipping charge)\n\n${[...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`).join('\n')}`);
  $('#done').hidden = false; $('#done').focus();
});
paint();
})();

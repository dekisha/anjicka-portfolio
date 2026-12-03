{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- lotus petals (hero parallax) ---------- */
const petalSvg = document.querySelector('.petals');
if (petalSvg) {
  const cx = 600, cy = 470;
  const leaf = (L, w) => `M0 0 C${w} ${-L*.35} ${w} ${-L*.78} 0 ${-L} C${-w} ${-L*.78} ${-w} ${-L*.35} 0 0Z`;
  const ring = (n, L, w, cls, op, off) => Array.from({length:n}, (_, i) =>
    `<path d="${leaf(L, w)}" transform="translate(${cx} ${cy}) rotate(${i*360/n + off})" style="fill:var(${cls});opacity:${op}"/>`).join('');
  const layers = [
    {n:18, L:520, w:120, c:'--p1', op:.9,  off:0,  d:.28, r:.010},
    {n:14, L:380, w:105, c:'--p2', op:.55, off:8,  d:.16, r:-.016},
    {n:10, L:240, w:80,  c:'--p3', op:.35, off:4,  d:.06, r:.024},
  ];
  petalSvg.innerHTML = layers.map((l, i) => `<g data-i="${i}">${ring(l.n, l.L, l.w, l.c, l.op, l.off)}</g>`).join('');
  const groups = [...petalSvg.querySelectorAll('g')];
  let mx = 0, my = 0, sy = 0, ticking = false;
  const paint = () => {
    groups.forEach((g, i) => {
      const l = layers[i];
      g.style.transform = `translate(${mx*(i+1)*6}px, ${sy*l.d + my*(i+1)*5}px) rotate(${sy*l.r}deg)`;
    });
    ticking = false;
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  if (!reduce) {
    addEventListener('scroll', () => { sy = scrollY; ask(); }, {passive:true});
    addEventListener('pointermove', e => { mx = e.clientX/innerWidth - .5; my = e.clientY/innerHeight - .5; ask(); }, {passive:true});
  }
}

/* ---------- project mock-ups (shown until real screenshots are added) ---------- */
const frame = (x, y, w, h, bar, inner) =>
  `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="14" fill="#fff"/>
   <rect width="${w}" height="30" rx="14" fill="${bar}"/><rect y="16" width="${w}" height="14" fill="${bar}"/>
   <circle cx="18" cy="15" r="4.5" fill="#fff8"/><circle cx="32" cy="15" r="4.5" fill="#fff8"/><circle cx="46" cy="15" r="4.5" fill="#fff8"/>
   <g transform="translate(0 30)">${inner}</g></g>`;
const lines = (x, y, ws, c, h = 9, gap = 18) => ws.map((w, i) => `<rect x="${x}" y="${y + i*gap}" width="${w}" height="${h}" rx="${h/2}" fill="${c}"/>`).join('');
const mocks = {
  alms: () => `<rect width="800" height="550" fill="#f4eee2"/>
    ${frame(60, 70, 520, 400, '#2f7d5b', `
      ${lines(30, 30, [220, 160], '#2f7d5b', 14, 26)}
      ${lines(30, 92, [300, 260], '#cfc6b4')}
      <rect x="30" y="140" width="120" height="34" rx="17" fill="#f2994a"/>
      ${[0,1,2].map(i => `<g transform="translate(${30 + i*158} 200)"><rect width="142" height="150" rx="12" fill="#f4eee2"/>
        <circle cx="71" cy="52" r="32" fill="${['#f2994a','#e7b34d','#2f7d5b'][i]}" opacity=".85"/>${lines(16, 102, [100, 70], '#bdb39f')}</g>`).join('')}`)}
    <g transform="translate(560 120)"><rect width="190" height="370" rx="30" fill="#24302b"/><rect x="10" y="12" width="170" height="346" rx="22" fill="#fff"/>
      <rect x="10" y="12" width="170" height="70" rx="22" fill="#2f7d5b"/><rect x="10" y="60" width="170" height="22" fill="#2f7d5b"/>
      ${lines(26, 34, [90, 60], '#ffffffb0', 9, 16)}
      ${[0,1,2].map(i => `<g transform="translate(24 ${100 + i*78})"><rect width="142" height="64" rx="12" fill="#f4eee2"/><circle cx="32" cy="32" r="18" fill="#f2994a"/>${lines(60, 20, [64, 44], '#bdb39f')}</g>`).join('')}
    </g>`,
  incadea: () => `<rect width="800" height="550" fill="#e8edf4"/>
    ${frame(50, 60, 700, 430, '#1f3a5f', `
      <rect width="150" height="400" fill="#f1f4f9"/>${lines(22, 28, [96, 80, 104, 70, 90, 84], '#c3cede', 9, 30)}
      <rect x="14" y="80" width="122" height="28" rx="8" fill="#3b82f6" opacity=".18"/>
      ${lines(180, 26, [200], '#1f3a5f', 14)}
      <rect x="560" y="20" width="110" height="32" rx="16" fill="#3b82f6"/>
      ${[0,1,2,3].map(i => `<g transform="translate(${180 + i*124} 70)"><rect width="112" height="70" rx="10" fill="#f1f4f9"/>
        <rect x="14" y="16" width="40" height="8" rx="4" fill="#9aa8bd"/><rect x="14" y="36" width="64" height="16" rx="5" fill="#1f3a5f"/></g>`).join('')}
      ${[0,1,2,3,4,5].map(i => `<g transform="translate(180 ${164 + i*36})"><rect width="490" height="30" rx="6" fill="${i%2 ? '#fff' : '#f6f8fb'}"/>
        ${lines(14, 11, [90], '#9aa8bd', 8)}${lines(140, 11, [120], '#c3cede', 8)}${lines(300, 11, [60], '#c3cede', 8)}
        <rect x="400" y="7" width="70" height="16" rx="8" fill="${['#3b82f6','#22a06b','#f5a623'][i%3]}" opacity=".25"/></g>`).join('')}`)}`,
  health: () => `<rect width="800" height="550" fill="#dde8e4"/>
    ${frame(60, 60, 680, 430, '#2f6f68', `
      ${[0,1,2,3].map(i => `<rect x="${330 + i*80}" y="22" width="56" height="8" rx="4" fill="#c8d6d2"/>`).join('')}
      <rect x="40" y="18" width="110" height="14" rx="7" fill="#2f6f68"/>
      ${lines(40, 90, [250, 210], '#244b47', 20, 34)}
      ${lines(40, 176, [260, 230, 180], '#b7c8c3')}
      <rect x="40" y="246" width="140" height="40" rx="20" fill="#2f6f68"/>
      <rect x="360" y="70" width="280" height="250" rx="140" fill="#9dbdb3"/>
      <circle cx="500" cy="170" r="46" fill="#e9d8c8"/><rect x="430" y="214" width="140" height="106" rx="60" fill="#5d8f86"/>`)}`,
  ads: () => `<rect width="800" height="550" fill="#f2e7f7"/>
    ${[
      {x:70, y:70, w:210, h:210, r:-4, bg:'#6e2f8f', a:'#ffcf5c'},
      {x:300, y:50, w:200, h:356, r:3, bg:'#ff6b57', a:'#fff'},
      {x:520, y:80, w:210, h:210, r:5, bg:'#1d1a2e', a:'#7ee0c3'},
      {x:110, y:300, w:300, h:160, r:2, bg:'#ffcf5c', a:'#6e2f8f'},
      {x:470, y:316, w:250, h:150, r:-3, bg:'#7ee0c3', a:'#1d1a2e'},
    ].map(t => `<g transform="translate(${t.x} ${t.y}) rotate(${t.r} ${t.w/2} ${t.h/2})">
      <rect width="${t.w}" height="${t.h}" rx="14" fill="${t.bg}"/>
      <circle cx="${t.w*.72}" cy="${t.h*.38}" r="${Math.min(t.w, t.h)*.22}" fill="${t.a}" opacity=".9"/>
      ${lines(18, t.h*.18, [t.w*.42, t.w*.3], t.a, 12, 22)}
      <rect x="18" y="${t.h - 50}" width="${Math.min(110, t.w*.5)}" height="32" rx="16" fill="${t.a}"/></g>`).join('')}`,
};
document.querySelectorAll('[data-mock]').forEach(el => {
  const m = mocks[el.dataset.mock];
  if (m) el.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 800 550" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${m()}</svg>`);
});
/* a real screenshot covers the mock once its file exists; a missing file simply leaves the mock */
document.querySelectorAll('img[data-optional]').forEach(img => {
  const drop = () => img.remove();
  if (img.complete && !img.naturalWidth) drop(); else img.addEventListener('error', drop);
});

/* ---------- reveal on scroll ---------- */
const rvObserver = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rvObserver.unobserve(e.target); }
}), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 90}ms`; rvObserver.observe(el); });

/* ---------- nav border ---------- */
const nav = document.querySelector('.nav');
addEventListener('scroll', () => nav && nav.classList.toggle('scrolled', scrollY > 10), {passive:true});

/* ---------- About popup ---------- */
const dlg = document.getElementById('about');
if (dlg) {
  const open = e => { e && e.preventDefault(); if (!dlg.open) dlg.showModal(); };
  document.querySelectorAll('[data-about]').forEach(b => b.addEventListener('click', open));
  dlg.querySelector('.close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (location.hash === '#about') history.replaceState(null, '', location.pathname); });
  if (location.hash === '#about') open();
}

/* ---------- copy email ---------- */
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const label = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied ✓'; }
  catch { b.textContent = b.dataset.copy; }
  setTimeout(() => b.textContent = label, 1800);
}));

document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
}

// Busca textos montados unos sobre otros, textos tapados por cajas y desbordes, bajando por la página
const pw = require('playwright'); const { devices } = pw; const chromium = pw[process.env.ENGINE || 'chromium'];
const fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8765/deonissafaris-web';
const pages = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n');
const VPS = {
  'pc-1920': { viewport: { width: 1920, height: 1080 } },
  'pc-1440': { viewport: { width: 1440, height: 900 } },
  'portatil-1366': { viewport: { width: 1366, height: 768 } },
  'portatil-1280x720': { viewport: { width: 1280, height: 720 } },
  'ipad-v': devices['iPad (gen 7)'],
  'ipad-h': devices['iPad (gen 7) landscape'],
  'iphone15': devices['iPhone 15'],
  'iphone-se': devices['iPhone SE'],
  'android': devices['Pixel 7'],
  'android-peq': devices['Galaxy S8'],
};
const only = process.env.VP ? process.env.VP.split(',') : Object.keys(VPS);
function probe() {
  const out = [];
  const W = innerWidth, H = innerHeight;
  if (document.documentElement.scrollWidth > W + 1) out.push({ k: 'ancho', d: document.documentElement.scrollWidth + '>' + W });
  const fixedCache = new Map();
  const isFixed = (el) => { const path = []; let e = el, r = false; while (e && e !== document.body) { if (fixedCache.has(e)) { r = fixedCache.get(e); break; } path.push(e); const p = getComputedStyle(e).position; if (p === 'fixed') { r = true; break; } e = e.parentElement; } path.forEach(x => fixedCache.set(x, r)); return r; };
  const vis = (el) => { let e = el; while (e) { const s = getComputedStyle(e); if (s.visibility === 'hidden' || +s.opacity < 0.05 || s.display === 'none') return false; e = e.parentElement; } return true; };
  const sel = (e) => { const c = (e.className && typeof e.className === 'string') ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''; const p = e.parentElement; const pc = p && p.className && typeof p.className === 'string' ? p.className.trim().split(/\s+/)[0] : ''; return (pc ? pc + '>' : '') + e.tagName.toLowerCase() + c; };
  const items = [];
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim().length > 1 ? 1 : 2 });
  let n; while ((n = tw.nextNode())) {
    const el = n.parentElement; if (!el || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'OPTION', 'TITLE'].includes(el.tagName)) continue;
    const cd = el.closest('details:not([open])'); if (cd && !el.closest('summary')) continue;
    const clips = []; for (let e = el; e && e !== document.body; e = e.parentElement) { const st = getComputedStyle(e); if ((st.overflowX !== 'visible' || st.overflowY !== 'visible') && st.display !== 'contents') clips.push(e.getBoundingClientRect()); }
    const r = document.createRange(); r.selectNodeContents(n);
    for (const b of r.getClientRects()) {
      if (clips.some(c => b.top + b.height / 2 > c.bottom || b.top + b.height / 2 < c.top || b.left + b.width / 2 > c.right + 1 || b.right - b.width / 2 < c.left - 1)) continue;
      if (b.width < 3 || b.height < 6) continue;
      if (b.bottom < 0 || b.top > H || b.right < 0 || b.left > W) continue;
      items.push({ el, b, t: n.nodeValue.trim().slice(0, 40) });
    }
  }
  const good = items.filter(i => !isFixed(i.el) && vis(i.el));
  // 1) textos encima de textos
  for (let i = 0; i < good.length; i++) for (let j = i + 1; j < good.length; j++) {
    const a = good[i], c = good[j]; if (a.el === c.el || a.el.contains(c.el) || c.el.contains(a.el)) continue;
    const x = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left), y = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top);
    if (x <= 2 || y <= 3) continue;
    const ar = Math.min(a.b.width * a.b.height, c.b.width * c.b.height);
    if (x * y > 0.25 * ar) out.push({ k: 'texto-sobre-texto', d: sel(a.el) + ' «' + a.t + '» / ' + sel(c.el) + ' «' + c.t + '»' });
  }
  // 2) texto tapado por otra cosa (no fija)
  for (const it of good) {
    const cx = Math.min(W - 1, Math.max(0, it.b.left + it.b.width / 2)), cy = Math.min(H - 1, Math.max(0, it.b.top + it.b.height / 2));
    const top = document.elementFromPoint(cx, cy); if (!top) continue;
    if (top === it.el || it.el.contains(top) || top.contains(it.el)) continue;
    if (isFixed(top)) continue;
    const s = getComputedStyle(top);
    // un enlace transparente que cubre una tarjeta no tapa nada
    const opaque = (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || top.tagName === 'IMG' || top.tagName === 'VIDEO' || s.backgroundImage !== 'none';
    if (!opaque) continue;
    out.push({ k: 'texto-tapado', d: sel(it.el) + ' «' + it.t + '» bajo ' + sel(top) });
  }
  // 3) texto cortado dentro de cajas con overflow hidden
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el); if (s.overflowX !== 'hidden' && s.overflowY !== 'hidden' && s.overflow !== 'hidden') continue;
    if (s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none' && s.webkitLineClamp) continue;
    if (!el.innerText || el.innerText.trim().length < 2 || el.children.length > 3) continue;
    const b = el.getBoundingClientRect(); if (b.bottom < 0 || b.top > H || b.width < 5) continue;
    if (isFixed(el) || !vis(el)) continue;
    if (el.scrollWidth > el.clientWidth + 3 || el.scrollHeight > el.clientHeight + 4) out.push({ k: 'texto-cortado', d: sel(el) + ' «' + el.innerText.trim().slice(0, 40) + '» ' + el.scrollWidth + 'x' + el.scrollHeight + ' en ' + el.clientWidth + 'x' + el.clientHeight });
  }
  // 4) cosas fijas que se pisan entre sí (cabecera, WhatsApp, avisos)
  const fx = [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'fixed' && vis(e)).map(e => ({ e, b: e.getBoundingClientRect() })).filter(o => o.b.width > 5 && o.b.height > 5 && o.b.bottom > 0 && o.b.top < H);
  for (let i = 0; i < fx.length; i++) for (let j = i + 1; j < fx.length; j++) {
    const a = fx[i], c = fx[j]; if (a.e.contains(c.e) || c.e.contains(a.e)) continue;
    if (a.b.width >= W - 2 && a.b.height >= H - 2 || c.b.width >= W - 2 && c.b.height >= H - 2) continue;
    const x = Math.min(a.b.right, c.b.right) - Math.max(a.b.left, c.b.left), y = Math.min(a.b.bottom, c.b.bottom) - Math.max(a.b.top, c.b.top);
    if (x > 4 && y > 4) out.push({ k: 'fijos-se-pisan', d: sel(a.e) + ' / ' + sel(c.e) });
  }
  return out;
}
(async () => {
  const b = await chromium.launch();
  const res = {};
  for (const vp of only) {
    const ctx = await b.newContext({ ...VPS[vp], locale: 'es-ES' });
    const queue = [...pages];
    await Promise.all([0, 1, 2, 3].map(async () => {
      const p = await ctx.newPage();
      while (queue.length) {
        const path = queue.shift();
        try {
          await p.goto(BASE + path, { waitUntil: 'load', timeout: 60000 });
          await p.waitForTimeout(600); if (process.env.CSS) await p.addStyleTag({ content: process.env.CSS });
          const H = await p.evaluate(() => document.documentElement.scrollHeight);
          const vh = await p.evaluate(() => innerHeight);
          const steps = Math.min(120, Math.ceil(H / Math.min(vh * 0.3, 250)));
          for (let s = 0; s <= steps; s++) {
            const y = Math.round((H - vh) * s / Math.max(1, steps));
            await p.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(150);
            const o = await p.evaluate(probe);
            for (const f of o) { const key = f.k + ' | ' + f.d; (res[key] ||= new Set()).add(vp + ' ' + path + ' @' + y); }
          }
        } catch (e) { (res['ERROR ' + e.message.slice(0, 80)] ||= new Set()).add(vp + ' ' + path); }
      }
      await p.close();
    }));
    await ctx.close();
    console.error('hecho', vp);
  }
  await b.close();
  const arr = Object.entries(res).map(([k, v]) => [k, [...v]]).sort((a, b) => b[1].length - a[1].length);
  fs.writeFileSync(process.env.OUT || '/tmp/aud/res.json', JSON.stringify(arr, null, 1));
  for (const [k, v] of arr) console.log(v.length, k, '\n    ', v.slice(0, 3).join(' ; '));
})();

// Revisión visual: node audit.mjs <baseURL> <outDir> <engine:chromium|webkit> [devices,comma]
import { createRequire } from 'node:module'; const { chromium, webkit, devices: D } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
const [,, BASE, OUT, ENGINE = 'chromium', DEVS] = process.argv;
fs.mkdirSync(OUT, { recursive: true });
const PROFILES = {
  iphone: D['iPhone 15'], android: D['Pixel 7'],
  'ipad-v': D['iPad (gen 7)'], 'ipad-h': D['iPad (gen 7) landscape'],
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
};
const want = (DEVS || Object.keys(PROFILES).join(',')).split(',');
const PAGES = JSON.parse(fs.readFileSync(new URL('./pages.json', import.meta.url)));
const engine = ENGINE === 'webkit' ? webkit : chromium;
const browser = await engine.launch();
const report = [];
for (const dev of want) {
  let prof = { ...PROFILES[dev] };
  if (ENGINE === 'webkit') delete prof.defaultBrowserType; else if (prof.isMobile !== undefined && ENGINE === 'chromium') {} 
  const ctx = await browser.newContext({ ...prof, deviceScaleFactor: 1, locale: 'es-ES' });
  await ctx.route(/googletagmanager|google-analytics|youtube\.com|fonts\.g/, (r) => r.abort());
  for (const [name, path] of PAGES) {
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', (e) => errs.push('JS: ' + e.message));
    page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) errs.push(r.status() + ' ' + r.url().replace(BASE, '/')); });
    try { await page.goto(BASE + path, { waitUntil: 'load', timeout: 45000 }); } catch (e) { errs.push('goto ' + e.message.split('\n')[0]); }
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(500);
    const info = await page.evaluate(() => {
      const W = document.documentElement.clientWidth, out = { W, scrollW: document.documentElement.scrollWidth, wide: [], edge: [], broken: [], wrapped: [], hiddenIcons: [] };
      const vis = (el) => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length && !el.closest('[hidden],.mnav,.dropdown-menu,dialog:not([open])'); };
      const desc = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' «' + (el.innerText || el.alt || '').trim().slice(0, 40).replace(/\s+/g, ' ') + '»';
      for (const el of document.querySelectorAll('body *')) {
        if (!vis(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0) continue;
        // sale por la derecha sin estar dentro de un carrusel con scroll
        let p = el.parentElement, scroller = false; while (p) { const s = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(s.overflowX)) { scroller = true; break; } p = p.parentElement; }
        if (!scroller && (r.right > W + 1 || r.left < -1)) out.wide.push(desc(el) + ` [${Math.round(r.left)}→${Math.round(r.right)}]`);
        // texto pegado al borde (menos de 8px) en bloques de texto
        if (/^(P|H1|H2|H3|H4|LI|TD|TH|LABEL|BUTTON|A)$/.test(el.tagName) && el.innerText?.trim() && !scroller && r.left >= 0 && (r.left < 8 || W - r.right < 8) && r.width < W - 2) {
          const bg = getComputedStyle(el).backgroundColor; if (bg === 'rgba(0, 0, 0, 0)') out.edge.push(desc(el) + ` [${Math.round(r.left)}, ${Math.round(W - r.right)}]`);
        }
        if (el.tagName === 'IMG' && el.complete && el.naturalWidth === 0 && el.loading !== 'lazy') out.broken.push(el.currentSrc || el.src);
        if (el.tagName === 'svg' && el.classList.contains('spic')) { let bw = 0; try { bw = el.querySelector('use').getBBox().width; } catch (e) {} if (r.width < 4 || bw === 0) out.hiddenIcons.push(desc(el.parentElement)); }
        // etiquetas cortas partidas en dos líneas (cuenta las líneas reales del texto)
        if (el.children.length === 0 && el.firstChild?.nodeType === 3) {
          const t = el.innerText?.trim(); if (t && t.length <= 26) { const rg = document.createRange(); rg.selectNodeContents(el); const tops = new Set([...rg.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top))); if (tops.size > 1) out.wrapped.push(desc(el)); }
        }
      }
      for (const k of ['wide', 'edge', 'broken', 'wrapped', 'hiddenIcons']) out[k] = [...new Set(out[k])].slice(0, 25);
      return out;
    }).catch((e) => ({ err: e.message }));
    const f = `${OUT}/${dev}-${name}.jpg`;
    await page.screenshot({ path: f, type: 'jpeg', quality: 55, fullPage: true }).catch(async () => page.screenshot({ path: f, type: 'jpeg', quality: 55 }));
    await page.screenshot({ path: `${OUT}/${dev}-${name}-arriba.jpg`, type: 'jpeg', quality: 70 });
    report.push({ dev, name, path, errs: [...new Set(errs)].slice(0, 20), ...info });
    await page.close();
  }
  // Cabecera móvil: lupa, idioma y menú
  if (dev !== 'desktop') {
    const page = await ctx.newPage();
    await page.goto(BASE + '/caza-en-africa/', { waitUntil: 'load' });
    const h = {};
    for (const [k, sel] of [['lupa', '.sx-mob'], ['idioma', '.lang-mob'], ['menu', '#menu-open'], ['lupa-desk', '.sx-desk'], ['idioma-desk', '.lang-dd > button']]) {
      h[k] = await page.locator(sel).first().evaluate((el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 10 ? `${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}` : 'oculto'; }).catch(() => 'no existe');
    }
    try { await page.locator(h.lupa !== 'oculto' ? '.sx-mob' : '.sx-desk').first().click({ timeout: 4000 }); await page.waitForTimeout(500); await page.keyboard.type('namibia'); await page.waitForTimeout(1200); await page.screenshot({ path: `${OUT}/${dev}-buscador.jpg`, type: 'jpeg', quality: 70 }); h.buscador = await page.evaluate(() => document.querySelectorAll('.sx-res a, [data-sx-results] a, .sx a').length + ' resultados'); await page.keyboard.press('Escape'); } catch (e) { h.buscador = 'ERROR ' + e.message.split('\n')[0]; }
    try { await page.locator(h.menu !== 'oculto' ? '#menu-open' : '.main-nav').first().click({ timeout: 4000 }); await page.waitForTimeout(700); h.menuAbierto = await page.evaluate(() => !document.getElementById('mnav').hidden); h.pictogramas = await page.evaluate(() => { const a = [...document.querySelectorAll('#mnav svg.spic')]; return a.length + ' pictogramas, vacíos: ' + a.filter((s) => { try { return s.querySelector('use').getBBox().width === 0; } catch (e) { return true; } }).length; }); await page.screenshot({ path: `${OUT}/${dev}-menu.jpg`, type: 'jpeg', quality: 70 }); await page.evaluate(() => (()=>{const m=document.getElementById('mnav');m.scrollTo(0,99999);m.querySelector('.mnav-body')?.scrollTo(0,99999);})()); await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/${dev}-menu-abajo.jpg`, type: 'jpeg', quality: 70 }); } catch (e) { h.menuAbierto = 'ERROR ' + e.message.split('\n')[0]; }
    report.push({ dev, name: 'cabecera', header: h });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${OUT}/informe.json`, JSON.stringify(report, null, 1));
console.log('ok', report.length);

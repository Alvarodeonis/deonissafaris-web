import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium, webkit, devices: D } = createRequire(import.meta.url)('playwright');
const [,, BASE, OUT, ENGINE='chromium'] = process.argv;
const paths = fs.readFileSync(new URL('./sims.txt', import.meta.url), 'utf8').trim().split('\n');
const b = await (ENGINE==='webkit'?webkit:chromium).launch();
const ctx = await b.newContext({ ...(ENGINE==='webkit'?D['iPhone 15']:D['Pixel 7']), deviceScaleFactor: 1 });
await ctx.route(/googletagmanager|youtube|ytimg|fonts\.g/, (r) => r.abort());
const res = [];
const langs = ['', '/en', '/de', '/sw'];
const full = new Set(['/caza-en-africa/namibia/namibia-paquete-windhoek/', '/caza-en-asia/turquia/turquia-jabali-vip-caza-nocturna/']);
for (const p0 of paths) for (const L of (full.has(p0) ? langs : [''])) {
  const p = L + p0, page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(BASE + p, { waitUntil: 'load' }).catch((e) => errs.push(e.message));
  const read = () => page.evaluate(() => { const r = document.querySelector('[data-sim]'); const t = r.querySelector('#total').textContent; const lines = [...r.querySelectorAll('#lines li')].map((li) => [li.children[0].textContent, li.children[1].textContent]); const wa = r.querySelector('#send-wa').href; return { total: t, lines, wa: decodeURIComponent(wa.replace(/^.*?text=/, '')), num: wa.match(/wa\.me\/(\d+)/)?.[1], cur: JSON.parse(r.dataset.sim).currency }; });
  let a; try { a = await read(); } catch (e) { errs.push('read ' + e.message); }
  // 2 cazadores + 1 trofeo extra si hay
  let bb;
  try {
    await page.locator('[data-step="hunters"] [data-d="1"]').click({ timeout: 2000 }).catch(() => {});
    await page.locator('[data-trophy] [data-d="1"]').first().click({ timeout: 2000 }).catch(() => {});
    await page.waitForTimeout(100); bb = await read();
  } catch (e) { errs.push('click ' + e.message); }
  const num = (s) => +String(s).replace(/[^\d]/g, '');
  const chk = (r) => r && { sumOK: r.lines.reduce((x, l) => x + num(l[1]), 0) === num(r.total), badFmt: /NaN|undefined|\{|\}/.test(r.total + r.wa) };
  if (full.has(p0)) await page.locator('#simulador').screenshot({ path: `${OUT}/sim${L.replace('/', '-')}-${p0.split('/').at(-2).slice(0,30)}.jpg`, type: 'jpeg', quality: 60 }).catch(() => {});
  res.push({ p, errs, a, b: bb, ca: chk(a), cb: chk(bb) });
  await page.close();
}
await b.close(); fs.writeFileSync(`${OUT}/sim.json`, JSON.stringify(res, null, 1));
const bad = res.filter((r) => r.errs.length || !r.a || r.ca?.badFmt || r.cb?.badFmt || r.ca?.sumOK === false || r.cb?.sumOK === false || !r.a?.total || num0(r.a.total) === 0);
function num0(s){return +String(s).replace(/[^\d]/g,'')}
console.log(res.length, 'simuladores;', bad.length, 'con avisos');
for (const r of bad) console.log(r.p, JSON.stringify({ e: r.errs, ca: r.ca, cb: r.cb, t: r.a?.total, tb: r.b?.total }));

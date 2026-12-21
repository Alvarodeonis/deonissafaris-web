// Auditoría de la web publicada (www.deonissafaris.com): recorre todas las páginas del sitemap
// y comprueba fotos, vídeos, PDF, enlaces internos y externos, vídeos de YouTube,
// direcciones de la web antigua, 404, robots y sitemap. Escribe el informe en revision/auditoria/.
// Uso: node scripts/revision/auditoria-web.mjs [https://www.deonissafaris.com]
import fs from 'node:fs';
import path from 'node:path';

const SITE = (process.argv[2] || 'https://www.deonissafaris.com').replace(/\/$/, '');
const HOST = new URL(SITE).host;
const OUT = 'revision/auditoria';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// GitHub Pages corta con 429 si se piden muchas cosas seguidas: al primer 429 todo el script espera.
let pauseUntil = 0, n429 = 0;
async function req(url, opt = {}, tries = 3) {
  for (let i = 0; i < tries + 6; i++) {
    while (Date.now() < pauseUntil) await sleep(1000);
    await sleep(120);
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), opt.timeout || 30000);
      const r = await fetch(url, { redirect: opt.redirect || 'follow', method: opt.method || 'GET', headers: { 'user-agent': UA, ...(opt.headers || {}) }, signal: ctl.signal });
      const body = opt.body ? await r.text() : (r.body?.cancel().catch(() => {}), '');
      clearTimeout(t);
      if (r.status === 429 && /deonissafaris|github\.io/.test(url) && i < tries + 5) { n429++; pauseUntil = Math.max(pauseUntil, Date.now() + 45000 * (i + 1)); continue; }
      if (r.status >= 500 && i < tries - 1) { await sleep(1500 * (i + 1)); continue; }
      return { status: r.status, url: r.url, type: r.headers.get('content-type') || '', len: +(r.headers.get('content-length') || 0), headers: r.headers, body };
    } catch (e) {
      if (i === tries - 1) return { status: 0, url, type: '', len: 0, error: String(e.message || e), body: '' };
      await sleep(1500 * (i + 1));
    }
  }
}
async function pool(items, n, fn) {
  let i = 0; const res = new Array(items.length);
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; res[k] = await fn(items[k], k); } }));
  return res;
}
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x2F;/gi, '/');

// 1. Páginas del sitemap
const sm = await req(SITE + '/sitemap.xml', { body: true });
let locs = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
const sub = locs.filter((l) => /\.xml$/.test(l));
for (const s of sub) { const r = await req(s, { body: true }); locs.push(...[...r.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]))); }
const allPages = [...new Set(locs.filter((l) => !/\.xml$/.test(l)))];
// Muestra: todas las páginas en español y 25 al azar de cada otro idioma (el resto se revisa con la copia compilada).
const LANG_RE = /^\/(en|de|fr|it|pl|ro|pt|cs|hu|ru|zh|sw)(\/|$)/;
const byLang = {};
for (const p of allPages) { const l = new URL(p).pathname.match(LANG_RE)?.[1] || 'es'; (byLang[l] ||= []).push(p); }
const pick = (a, n) => a.map((x) => [Math.sin(x.length * 9301 + x.charCodeAt(x.length - 2)) , x]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
const pages = Object.entries(byLang).flatMap(([l, a]) => (l === 'es' ? a : [a[0], ...pick(a, 25)]));
console.log('Páginas en el sitemap:', allPages.length, 'revisadas:', pages.length);

// 2. Descarga cada página y saca todas las referencias
const refs = new Map(); // url -> {kind, from:Set}
const pageStatus = [];
const ytIds = new Map();
const addRef = (u, kind, from) => {
  if (!u) return;
  u = decode(u.trim());
  if (/^(mailto:|tel:|javascript:|data:|#|sms:)/i.test(u) || u.includes('${')) return;
  let abs; try { abs = new URL(u, from).href; } catch { return; }
  abs = abs.replace(/#.*$/, '');
  if (!/^https?:/.test(abs)) return;
  const e = refs.get(abs) || { kind, from: new Set() };
  e.from.add(from); if (kind !== 'a') e.kind = kind; refs.set(abs, e);
};
const htmlIssues = [];
await pool(pages, 4, async (p) => {
  const r = await req(p, { body: true });
  pageStatus.push({ url: p, status: r.status, final: r.url });
  if (r.status !== 200) return;
  const h = r.body;
  for (const m of h.matchAll(/<(img|source|video|audio|iframe|script|track|embed)\b[^>]*>/gi)) {
    const tag = m[0]; const kind = m[1].toLowerCase();
    for (const a of tag.matchAll(/\s(src|poster|data-src|data-poster)=["']([^"']+)["']/gi)) addRef(a[2], kind === 'img' || a[1].includes('poster') ? 'img' : kind, p);
    for (const a of tag.matchAll(/\s(srcset|data-srcset)=["']([^"']+)["']/gi)) for (const part of a[2].split(',')) addRef(part.trim().split(/\s+/)[0], kind === 'video' || /\.mp4/.test(part) ? 'video' : 'img', p);
  }
  for (const m of h.matchAll(/<link\b[^>]*>/gi)) {
    const href = m[0].match(/\shref=["']([^"']+)["']/i)?.[1]; const rel = m[0].match(/\srel=["']([^"']+)["']/i)?.[1] || '';
    if (/preconnect|dns-prefetch/.test(rel)) continue;
    addRef(href, /alternate/.test(rel) ? 'a' : 'link', p);
  }
  for (const m of h.matchAll(/<a\b[^>]*\shref=["']([^"']+)["']/gi)) addRef(m[1], 'a', p);
  for (const m of h.matchAll(/<meta\b[^>]*(?:og:image|twitter:image)["'][^>]*>/gi)) addRef(m[0].match(/content=["']([^"']+)["']/i)?.[1], 'img', p);
  // Fotos y vídeos dentro de atributos data-*, estilos y JSON (galerías, carruseles, vídeos de fondo)
  for (const m of h.matchAll(/["'(\s,](\/[^"'()\s,<>]+\.(?:jpe?g|png|webp|avif|gif|svg|mp4|webm|pdf))(?=["')\s,?#])/gi)) addRef(m[1], /\.mp4|\.webm/i.test(m[1]) ? 'video' : /\.pdf/i.test(m[1]) ? 'pdf' : 'img', p);
  for (const m of h.matchAll(/https:\\?\/\\?\/www\.deonissafaris\.com(\\?\/[^"'\s<>\\]+\.(?:jpe?g|png|webp|avif|mp4|pdf))/gi)) addRef(m[1].replace(/\\\//g, '/'), /\.mp4/i.test(m[1]) ? 'video' : /\.pdf/i.test(m[1]) ? 'pdf' : 'img', p);
  for (const m of h.matchAll(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|youtu\.be\/|i\.ytimg\.com\/vi(?:_webp)?\/|data-(?:yt|youtube|video|id)=["'])([A-Za-z0-9_-]{11})/g)) {
    const s = ytIds.get(m[1]) || new Set(); s.add(p); ytIds.set(m[1], s);
  }
  // HTML: imágenes sin alt, enlaces vacíos, textos "undefined"/"NaN"
  for (const m of h.matchAll(/<img\b(?![^>]*\salt=)[^>]*>/gi)) htmlIssues.push({ page: p, issue: 'Foto sin texto alternativo', detail: m[0].slice(0, 160) });
  const txt = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ');
  for (const w of ['undefined', 'NaN', '[object Object]', '{0}', '⟨desc⟩', '⟨title⟩', '[[', ']]']) if (txt.includes(w)) htmlIssues.push({ page: p, issue: `Texto raro en la página: «${w}»`, detail: txt.slice(Math.max(0, txt.indexOf(w) - 60), txt.indexOf(w) + 60).replace(/\s+/g, ' ') });
  if (!/<title>[^<]{3,}<\/title>/.test(h)) htmlIssues.push({ page: p, issue: 'Sin título', detail: '' });
});
console.log('Referencias únicas:', refs.size, 'Vídeos de YouTube:', ytIds.size);

// 3. Comprueba cada referencia
const SKIP_EXT = /(^|\.)(wa\.me|whatsapp\.com|instagram\.com|facebook\.com|fb\.com|tiktok\.com|linkedin\.com|x\.com|twitter\.com|google\.[a-z.]+|goo\.gl|maps\.app\.goo\.gl)$/i;
const pageSet = new Set(allPages.map((x) => x.replace(/\/$/, '')));
const list = [...refs.entries()].filter(([u, e]) => !(e.kind === 'a' && pageSet.has(u.replace(/\/$/, ''))));
const checked = await pool(list, 4, async ([u, e]) => {
  const host = new URL(u).host;
  const internal = host === HOST || host === HOST.replace(/^www\./, '');
  if (!internal && SKIP_EXT.test(host)) return { u, e, internal, skipped: true };
  if (!internal && e.kind === 'a' && /youtube\.com|youtu\.be/.test(host)) return { u, e, internal, skipped: true };
  let r;
  if (e.kind === 'video') {
    r = await req(u, { headers: { range: 'bytes=0-1023' } });
    r.range = r.status === 206;
  } else {
    r = await req(u, { method: internal ? 'HEAD' : 'GET' });
    if (!internal && (r.status === 403 || r.status === 405 || r.status === 429)) r = { ...r, soft: true };
  }
  return { u, e, internal, r };
});

// 4. YouTube: ¿existe y se puede insertar?
const yt = await pool([...ytIds.keys()], 8, async (id) => {
  const r = await req(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`, { body: true });
  const th = await req(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, { method: 'HEAD' });
  return { id, status: r.status, title: r.status === 200 ? JSON.parse(r.body).title : '', thumb: th.status, pages: [...ytIds.get(id)] };
});

// 5. Direcciones de la web antigua (páginas que redirigen, fotos y PDF)
const redirects = JSON.parse(fs.readFileSync('src/data/redirects.json', 'utf8'));
const oldMedia = JSON.parse(fs.readFileSync('src/data/old-media.json', 'utf8'));
const oldUrls = [...Object.keys(redirects).map((k) => ({ path: k, kind: 'página' })), ...oldMedia.map((m) => ({ path: '/' + encodeURI(m), kind: /\.pdf$/i.test(m) ? 'PDF' : 'foto' }))];
for (const f of fs.readdirSync('src/data/catalog')) {
  const p = JSON.parse(fs.readFileSync('src/data/catalog/' + f, 'utf8'));
  const x = (p.pdf || '').match(/^https:\/\/www\.deonissafaris\.com(\/media\/files\/.+\.pdf)$/i);
  if (x) oldUrls.push({ path: x[1].replace(/ /g, '%20'), kind: 'PDF' });
}
const tcache = new Map();
const old = await pool(oldUrls, 4, async (o) => {
  const r = await req(SITE + o.path, { body: o.kind === 'página', method: o.kind === 'página' ? 'GET' : 'HEAD' });
  let target = null, tstatus = null;
  if (o.kind === 'página' && r.status === 200) {
    target = r.body.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1];
    if (target) { const tu = new URL(decode(target), r.url).href; if (!tcache.has(tu)) tcache.set(tu, (await req(tu, { method: 'HEAD' })).status); tstatus = tcache.get(tu); }
  }
  return { ...o, status: r.status, type: r.type, target, tstatus };
});

// 6. Pruebas generales
const misc = [];
const t404 = await req(SITE + '/esta-pagina-no-existe-' + Date.now(), { body: true });
misc.push(['Página 404 (dirección inexistente)', t404.status, t404.status === 404 && /deonis/i.test(t404.body) ? 'OK' : 'MAL']);
const t404en = await req(SITE + '/en/no-existe-' + Date.now(), { body: true });
misc.push(['Página 404 en inglés', t404en.status, t404en.status === 404 ? 'OK' : 'MAL']);
for (const u of ['http://www.deonissafaris.com/', 'https://deonissafaris.com/', 'http://deonissafaris.com/', 'https://deonissafaris.com/namibia', 'https://alvarodeonis.github.io/deonissafaris-web/']) {
  const r = await req(u); misc.push([`Redirección ${u}`, r.status, r.url, r.url.startsWith(SITE) ? 'OK' : 'MAL']);
}
for (const u of ['/robots.txt', '/sitemap.xml', '/llms.txt', '/search.json', '/en/search.json', '/favicon.ico', '/iconos-especies.svg', '/CNAME']) {
  const r = await req(SITE + u, { body: true }); misc.push([u, r.status, r.type, r.body.length]);
}
const robots = (await req(SITE + '/robots.txt', { body: true })).body;
misc.push(['robots.txt menciona el sitemap', robots.includes('sitemap') || robots.includes('Sitemap') ? 'OK' : 'MAL', robots.replace(/\n/g, ' | ').slice(0, 300)]);
const home = await req(SITE + '/', {});
misc.push(['Cabeceras portada', home.headers?.get('cache-control'), home.headers?.get('server'), home.headers?.get('strict-transport-security') || 'sin HSTS']);

// 7. Informe
const bad = checked.filter((c) => !c.skipped && c.r && (c.r.status === 0 || c.r.status >= 400) && !c.r.soft);
const soft = checked.filter((c) => !c.skipped && c.r?.soft);
const videos = checked.filter((c) => c.e.kind === 'video' && c.r);
const wrongType = checked.filter((c) => c.internal && c.r?.status === 200 && ((c.e.kind === 'img' && !/image\//.test(c.r.type)) || (c.e.kind === 'video' && !/video\/|octet/.test(c.r.type)) || (c.e.kind === 'pdf' && !/pdf/.test(c.r.type))));
const big = checked.filter((c) => c.internal && c.e.kind === 'img' && c.r?.len > 1_500_000);
const badPages = pageStatus.filter((p) => p.status !== 200);
const oldBad = old.filter((o) => o.status !== 200 || (o.kind === 'página' && (!o.target || o.tstatus !== 200)));
const ytBad = yt.filter((y) => y.status !== 200);
const fmt = (c) => `- ${c.r.status || c.r.error} ${c.u}  (${c.e.kind}; en ${c.e.from.size} pág., p. ej. ${[...c.e.from][0]})`;
let md = `# Auditoría de ${SITE}\n\nFecha: ${new Date().toISOString()}\n\n`;
md += `Avisos 429 (límite de GitHub) durante la prueba: ${n429}\nPáginas del sitemap: ${allPages.length}, revisadas a fondo: ${pages.length} (con error: ${badPages.length})\nReferencias comprobadas: ${checked.length} (internas ${checked.filter((c) => c.internal).length})\nYouTube: ${yt.length} vídeos\nDirecciones antiguas: ${old.length}\n\n`;
md += `## Páginas del sitemap con error (${badPages.length})\n${badPages.map((p) => `- ${p.status} ${p.url}`).join('\n')}\n\n`;
md += `## Recursos internos rotos (${bad.filter((c) => c.internal).length})\n${bad.filter((c) => c.internal).map(fmt).join('\n')}\n\n`;
md += `## Enlaces externos rotos (${bad.filter((c) => !c.internal).length})\n${bad.filter((c) => !c.internal).map(fmt).join('\n')}\n\n`;
md += `## Externos que no dejan comprobar (403/405/429) (${soft.length})\n${soft.map(fmt).join('\n')}\n\n`;
md += `## Vídeos propios (${videos.length})\n${videos.map((c) => `- ${c.r.status} rango:${c.r.range ? 'sí' : 'NO'} ${c.r.type} ${c.u}`).join('\n')}\n\n`;
md += `## Tipo de archivo incorrecto (${wrongType.length})\n${wrongType.map((c) => `- ${c.r.type} ${c.u}`).join('\n')}\n\n`;
md += `## Fotos de más de 1,5 MB (${big.length})\n${big.map((c) => `- ${(c.r.len / 1e6).toFixed(1)} MB ${c.u}`).join('\n')}\n\n`;
md += `## YouTube no disponibles o no insertables (${ytBad.length})\n${ytBad.map((y) => `- ${y.status} ${y.id} miniatura:${y.thumb} en ${y.pages.length} pág., p. ej. ${y.pages[0]}`).join('\n')}\n\n`;
md += `## Direcciones antiguas con fallo (${oldBad.length} de ${old.length})\n${oldBad.map((o) => `- ${o.status} ${o.kind} ${o.path}${o.target ? ` → ${o.target} (${o.tstatus})` : ''}`).join('\n')}\n\n`;
md += `## Pruebas generales\n${misc.map((m) => '- ' + m.join(' · ')).join('\n')}\n\n`;
const hiCount = {}; for (const i of htmlIssues) hiCount[i.issue] = (hiCount[i.issue] || 0) + 1;
md += `## Problemas en el HTML\n${Object.entries(hiCount).map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n\n${htmlIssues.slice(0, 300).map((i) => `- ${i.issue} · ${i.page} · ${i.detail}`).join('\n')}\n`;
fs.writeFileSync(path.join(OUT, 'informe.md'), md);
fs.writeFileSync(path.join(OUT, 'datos.json'), JSON.stringify({ pages: pageStatus, refs: checked.map((c) => ({ u: c.u, kind: c.e.kind, internal: c.internal, skipped: !!c.skipped, status: c.r?.status, type: c.r?.type, len: c.r?.len, range: c.r?.range, from: [...c.e.from].slice(0, 5), n: c.e.from.size })), yt, old, misc, htmlIssues }, null, 1));
console.log(md.slice(0, 6000));

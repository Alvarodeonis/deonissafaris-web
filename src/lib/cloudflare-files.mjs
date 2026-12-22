// Ficheros de configuración para Cloudflare Pages (GitHub Pages los ignora):
// - _redirects: redirecciones 301 de las URLs de la web antigua (src/data/redirects.json).
// - _headers: la dirección de prueba *.pages.dev no se indexa en Google (duplicaría la web real).
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';

export function cloudflareFiles(out, base, cwd) {
  const redirects = JSON.parse(readFileSync(join(cwd, 'src/data/redirects.json'), 'utf8'));
  const b = base.replace(/\/$/, '');
  const lines = ['# Redirecciones 301 de la web antigua. Generado al compilar desde src/data/redirects.json.'];
  for (const [from, to] of Object.entries(redirects)) {
    const target = `${b}/${to.replace(/^\/|\/$/g, '')}/`.replace(/\/+$/, '/');
    const src = `${b}/${from.replace(/^\/|\/$/g, '')}`;
    lines.push(`${src} ${target} 301`, `${src}/ ${target} 301`);
  }
  // PDF de la web antigua que no se copiaron (ya daban error allí): llevan a la página del programa.
  const cat = join(cwd, 'src/data/catalog');
  for (const f of readdirSync(cat).filter((x) => x.endsWith('.json'))) {
    const p = JSON.parse(readFileSync(join(cat, f), 'utf8'));
    const m = (p.pdf || '').match(/^https:\/\/www\.deonissafaris\.com(\/media\/files\/.+\.pdf)$/i);
    if (!m || !p.category || !p.country || !p.slug) continue;
    let file; try { file = decodeURIComponent(m[1]); } catch { continue; }
    if (existsSync(join(out, file))) continue;
    const page = `${b}/${p.category}/${p.country}/${p.slug}/`;
    if (!existsSync(join(out, page.slice(b.length), 'index.html'))) continue;
    const src = `${b}${m[1].replace(/ /g, '%20')}`;
    if (!lines.some((l) => l.startsWith(`${src} `))) lines.push(`${src} ${page} 301`);
  }
  // PDF antiguos de programas hechos a mano (src/data/programs.js), que no tienen ficha en catalog/.
  const handPdfs = {
    '/media/files/proyectos_121_groenlandia%20caribous%20%202026.pdf': '/caza-en-europa/groenlandia/groenlandia-caribous/',
  };
  for (const [from, to] of Object.entries(handPdfs)) {
    if (existsSync(join(out, decodeURIComponent(from)))) continue;
    if (!lines.some((l) => l.startsWith(`${b}${from} `))) lines.push(`${b}${from} ${b}${to} 301`);
  }
  writeFileSync(join(out, '_redirects'), lines.join('\n') + '\n');
  staticRedirects(out, b, lines.slice(1));
  writeFileSync(join(out, '_headers'), [
    '# La dirección de prueba de Cloudflare (*.pages.dev) no debe salir en Google.',
    'https://:project.pages.dev/*',
    '  X-Robots-Tag: noindex',
    'https://:version.:project.pages.dev/*',
    '  X-Robots-Tag: noindex',
    '',
    '# Ficheros con nombre único (cambian de nombre en cada versión): caché larga.',
    `${b}/_astro/*`,
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n'));
  console.log(`[cloudflare] _redirects con ${lines.length - 1} reglas y _headers creados`);
}

// GitHub Pages no lee _redirects: para cada regla se deja también un fichero en la dirección antigua.
// - Páginas: un index.html que lleva al momento a la nueva (Google lo trata como redirección permanente).
// - PDF antiguos que no existen: una copia del PDF propio del programa.
// En Cloudflare manda _redirects (se aplica antes que los ficheros), así que allí no cambia nada.
function staticRedirects(out, b, rules) {
  const site = (process.env.SITE_URL || 'https://www.deonissafaris.com').replace(/\/$/, '');
  let pages = 0, pdfs = 0;
  for (const rule of rules) {
    const [src, to] = rule.split(' ');
    if (src.endsWith('/')) continue;
    let rel; try { rel = decodeURIComponent(src.slice(b.length)); } catch { continue; }
    if (rel.toLowerCase().endsWith('.pdf')) {
      const page = to.slice(b.length).replace(/\/$/, '');
      const own = join(out, page, `${basename(page)}.pdf`);
      const dest = join(out, rel);
      if (existsSync(own) && !existsSync(dest)) { mkdirSync(dirname(dest), { recursive: true }); copyFileSync(own, dest); pdfs++; }
      continue;
    }
    const dest = join(out, rel, 'index.html');
    if (existsSync(dest) || existsSync(join(out, rel + '.html'))) continue;
    const url = `${site}${to}`;
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>de Onís Safaris</title>` +
      `<link rel="canonical" href="${url}"><meta name="robots" content="noindex">` +
      `<meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)}+location.hash)</script>` +
      `</head><body><a href="${to}">${url}</a></body></html>\n`);
    pages++;
  }
  console.log(`[redirecciones] ${pages} páginas y ${pdfs} PDF para las direcciones antiguas (GitHub Pages)`);
}

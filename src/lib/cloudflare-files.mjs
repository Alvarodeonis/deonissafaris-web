// Ficheros de configuración para Cloudflare Pages (GitHub Pages los ignora):
// - _redirects: redirecciones 301 de las URLs de la web antigua (src/data/redirects.json).
// - _headers: la dirección de prueba *.pages.dev no se indexa en Google (duplicaría la web real).
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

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
  writeFileSync(join(out, '_redirects'), lines.join('\n') + '\n');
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

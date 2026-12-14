// Descarga la foto de portada de cada publicación de src/data/instagram.json
// desde la página pública de "insertar" de Instagram (/p/<código>/embed/).
// Se ejecuta en GitHub Actions antes de compilar. Si una foto no se puede bajar,
// esa publicación simplemente no sale en la web (nunca rompe la compilación).
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const data = JSON.parse(readFileSync('src/data/instagram.json', 'utf8'));
const dir = 'public/img/instagram';
mkdirSync(dir, { recursive: true });
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const unescape = (s) => s.replace(/&amp;/g, '&').replace(/\\u0026/g, '&').replace(/\\\//g, '/');

for (const p of data.posts || []) {
  const file = `${dir}/${p.code}.jpg`;
  if (existsSync(file)) continue;
  try {
    const html = await (await fetch(`https://www.instagram.com/p/${p.code}/embed/`, { headers: { 'user-agent': UA } })).text();
    const tag = html.match(/<img[^>]+class="EmbeddedMediaImage"[^>]*>/)?.[0];
    let src = tag?.match(/srcset="([^"]+)"/)?.[1]?.split(',').map((x) => x.trim().split(' ')).find(([, w]) => parseInt(w) >= 640)?.[0];
    src ||= tag?.match(/src="([^"]+)"/)?.[1] || html.match(/"display_url":"([^"]+)"/)?.[1];
    if (!src) { console.log(`Instagram ${p.code}: no se encontró la foto`); continue; }
    const res = await fetch(unescape(src), { headers: { 'user-agent': UA } });
    if (!res.ok) { console.log(`Instagram ${p.code}: error ${res.status}`); continue; }
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log(`Instagram ${p.code}: foto guardada`);
  } catch (e) {
    console.log(`Instagram ${p.code}: ${e.message}`);
  }
}

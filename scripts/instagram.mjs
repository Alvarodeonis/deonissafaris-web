// Descarga las últimas publicaciones de Instagram (@deonissafaris) y las guarda en la web:
//   fotos en public/img/instagram/<id>.jpg y la lista en src/data/instagram.json.
// Lo ejecuta cada día el flujo .github/workflows/instagram.yml.
// Variables: IG_TOKENS = claves de acceso posibles, una por línea (se prueba cada una por orden).
// Si se pudo renovar la clave, la nueva se escribe en el fichero indicado en IG_NEW_TOKEN_FILE.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';

const COUNT = 4;
const API = 'https://graph.instagram.com';
const DIR = 'public/img/instagram';
const tokens = (process.env.IG_TOKENS || '').split('\n').map((t) => t.trim()).filter(Boolean);
if (!tokens.length) { console.log('No hay clave de Instagram: no se actualiza nada.'); process.exit(0); }

const getJson = async (url) => {
  const r = await fetch(url);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error(j.error?.message || `HTTP ${r.status}`);
  return j;
};

let token, media;
for (const t of tokens) {
  try {
    const f = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
    media = (await getJson(`${API}/me/media?fields=${f}&limit=12&access_token=${encodeURIComponent(t)}`)).data;
    token = t;
    break;
  } catch (e) { console.log('Clave no válida:', e.message); }
}
if (!token) { console.error('Ninguna clave de Instagram funciona. Hay que generar una nueva.'); process.exit(1); }

const posts = [];
await mkdir(DIR, { recursive: true });
for (const m of media) {
  if (posts.length >= COUNT) break;
  const src = m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url;
  if (!src) continue;
  const r = await fetch(src);
  if (!r.ok) continue;
  await writeFile(`${DIR}/${m.id}.jpg`, Buffer.from(await r.arrayBuffer()));
  posts.push({
    id: m.id,
    url: m.permalink,
    img: `img/instagram/${m.id}.jpg`,
    video: m.media_type === 'VIDEO',
    album: m.media_type === 'CAROUSEL_ALBUM',
    date: m.timestamp,
    caption: (m.caption || '').replace(/\s+/g, ' ').trim().slice(0, 300),
  });
}
for (const f of await readdir(DIR)) if (f !== ".gitkeep" && !posts.some((p) => `${p.id}.jpg` === f)) await rm(`${DIR}/${f}`);
await writeFile('src/data/instagram.json', JSON.stringify({ posts }, null, 2) + '\n');
console.log(`Instagram: ${posts.length} publicaciones guardadas.`);

// Las claves duran 60 días: se renuevan en cada ejecución para que no caduquen nunca.
try {
  const j = await getJson(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`);
  if (j.access_token && process.env.IG_NEW_TOKEN_FILE) await writeFile(process.env.IG_NEW_TOKEN_FILE, j.access_token);
  console.log(`Clave renovada (válida ${Math.round(j.expires_in / 86400)} días).`);
} catch (e) { console.log('No se pudo renovar la clave:', e.message); }

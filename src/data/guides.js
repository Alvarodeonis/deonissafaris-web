// Guías de caza (/guias/): calibres, marcas de rifles y modalidades de caza. Cada guía vive en
// src/data/guides/<slug>.js. Se escriben en español y se traducen al compilar con los diccionarios
// src/i18n/text/<idioma>/9x-guia-*.json (párrafos con enlaces o negritas: clave «¶texto completo»).
// En los textos, href="@ruta" es un enlace interno (se le añade el idioma) y href="@p:slug", la ficha de un programa.
import calibres from './guides/calibres.js';
import marcas from './guides/marcas-rifles.js';
import rececho from './guides/rececho.js';
import batida from './guides/batida-monteria.js';
import espera from './guides/espera.js';
import consejos from './guides/consejos.js';
import { programs, programUrl } from './programs.js';
import { u } from '../lib/url.js';

// GUIDES_DRAFT = true: noindex, solo en español y fuera del menú y del mapa del sitio (borrador para revisar).
export const GUIDES_DRAFT = !process.env.GUIDES_PUBLIC; // GUIDES_PUBLIC=1 al compilar: prueba local de la versión publicada
export const guides = [calibres, marcas, rececho, batida, espera, consejos];
export const guideUrl = (g) => `guias/${g.slug}`;
export const guideLangs = () => (GUIDES_DRAFT ? ['es'] : undefined);

// Ancla de un título: «## Lo que dice la ley» → lo-que-dice-la-ley.
export const anchor = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
export const toc = (g) => g.body.filter((b) => typeof b === 'string' && b.startsWith('## ')).map((b) => [b.slice(3), anchor(b.slice(3))]);
// Minutos de lectura (unas 220 palabras por minuto).
export const readMinutes = (g) => {
  const txt = JSON.stringify([g.body, g.faq]).replace(/<[^>]+>/g, ' ');
  return Math.max(3, Math.round(txt.split(/\s+/).length / 220));
};
export const links = (html) => html.replace(/href="@p:([a-z0-9-]+)"/g, (m, s) => {
  const p = programs.find((x) => x.slug === s);
  return p ? `href="${u(programUrl(p))}"` : m;
}).replace(/href="@([^"]*)"/g, (m, p) => `href="${u(p)}"`);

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
import calibreJabali from './guides/calibre-jabali.js';
import namibia from './guides/namibia-que-llevar.js';
import slamMontes from './guides/grand-slam-macho-montes.js';
import { programs, programUrl } from './programs.js';
import { u } from '../lib/url.js';

// GUIDES_DRAFT = true: noindex, solo en español y fuera del menú y del mapa del sitio (borrador para revisar).
// Publicadas el 17-12-2026 (Álvaro: «me gusta»). GUIDES_DRAFT=1 al compilar vuelve al modo borrador.
export const GUIDES_DRAFT = !!process.env.GUIDES_DRAFT;
// Idiomas con las guías ya traducidas (src/i18n/text/<idioma>/91-guias.json). Añada cada idioma al terminarlo:
// solo en estos salen las páginas, el enlace «Guías» del menú y las entradas del mapa del sitio.
export const GUIDE_LANGS = ['es', 'en', 'de', 'fr', 'it', 'pt', 'pl', 'ro', 'cs', 'hu', 'ru', 'zh', 'sw'];
export const guides = [slamMontes, calibres, marcas, calibreJabali, namibia, rececho, batida, espera, consejos];
export const guideUrl = (g) => `guias/${g.slug}`;
export const guideLangs = () => (GUIDES_DRAFT ? ['es'] : GUIDE_LANGS);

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

// Enlazado interno: qué guías salen en cada especie y en cada programa («Guías para preparar su cacería»).
// Orden: primero la modalidad (rececho, batida, espera), luego calibres y marcas, al final consejos.
const ORDER = ['grand-slam-macho-montes', 'caza-a-rececho', 'caza-en-batida-y-monteria', 'caza-en-espera', 'mejor-calibre-para-jabali', 'que-llevar-safari-namibia', 'calibres-de-caza', 'marcas-de-rifles-de-caza', 'consejos-de-caza'];
const byOrder = (a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug);
// Especies de caza menor (se cazan con escopeta): las guías son de rifle, no se enlazan.
const SMALL = ['becada', 'urogallo', 'acuaticas-y-faisanes', 'palomas-y-perdices'];
const general = (slug) => !SMALL.includes(slug);
export const guidesForSpecies = (slug, max = 3) => {
  if (GUIDES_DRAFT || !general(slug)) return [];
  const own = guides.filter((g) => g.species.includes(slug)).sort(byOrder);
  // Toda especie de caza mayor recibe al menos la guía de calibres y la de consejos.
  const extra = guides.filter((g) => !own.includes(g) && ['calibres-de-caza', 'consejos-de-caza'].includes(g.slug));
  return [...own, ...extra].slice(0, max);
};
export const guidesForProgram = (p, speciesSlugs = [], max = 3) => {
  if (GUIDES_DRAFT || p.category === 'pesca' || p.category === 'safaris-fotograficos') return [];
  const big = speciesSlugs.filter(general);
  if (!big.length && !guides.some((g) => g.programs.includes(p.slug))) return [];
  const direct = guides.filter((g) => g.programs.includes(p.slug));
  const bySp = guides.filter((g) => !direct.includes(g) && g.species.some((s) => big.includes(s))).sort(byOrder);
  const extra = guides.filter((g) => !direct.includes(g) && !bySp.includes(g) && g.slug === 'calibres-de-caza');
  const bow = p.category === 'caza-con-arco';
  // Caza con arco: fuera las guías de calibres y marcas de rifles.
  return [...direct, ...bySp, ...extra].filter((g) => !bow || !['calibres-de-caza', 'marcas-de-rifles-de-caza'].includes(g.slug)).slice(0, max);
};

// Sitemap con todas las páginas HTML que genera el sitio.
const pages = import.meta.glob('./**/*.astro');
import { allCategories as categories } from '../data/site.js';
import { countries, programs, programUrl, programYear } from '../data/programs.js';
import { groups, speciesIn, activeSpecies } from '../data/species.js';
import { LANGS, ACTIVE } from '../i18n/index.js';
import { GUIDES_DRAFT, guides, guideUrl, GUIDE_LANGS } from '../data/guides.js';
import { DRAFT, sorted, newsUrl, sections, inSection, usedTags, tagUrl, newsLangs } from '../data/news.js';

export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const statics = Object.keys(pages)
    .filter((f) => !f.includes('[') && !f.startsWith('./[') && f !== './404.astro' && !f.startsWith('./noticias/') && !f.startsWith('./guias/'))
    .map((f) => f.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''));
  const urls = [
    ...statics.map((p) => [p, p === '' ? '1.0' : '0.5']),
    ...categories.filter((c) => countries(c.slug).length).flatMap((c) => [[c.slug, '0.9'], ...countries(c.slug).filter((k) => k.programs.length > 1).map((k) => [`${c.slug}/${k.slug}`, '0.8'])]),
    ...programs.map((p) => [programUrl(p), programYear(p) >= 2025 ? '0.8' : '0.6']),
    ...groups.filter((g) => speciesIn(g.slug).length).map((g) => [`especies/${g.slug}`, '0.7']),
    ...activeSpecies.map((s) => [`especies/${s.slug}`, '0.7']),
  ];
  const langs = LANGS.filter((l) => ACTIVE.includes(l.code));
  const loc = (p, l = 'es') => new URL(`${base}${l === 'es' ? '' : l + '/'}${p}`.replace(/\/?$/, '/'), site).href;
  const uniq = [...new Map(urls.map(([p, pr]) => [p, pr]))];
  const alt = (p) => langs.length > 1 ? langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${loc(p, l.code)}"/>`).join('') : '';
  const rows = uniq.flatMap(([p, pr]) => langs.map((l) => `  <url><loc>${loc(p, l.code)}</loc>${alt(p)}<priority>${pr}</priority></url>`));
  // Noticias: cada idioma tiene las suyas (las de su país). No salen mientras DRAFT.
  if (!DRAFT) for (const l of newsLangs()) rows.push(...['noticias', ...sections.filter((x) => inSection(x.slug, l).length).map((x) => `noticias/${x.slug}`), ...usedTags(l).map(tagUrl), ...sorted(l).map(newsUrl)].map((p) => `  <url><loc>${loc(p, l)}</loc><priority>0.6</priority></url>`));
  // Guías de caza: solo en los idiomas ya traducidos.
  if (!GUIDES_DRAFT) for (const l of GUIDE_LANGS.filter((x) => langs.some((y) => y.code === x))) rows.push(...['guias', ...guides.map(guideUrl)].map((p) => `  <url><loc>${loc(p, l)}</loc><priority>0.7</priority></url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}

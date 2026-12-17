// Guía visual automática de una especie, a partir de sus programas: datos clave, mapa con un punto
// por programa, fotos de cada sección, tabla de precios del trofeo y preguntas frecuentes.
// Los textos vienen de seo-species.json (ya traducidos); el resto sale de los datos de cada programa.
import { GEO } from '../data/geo.js';
import { details as fullDetails } from '../data/details.js';
import { fromPrice, money, isCurrent, programUrl } from '../data/programs.js';
import { speciesPrograms, speciesCover } from '../data/species.js';

const PRICE = /(US\$|€|£|\bUSD\b|\bEUR\b)/;
const hasNum = (c) => /\d/.test(String(c ?? ''));
const cleanPrice = (v, cur) => {
  const s = String(v).trim();
  if (!hasNum(s)) return null;
  if (PRICE.test(s)) return s;
  if (!/^[\d.,\s]+$/.test(s)) return null;
  return cur === 'US$' ? `US$ ${s}` : cur === '£' ? `£ ${s}` : `${s} €`;
};
const curOf = (h = '') => (/US\$|USD/.test(h) ? 'US$' : /£|GBP/.test(h) ? '£' : /€|EUR/.test(h) ? '€' : null);

// Filas de tarifas cuyo concepto nombra la especie (tablas y listas de cada programa).
const priceRows = (sp, p) => {
  const blocks = [...(p.details?.blocks || []), ...(fullDetails[p.slug]?.blocks || [])];
  const out = [];
  for (const b of blocks) {
    if (/paquete|acompa|forma de pago|incluye|devoluci/i.test(b.title || '')) continue;
    const bcur = curOf(b.title) ?? '€';
    for (const r of b.rows || []) {
      const [k, v] = r;
      if (k && String(k).length <= 70 && sp.re.test(k)) { const pr = cleanPrice(v, bcur); if (pr) out.push([k, pr]); }
    }
    const t = b.table;
    if (!t?.rows) continue;
    const head = t.head || [];
    // Tablas por parejas «Especie | precio | Especie | precio».
    for (const r of t.rows) {
      for (let i = 0; i < r.length; i++) {
        const k = r[i];
        if (!k || hasNum(k) || String(k).length > 70 || !sp.re.test(k)) continue;
        // Precio: la última columna numérica antes de la siguiente especie.
        let j = i + 1, pr = null;
        while (j < r.length && (hasNum(r[j]) || r[j] === '' || /consultar/i.test(r[j]))) { if (hasNum(r[j])) pr = cleanPrice(r[j], curOf(head[j]) ?? bcur); j++; }
        if (pr) out.push([k, pr]);
      }
    }
  }
  return out;
};

// hand: guía escrita a mano sin mapa ni tabla propios (species-guides.js); sus textos sustituyen a los automáticos
// y las secciones sin foto reciben una portada de programa.
export function autoGuide(sp, seo, hand = {}) {
  const all = speciesPrograms(sp).map((x) => x.p).filter((p) => !['pesca', 'safaris-fotograficos'].includes(p.category));
  const cur = all.filter(isCurrent);
  const list = [...cur, ...all.filter((p) => !isCurrent(p))].slice(0, 16);
  const countries = [...new Set(all.map((p) => p.country))];
  const froms = cur.map(fromPrice).filter(Boolean);
  const eur = froms.filter((f) => f.currency === 'EUR').sort((a, b) => a.amount - b.amount)[0];
  const min = eur ?? froms.sort((a, b) => a.amount - b.amount)[0];
  const bow = all.some((p) => p.category === 'caza-con-arco');
  const rifle = all.some((p) => p.category !== 'caza-con-arco');

  const facts = [];
  if (min) facts.push([money(min.amount, min.currency), 'precio desde']);
  facts.push([String(countries.length), countries.length === 1 ? 'país' : 'países']);
  facts.push([String(all.length), all.length === 1 ? 'programa' : 'programas']);
  facts.push([bow && rifle ? 'Rifle y arco' : bow ? 'Arco' : 'Rifle', bow && rifle ? 'las dos modalidades' : 'modalidad']);

  // Mapa: un punto por programa; si hay varios en el mismo país, se reparten alrededor del centro.
  const seen = {};
  const pins = list.filter((p) => GEO[p.country]).map((p) => {
    const n = (seen[p.country] = (seen[p.country] ?? -1) + 1);
    const [, lon, lat] = GEO[p.country];
    const a = n * 2.4, r = n ? 1.1 + n * 0.35 : 0;
    const f = fromPrice(p);
    return {
      name: p.title, place: p.countryName, price: f ? money(f.amount, f.currency) : '',
      lon: lon + Math.cos(a) * r, lat: lat + Math.sin(a) * r * 0.8,
      href: programUrl(p), img: p.hero,
      note: [p.duration, p.season].filter(Boolean).join(' · '),
    };
  });
  let map;
  if (pins.length) {
    const lons = pins.map((p) => p.lon), lats = pins.map((p) => p.lat);
    let [a, b, c, d] = [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)];
    const padX = Math.max(8, (c - a) * 0.15), padY = Math.max(7, (d - b) * 0.15);
    [a, b, c, d] = [a - padX, Math.max(-56, b - padY), c + padX, Math.min(76, d + padY)];
    // Proporción mínima para que un solo país no se vea como un sello.
    if (c - a < 26) { const m = (a + c) / 2; a = m - 13; c = m + 13; }
    if (d - b < 20) { const m = (b + d) / 2; b = m - 10; d = m + 10; }
    map = { bbox: [a, b, c, d], countries: [...new Set(list.map((p) => GEO[p.country]?.[0]).filter(Boolean))], names: Object.fromEntries(list.filter((p) => GEO[p.country]).map((p) => [GEO[p.country][0], p.countryName])), pins };
  }

  // Fotos para cada sección: un programa del país que nombra el título, si lo hay; si no, el siguiente.
  const base = (x) => decodeURIComponent(String(x).split('/').pop()).toLowerCase().replace(/\.[a-z]+$/, '').replace(/[\s_-]*(\(copiar\)|copia|-\d)$/g, '').trim();
  const used = new Set([base(speciesCover(sp))]);
  // Solo portadas de programa: en las galerías hay fotos de habitaciones y paisajes.
  const pool = all.map((p) => ({ p, img: p.hero }));
  const pick = (text, href) => {
    const free = (x) => !used.has(base(x.img));
    // Primero, la portada del programa al que enlaza la sección; luego, uno del país que nombra el texto.
    const hit = (href && pool.find((x) => free(x) && programUrl(x.p).replace(/\/$/, '').endsWith(href.replace(/\/$/, ''))))
      ?? pool.find((x) => free(x) && text && new RegExp(x.p.countryName, 'i').test(text)) ?? pool.find(free);
    if (!hit) return null;
    used.add(base(hit.img));
    return { img: hit.img, alt: `${hit.p.title} · ${hit.p.countryName}` };
  };
  for (const s of hand.sections || []) if (s.img) used.add(base(s.img));
  const sections = hand.sections ? hand.sections.map((s) => {
    if (s.img || s.noImg) return s;
    const ph = pick(`${s.h} ${s.p.join(' ')}`, s.link?.[1]);
    return { ...s, img: ph?.img, alt: s.alt ?? ph?.alt };
  }) : (seo?.sections || []).map((s) => {
    const ph = pick(`${s.h} ${s.p.join(' ')}`);
    const link = all.find((p) => new RegExp(p.countryName, 'i').test(s.h));
    return { h: s.h, p: s.p, img: ph?.img, alt: ph?.alt, link: link && !s.p.some((x) => x.includes('](')) ? [`${link.title} · ${link.countryName}`, programUrl(link)] : undefined };
  });

  // Tabla: precio del trofeo en cada programa vigente.
  const rows = [];
  const keys = new Set();
  for (const p of cur) {
    for (const [k, v] of priceRows(sp, p)) {
      const key = `${p.slug}|${k}`;
      if (keys.has(key)) continue;
      keys.add(key);
      rows.push([k, p.countryName, p.title, v, programUrl(p)]);
    }
  }
  const prices = rows.length ? { head: ['Trofeo', 'País', 'Programa', 'Precio'], rows: rows.slice(0, 24), linked: true, note: 'Tasa de abate por animal, aparte del paquete o de los días de caza. Precios de la temporada vigente de cada programa.' } : undefined;

  return {
    heading: hand.heading ?? seo?.heading ?? sp.name,
    intro: hand.intro ?? sp.intro,
    facts: hand.facts ?? facts, map, sections,
    prices: prices && hand.priceNote ? { ...prices, note: hand.priceNote } : prices,
    faq: hand.faq ?? seo?.faq ?? [],
    hero: hand.hero ?? speciesCover(sp),
    seasons: hand.seasons, seasonNote: hand.seasonNote, tips: hand.tips, tipsHeading: hand.tipsHeading, practicalAll: hand.practicalAll,
  };
}

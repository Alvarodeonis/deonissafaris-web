// Traduce el HTML ya generado de cada idioma (dist/<lang>/…): sustituye los textos
// visibles, los atributos de texto, <title>, metas y JSON-LD por su traducción.
// Diccionario: src/i18n/text/<lang>/*.json  ({"texto en español": "traducción"}).
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&amp;/g, '&');
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');

export const loadDict = (dir) => {
  const d = new Map();
  if (!existsSync(dir)) return d;
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    for (const [k, v] of Object.entries(JSON.parse(readFileSync(join(dir, f), 'utf8')))) if (v) d.set(norm(k), v);
  }
  return d;
};

// Números al estilo del idioma: en inglés 3.200 € -> €3,200 y 17,9 -> 17.9.
const NUM = {
  en: (t) => t
    .replace(/(\d),(\d)/g, '$1\u0001$2')
    .replace(/(\d)\.(\d{3})(?!\d)/g, '$1,$2').replace(/(\d)\.(\d{3})(?!\d)/g, '$1,$2')
    .replace(/\u0001/g, '.')
    .replace(/(\d[\d,.]*)\s?€/g, '€$1')
    .replace(/US\$\s(?=\d)/g, 'US$').replace(/£\s(?=\d)/g, '£'),
};
// Resto de idiomas: separador de miles propio, «US$ 5.500» pasa detrás de la cifra
// en chino, como en inglés (€1,500).
const NUM_STYLE = { de: ['.', 'US$'], it: ['.', 'US$'], ro: ['.', 'US$'], fr: ['\u202f', 'US$'], cs: ['\u00a0', 'US$'], hu: ['\u00a0', 'US$', 5], ru: ['\u00a0', 'US$', 5], pl: ['\u00a0', 'USD', 5], pt: ['\u00a0', 'USD', 5] };
NUM.zh = NUM.en; // en chino se escribe como en inglés: €3,200, US$15,250
NUM.sw = NUM.en; // en suajili, igual que en inglés (Tanzania y Kenia escriben 3,200)
for (const [l, [sep, usd, min = 4]] of Object.entries(NUM_STYLE)) {
  NUM[l] = (t) => {
    let r = t.replace(/\d{1,3}(?:\.\d{3})+(?![\d.])/g, (x) => { const d = x.replace(/\./g, ''); return d.length < min ? d : d.replace(/\B(?=(\d{3})+(?!\d))/g, sep); });
    r = r.replace(/US\$\s?(\d[\d.,\u00a0\u202f]*)/g, (m, n) => `${n}\u00a0${usd}`);
    return r;
  };
}
// Formas de plural ("few:…|many:…") para idiomas con más de dos formas.
export const pluralPick = (w, n, lang) => {
  if (!w.includes('|') || !/^[a-z]+:/.test(w)) return w;
  const m = Object.fromEntries(w.split('|').map((p) => [p.slice(0, p.indexOf(':')), p.slice(p.indexOf(':') + 1)]));
  let c = 'other'; try { c = new Intl.PluralRules(lang).select(n); } catch {}
  return m[c] || m.other || m.many || w;
};
export const localizeNumbers = (t, lang) => (NUM[lang] ? NUM[lang](t) : t);

const BLOCK = /<(p|li|dd|td|th|h[1-6]|figcaption|blockquote|summary|label|dt)\b([^>]*)>((?:(?!<\/?(?:p|li|dd|td|th|h[1-6]|figcaption|blockquote|summary|label|dt|div|ul|ol|table|section)\b)[\s\S])*?)<\/\1>/g;
const INLINE = /<(a|strong|em|b|i|span)\b([^>]*)>((?:(?!<\/?(?:a|strong|em|b|i|span)\b)[\s\S])*?)<\/\1>/g;
const INLINE_TEST = /<(a|strong|em|b|i|span)\b/;
const OTHER_TAG = /<(?!\/?(?:a|strong|em|b|i|span)\b)/;

export const translateHtml = (html, dict, lang) => {
  // Si la frase lleva cifras que cambian (p. ej. «1545 fotos … en 43 países»), se busca también
  // la plantilla con {0}, {1}… en lugar de las cifras, para que no deje de traducirse al cambiar el número.
  const get = (k) => {
    const t = dict.get(k); if (t || !/\d/.test(k)) return t;
    const nums = [], w = dict.get(k.replace(/\d+/g, (d) => { nums.push(d); return `{${nums.length - 1}}`; }));
    return w ? w.replace(/\{(\d+)\}/g, (m, i) => nums[+i] ?? m) : undefined;
  };
  const tr1 = (raw) => get(norm(raw));
  // Si no está la frase entera, se traducen por separado las partes separadas por « · »
  // (así los títulos «Programa · Caza en País» salen traducidos sin repetir cada combinación).
  const tr = (raw) => {
    const t = tr1(raw); if (t || !raw.includes(' · ')) return t;
    // Se busca primero el trozo más largo que esté en el diccionario («Íbice · zonas premium»).
    const parts = raw.split(' · '), out = [];
    let hit = false;
    for (let i = 0; i < parts.length;) {
      let j = parts.length;
      for (; j > i; j--) { const t = tr1(parts.slice(i, j).join(' · ')); if (t) { out.push(t); hit = true; break; } }
      if (j === i) {
        // «Foto 3»: se busca la plantilla «Foto {n}» del diccionario.
        const q = parts[i].match(/^(.*\D) (\d+)$/), w = q && tr1(`${q[1]} {n}`);
        // «10 países»: plantilla «{n} países» (con plurales) o, si no hay, la palabra sola.
        const q2 = !w && parts[i].match(/^(\d+) (\D+)$/);
        const w2 = q2 && (tr1(`{n} ${q2[2]}`) ? pluralPick(tr1(`{n} ${q2[2]}`), +q2[1], lang).replace('{n}', q2[1]) : tr1(q2[2]) ? `${q2[1]} ${tr1(q2[2])}` : undefined);
        if (w) { out.push(w.replace('{n}', q[2])); hit = true; } else if (w2) { out.push(w2); hit = true; } else out.push(parts[i]);
        j = i + 1;
      }
      i = j;
    }
    return hit ? out.join(' · ') : undefined;
  };
  // Separa scripts/estilos para no tocarlos (salvo JSON-LD).
  // Los trozos entre <!--notr--> y <!--/notr--> ya están escritos en su idioma (noticias de cada país): no se tocan.
  return html.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--notr-->[\s\S]*?<!--\/notr-->)/i).map((part, i) => {
    if (i % 2) {
      if (part.startsWith('<!--notr')) return part;
      if (!/application\/ld\+json/.test(part)) return part;
      return part.replace(/("(?:name|description|text|jobTitle)":)"((?:[^"\\]|\\.)*)"/g, (m, k, v) => {
        let s; try { s = JSON.parse(`"${v}"`); } catch { return m; }
        const t = tr(s); return t ? k + JSON.stringify(t).replace(/</g, '\\u003c') : m;
      });
    }
    // Párrafos con enlaces o negritas dentro: si el diccionario trae el párrafo entero
    // (clave "¶texto completo", valor con [[...]] donde van los enlaces), se traduce de una
    // vez para que cada idioma pueda ordenar la frase a su manera. Si no, se traduce por trozos.
    const done = [];
    part = part.replace(BLOCK, (m, tag, attrs, inner) => {
      if (!INLINE_TEST.test(inner) || OTHER_TAG.test(inner)) return m;
      const items = [];
      const marked = inner.replace(INLINE, (x, t, a, c) => { items.push([t, a]); return `[[${norm(unesc(c))}]]`; });
      if (/</.test(marked)) return m;
      const t = get('¶' + norm(unesc(marked).replace(/\[\[|\]\]/g, '')));
      if (!t) return m;
      let i = 0;
      const body = escText(t).replace(/\[\[(.*?)\]\]/g, (x, c) => { const it = items[i++]; return it ? `<${it[0]}${it[1]}>${c}</${it[0]}>` : c; });
      done.push(`<${tag}${attrs}>${body}</${tag}>`);
      return String.fromCharCode(0xE000 + done.length - 1);
    });
    // Descripción para Google: si la traducción del texto de la página queda larga (>165), se usa
    // la versión corta escrita a mano (clave «⟨desc⟩texto en español», en <lang>/55-meta-corta.json).
    part = part.replace(/(<meta (?:name="description"|property="og:description") content=")([^"]*)"/g, (m, a, v) => {
      const t = tr1('⟨desc⟩' + unesc(v)); if (t) return `${a}${escAttr(t)}"`;
      // Textos escritos ya en su idioma (noticias de cada país) que llevan la coletilla en español
      // «Safaris de caza a medida con de Onís Safaris…» porque eran cortos: se traduce solo la coletilla.
      const pad = unesc(v).match(/^(.*?)\s*Safaris de caza a medida con de Onís Safaris\b.*$/);
      const tp = pad && !tr(unesc(v)) && tr1('Safaris de caza a medida con de Onís Safaris, más de 30 años de experiencia.');
      const b = pad && pad[1].replace(/([。！？])\.$/, '$1');
      return tp ? `${a}${escAttr(`${b}${/[。！？]$/.test(b) ? '' : ' '}${tp}`)}"` : m;
    });
    part = part.replace(/(<meta property="(?:og:title|og:image:alt)" content=")([^"]*)"/g, (m, a, v) => { const t = tr1('⟨title⟩' + unesc(v)); return t ? `${a}${escAttr(t)}"` : m; });
    part = part.replace(/(\s(?:alt|aria-label|title|placeholder|data-title|content)=")([^"]*)"/g, (m, a, v) => {
      const t = tr(unesc(v)); return t ? `${a}${escAttr(t)}"` : m;
    });
    // Mensaje prerrellenado de WhatsApp: plantilla con {x} (programa) y {y} (país).
    part = part.replace(/(href="https:\/\/wa\.me\/\d+\?text=)([^"]*)"/g, (m, a, v) => {
      let txt; try { txt = decodeURIComponent(unesc(v)); } catch { return m; }
      let t = tr(txt);
      const q = txt.match(/^(.*«)(.+)(» en )(.+)(\.)$/);
      if (!t && q) {
        const tpl = tr(`${q[1]}{x}${q[3]}{y}${q[5]}`);
        if (tpl) t = tpl.replace('{x}', tr(q[2]) || q[2]).replace('{y}', tr(q[4]) || q[4]);
      }
      return t ? `${a}${escAttr(encodeURIComponent(t))}"` : m;
    });
    // Títulos con versión corta escrita a mano (clave «⟨title⟩título en español», en 55-meta-corta.json).
    part = part.replace(/<title>([^<]*)<\/title>/, (m, v) => { const t = tr1('⟨title⟩' + unesc(v)) || tr(unesc(v)); return t ? `<title>${escText(t)}</title>` : m; });
    // Títulos traducidos de más de 65 letras: Google los corta, así que sobra la marca del final.
    const short = (t) => (t.length > 65 && t.endsWith(' · de Onís Safaris') ? t.slice(0, -18) : t);
    part = part.replace(/<title>([^<]*)<\/title>/, (m, v) => `<title>${escText(short(unesc(v)))}</title>`);
    part = part.replace(/(<meta property="(?:og:title|og:image:alt)" content=")([^"]*)"/g, (m, a, v) => `${a}${escAttr(short(unesc(v)))}"`);
    part = part.replace(/>([^<]+)</g, (m, v) => {
      if (!/\S/.test(v.replace(/[-]/g, ''))) return m;
      const t = tr(unesc(v));
      const lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
      if (!t) { const n = localizeNumbers(v, lang); return n === v ? m : `>${n}<`; }
      return `>${lead}${escText(t)}${trail}<`;
    });
    // Los párrafos ya traducidos enteros vuelven a su sitio.
    return done.length ? part.replace(/[-]/g, (c) => done[c.charCodeAt(0) - 0xE000] ?? c) : part;
  }).join('');
};

// Textos que usan los scripts del navegador (window.tt): las claves fijas y las etiquetas
// del simulador que lleva cada página en data-sim.
const clientDict = (html, dict, keys) => {
  const out = {};
  // Textos compuestos («Namibia · Paquete Windhoek»): también cada parte, para que window.tt los traduzca por trozos.
  const add = (k) => { const t = dict.get(norm(k)); if (t) out[k] = t; else if (k.includes(' · ')) k.split(' · ').forEach((p) => { const tp = dict.get(norm(p)); if (tp) out[p] = tp; }); };
  keys.forEach(add);
  // Ventana «Consúltenos»: el programa de cada enlace (data-consulta) se traduce en el navegador.
  for (const c of html.matchAll(/data-consulta="([^"]+)"/g)) add(unesc(c[1]));
  const m = html.match(/data-sim="([^"]*)"/);
  if (m) {
    const walkJ = (o) => { if (typeof o === 'string') add(o); else if (o && typeof o === 'object') Object.values(o).forEach(walkJ); };
    try { walkJ(JSON.parse(unesc(m[1]))); } catch {}
  }
  return JSON.stringify(out).replace(/</g, '\\u003c');
};

// Año de las tarifas detrás del título de un programa («Rebeco alpino 2026», «Rebeco alpino 2026 en Eslovenia»):
// si el texto con el año no está en el diccionario, se traduce sin el año y el año se pone al final.
const YEAR = / (20\d\d(?:-20\d\d)?)(?=[ ,]|$)/g;
export const withYears = (d) => ({
  size: d.size,
  get(k) {
    const t = d.get(k); if (t !== undefined || k.length > 140) return t;
    const ys = k.match(YEAR); if (!ys || ys.length !== 1) return undefined;
    const w = d.get(norm(k.replace(YEAR, ''))); if (!w) return undefined;
    // En «Título · de Onís Safaris» el año va antes de la marca.
    const m = w.match(/^(.*?)( · de Onís Safaris)?$/);
    return `${m[1]}${ys[0]}${m[2] || ''}`;
  },
});

const FALLBACK = { sw: 'en' };
export const translateDist = (out, langs, root) => {
  const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : /\.(html|json)$/.test(p) ? [p] : []; });
  const keys = JSON.parse(readFileSync(join(root, 'src/i18n/client-keys.json'), 'utf8'));
  for (const l of langs) {
    const dir = join(out, l);
    if (!existsSync(dir)) continue;
    // Suajili: lo que aún no está traducido sale en inglés (no en español), que en África oriental se entiende.
    const dict = withYears(FALLBACK[l] ? new Map([...loadDict(join(root, 'src/i18n/text', FALLBACK[l])), ...loadDict(join(root, 'src/i18n/text', l))]) : loadDict(join(root, 'src/i18n/text', l)));
    let n = 0;
    for (const f of walk(dir)) {
      const s = readFileSync(f, 'utf8');
      let r;
      if (f.endsWith('.json')) {
        // Índice del buscador: se traducen nombre y subtítulo, y se conserva el español como palabra clave.
        const data = JSON.parse(s);
        for (const x of Array.isArray(data) ? data : []) {
          const tn = x.n && dict.get(norm(x.n)), ts = x.s && dict.get(norm(x.s));
          if (tn || ts) x.k = [x.k, x.n, x.s].filter(Boolean).join(' ');
          if (tn) x.n = tn;
          if (ts) x.s = ts;
          else if (x.s) x.s = localizeNumbers(x.s.split(' · ').map((part) => {
            const t = dict.get(norm(part)); if (t) return t;
            const m = part.match(/^(\d+) (especies|países|programas)$/) || part.match(/^(desde) (.+)$/);
            if (m) { const w = (m[1] === '1' && dict.get(`1 ${m[2]}`)) || dict.get(`{n} ${m[2]}`) || dict.get(`${m[1]} {x}`); if (w) return /^\d/.test(m[1]) ? pluralPick(w, +m[1], l).replace('{n}', m[1]) : w.replace('{x}', m[2]); }
            return part;
          }).join(' · '), l);
        }
        r = JSON.stringify(data);
      } else {
        r = translateHtml(s, dict, l).replace('<script id="i18n-data" type="application/json">{}</script>', () => `<script id="i18n-data" type="application/json">${clientDict(s, dict, keys)}</script>`);
      }
      if (r !== s) { writeFileSync(f, r); n++; }
    }
    console.log(`[i18n] ${l}: ${dict.size} textos, ${n} ficheros traducidos`);
  }
};

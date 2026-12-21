import { defineConfig } from 'astro/config';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { translateDist } from './src/i18n/translate-html.mjs';
import { shrinkMedia } from './src/lib/shrink-media.mjs';
import { makePdfs } from './src/lib/make-pdfs.mjs';
import { cloudflareFiles } from './src/lib/cloudflare-files.mjs';

// Fotos y PDF de la web antigua ya copiados a public/: los enlaces apuntan a la copia propia.
const localMedia = () => ({
  name: 'local-media',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const out = dir.pathname;
      const site = (process.env.SITE_URL || 'https://www.deonissafaris.com').replace(/\/$/, '');
      const base = (process.env.SITE_BASE || '/').replace(/\/?$/, '/');
      const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : /\.(html|json|xml)$/.test(p) ? [p] : []; });
      let n = 0;
      for (const f of walk(out)) {
        const src = readFileSync(f, 'utf8');
        // En la página, las fotos van con ruta relativa al dominio (/media/…): así se ven igual en
        // cualquier dirección (vista previa, *.pages.dev, dominio real). Las etiquetas para redes y
        // Google (meta, JSON-LD, sitemap) necesitan la dirección completa.
        const fix = (text, abs) => text.replace(/https:\/\/www\.deonissafaris\.com\/((?:media|assets)\/[^"'\s<>\\]+)/g, (m, rel) => {
          let file; try { file = join(out, decodeURIComponent(rel.replace(/&amp;/g, '&'))); } catch { return m; }
          if (!existsSync(file)) return m;
          n++; return abs ? `${site}${base}${rel}` : `${base}${rel}`;
        });
        const res = f.endsWith('.html')
          ? src.split(/(<meta\b[^>]*>|<script type="application\/ld\+json"[\s\S]*?<\/script>)/).map((part, i) => fix(part, i % 2 === 1)).join('')
          : fix(src, f.endsWith('.xml'));
        if (res !== src) writeFileSync(f, res);
      }
      console.log(`[local-media] ${n} enlaces apuntan a la copia propia`);
      const langs = (process.env.LANGS || 'es').split(',').filter((l) => l !== 'es');
      translateDist(out, langs, process.cwd());
      // En el dominio real, las fotos que enlazaba la web antigua siguen en su dirección .jpg (Google las conoce).
      const oldMedia = base === '/' ? new Set(JSON.parse(readFileSync(join(process.cwd(), 'src/data/old-media.json'), 'utf8'))) : new Set();
      await shrinkMedia(out, undefined, oldMedia);
      // Nombres con tilde guardados con la tilde «suelta» (forma NFD, p. ej. «título»): el navegador los pide con la
      // tilde junta (NFC) y GitHub no los encontraba. Se deja una copia con cada forma.
      for (const d of ['media/images', 'media/files']) {
        if (!existsSync(join(out, d))) continue;
        for (const f of readdirSync(join(out, d))) {
          for (const g of [f.normalize('NFC'), f.normalize('NFD')]) if (g !== f && !existsSync(join(out, d, g))) copyFileSync(join(out, d, f), join(out, d, g));
        }
      }
      await makePdfs(out.replace(/\/$/, ''), base);
      cloudflareFiles(out, base, process.cwd());
    },
  },
});

// SITE_BASE lets the GitHub Pages preview live under /<repo>/; the real domain uses "/".
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.deonissafaris.com',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'ignore',
  integrations: [localMedia()],
});

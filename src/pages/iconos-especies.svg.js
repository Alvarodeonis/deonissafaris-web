// Todos los pictogramas de especies y las siluetas de los continentes en un solo fichero (sprite). Cada página los enlaza con <use>
// en vez de repetir el dibujo: así cada página pesa ~100 KB menos y la web cabe en GitHub Pages.
import { silhouettes, ICON_SIZE } from '../lib/continents.js';
import { speciesIcons, groupIcons, SPECIES_ICON_VIEWBOX } from '../data/species-icons.js';

export function GET() {
  const sym = (id, body) => `<symbol id="${id}" viewBox="${SPECIES_ICON_VIEWBOX}">${body}</symbol>`;
  const body = [
    ...Object.entries(speciesIcons).map(([k, v]) => sym(`s-${k}`, v)),
    ...Object.entries(groupIcons).map(([k, v]) => sym(`g-${k}`, v)),
    ...Object.entries(silhouettes).map(([k, d]) => `<symbol id="c-${k}" viewBox="0 0 ${ICON_SIZE} ${ICON_SIZE}"><path d="${d}"/></symbol>`),
  ].join('');
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${body}</svg>`, { headers: { 'Content-Type': 'image/svg+xml' } });
}

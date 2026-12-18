// Fotos nuevas que manda Arturo por correo (asunto «WEB»), ya con las caras difuminadas.
// Las fotos están en public/img/fotos-arturo/<slug-del-programa>/. Se añaden a la galería del programa,
// justo después de la foto principal (las más nuevas primero). Las añade la tarea diaria de Claude.
// Formato: 'slug-del-programa': ['2026-12-18-kudu.jpg', ...]
import { u } from '../lib/url.js';

const fotos = {
};

export const fotosArturo = Object.fromEntries(
  Object.entries(fotos).map(([slug, files]) => [slug, files.map((f) => u(`img/fotos-arturo/${slug}/${f}`))]),
);

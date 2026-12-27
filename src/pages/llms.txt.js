// llms.txt: resumen de la web para asistentes de IA (ChatGPT, Gemini, Perplexity, Claude…).
// Se genera al compilar con los programas y precios actuales, así nunca se queda desfasado.
import { allCategories, contact, team } from '../data/site.js';
import { countries, programUrl, fromPrice, money, isCurrent } from '../data/programs.js';
import { activeSpecies, speciesUrl } from '../data/species.js';

export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const url = (p = '') => new URL(`${base}${p}`.replace(/\/?$/, '/'), site).href;
  const hunting = ['caza-en-africa', 'caza-en-america', 'caza-en-asia', 'caza-en-europa', 'caza-en-oceania', 'caza-con-arco'];
  const section = (slug) => {
    const cat = allCategories.find((c) => c.slug === slug);
    const list = countries(slug);
    if (!cat || !list.length) return '';
    const lines = list.flatMap((c) => {
      return [`### ${c.name}`, ...c.programs.map((p) => {
        const from = fromPrice(p);
        const facts = [from ? `desde ${money(from.amount, from.currency)}` : !isCurrent(p) && 'tarifas de una temporada anterior, precio actual a consultar', p.season && `temporada ${p.season}`, p.duration].filter(Boolean).join(' · ');
        return `- [${p.title}](${url(programUrl(p))})${facts ? ` (${facts})` : ''}: ${p.summary ?? ''}`.trim();
      }), ''];
    });
    return [`## ${cat.title}`, '', `${cat.tagline}`, `Página: ${url(slug)}`, '', ...lines].join('\n');
  };

  const body = `# de Onís Safaris

> Outfitter español de caza internacional, con sede en Madrid (Pozuelo de Alarcón). Organizamos safaris y cacerías a medida, con rifle y con arco, en África, América, Asia, Europa y Oceanía. El equipo son cazadores, con más de 30 años de experiencia. Solo vendemos destinos en los que hemos estado nosotros: la mayoría los hemos cazado; en los demás acompañamos a un cliente y vimos toda la operación.

> English: de Onís Safaris is a Spanish hunting outfitter based in Madrid, Spain, run by hunters for over 30 years. Tailor-made rifle and bow hunting trips on five continents (Namibia, South Africa, Mozambique, Tanzania, Turkey, Kyrgyzstan, Greenland, Canada, Alaska, Argentina, New Zealand and more). We only sell destinations our team has visited in person. The website is available in 13 languages: Spanish (root) and /en/, /de/, /fr/, /it/, /pl/, /ro/, /pt/, /cs/, /hu/, /ru/, /zh/, /sw/.

- Empresa: Onrom S.L. (marca de Onís Safaris), Calle Doctor Velázquez 10, Pozuelo de Alarcón, Madrid, España.
- Oficinas: ${contact.offices.map((o) => `${o.city} ${o.phone}`).join('; ')}.
- Fundador: Arturo de Onís (${contact.mobile}, ${contact.formEmail}). Caza con arco: Álvaro de Onís (${contact.bowPhone}).
- Correo: ${contact.email}
- Equipo: ${team.map((m) => `${m.name} (${m.role})`).join('; ')}.
- Cómo se contrata: no hay pagos online. Cada programa tiene un simulador de presupuesto; el presupuesto se pide desde la web (llega por correo) o por teléfono y se ajusta a cada cazador (acompañantes, trofeos extra, fechas).
- Asesoramos en licencias de armas, permisos de exportación e importación de trofeos y CITES; los trámites corren a cargo del cazador.
- Redes: ${Object.values(contact.social).join(' · ')}

## Páginas principales

- [Inicio](${url()}): destinos de caza por continente y programas recomendados.
- [Sobre nosotros](${url('sobre-nosotros')}): quiénes somos y cómo trabajamos.
- [Contacto](${url('contacto')}): teléfonos y oficinas en Madrid, Valencia y Asturias.
- [Vídeos de caza](${url('videos')}) y [fotos](${url('fotos')}) de nuestras cacerías.
- Caza por especie: ${activeSpecies.map((s) => `[${s.name}](${url(speciesUrl(s))})`).join(', ')}.

Los precios son orientativos, de la temporada indicada; cada página tiene la tabla completa de tarifas y condiciones.

${hunting.map(section).filter(Boolean).join('\n')}
## Otros viajes

- [Viajes de pesca](${url('pesca')})
- [Safaris fotográficos](${url('safaris-fotograficos')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

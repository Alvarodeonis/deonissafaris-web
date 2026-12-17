// Noticias de caza (sección /noticias/).
// Cada noticia: sección fija, etiquetas con página propia, fecha, fuente oficial enlazada,
// resumen «Qué cambia para usted» y, si toca un destino, enlaces a nuestros programas.
// Regla: solo hechos comprobados en la fuente oficial (BOE, boletín autonómico, DOUE, CITES).
//
// DRAFT = true: la sección no se indexa (noindex), no sale en el mapa del sitio ni en el menú.
// Cuando Álvaro la apruebe, poner DRAFT = false.
export const DRAFT = true;

// Secciones fijas. `slug` va en la dirección: /noticias/<seccion>/<noticia>/
export const sections = [
  { slug: 'normativa', name: 'Normativa y BOE', desc: 'Leyes, reales decretos y órdenes que afectan al cazador: BOE, boletines autonómicos y Diario Oficial de la UE.' },
  { slug: 'temporadas-y-vedas', name: 'Temporadas y vedas', desc: 'Órdenes de vedas, periodos hábiles y cupos, comunidad por comunidad.' },
  { slug: 'trofeos-y-cites', name: 'Trofeos y CITES', desc: 'Importación de trofeos, permisos CITES y cambios en las especies protegidas.' },
  { slug: 'armas-y-licencias', name: 'Armas y licencias', desc: 'Licencias de armas y de caza, reglamento de armas y viajes con armas.' },
  { slug: 'destinos', name: 'Destinos', desc: 'Novedades de los países donde cazamos: temporadas, cupos, normas de entrada.' },
];

// Etiquetas: cada una tiene su página /noticias/tema/<slug>/
export const tags = {
  'normativa-espana': 'Normativa España',
  'comunidad-de-madrid': 'Comunidad de Madrid',
  'union-europea': 'Unión Europea',
  'perros-de-caza': 'Perros de caza',
  hurones: 'Hurones',
  'licencia-de-caza': 'Licencia de caza',
  municion: 'Munición',
  'caza-con-arco': 'Caza con arco',
  cites: 'CITES',
  sudafrica: 'Sudáfrica',
  bontebok: 'Bontebok',
};

// Ámbito: es = España (o una comunidad), eu = Unión Europea (se traducirá a todos los idiomas).
const M = 'https://www.deonissafaris.com/media/images/'; // se reescribe sola a la copia propia al compilar

export const news = [
  {
    slug: 'microchip-perros-de-caza-y-hurones-real-decreto-986-2026',
    section: 'normativa',
    scope: 'es',
    region: 'España',
    date: '2026-12-17',
    updated: '2026-12-17',
    title: 'Perros de caza y hurones: la nueva norma de identificación entra en vigor el 2 de enero',
    desc: 'El Real Decreto 986/2026 obliga a identificar con microchip perros y hurones, también los de caza y los de rehala. Plazos y datos que pide.',
    lead: 'El Real Decreto 986/2026 entra en vigor el 2 de enero de 2027. Obliga a identificar con microchip a perros, gatos y hurones, y deja claro que los de caza entran en la norma, también los perros de rehala.',
    image: M + 'proyectos_106_bulgaria-batida-jabali.jpg',
    imageAlt: 'Cazadores tras una batida de jabalí',
    changes: [
      'Perros y hurones se identifican con microchip, en el lado izquierdo del cuello.',
      'Hay que hacerlo antes de los tres meses de edad y siempre antes de vender o ceder el animal.',
      'Si su perro o su hurón ya tiene un microchip que se lee bien, no necesita otro.',
      'En el registro, los perros y hurones de caza figuran como «animal de uso cinegético» y llevan el número de licencia de caza del titular.',
      'Venta o cesión: tres días hábiles para comunicarla. Muerte del animal: siete días hábiles.',
    ],
    body: [
      'El decreto se publicó en el BOE el 13 de noviembre. Regula la identificación de los animales de compañía, pero el cazador no se libra: el propio texto explica que los perros de rehala quedaban fuera de la obligación de la Ley 7/2023 de bienestar animal y que ahora entran por la vía de la sanidad animal.',
      'Para la norma, un perro de caza es el que pertenece a una rehala, recova o jauría, o a un titular con licencia de caza en vigor de cualquier comunidad. El hurón de caza, igual: su dueño tiene que tener licencia. Por eso el registro pedirá ese número de licencia.',
      'Cada animal se inscribe en el registro de la comunidad donde vive. No puede estar inscrito en dos comunidades a la vez. Si se muda a otra comunidad, tiene un mes para inscribirlo allí. El decreto habla de residencia habitual: no dice nada de los viajes cortos para una montería o una batida en otra comunidad.',
      'Hay margen para ponerse al día. Las comunidades tienen doce meses para adaptar sus registros. Después, los titulares tienen otros doce meses para actualizar los datos de sus animales. Lo que no espera es el microchip de los cachorros: desde el 2 de enero, antes de los tres meses.',
      'Si tiene rehala, nuestro consejo es sencillo: revise que todos los perros leen bien el chip y que la ficha está a su nombre. Ahorrará disgustos cuando el registro pida la licencia.',
    ],
    sources: [
      ['Real Decreto 986/2026, de 11 de noviembre, sobre identificación de animales de compañía (BOE núm. 283, 13/11/2026)', 'https://www.boe.es/boe/dias/2026/11/13/pdfs/BOE-A-2026-23763.pdf'],
    ],
    tags: ['normativa-espana', 'perros-de-caza', 'hurones'],
    programs: [],
  },
  {
    slug: 'ley-4-2026-caza-y-pesca-comunidad-de-madrid-entra-en-vigor',
    section: 'normativa',
    scope: 'es',
    region: 'Comunidad de Madrid',
    date: '2026-12-16',
    updated: '2026-12-16',
    title: 'La nueva Ley de Caza y Pesca de Madrid entra en vigor el 7 de enero',
    desc: 'La Ley 4/2026 sustituye a la ley de caza de 1970. Licencia desde los 14 años, seguro, munición sin plomo junto a humedales y caza con arco.',
    lead: 'Madrid cazaba con una ley de 1970. Desde el 7 de enero de 2027 rige la Ley 4/2026, de 2 de julio, de Caza y Pesca de la Comunidad de Madrid. Le resumimos lo que cambia para el cazador.',
    image: M + 'proyectos_117_img_0429.jpg',
    imageAlt: 'Cazador con un macho montés en la sierra',
    changes: [
      'Licencia de caza desde los 14 años. Los menores cazan acompañados de un cazador adulto que responde por ellos.',
      'Examen del cazador obligatorio. No tiene que hacerlo si ya tenía licencia antes del 25 de abril de 2015 o aprobó un examen equivalente en otra comunidad.',
      'Licencias de otras comunidades: valen en Madrid si hay convenio de reciprocidad.',
      'Seguro de responsabilidad civil obligatorio para cazar con arma de fuego.',
      'Munición sin plomo a menos de 100 metros de embalses y humedales protegidos. Los cartuchos de postas quedan prohibidos.',
      'El arco está permitido. Las puntas no pueden llevar veneno ni explosivo ni tener forma de arpón.',
    ],
    body: [
      'La ley se publicó en el Boletín Oficial de la Comunidad de Madrid el 7 de julio de 2026 y en el BOE el 29 de agosto. Entra en vigor a los seis meses de su publicación en el boletín madrileño: el 7 de enero de 2027.',
      'Es la primera vez que Madrid regula caza y pesca en una sola ley. Sustituye a la Ley de Caza de 1970 y a la de pesca fluvial de 1942. Con la ley antigua había multas de entre 1,50 y 30,05 euros; la nueva rehace todo el régimen de sanciones.',
      'Reconoce también la figura del cazador tutelado, que caza bajo la supervisión de un cazador con licencia. Cómo se pedirá ese permiso y cuánto durará la licencia queda para un reglamento posterior.',
      'Los titulares de cotos tendrán que tratar con la Administración por vía electrónica. La ley mantiene en vigor las órdenes de caza y pesca que ya existían.',
      'Si caza en Madrid con licencia de otra comunidad, compruebe antes que hay convenio de reciprocidad. Sin él, su licencia no le vale allí.',
    ],
    sources: [
      ['Ley 4/2026, de 2 de julio, de Caza y Pesca de la Comunidad de Madrid (BOE núm. 213, 29/08/2026)', 'https://www.boe.es/boe/dias/2026/08/29/pdfs/BOE-A-2026-18282.pdf'],
      ['Comunidad de Madrid · Caza y pesca', 'https://www.comunidad.madrid/medio-ambiente/caza-pesca'],
    ],
    tags: ['normativa-espana', 'comunidad-de-madrid', 'licencia-de-caza', 'municion', 'caza-con-arco'],
    programs: [],
  },
  {
    slug: 'bontebok-sale-de-cites-importar-trofeo-sudafrica',
    section: 'trofeos-y-cites',
    scope: 'eu',
    region: 'Unión Europea',
    date: '2026-12-15',
    updated: '2026-12-15',
    title: 'El bontebok sale del CITES: su trofeo ya no necesita permiso de importación en la UE',
    desc: 'Tras la CoP20, el bontebok deja el apéndice II de CITES y el anexo B europeo. La hiena rayada y la gacela dorcas suben al anexo B.',
    lead: 'El bontebok, el antílope del Cabo, ya no está en el CITES. Desde el 29 de junio de 2026 tampoco figura en los anexos del reglamento europeo, así que su trofeo entra en España sin permiso de importación CITES.',
    image: M + 'proyectos_151_sudafrica.jpg',
    imageAlt: 'Caza en Sudáfrica · Ñu azul',
    changes: [
      'Bontebok (Damaliscus pygargus pygargus): fuera del apéndice II de CITES desde el 5 de marzo de 2026 y fuera del anexo B de la UE desde el 29 de junio de 2026.',
      'Para importar su trofeo en la UE ya no hace falta permiso CITES.',
      'Siguen vigentes los requisitos sanitarios del trofeo y los permisos que exija Sudáfrica para cazar y exportar.',
      'Al revés: la hiena rayada y la gacela dorcas pasan del anexo C al anexo B. Sus trofeos sí necesitan ahora permiso de importación.',
    ],
    body: [
      'La decisión se tomó en la 20.ª Conferencia de las Partes de CITES, en Samarcanda (Uzbekistán), a finales de 2025. Las enmiendas a los apéndices se aplican desde el 5 de marzo de 2026.',
      'La Unión Europea no aplica el CITES directamente, sino con su propio reglamento y sus anexos A, B, C y D. Por eso hacía falta un segundo paso: el Reglamento (UE) 2026/1383 de la Comisión, de 22 de junio de 2026. Se publicó en el Diario Oficial el 26 de junio y entró en vigor el 29.',
      'La propuesta la presentó Sudáfrica: el bontebok es un antílope propio de allí, del Cabo Occidental. Si quiere añadirlo a un safari allí, consúltenos: le diremos dónde cazarlo y cómo traer el trofeo.',
    ],
    sources: [
      ['Reglamento (UE) 2026/1383 de la Comisión, de 22 de junio de 2026 (DOUE L, 26/06/2026)', 'https://eur-lex.europa.eu/eli/reg/2026/1383/oj'],
      ['CITES · Apéndices I, II y III en vigor desde el 5 de marzo de 2026', 'https://cites.org/sites/default/files/esp/app/2026/S-Appendices-2026-03-05.pdf'],
    ],
    tags: ['union-europea', 'cites', 'sudafrica', 'bontebok'],
    country: 'caza-en-africa/sudafrica',
    programs: ['sudafrica-limpopo-programa-general', 'sudafrica-leones-y-bufalo-kalahari', 'sudafrica-limpopo-paquetes-en-lodge-de-lujo'],
  },
];

export const sectionOf = (slug) => sections.find((s) => s.slug === slug);
export const newsUrl = (n) => `noticias/${n.section}/${n.slug}`;
export const sectionUrl = (s) => `noticias/${s.slug ?? s}`;
export const tagUrl = (t) => `noticias/tema/${t}`;
export const sorted = () => [...news].sort((a, b) => b.date.localeCompare(a.date));
export const inSection = (slug) => sorted().filter((n) => n.section === slug);
export const withTag = (t) => sorted().filter((n) => n.tags.includes(t));
export const usedTags = () => Object.keys(tags).filter((t) => news.some((n) => n.tags.includes(t)));
export const fmtDate = (d) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d + 'T12:00:00Z'));

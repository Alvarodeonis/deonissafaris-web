// Guías largas de algunos países (sustituyen al texto SEO corto de seo-countries.json en la página del país)
// y de algún programa (se añaden al final de la ficha). Se pintan con SpeciesGuide.astro.
// Traducciones en src/i18n/text/<idioma>/89-paises.json. Precios de temporadas pasadas: «en la última tarifa publicada».
import { spainGuide, bowGuide } from './guides-espana-arco.js';
const M = 'media/images/';
const T = 'caza-en-asia/turquia/';
const A = 'caza-en-america/argentina/';

export const countryGuides = {
  'caza-en-europa/espana': spainGuide,
  'caza-en-asia/turquia': {
    heading: 'Guía de caza en Turquía',
    intro: 'Turquía es nuestro destino número uno para el jabalí. Hay batidas de invierno con ojeadores, caza nocturna casi todo el año, íbex bezoar en las montañas del sur y ciervo de Anatolia cerca de Ankara. Desde Madrid se llega en un día, con escala en Estambul.',
    hero: `${M}proyectos_166_img-20200131-wa0037.jpg`,
    facts: [
      ['2.990 €', 'desde, caza mixta'],
      ['8', 'reservas de jabalí'],
      ['+23 cm', 'media de colmillo'],
      ['Todo el año', 'caza nocturna'],
    ],
    map: {
      bbox: [25.5, 35, 45, 42.6],
      countries: ['Turkey'],
      names: { Turkey: 'Turquía' },
      pins: [
        { name: 'Batidas de jabalí en reservas', place: 'Concesiones de montaña', price: '3.790 €', lon: 33.6, lat: 41.1, href: `${T}turquia-batidas-jabali-caza-en-reservas`, img: `${M}proyectos_166_img-20200131-wa0037.jpg`, note: 'Del 15 de octubre al 15 de febrero' },
        { name: 'Jabalí: batida y rececho nocturno', place: 'Siete reservas, seis en exclusiva', price: '2.990 €', lon: 35.7, lat: 40.4, href: `${T}turquia-jabali-caza-mixta`, img: `${M}proyectos_100_turquia-caza-mixta.jpg`, note: 'Grupos de 4 a 7 cazadores' },
        { name: 'Jabalí VIP · caza nocturna', place: 'Ocho reservas', price: '750 €', lon: 28.6, lat: 37.9, href: `${T}turquia-jabali-vip-caza-nocturna`, img: `${M}proyectos_98_img-20210915-wa0098.jpg`, note: '120 cámaras en los cebaderos' },
        { name: 'Jabalí: programa estándar de caza nocturna', place: 'Ocho reservas', price: '6.750 €', lon: 30.2, lat: 37.3, href: `${T}turquia-jabali-paquetes-caza-nocturna`, img: 'img/turquia-jabali-paquetes/grupo-colmillos.jpg', note: 'Seis o diez machos a precio cerrado' },
        { name: 'Caza de jabalíes y pesca de atunes', place: 'Kusadasi', price: '750 €', lon: 27.3, lat: 37.86, href: `${T}turquia-jabalies-y-pesca-de-atunes`, img: `${M}proyectos_203_photo-2025-08-06-20-54-50.jpg`, note: 'Atunes de 50 a 250 kilos' },
        { name: 'Íbex bezoar', place: 'Sur y este de Turquía', price: '', lon: 31.4, lat: 37.0, href: `${T}turquia-ibex-bezoar`, img: `${M}proyectos_103_turquia-ibex-bezoar.jpg`, note: 'Trofeos de 100 a 110 cm' },
        { name: 'Ciervo de Anatolia', place: 'A 2,5 horas de Ankara', price: '', lon: 31.9, lat: 40.5, href: `${T}turquia-ciervo-de-anatolia`, img: `${M}proyectos_192_20201004_180738.jpg`, note: 'Se paga por el peso del trofeo' },
        { name: 'Jabalí con arco', place: 'Costa de Turquía', price: '2.250 €', lon: 28.9, lat: 36.8, href: 'caza-con-arco/turquia/turquia-arco-jabali', img: `${M}proyectos_153_turquia.jpg`, note: 'De mayo a octubre' },
      ],
    },
    sections: [
      {
        h: 'Batidas de invierno',
        img: `${M}proyectos_166_img-20200131-wa0037.jpg`, alt: 'Batida de jabalí en la nieve, Turquía',
        p: [
          'Del 15 de octubre al 15 de febrero se cazan batidas en concesiones de montaña, con ojeadores y guías locales que cuidan la zona el resto del año. Van grupos de 8 a 14 cazadores. Cuatro días de caza y cinco noches cuestan 3.790 € por cazador si el grupo es de 10 o más; con 8, 4.390 €.',
          'Las hembras y los machos de menos de 20 cm no se pagan. Un macho de 20 a 23,9 cm cuesta 390 € y uno de 24 cm o más, 690 €. Un buen grupo vuelve con unos 40 jabalíes en cuatro días.',
        ],
        link: ['Ver las batidas en reservas', `${T}turquia-batidas-jabali-caza-en-reservas`],
      },
      {
        h: 'Batida de día, rececho de noche',
        img: `${M}proyectos_100_turquia-caza-mixta.jpg`, alt: 'Jabalí de la caza mixta en Turquía',
        p: [
          'Es el programa para grupos pequeños, de 4 a 7 cazadores, de octubre a febrero. Se hacen dos o tres batidas de día y tres o cuatro noches de rececho en 2×1, con visores nocturnos Hikmicro y Toyota Hilux. Son 2.990 € por cazador, con cinco noches de hotel.',
          'Se caza en siete reservas, seis de ellas en exclusiva. De noche, un macho de 19,1 a 23,9 cm cuesta 1.190 € y uno de más de 24 cm, 1.390 €.',
        ],
        link: ['Ver la caza mixta', `${T}turquia-jabali-caza-mixta`],
      },
      {
        h: 'Noches de primavera y verano',
        img: 'img/turquia-jabali-paquetes/grupo-colmillos.jpg', alt: 'Colmillos de jabalí de una semana de caza nocturna en Turquía',
        p: [
          'La caza nocturna se hace todo el año, pero de marzo a septiembre es cuando más jabalíes entran a los cebaderos. Las ocho reservas tienen 120 cámaras que dicen qué machos vienen y a qué hora, así que el guía sabe dónde sentarle cada noche.',
          'Hay dos formas de pagarla. En el programa VIP son 750 € por cazador y cada macho según su colmillo: 1.190 € de 20 a 24 cm y 1.490 € por encima, con un mínimo de 6 machos en 1×1 o de 4 en 2×1. En el programa estándar el precio es cerrado: 6 machos de 20 cm o más por 6.750 €, o 10 por 10.750 €. Si no hay ocasión de disparar a alguno, se devuelven 800 € por jabalí.',
        ],
        cards: [
          ['Jabalí VIP · caza nocturna', '750 €', 'Siete días con cinco noches de caza; cada macho paga su tasa.', `${T}turquia-jabali-vip-caza-nocturna`],
          ['Programa estándar', '6.750 €', 'Seis machos de 20 cm o más, cinco días y pensión completa.', `${T}turquia-jabali-paquetes-caza-nocturna`],
        ],
      },
      {
        h: 'Jabalí y atunes en Kusadasi',
        img: `${M}proyectos_203_photo-2025-08-06-20-54-50.jpg`, alt: 'Atunes pescados en Kusadasi, Turquía',
        p: [
          'De marzo a octubre, en la costa del Egeo, se pasa la noche en el cebadero y la mañana en el mar. El yate es un Luhrs de 15 metros que sale con hasta cuatro pescadores, y se esperan dos o tres atunes por pescador y día, de 50 a 250 kilos. La salida cuesta 2.290 € al día por el barco entero.',
          'La caza es la misma que en el programa VIP: 750 € por cazador y los machos de más de 20 cm según su tarifa.',
        ],
        link: ['Ver jabalí y atunes', `${T}turquia-jabalies-y-pesca-de-atunes`],
      },
      {
        h: 'Íbex bezoar y ciervo de Anatolia',
        img: `${M}proyectos_103_turquia-ibex-bezoar.jpg`, alt: 'Íbex bezoar cazado en el sur de Turquía',
        p: [
          'El íbex bezoar se rececha a pie en el sur y el este del país, del 1 de septiembre al 31 de marzo; los mejores meses son noviembre y diciembre. Los trofeos van de 100 a 110 cm y casi todos los cazadores cobran el suyo. En la última tarifa publicada, el programa de cinco días costaba 4.000 € y el íbex, 15.000 €. Un aviso: en Turquía, un animal herido con sangre se da por cazado y se paga entero.',
          'El ciervo de Anatolia vive a dos horas y media de Ankara. Se busca en celo o en invierno, cuando los machos se juntan, y se paga por el peso de la cuerna: de 6.500 € hasta 10 kg a 14.500 € por encima de 13 kg. Se combina bien con el jabalí.',
        ],
        link: ['Ver el íbex bezoar', `${T}turquia-ibex-bezoar`],
      },
      {
        h: 'Con arco, en la costa',
        img: `${M}proyectos_153_turquia.jpg`, alt: 'Jabalí cazado con arco en Turquía',
        p: [
          'De mayo a octubre, en zonas de paso cerca de las ciudades de la costa, cada noche hay varias ocasiones de tiro a 10-50 metros. Cuatro noches cuestan 3.495 € a un cazador solo y 2.250 € por cazador en grupos de cuatro o más. El primer macho de 18 cm está incluido, y también hasta 30 hembras y pequeños.',
          'Hace falta linterna roja o verde, térmico con telémetro y al menos 40 flechas con luminoso. Las cacerías con arco las organiza Álvaro de Onís, que es arquero.',
        ],
        link: ['Ver el jabalí con arco', 'caza-con-arco/turquia/turquia-arco-jabali'],
      },
    ],
    seasons: [
      { name: 'Batidas de jabalí en reservas', place: '15 oct – 15 feb', m: 'oo.......ooo', href: `${T}turquia-batidas-jabali-caza-en-reservas` },
      { name: 'Jabalí: batida y rececho nocturno', place: 'Octubre – febrero', m: 'oo.......ooo', href: `${T}turquia-jabali-caza-mixta` },
      { name: 'Jabalí VIP · caza nocturna', place: 'Todo el año', m: 'ooOOOOOOOooo', href: `${T}turquia-jabali-vip-caza-nocturna` },
      { name: 'Caza de jabalíes y pesca de atunes', place: 'Kusadasi · marzo – octubre', m: '..oooooooo..', href: `${T}turquia-jabalies-y-pesca-de-atunes` },
      { name: 'Íbex bezoar', place: '1 sep – 31 mar', m: 'ooo.....ooOO', href: `${T}turquia-ibex-bezoar` },
      { name: 'Jabalí con arco', place: 'Mayo – octubre', m: '....oooooo..', href: 'caza-con-arco/turquia/turquia-arco-jabali' },
    ],
    seasonNote: 'El ciervo de Anatolia se caza en celo y en invierno; las fechas se cierran con cada cazador.',
    tipsHeading: 'Antes de viajar a Turquía',
    tips: [
      { icon: 'papeles', h: 'Rifle y papeles', p: ['La documentación de caza cuesta 80 € y la importación del rifle, de 30 a 40 €. Le pedimos los datos de las armas con tiempo y lo tramitamos con el programa.'] },
      { icon: 'equipo', h: 'Las ópticas, en el maletín', p: ['En la escala de Estambul se han requisado prismáticos y visores que iban en la mochila de mano. Llévelos dentro del maletín del rifle.'] },
      { icon: 'noche', h: 'Caza de noche', p: ['Se tira desde el puesto o a rececho, a distancias cortas, con visor térmico o nocturno. Los guías llevan equipos Hikmicro y láseres.'] },
      { icon: 'trofeo', h: 'Propinas y colmillos', p: ['En la caza nocturna la propina es de 60 € por jabalí y la preparación de los colmillos, de 50 a 60 €. En las batidas se recomiendan 170 € por cazador para los ojeadores.'] },
    ],
    prices: {
      head: ['Trofeo', 'Modalidad', 'Programa', 'Precio'],
      linked: true,
      rows: [
        ['Macho de 20 a 23,9 cm', 'Batida', 'Batidas en reservas', '390 €', `${T}turquia-batidas-jabali-caza-en-reservas`],
        ['Macho de 24 cm o más', 'Batida', 'Batidas en reservas', '690 €', `${T}turquia-batidas-jabali-caza-en-reservas`],
        ['Macho de más de 19 cm', 'Batida', 'Caza mixta', '890 €', `${T}turquia-jabali-caza-mixta`],
        ['Macho de 19,1 a 23,9 cm', 'Noche', 'Caza mixta', '1.190 €', `${T}turquia-jabali-caza-mixta`],
        ['Macho de más de 24 cm', 'Noche', 'Caza mixta', '1.390 €', `${T}turquia-jabali-caza-mixta`],
        ['Macho de 20 a 24 cm', 'Noche', 'Jabalí VIP', '1.190 €', `${T}turquia-jabali-vip-caza-nocturna`],
        ['Macho de más de 24 cm', 'Noche', 'Jabalí VIP', '1.490 €', `${T}turquia-jabali-vip-caza-nocturna`],
        ['Jabalí adicional de 20 cm o más', 'Noche', 'Programa estándar', '1.000 €', `${T}turquia-jabali-paquetes-caza-nocturna`],
        ['Macho de 18 cm o más (el primero, incluido)', 'Arco', 'Jabalí con arco', '900 €', 'caza-con-arco/turquia/turquia-arco-jabali'],
        ['Íbex bezoar', 'Rececho', 'Íbex bezoar', '15.000 €', `${T}turquia-ibex-bezoar`],
        ['Ciervo de Anatolia hasta 10 kg', 'Rececho', 'Ciervo de Anatolia', '6.500 €', `${T}turquia-ciervo-de-anatolia`],
      ],
      note: 'Precio por animal, aparte del programa. Las hembras y los machos pequeños no se pagan. El íbex y el ciervo son de la última tarifa publicada: pídanos la de este año.',
    },
    faq: [
      { q: '¿Cuánto cuesta cazar jabalí en Turquía?', a: 'Desde 2.990 € por cazador en la caza mixta de cuatro días, más los machos grandes que se cobren. Las batidas en reservas cuestan 3.790 € con grupos de 10 o más, y el programa nocturno estándar, 6.750 € con seis machos incluidos.' },
      { q: '¿En qué época se caza el jabalí?', a: 'Las batidas, de mediados de octubre a mediados de febrero. La caza nocturna, todo el año, y mejor de marzo a septiembre.' },
      { q: '¿Qué tamaño tienen los colmillos?', a: 'En las últimas temporadas la media ha pasado de 23 cm, con navajas de hasta 30 y 31 cm.' },
      { q: '¿Se paga el jabalí herido?', a: 'En la caza mixta, un jabalí herido cuesta 590 €. Con el íbex bezoar, un animal herido con sangre se paga como cazado.' },
      { q: '¿Puedo ir con acompañante?', a: 'Sí. En la caza nocturna, el acompañante paga 690 € en habitación compartida y 990 € en individual.' },
    ],
  },

  'caza-en-america/argentina': {
    heading: 'Guía de caza en Argentina',
    intro: 'En Argentina la berrea llega en marzo, cuando en España faltan seis meses para la siguiente. Organizamos ciervo colorado en La Pampa y en los Andes, jabalí con perros y en espera, antílope negro, ciervo axis y búfalo. Se habla español y se duerme en estancias y casas de cazadores.',
    hero: `${M}proyectos_193_andes.jfif`,
    facts: [
      ['200 €', 'día de caza en Buenos Aires'],
      ['Mar – abr', 'berrea'],
      ['+195 CIC', 'media en los Andes'],
      ['22.000 ha', 'fincas en La Pampa'],
    ],
    map: {
      bbox: [-76, -50, -52, -26],
      countries: ['Argentina'],
      names: { Argentina: 'Argentina' },
      pins: [
        { name: 'Ciervo en los Andes', place: 'Esquel, Patagonia', price: '', lon: -71.3, lat: -42.9, href: `${A}argentina-ciervo-en-los-andes`, img: `${M}proyectos_193_andes.jfif`, note: '15 de marzo al 15 de abril' },
        { name: 'Jabalíes y ciervos en La Pampa', place: 'A 100 km de Santa Rosa', price: '', lon: -65.2, lat: -37.3, href: `${A}argentina-jabalies-y-ciervos-en-la-pampa`, img: `${M}proyectos_71_argentina jabalies en la pampa.jpg`, note: 'Dos fincas con más de 22.000 ha' },
        { name: 'Programa general', place: 'Provincia de La Pampa', price: '', lon: -65.6, lat: -35.9, href: `${A}argentina-programa-general`, img: `${M}proyectos_72_argentina programa general.jpg`, note: 'Ciervo, búfalo, antílope negro y puma' },
        { name: 'Chanchos y antílopes', place: 'Provincia de Buenos Aires', price: '200 €', lon: -60.6, lat: -35.6, href: `${A}argentina-chanchos-y-antilopes`, img: `${M}proyectos_70_argentina chanchos y antilopes.jpg`, note: 'Mediados de abril a finales de julio' },
      ],
    },
    sections: [
      {
        h: 'Ciervo colorado en los Andes',
        img: `${M}proyectos_193_andes.jfif`, alt: 'Ciervo colorado en la cordillera de los Andes, Argentina',
        p: [
          'Cerca de Esquel, en la Patagonia, cazamos en una finca de 4.500 hectáreas en plena cordillera, a 15 minutos del aeropuerto. Los ciervos se recechan del 15 de marzo al 15 de abril y la media de los trofeos supera los 195 puntos CIC. Se duerme en una casa restaurada de los primeros colonos galeses.',
          'En la última tarifa publicada, el día de caza costaba 500 € con pensión completa. Un ciervo de hasta 200 puntos, 2.500 €; de 200 a 220, 100 € más por cada punto, y por encima de 220, 4.500 € más 200 € por punto. Un ciervo selectivo, 800 €.',
        ],
        link: ['Ver el ciervo en los Andes', `${A}argentina-ciervo-en-los-andes`],
      },
      {
        h: 'La Pampa: ciervo y jabalí',
        img: `${M}proyectos_71_argentina jabalies en la pampa.jpg`, alt: 'Jabalí cazado de noche en La Pampa, Argentina',
        p: [
          'En la provincia de La Pampa la berrea es en marzo y abril. En el programa general, el ciervo de hasta 180 puntos CIC costaba 1.950 € y el de más de 200, 3.200 €, con días de caza a 300 € y alojamiento en casa de estancia. En el mismo viaje se pueden cazar gamo, ciervo axis, búfalo, antílope negro y carneros.',
          'A 100 km de Santa Rosa hay dos fincas que suman más de 22.000 hectáreas, con 1.000 hectáreas malladas para el jabalí, más de 30 torretas con cebo y una rehala de 10 podencos españoles. El paquete de cochinos, de cinco días, incluía tres machos de más de 15 cm y cuatro hembras o jóvenes por 2.900 €.',
        ],
        cards: [
          ['Programa general', '300 € / día', 'Ciervo colorado, gamo, búfalo, antílope negro y puma, en casa de estancia.', `${A}argentina-programa-general`],
          ['Jabalíes y ciervos en La Pampa', '2.900 €', 'Paquete de cochinos: cinco días, cuatro de caza.', `${A}argentina-jabalies-y-ciervos-en-la-pampa`],
        ],
      },
      {
        h: 'Chanchos y antílopes cerca de Buenos Aires',
        img: `${M}proyectos_70_argentina chanchos y antilopes.jpg`, alt: 'Antílope negro cazado en la provincia de Buenos Aires',
        p: [
          'A 250 km de la capital, en bañados, lagunas y sembrados, se cazan chanchos, antílope negro, ciervo axis y carneros, de mediados de abril a finales de julio. Es nuestra tarifa más reciente en Argentina: 200 € por día con guía, 600 € cada chancho y 1.100 € el antílope negro, sin límite de tamaño.',
          'El alojamiento corre por cuenta del cazador, así que puede elegir hotel. Se pueden alquilar armas por 100 € al día, y el caballo y los perros cuestan 120 € por persona.',
        ],
        link: ['Ver chanchos y antílopes', `${A}argentina-chanchos-y-antilopes`],
      },
      {
        h: 'Puma y caza menor',
        img: `${M}proyectos_72_argentina programa general.jpg`, alt: 'Puma cazado en Argentina',
        p: [
          'El puma se caza con perros en La Pampa y en la cordillera. Es caro y no siempre se puede exportar: en el programa general costaba 9.000 €, y en los Andes, sin CITES, 2.000 €. Pregúntenos antes de contar con él.',
          'En las fincas de La Pampa hay palomas y tórtolas, a 50 € por escopeta y día más los cartuchos, y de vuelta a Buenos Aires se puede hacer una tirada de acuáticas.',
        ],
        link: ['Ver el programa general', `${A}argentina-programa-general`],
      },
    ],
    seasons: [
      { name: 'Ciervo en los Andes', place: 'Esquel · 15 mar – 15 abr', m: '..OO........', href: `${A}argentina-ciervo-en-los-andes` },
      { name: 'Programa general', place: 'La Pampa · berrea en marzo y abril', m: '..OO........', href: `${A}argentina-programa-general` },
      { name: 'Jabalíes y ciervos en La Pampa', place: 'Abril – julio', m: '...oooo.....', href: `${A}argentina-jabalies-y-ciervos-en-la-pampa` },
      { name: 'Chanchos y antílopes', place: 'Buenos Aires · abril – julio', m: '...oooo.....', href: `${A}argentina-chanchos-y-antilopes` },
    ],
    tipsHeading: 'Antes de viajar a Argentina',
    tips: [
      { icon: 'equipo', h: 'Llevar rifle o no', p: ['En La Pampa, el programa general incluye los rifles sin coste, y en Buenos Aires se alquilan por 100 € al día. Viajar sin armas ahorra papeles y facturación.'] },
      { icon: 'trofeo', h: 'Pagar por puntos', p: ['El ciervo se paga según su puntuación CIC. Si busca un trofeo concreto, díganoslo antes: en los Andes, entre un ciervo de 199 puntos y uno de 221 hay más de 2.000 € de diferencia.'] },
      { icon: 'papeles', h: 'Exportar el trofeo', p: ['Los certificados para exportar los trofeos no van incluidos en ningún programa. Le decimos lo que cuestan antes de que reserve.'] },
      { icon: 'forma', h: 'Otoño austral', p: ['La berrea coincide con el otoño de allí: mañanas frías y días templados. Para el jabalí de junio y julio, lleve ropa de abrigo para las esperas.'] },
    ],
    prices: {
      head: ['Trofeo', 'Zona', 'Programa', 'Precio'],
      linked: true,
      rows: [
        ['Ciervo colorado hasta 180 CIC', 'La Pampa', 'Programa general', '1.950 €', `${A}argentina-programa-general`],
        ['Ciervo colorado de más de 200 CIC', 'La Pampa', 'Programa general', '3.200 €', `${A}argentina-programa-general`],
        ['Ciervo hasta 200 CIC', 'Andes', 'Ciervo en los Andes', '2.500 €', `${A}argentina-ciervo-en-los-andes`],
        ['Venado', 'La Pampa', 'Jabalíes y ciervos', '1.800 €', `${A}argentina-jabalies-y-ciervos-en-la-pampa`],
        ['Jabalí macho', 'La Pampa', 'Jabalíes y ciervos', '650 €', `${A}argentina-jabalies-y-ciervos-en-la-pampa`],
        ['Chancho (sin límite de tamaño)', 'Buenos Aires', 'Chanchos y antílopes', '600 €', `${A}argentina-chanchos-y-antilopes`],
        ['Antílope negro (sin límite de tamaño)', 'Buenos Aires', 'Chanchos y antílopes', '1.100 €', `${A}argentina-chanchos-y-antilopes`],
        ['Ciervo axis (según finca)', 'Buenos Aires', 'Chanchos y antílopes', '1.400 € a 2.400 €', `${A}argentina-chanchos-y-antilopes`],
        ['Búfalo de agua', 'La Pampa', 'Jabalíes y ciervos', '2.300 €', `${A}argentina-jabalies-y-ciervos-en-la-pampa`],
        ['Gamo', 'La Pampa', 'Programa general', '1.500 €', `${A}argentina-programa-general`],
      ],
      note: 'Precio por animal, aparte de los días de caza. Chanchos y antílopes es la tarifa de 2025; el resto es la última tarifa publicada. Pídanos la actual por WhatsApp.',
    },
    faq: [
      { q: '¿Cuánto cuesta cazar en Argentina?', a: 'Los días de caza van de 200 € en Buenos Aires a 500 € en los Andes, y cada animal se paga aparte. Con la última tarifa, cinco días en La Pampa con un ciervo de hasta 180 puntos rondaban los 3.500 €, sin vuelos.' },
      { q: '¿Dónde están los ciervos más grandes?', a: 'En los Andes, cerca de Esquel: la media de los trofeos supera los 195 puntos CIC.' },
      { q: '¿Cuándo se caza el jabalí?', a: 'De abril a julio, en La Pampa y en la provincia de Buenos Aires.' },
      { q: '¿Tengo que llevar mi rifle?', a: 'No hace falta. En La Pampa y en Buenos Aires puede usar o alquilar el de la finca.' },
    ],
  },
};

// Guías dentro de una ficha de programa. La del Marco Polo de Tayikistán es la página principal
// para «caza Marco Polo»: la enlazan la especie (cabras y carneros), Kirguizia y las dos páginas de país.
export const programGuides = {
  'tayikistan-marco-polo': {
    heading: 'Guía de caza del Marco Polo',
    intro: 'El Marco Polo es el carnero salvaje más grande del mundo y vive por encima de los 3.500 metros, en el Pamir y el Tian Shan. Lo organizamos en Tayikistán y en Kirguizia. Aquí tiene las dos opciones, con temporadas, precios y lo que hay que preparar.',
    hero: `${M}proyectos_96_img-20230628-wa0027.jpg`,
    facts: [
      ['100 %', 'éxito en Tayikistán, 12 años'],
      ['55-56″', 'trofeo medio'],
      ['4.000 m', 'rececho final'],
      ['2', 'países: Tayikistán y Kirguizia'],
    ],
    map: {
      bbox: [66, 35.5, 81, 44.5],
      countries: ['Tajikistan', 'Kyrgyzstan'],
      names: { Tajikistan: 'Tayikistán', Kyrgyzstan: 'Kirguizia' },
      pins: [
        { name: 'Marco Polo', place: 'Pamir, Tayikistán', price: '', lon: 73.9, lat: 38.2, href: 'caza-en-asia/tayikistan/tayikistan-marco-polo', img: `${M}proyectos_96_tayikistan.jpg`, note: 'Diez días, ocho de caza' },
        { name: 'Marco Polo', place: 'Tian Shan, Kirguizia', price: '', lon: 76.0, lat: 40.9, href: 'caza-en-asia/kirguizia/kirguizia-marco-polo', img: `${M}proyectos_83_kirguizia marco polo.jpg`, note: 'A caballo, siete días de caza' },
      ],
    },
    sections: [
      {
        h: 'Tayikistán: el Pamir',
        img: `${M}proyectos_96_img-20230628-wa0031.jpg`, alt: 'Marco Polo cazado en el Pamir, Tayikistán',
        p: [
          'Se vuela a Dusambé por Estambul, con dos vuelos a la semana, y de allí a Jorog en 45 minutos. Desde Jorog quedan seis horas de coche hasta el campamento, una casa de madera con generador a entre 3.600 y 4.000 metros.',
          'Cada mañana se recorren los valles en todoterreno buscando los rebaños con prismáticos. Cuando aparece un buen macho se entra andando, y el disparo suele ser de 300 a 400 metros. Aquí no se usan caballos. En los últimos 12 años nadie ha vuelto sin su Marco Polo: los trofeos medios miden de 55 a 56 pulgadas y cada temporada salen machos de 60 a 62.',
        ],
      },
      {
        h: 'Kirguizia: a caballo en el Tian Shan',
        img: `${M}proyectos_83_kirguizia marco polo.jpg`, alt: 'Marco Polo cazado en el Tian Shan, Kirguizia',
        p: [
          'El cazadero está a 400-450 km de Bishkek. Se caza a caballo entre 3.000 y 3.500 metros y se duerme en yurtas o cabañas; el campamento base tiene luz. El segundo día se dedica a aclimatarse y a probar los rifles.',
          'La temporada va del 15 de agosto al 1 de marzo, pero lo mejor es del 15 de octubre al 30 de noviembre. En diciembre las noches bajan a 25 grados bajo cero.',
        ],
        link: ['Ver el Marco Polo en Kirguizia', 'caza-en-asia/kirguizia/kirguizia-marco-polo'],
      },
      {
        h: '¿Tayikistán o Kirguizia?',
        img: `${M}proyectos_96_img-20230628-wa0025.jpg`, alt: 'Cazadores con un Marco Polo en la nieve del Pamir',
        p: [
          'Tayikistán es la apuesta segura por el trofeo: el éxito es total y los machos son más grandes, pero cuesta más y se camina más alto. Kirguizia es más barata y se caza a caballo, lo que ayuda a quien no se vea para recechos largos por encima de 4.000 metros.',
          'Con las últimas tarifas publicadas, en Tayikistán la caza costaba 20.000 € y el Marco Polo de unas 55 pulgadas, 18.000 €: 38.000 € en total. En Kirguizia, el programa con un Marco Polo y el CITES incluidos era de 20.000 €. En los dos países se puede sumar un íbex: 6.000 € en Tayikistán y 2.500 € en Kirguizia.',
        ],
      },
      {
        h: 'Forma física y equipo',
        img: `${M}proyectos_96_img-20230628-wa0030.jpg`, alt: 'Marco Polo en la nieve del Pamir',
        p: [
          'Merece la pena empezar a andar por el monte tres o cuatro meses antes, con mochila y cuestas. La altura se nota en todos, y quien llega entrenado aprovecha mejor los días.',
          'En noviembre se pasa de 10 grados de día a 15 bajo cero de noche. Lleve un buen saco de dormir, ropa térmica, telescopio con trípode y gafas de sol. Para el rifle, un calibre de trayectoria tensa que usted domine a 400 metros.',
        ],
        link: ['Leer la guía de calibres', 'guias/calibres-de-caza'],
      },
    ],
    seasons: [
      { name: 'Marco Polo', place: 'Tayikistán · 1 sep – 15 dic, febrero y marzo', m: '.oo.....oooo', href: 'caza-en-asia/tayikistan/tayikistan-marco-polo' },
      { name: 'Marco Polo', place: 'Kirguizia · 15 ago – 1 mar', m: 'oo.....ooOOo', href: 'caza-en-asia/kirguizia/kirguizia-marco-polo' },
    ],
    prices: {
      head: ['Concepto', 'País', 'Programa', 'Precio'],
      linked: true,
      rows: [
        ['Caza, desde Dusambé', 'Tayikistán', 'Marco Polo', '20.000 €', 'caza-en-asia/tayikistan/tayikistan-marco-polo'],
        ['Marco Polo (unas 55 pulgadas)', 'Tayikistán', 'Marco Polo', '18.000 €', 'caza-en-asia/tayikistan/tayikistan-marco-polo'],
        ['Marco Polo de más de 60 pulgadas', 'Tayikistán', 'Marco Polo', '38.000 €', 'caza-en-asia/tayikistan/tayikistan-marco-polo'],
        ['Íbex', 'Tayikistán', 'Marco Polo', '6.000 €', 'caza-en-asia/tayikistan/tayikistan-marco-polo'],
        ['Programa con 1 Marco Polo y CITES, desde Bishkek', 'Kirguizia', 'Marco Polo', '20.000 €', 'caza-en-asia/kirguizia/kirguizia-marco-polo'],
        ['Segundo Marco Polo', 'Kirguizia', 'Marco Polo', '20.000 €', 'caza-en-asia/kirguizia/kirguizia-marco-polo'],
        ['Íbex', 'Kirguizia', 'Marco Polo', '2.500 €', 'caza-en-asia/kirguizia/kirguizia-marco-polo'],
      ],
      note: 'Últimas tarifas publicadas (Tayikistán, 2024; Kirguizia, 2022). Pídanos la de esta temporada por WhatsApp.',
    },
    faq: [
      { q: '¿Cuánto cuesta cazar un Marco Polo?', a: 'Con la última tarifa publicada, unos 38.000 € en Tayikistán (caza y trofeo de unas 55 pulgadas) y 20.000 € en Kirguizia, con el CITES incluido. Los vuelos van aparte.' },
      { q: '¿Dónde salen los Marco Polo más grandes?', a: 'En el Pamir de Tayikistán, donde cada temporada se cazan machos de 60 a 62 pulgadas.' },
      { q: '¿Se puede traer el trofeo a España?', a: 'Sí, con CITES y permiso de importación a la Unión Europea, que se gestionan junto con la cacería.' },
      { q: '¿Cuántos días hacen falta?', a: 'Diez días en Tayikistán, con ocho de caza. En Kirguizia, once o doce, con siete de caza.' },
      { q: '¿Puedo ir con acompañante?', a: 'En Kirguizia, sí: el acompañante paga 2.000 € desde Bishkek.' },
    ],
  },
};

// Fichas que enlazan a una guía de otra página (p. ej. el Marco Polo de Kirguizia a la guía principal).
export const guideLinksTo = {
  'kirguizia-marco-polo': ['Guía de caza del Marco Polo: Tayikistán y Kirguizia, temporadas y precios', 'caza-en-asia/tayikistan/tayikistan-marco-polo#guia'],
};
// Guía larga en la página de una categoría (la de arco, para «caza con arco»).
export const categoryGuides = { 'caza-con-arco': bowGuide };
// Fichas de un país o una categoría con guía larga: enlazan a ella (si no tienen ya otra guía).
export const guideLinkFor = (p) => guideLinksTo[p.slug]
  ?? (p.category === 'caza-con-arco' ? ['Guía de caza con arco: los nueve destinos, temporadas y precios', 'caza-con-arco#guia']
  : p.category === 'caza-en-europa' && p.country === 'espana' ? ['Guía de caza en España: especies, temporadas, precios y licencias', 'caza-en-europa/espana#guia'] : null);

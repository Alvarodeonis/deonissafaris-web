// Guías largas de España (página del país) y de la caza con arco (página de la categoría).
// Se pintan con SpeciesGuide.astro. Traducciones en src/i18n/text/<idioma>/96-espana-arco.json.
// Precios sacados de las fichas (src/data/catalog/espana-*.json y *-arco-*.json): si cambia uno allí, cámbielo aquí.
const M = 'media/images/';
const E = 'caza-en-europa/espana/';
const AE = 'caza-con-arco/espana/';

export const spainGuide = {
  heading: 'Guía de caza en España',
  intro: 'Somos de Madrid y la caza en España es la que mejor conocemos. Organizamos el macho montés de Gredos, el rebeco del Pirineo y de la cordillera Cantábrica, el boc balear de Mallorca y venados, muflones, corzos y jabalíes en una finca a una hora de Madrid. Si viene de fuera, le tramitamos la licencia y le recogemos en el aeropuerto.',
  hero: `${M}proyectos_117_gredos-finca-privada.jpg`,
  facts: [
    ['150 €', 'día de caza, desde'],
    ['1 hora', 'de Madrid a la finca'],
    ['+79 cm', 'machos monteses de Gredos'],
    ['6', 'especies de caza mayor'],
  ],
  map: {
    bbox: [-9.5, 36, 4.4, 43.9],
    countries: ['Spain'],
    names: { Spain: 'España' },
    pins: [
      { name: 'Macho montés en Gredos, finca privada', place: 'Sierra de Gredos, Ávila', price: '7.900 €', lon: -5.15, lat: 40.25, href: `${E}espana-macho-montes-gredos-finca-privada`, img: `${M}proyectos_117_img_0429.jpg`, note: 'Septiembre a marzo, con caballerías' },
      { name: 'Grandes venados en finca privada', place: 'A una hora de Madrid', price: '450 €', lon: -2.95, lat: 40.75, href: `${E}espana-grandes-venados`, img: `${M}proyectos_179_306ccda2-cb4c-4dec-8144-cd13b475dcd7.jpg`, note: 'Berrea a finales de septiembre' },
      { name: 'Grandes muflones en finca privada', place: 'A una hora de Madrid', price: '450 €', lon: -2.7, lat: 40.95, href: `${E}espana-grandes-muflones`, img: `${M}proyectos_179_4b190833-0822-4c5f-9b67-113257409607.jpg`, note: 'Rececho en celo, octubre y noviembre' },
      { name: 'Grandes corzos en finca privada', place: 'A una hora de Madrid', price: '150 €', lon: -3.2, lat: 40.55, href: `${E}espana-grandes-corzos`, img: `${M}proyectos_179_e64c8ad7-1d74-4106-b89c-e2f4b3ceb78b.jpg`, note: 'Del 1 de abril al 30 de octubre' },
      { name: 'Rebeco pirineo', place: 'Benasque y Pirineo catalán', price: '3.600 €', lon: 0.9, lat: 42.55, href: `${E}espana-rebeco-pirineo`, img: `${M}proyectos_119_rebeco-pirineo.jpg`, note: 'Mayo al 15 de junio' },
      { name: 'Rebeco cantábrico', place: 'Cordillera Cantábrica', price: '', lon: -5.0, lat: 43.1, href: `${E}espana-rebeco-cantabrico`, img: `${M}proyectos_120_rebeco-cantabrico.jpg`, note: 'Condiciones de esta temporada, a consultar' },
      { name: 'Boc balear', place: 'Mallorca', price: '1.800 €', lon: 2.85, lat: 39.7, href: `${E}espana-boc-balear`, img: `${M}proyectos_118_boc-balear.jpg`, note: 'Todo el año; mejor noviembre, marzo y abril' },
    ],
  },
  sections: [
    {
      h: 'Macho montés en Gredos',
      img: `${M}proyectos_117_img_0429.jpg`, alt: 'Macho montés cazado en una finca privada de la Sierra de Gredos',
      p: [
        'El macho montés de Gredos es el trofeo de montaña más buscado de España. Lo cazamos en una finca privada de la sierra, de septiembre a marzo, a pie y con caballerías por los canchales de granito. La caza dura dos o tres días y termina cuando se cobra el macho.',
        'Los días de caza cuestan 1.000 €. El macho de hasta 79 cm, 6.900 €, y el de más de 79 cm, 9.400 €. Después del macho se puede cazar una hembra, un ciervo o un jabalí. Le recogemos en el aeropuerto, y la casa rural de al lado se paga allí.',
      ],
      link: ['Ver el macho montés en Gredos', `${E}espana-macho-montes-gredos-finca-privada`],
    },
    {
      h: 'Venados y muflones de medalla',
      img: `${M}proyectos_179_306ccda2-cb4c-4dec-8144-cd13b475dcd7.jpg`, alt: 'Venado cazado en una finca privada cerca de Madrid',
      p: [
        'A una hora de Madrid trabajamos con una de las mejores fincas de España. Allí se busca el venado de oro: en berrea a finales de septiembre y en espera el resto de la temporada. El muflón se rececha en celo, en octubre y noviembre, y se espera el resto del año.',
        'El día de caza, con alojamiento en la finca, guarda, vehículo y pensión completa, cuesta 450 €. Un venado de hasta 190 puntos CIC, 3.500 €, y cada punto de más se paga aparte. El muflón de oro cuesta 3.500 € y los mayores, de 230 a 235 puntos, 8.200 €.',
      ],
      cards: [
        ['Grandes venados en finca privada', '450 € / día', 'Berrea a finales de septiembre y espera el resto de la temporada.', `${E}espana-grandes-venados`],
        ['Grandes muflones en finca privada', '450 € / día', 'Rececho en celo en octubre y noviembre; espera el resto del año.', `${E}espana-grandes-muflones`],
      ],
    },
    {
      h: 'Corzo y jabalí',
      img: `${M}proyectos_179_e64c8ad7-1d74-4106-b89c-e2f4b3ceb78b.jpg`, alt: 'Jabalí cazado en espera en una finca de España',
      p: [
        'En la misma finca se cazan grandes corzos del 1 de abril al 30 de octubre, a rececho o en espera, con un corzo de oro como objetivo. El día cuesta 150 € y el corzo de hasta 130 puntos, 1.500 €, más 100 € por cada punto de más.',
        'El jabalí se espera todo el año, pero siempre después de cobrar el venado o el muflón. Un macho de más de 5 cm de navaja cuesta 1.500 € en los programas de venado y muflón.',
      ],
      link: ['Ver los grandes corzos', `${E}espana-grandes-corzos`],
    },
    {
      h: 'Rebeco en el Pirineo y en la Cantábrica',
      img: `${M}proyectos_119_rebeco-pirineo.jpg`, alt: 'Rebeco cazado en el Pirineo',
      p: [
        'El rebeco pirenaico se caza en Benasque y en terrenos privados del Pirineo catalán, de mayo al 15 de junio, con cazadores profesionales de la zona. Son dos días de caza y 3.600 € sin límite de puntos. El alojamiento cuesta unos 60 € al día.',
        'El rebeco cantábrico es más pequeño y vive en la cordillera Cantábrica. Pregúntenos por las condiciones y las tarifas de esta temporada.',
      ],
      link: ['Ver el rebeco del Pirineo', `${E}espana-rebeco-pirineo`],
    },
    {
      h: 'Boc balear en Mallorca',
      img: `${M}proyectos_118_boc-balear.jpg`, alt: 'Boc balear, la cabra salvaje de Mallorca',
      p: [
        'El boc balear es la cabra salvaje de Mallorca y solo se caza allí. Se puede cazar todo el año, pero los mejores meses son noviembre, marzo y abril. El día de caza cuesta 150 € con guía y precinto.',
        'El trofeo representativo cuesta 1.800 €; el de bronce, 2.200 €; el de plata, 3.800 €, y el de oro, 4.500 €. Se reserva con 500 € de depósito, por orden de llegada.',
      ],
      link: ['Ver el boc balear', `${E}espana-boc-balear`],
    },
    {
      h: 'Con arco',
      img: `${M}proyectos_179_4b190833-0822-4c5f-9b67-113257409607.jpg`, alt: 'Muflón cazado en una finca de España',
      p: [
        'La finca de venados y muflones tiene puestos a 30-50 metros de los cebaderos, buenos para el arco. Con arco, el día cuesta 150 € y el venado de oro, 3.000 €. El macho montés de Gredos también se caza con arco: 1.000 € los días de caza y el macho desde 6.900 €.',
      ],
      link: ['Ver la caza con arco en España', 'caza-con-arco/espana'],
    },
  ],
  seasons: [
    { name: 'Macho montés en Gredos, finca privada', place: 'Septiembre – marzo', m: 'ooo.....ooOO', href: `${E}espana-macho-montes-gredos-finca-privada` },
    { name: 'Grandes venados en finca privada', place: 'Berrea a finales de septiembre', m: 'oo......Oooo', href: `${E}espana-grandes-venados` },
    { name: 'Grandes muflones en finca privada', place: 'Celo en octubre y noviembre', m: 'oo.......OOo', href: `${E}espana-grandes-muflones` },
    { name: 'Grandes corzos en finca privada', place: '1 abr – 30 oct', m: '...ooooooo..', href: `${E}espana-grandes-corzos` },
    { name: 'Rebeco pirineo', place: 'Mayo – 15 jun', m: '....oo......', href: `${E}espana-rebeco-pirineo` },
    { name: 'Boc balear', place: 'Todo el año', m: 'ooOOooooooOo', href: `${E}espana-boc-balear` },
  ],
  seasonNote: 'En venado y muflón, los meses de espera fuera del celo los fija la finca cada temporada.',
  tipsHeading: 'Si viene a cazar a España desde fuera',
  tips: [
    { icon: 'papeles', h: 'Licencia y seguro', p: ['En España hace falta licencia de caza de la comunidad autónoma y seguro de cazador. Para los cazadores extranjeros la tramitamos nosotros: en Gredos y en el Pirineo cuesta 100 €.'] },
    { icon: 'calibre', h: 'Su rifle o uno alquilado', p: ['Desde la Unión Europea se viaja con la Tarjeta Europea de Armas de Fuego; desde fuera, con un permiso de importación temporal que pedimos con tiempo. En Gredos y en el Pirineo puede alquilar rifle y munición por 120 €.'] },
    { icon: 'forma', h: 'Gredos es montaña', p: ['El macho montés se caza a pie y con caballerías por canchales de granito. Llegue en forma y con botas de montaña ya usadas.'] },
    { icon: 'trofeo', h: 'Carne y animales heridos', p: ['En la finca de venados y muflones la carne es de la finca, y un animal herido se paga como abatido, según la valoración del guarda.'] },
  ],
  prices: {
    head: ['Trofeo', 'Modalidad', 'Programa', 'Precio'],
    linked: true,
    rows: [
      ['Macho hasta 79 cm', 'Rececho', 'Macho montés en Gredos, finca privada', '6.900 €', `${E}espana-macho-montes-gredos-finca-privada`],
      ['Macho de más de 79 cm', 'Rececho', 'Macho montés en Gredos, finca privada', '9.400 €', `${E}espana-macho-montes-gredos-finca-privada`],
      ['Venado hasta 190 puntos CIC', 'Berrea o espera', 'Grandes venados en finca privada', '3.500 €', `${E}espana-grandes-venados`],
      ['Muflón medalla de oro', 'Rececho o espera', 'Grandes muflones en finca privada', '3.500 €', `${E}espana-grandes-muflones`],
      ['Muflón de 230 a 235 puntos', 'Rececho o espera', 'Grandes muflones en finca privada', '8.200 €', `${E}espana-grandes-muflones`],
      ['Corzo hasta 130 puntos', 'Rececho o espera', 'Grandes corzos en finca privada', '1.500 €', `${E}espana-grandes-corzos`],
      ['Jabalí de más de 5 cm', 'Espera', 'Grandes venados en finca privada', '1.500 €', `${E}espana-grandes-venados`],
      ['Rebeco pirineo sin límite de puntos', 'Rececho', 'Rebeco pirineo', '3.600 €', `${E}espana-rebeco-pirineo`],
      ['Boc balear representativo', 'Rececho', 'Boc balear', '1.800 €', `${E}espana-boc-balear`],
      ['Boc balear medalla de oro', 'Rececho', 'Boc balear', '4.500 €', `${E}espana-boc-balear`],
      ['Venado medalla de oro (181 CIC)', 'Arco', 'Ciervo en berrea o espera', '3.000 €', `${AE}espana-arco-ciervo-berrea-o-espera`],
    ],
    note: 'Precio por animal, aparte de los días de caza. Licencia, seguro y traslado a la finca van aparte.',
  },
  faq: [
    { q: '¿Cuánto cuesta cazar en España?', a: 'El día de caza va de 150 € a 450 € según la finca y el programa, y cada animal se paga aparte: un corzo desde 1.500 €, un venado de hasta 190 puntos 3.500 € y un macho montés de Gredos desde 6.900 €.' },
    { q: '¿Puede cazar en España un cazador extranjero?', a: 'Sí. Le tramitamos la licencia de caza y el seguro, le ayudamos con el permiso del rifle o se lo alquilamos, y le recogemos en el aeropuerto.' },
    { q: '¿Cuándo se caza el macho montés en Gredos?', a: 'De septiembre a marzo. Noviembre y diciembre, con el celo, son los mejores meses.' },
    { q: '¿Cuándo es la berrea en España?', a: 'A finales de septiembre. Es el mejor momento para el venado, aunque en la finca se caza en espera el resto de la temporada.' },
    { q: '¿Se puede cazar con arco en España?', a: 'Sí: macho montés en Gredos y venado, muflón y jabalí en una finca con puestos a 30-50 metros de los cebaderos.' },
  ],
};

const A = 'caza-con-arco/';

export const bowGuide = {
  heading: 'Guía de caza con arco',
  intro: 'Álvaro de Onís es arquero y organiza él mismo nuestras cacerías con arco. Solo vendemos destinos que conocemos en persona: fincas con puestos a 20-50 metros, animales que entran y profesionales que saben lo que es acercarse con un arco. Aquí están los nueve países, con temporadas y precios.',
  hero: `${M}proyectos_150_namibia.jpg`,
  whatsapp: 'bow',
  facts: [
    ['9', 'países con arco'],
    ['2.700 €', 'Namibia, seis días'],
    ['20-50 m', 'distancia de tiro'],
    ['Todo el año', 'jabalí en España'],
  ],
  map: {
    bbox: [-140, -47, 179, 72],
    countries: ['Spain', 'Turkey', 'Namibia', 'South Africa', 'Mozambique', 'Mauritania', 'Greenland', 'Canada', 'New Zealand'],
    names: { Spain: 'España', Turkey: 'Turquía', Namibia: 'Namibia', 'South Africa': 'Sudáfrica', Mozambique: 'Mozambique', Mauritania: 'Mauritania', Greenland: 'Groenlandia', Canada: 'Canadá', 'New Zealand': 'Nueva Zelanda' },
    pins: [
      { name: 'Caza con arco en Namibia', place: 'Dos fincas solo para arco', price: '2.700 €', lon: 17.4, lat: -22.4, href: `${A}namibia/namibia-caza-con-arco-africa`, img: `${M}proyectos_150_img_3222.jpg`, note: 'Mayo a noviembre' },
      { name: 'Paquetes en lodge de lujo', place: 'Limpopo, junto al Kruger', price: '3.500 €', lon: 30.6, lat: -24.2, href: `${A}sudafrica/sudafrica-arco-lodge-de-lujo`, img: `${M}proyectos_151_sudafrica.jpg`, note: '34 especies en 88.000 ha' },
      { name: 'Leones a la huella', place: 'Limpopo, junto al Kruger', price: '10.900 €', lon: 31.2, lat: -23.6, href: `${A}sudafrica/sudafrica-arco-leones`, img: `${M}proyectos_160_img_1034.jpg`, note: 'Con rastreadores nativos' },
      { name: 'Búfalos en el delta del Zambeze', place: 'Coutada 10, Marromeu', price: 'US$ 11.950', lon: 35.9, lat: -18.3, href: `${A}mozambique/mozambique-arco-bufalos`, img: `${M}proyectos_158_img_3287.jpg`, note: 'Mayo a noviembre' },
      { name: 'Facocheros', place: 'Sur de Mauritania', price: '3.500 €', lon: -15.6, lat: 17.2, href: `${A}mauritania/mauritania-arco-facochero`, img: `${M}proyectos_154_img_3151.jpg`, note: 'Noviembre a marzo' },
      { name: 'Macho montés en Gredos', place: 'Sierra de Gredos', price: '7.900 €', lon: -5.15, lat: 40.25, href: `${AE}espana-arco-macho-montes`, img: `${M}proyectos_157_macho-montes.png`, note: 'Septiembre a marzo' },
      { name: 'Ciervo en berrea o espera', place: 'A una hora de Madrid', price: '150 €', lon: -3.0, lat: 40.8, href: `${AE}espana-arco-ciervo-berrea-o-espera`, img: `${M}proyectos_179_b2dca511-76e4-40ad-9fd0-dc4f3f9c1d82.jpg`, note: 'Puestos a 30-50 m' },
      { name: 'Jabalí: esperas y rececho nocturnos', place: 'Costa de Turquía', price: '2.250 €', lon: 30.0, lat: 37.0, href: `${A}turquia/turquia-arco-jabali`, img: `${M}proyectos_153_turquia.jpg`, note: 'Mayo a octubre' },
      { name: 'Buey almizclero', place: 'Kangerlussuaq', price: '6.000 €', lon: -50.7, lat: 67.0, href: `${A}groenlandia/groenlandia-arco-muskox`, img: `${M}proyectos_152_muskox arco.png`, note: 'Julio a septiembre' },
      { name: 'Osos negros en Quebec', place: 'Gaspé y New Brunswick', price: '3.500 €', lon: -66.5, lat: 48.4, href: `${A}canada/canada-arco-osos-negros`, img: `${M}proyectos_156_osos negros.jpg`, note: '20 de mayo al 20 de junio' },
      { name: 'Alce en el Yukón', place: 'Río Nisling', price: 'US$ 28.500', lon: -137.5, lat: 62.6, href: `${A}canada/yukon-arco-alce`, img: `${M}proyectos_174_foto 6-2-18 11 12 08as.jpg`, note: 'Septiembre' },
      { name: 'Los ciervos más grandes del mundo', place: 'Isla Sur', price: 'US$ 640', lon: 170.5, lat: -43.9, href: `${A}nueva-zelanda/nueva-zelanda-arco-ciervos`, img: `${M}proyectos_180_proyectos_148_nueva-zelanda.jpg`, note: 'Berrea en marzo y abril' },
    ],
  },
  sections: [
    {
      h: 'Namibia, el mejor primer viaje',
      img: `${M}proyectos_150_img_3222.jpg`, alt: 'Facochero cazado con arco en Namibia',
      p: [
        'Cazamos en dos fincas que solo admiten arco, a 40 km del aeropuerto de Windhoek. Se espera de día en charcas y saladeros, desde puestos a ras de suelo y treestands, y se tira a 20-45 metros.',
        'Seis días cuestan 2.700 € con lodge, cazador profesional, vehículo, un facochero y dos animales a elegir entre órix, hartebeest rojo y ñu. Se caza de mayo a noviembre, y septiembre, octubre y noviembre son los mejores meses.',
      ],
      link: ['Ver la caza con arco en Namibia', `${A}namibia/namibia-caza-con-arco-africa`],
    },
    {
      h: 'Sudáfrica: lodge, búfalo y león',
      img: `${M}proyectos_160_img_1034.jpg`, alt: 'Búfalo cazado con arco en Limpopo, Sudáfrica',
      p: [
        'En Limpopo, al lado del Parque Kruger, hay 88.000 hectáreas privadas con 34 especies y un lodge de lujo. Los paquetes van de 3.500 € (blesbok, impala, facochero y duiker) a 9.900 € por un búfalo de hasta 38 pulgadas.',
        'En otra finca de 60.000 hectáreas se caza a la huella con rastreadores nativos, que es lo que pocos ofrecen con arco: un león macho cuesta 10.900 € y león con búfalo, 19.900 €.',
      ],
      cards: [
        ['Paquetes en lodge de lujo', '3.500 €', 'Cuatro días de caza en 88.000 ha junto al Kruger.', `${A}sudafrica/sudafrica-arco-lodge-de-lujo`],
        ['Leones a la huella', '10.900 €', 'Cinco días con rastreadores nativos.', `${A}sudafrica/sudafrica-arco-leones`],
      ],
    },
    {
      h: 'Búfalo en Mozambique',
      img: `${M}proyectos_158_img_3287.jpg`, alt: 'Búfalo cazado con arco en el delta del Zambeze, Mozambique',
      p: [
        'En la Coutada 10 de Marromeu, en el delta del Zambeze, hay muchos búfalos y pajonales cerrados que dejan acercarse a distancia de arco. Es caza en abierto, del 1 de mayo al 30 de noviembre.',
        'Cinco días en 1×1 con un búfalo cuestan US$ 11.950, y siete días con dos búfalos, US$ 19.260. Desde Beira se llega en avioneta.',
      ],
      link: ['Ver el búfalo con arco', `${A}mozambique/mozambique-arco-bufalos`],
    },
    {
      h: 'Facocheros en Mauritania',
      img: `${M}proyectos_154_img_3151.jpg`, alt: 'Facochero cazado con arco en el sur de Mauritania',
      p: [
        'A 110 km de Nuakchot se rececha el facochero por la mañana y por la tarde, acercándose mientras come. Son cuatro días en 1×1, con campamento de lujo y cinco facocheros incluidos, por 3.500 €. Cada facochero más cuesta 350 €.',
        'La temporada va de noviembre a marzo, y la zona no tiene malaria.',
      ],
      link: ['Ver los facocheros con arco', `${A}mauritania/mauritania-arco-facochero`],
    },
    {
      h: 'Norteamérica y Groenlandia',
      img: `${M}proyectos_174_foto 6-2-18 11 12 08as.jpg`, alt: 'Alce cazado con arco en el Yukón, Canadá',
      p: [
        'En Quebec, el oso negro se espera desde puestos elevados del 20 de mayo al 20 de junio: cinco días con un oso cuestan 3.500 €, y se pueden cazar hasta tres. En el Yukón, junto al río Nisling, el alce se rececha en septiembre: diez días y un alce por US$ 28.500.',
        'En Groenlandia, cerca de Kangerlussuaq, el buey almizclero se caza de julio a septiembre. El paquete de tres o cuatro días cuesta 6.000 € e incluye el helicóptero para llegar a zonas lejos de la caza local.',
      ],
      cards: [
        ['Osos negros en Quebec', '3.500 €', 'Puestos elevados en Gaspé y New Brunswick.', `${A}canada/canada-arco-osos-negros`],
        ['Buey almizclero', '6.000 €', 'Tres o cuatro días, con helicóptero.', `${A}groenlandia/groenlandia-arco-muskox`],
      ],
    },
    {
      h: 'Nueva Zelanda y Turquía',
      img: `${M}proyectos_153_turquia.jpg`, alt: 'Jabalí cazado con arco de noche en Turquía',
      p: [
        'En la Isla Sur de Nueva Zelanda se cazan ciervo en berrea (marzo y abril), tahr y rebeco, con mucha densidad de animales. El día cuesta US$ 640 y cada trofeo se paga por puntos.',
        'En Turquía, de mayo a octubre, el jabalí se espera y se rececha de noche en zonas de paso de la costa, con varias ocasiones de tiro cada noche. Cuatro noches cuestan de 2.250 € a 3.495 € según el grupo, con el primer macho de 18 cm incluido.',
      ],
      link: ['Ver el jabalí con arco en Turquía', `${A}turquia/turquia-arco-jabali`],
    },
    {
      h: 'Con arco en España',
      img: `${M}proyectos_179_b2dca511-76e4-40ad-9fd0-dc4f3f9c1d82.jpg`, alt: 'Venado cazado en una finca cerca de Madrid',
      p: [
        'A una hora de Madrid cazamos venado, muflón y grandes jabalíes en una finca con puestos a 30-50 metros de los cebaderos. El día cuesta 150 € y el venado de oro, 3.000 €. El jabalí se espera todo el año, después de cobrar el venado o el muflón.',
        'El macho montés de Gredos con arco es un reto serio: dos o tres días con guía y caballerías, 1.000 €, y el macho desde 6.900 €.',
      ],
      link: ['Ver la caza con arco en España', `${A}espana`],
    },
  ],
  seasons: [
    { name: 'Caza con arco en Namibia', place: 'Mayo – noviembre', m: '....ooooOOO.', href: `${A}namibia/namibia-caza-con-arco-africa` },
    { name: 'Búfalos en el delta del Zambeze', place: '1 may – 30 nov', m: '....ooooooo.', href: `${A}mozambique/mozambique-arco-bufalos` },
    { name: 'Facocheros', place: 'Mauritania · noviembre – marzo', m: 'ooo.......oo', href: `${A}mauritania/mauritania-arco-facochero` },
    { name: 'Osos negros en Quebec', place: '20 may – 20 jun', m: '....oo......', href: `${A}canada/canada-arco-osos-negros` },
    { name: 'Alce en el Yukón', place: 'Septiembre', m: '........o...', href: `${A}canada/yukon-arco-alce` },
    { name: 'Buey almizclero', place: 'Groenlandia · julio – septiembre', m: '......ooo...', href: `${A}groenlandia/groenlandia-arco-muskox` },
    { name: 'Los ciervos más grandes del mundo', place: 'Nueva Zelanda · enero – agosto', m: 'ooOOoooo....', href: `${A}nueva-zelanda/nueva-zelanda-arco-ciervos` },
    { name: 'Jabalí: esperas y rececho nocturnos', place: 'Turquía · mayo – octubre', m: '....oooooo..', href: `${A}turquia/turquia-arco-jabali` },
    { name: 'Macho montés en Gredos', place: 'Septiembre – marzo', m: 'ooo.....oooo', href: `${AE}espana-arco-macho-montes` },
    { name: 'Grandes jabalíes en espera', place: 'España · todo el año', m: 'oooooooooooo', href: `${AE}espana-arco-jabali-en-espera` },
  ],
  seasonNote: 'En Sudáfrica, pregúntenos qué meses van mejor para cada especie.',
  tipsHeading: 'Antes de un viaje de caza con arco',
  tips: [
    { icon: 'equipo', h: 'Potencia y flechas', p: ['Cada país pide una potencia mínima de arco y un peso mínimo de flecha, y para el búfalo y el león las exigencias son mayores. Antes de reservar le decimos lo que necesita su arco para la especie que busca.'] },
    { icon: 'papeles', h: 'Viajar con el arco', p: ['El arco no necesita los permisos de un rifle. Hay que revisar las condiciones de la aerolínea y, en algunos países, declararlo al entrar; le ayudamos con los papeles.'] },
    { icon: 'noche', h: 'De noche, en Turquía', p: ['Para el jabalí nocturno hace falta linterna roja o verde, térmico con telémetro y al menos 40 flechas con luminoso.'] },
    { icon: 'metodo', h: 'Practique a la distancia real', p: ['Entrene desde un puesto elevado y sentado, a 20-40 metros, que es como tirará en Namibia, en España y en Quebec.'] },
  ],
  prices: {
    head: ['Qué incluye', 'Destino', 'Programa', 'Precio'],
    linked: true,
    rows: [
      ['Seis días, un facochero y dos antílopes', 'Namibia', 'Caza con arco en Namibia', '2.700 €', `${A}namibia/namibia-caza-con-arco-africa`],
      ['Blesbok, impala, facochero y duiker gris', 'Sudáfrica', 'Paquetes en lodge de lujo', '3.500 €', `${A}sudafrica/sudafrica-arco-lodge-de-lujo`],
      ['Búfalo de hasta 38"', 'Sudáfrica', 'Paquetes en lodge de lujo', '9.900 €', `${A}sudafrica/sudafrica-arco-lodge-de-lujo`],
      ['León macho a la huella', 'Sudáfrica', 'Leones a la huella', '10.900 €', `${A}sudafrica/sudafrica-arco-leones`],
      ['Cinco días, un búfalo', 'Mozambique', 'Búfalos en el delta del Zambeze', 'US$ 11.950', `${A}mozambique/mozambique-arco-bufalos`],
      ['Cuatro días, cinco facocheros', 'Mauritania', 'Facocheros', '3.500 €', `${A}mauritania/mauritania-arco-facochero`],
      ['Cinco días, un oso negro', 'Canadá', 'Osos negros en Quebec', '3.500 €', `${A}canada/canada-arco-osos-negros`],
      ['Diez días, un alce', 'Canadá', 'Alce en el Yukón', 'US$ 28.500', `${A}canada/yukon-arco-alce`],
      ['Tres o cuatro días, un buey almizclero', 'Groenlandia', 'Buey almizclero', '6.000 €', `${A}groenlandia/groenlandia-arco-muskox`],
      ['Cuatro noches, grupo de cuatro o más', 'Turquía', 'Jabalí: esperas y rececho nocturnos', '2.250 €', `${A}turquia/turquia-arco-jabali`],
      ['Macho montés hasta 79 cm', 'España', 'Macho montés en Gredos', '6.900 €', `${AE}espana-arco-macho-montes`],
      ['Venado medalla de oro (181 CIC)', 'España', 'Ciervo en berrea o espera', '3.000 €', `${AE}espana-arco-ciervo-berrea-o-espera`],
    ],
    note: 'Precios por cazador. Vuelos, propinas y animales de más van aparte; cada ficha tiene la tarifa completa y una calculadora de presupuesto.',
  },
  faq: [
    { q: '¿Cuál es el mejor destino para un primer viaje de caza con arco?', a: 'Namibia. Son seis días en fincas solo para arco, con puestos a 20-45 metros, por 2.700 € con tres animales incluidos.' },
    { q: '¿Cuánto cuesta un viaje de caza con arco?', a: 'Desde 2.250 € por cuatro noches de jabalí en Turquía o 2.700 € por seis días en Namibia, sin vuelos. Un búfalo cuesta desde 9.900 € en Sudáfrica.' },
    { q: '¿Dónde se puede cazar con arco en España?', a: 'En Gredos, el macho montés, y en una finca a una hora de Madrid, venado, muflón y jabalí desde puestos a 30-50 metros.' },
    { q: '¿Se puede cazar búfalo con arco?', a: 'Sí, en Mozambique y en Sudáfrica. Le explicaremos la potencia y el peso de flecha mínimos que pide cada país.' },
    { q: '¿Puedo viajar con mi arco?', a: 'Sí, el arco no necesita los permisos de un rifle. Solo hay que revisar las condiciones de la aerolínea, y le ayudamos con ello.' },
    { q: '¿Quién organiza las cacerías con arco?', a: 'Álvaro de Onís, que es arquero. Puede escribirle por WhatsApp desde esta página.' },
  ],
};

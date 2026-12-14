// Guías largas y visuales por especie (sustituyen al texto SEO corto de seo-species.json).
// De momento solo en español: en los demás idiomas sigue saliendo el texto corto hasta que se traduzcan.
const M = 'media/images/';

export const speciesGuides = {
  antilopes: {
    heading: 'Caza de antílopes en África',
    // Mapa: dónde está cada programa (lon, lat aproximados de la zona de caza).
    map: {
      bbox: [9, -35.5, 42, -8],
      countries: ['Namibia', 'South Africa', 'Mozambique'],
      pins: [
        { name: 'Paquete Windhoek', place: 'Windhoek, Namibia', price: '3.200 €', lon: 17.0, lat: -21.9, href: 'caza-en-africa/namibia/namibia-paquete-windhoek', img: 'img/namibia-kudu.jpg', note: 'Seis días 1×1, siete trofeos' },
        { name: 'Paquete económico', place: 'Windhoek, Namibia', price: '1.800 €', lon: 18.3, lat: -22.6, href: 'caza-en-africa/namibia/namibia-paquete-economico', img: `${M}proyectos_52_captura de pantalla 2022-09-09 a las 16.21.49.png`, note: 'Cuatro días, órix y dos springbok' },
        { name: 'Caza con arco', place: 'Windhoek, Namibia', price: '2.700 €', lon: 16.5, lat: -23.3, href: 'caza-con-arco/namibia/namibia-caza-con-arco-africa', img: `${M}proyectos_150_namibia.jpg`, note: 'Dos fincas solo para arco' },
        { name: 'Extensión Kalahari', place: 'Kalahari, Namibia', price: '950 €', lon: 19.2, lat: -24.9, href: 'caza-en-africa/namibia/namibia-paquete-windhoek', img: `${M}proyectos_52_captura de pantalla 2022-09-09 a las 16.22.13.png`, note: 'Dos springbok y un blesbok' },
        { name: 'Lodge de lujo en Limpopo', place: 'Limpopo, Sudáfrica', price: '3.500 €', lon: 30.9, lat: -24.2, href: 'caza-en-africa/sudafrica/sudafrica-limpopo-paquetes-en-lodge-de-lujo', img: `${M}proyectos_62_img_7715.jpg`, note: 'Unas 34 especies, junto al Kruger' },
        { name: 'Coutada 10', place: 'Marromeu, Mozambique', price: 'US$ 15.250', lon: 35.9, lat: -18.4, href: 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias', img: `${M}proyectos_43_dscf3056.jpg`, note: 'Búfalo con antílopes, delta del Zambeze' },
      ],
    },
    // Tasas de abate de cada especie según el programa (las de Mozambique, en dólares).
    prices: {
      head: ['Especie', 'Namibia', 'Sudáfrica', 'Mozambique'],
      rows: [
        ['Kudu', '1.950 €', '3.900 €', '—'],
        ['Órix', '500 €', '2.300 €', '—'],
        ['Springbok', '350 €', '740 €', '—'],
        ['Impala', '600 €', '450 €', 'US$ 850'],
        ['Blesbok', '600 €', '500 €', '—'],
        ['Hartebeest', '700 €', '—', 'US$ 2.700'],
        ['Ñu azul', '1.000 €', '1.300 €', '—'],
        ['Ñu negro', '1.200 €', '1.300 €', '—'],
        ['Waterbuck', '1.800 €', '2.850 €', 'US$ 2.500'],
        ['Eland', '2.200 €', '5.450 €', 'US$ 5.000'],
        ['Nyala', '2.500 €', '2.700 €', 'US$ 4.500'],
        ['Sable', '4.500 €', '5.700 €', 'US$ 7.600'],
        ['Bushbuck', '—', '1.400 €', 'US$ 1.700'],
      ],
      note: 'Precio por animal abatido, además del paquete o de los días de caza.',
    },
    hero: `${M}proyectos_52_img00009-20110524-1100 - copia.jpg`,
    intro: 'Los antílopes son la caza más agradecida de África. Se cazan andando, a rececho, y en un mismo viaje se pueden juntar cinco o seis especies distintas. Los organizamos en Namibia, Sudáfrica y Mozambique, en cazaderos en los que hemos estado nosotros.',
    facts: [
      ['1.800 €', 'desde, con 5 trofeos'],
      ['3', 'países de África'],
      ['Feb – nov', 'temporada en Namibia'],
      ['Rifle y arco', 'las dos modalidades'],
    ],
    sections: [
      {
        h: 'Namibia, nuestro favorito',
        img: `${M}proyectos_52_img00009-20110524-1100 - copia.jpg`, alt: 'Cazador con un kudu en Namibia',
        p: [
          'A 40 km del aeropuerto de Windhoek hay unas 80.000 hectáreas de fincas abiertas. Se caza 1×1, un cazador con un profesional, y la temporada va de febrero a noviembre.',
          'Si quiere añadir animales, el kudu cuesta 1.950 €, el eland 2.200 €, el ñu negro 1.200 € y el waterbuck 1.800 €. Para el springbok hay una extensión de dos días al Kalahari, con dos springbok y un blesbok, por 950 €. La cebra de Hartmann se caza en un día en las montañas de Khomas Hochland por 1.100 €.',
        ],
        cards: [
          ['Paquete económico', '1.800 €', 'Cuatro días en 2×1 con órix, dos springbok, babuino y chacal.', 'caza-en-africa/namibia/namibia-paquete-economico'],
          ['Paquete Windhoek 1', '3.200 €', 'Seis días con órix, hartebeest rojo, impala, steenbuck, facochero, babuino y chacal.', 'caza-en-africa/namibia/namibia-paquete-windhoek'],
          ['Paquete Windhoek 2', '4.300 €', 'El mismo programa, pero con kudu en lugar de impala.', 'caza-en-africa/namibia/namibia-paquete-windhoek'],
        ],
      },
      {
        h: 'Sudáfrica: más especies',
        img: `${M}proyectos_62_img_7715.jpg`, alt: 'Ñu cazado en Limpopo, Sudáfrica',
        p: [
          'En Limpopo, junto al Parque Kruger, trabajamos con fincas privadas de 30.000 hectáreas y unas 34 especies posibles. Los paquetes son de seis días, cuatro de caza.',
          'El más sencillo, con blesbuck, impala, facochero y duiker gris, cuesta 3.500 €. Es el sitio para buscar nyala (2.700 €), bushbuck (1.400 €) o sable (5.700 €).',
        ],
        link: ['Ver los paquetes de Limpopo', 'caza-en-africa/sudafrica/sudafrica-limpopo-paquetes-en-lodge-de-lujo'],
      },
      {
        h: 'Mozambique: antílopes junto al búfalo',
        img: `${M}proyectos_43_dscf3056.jpg`, alt: 'Safari de búfalo en la Coutada 10 de Mozambique',
        p: [
          'En la Coutada 10 de Marromeu, en el delta del Zambeze, los antílopes se suman a un safari de búfalo. Hay especies que no salen en el sur, como la cebra de Selous.',
          'Las tasas van en dólares: sable US$ 7.600, eland US$ 5.000, nyala US$ 4.500 y waterbuck US$ 2.500. La temporada es del 1 de mayo al 30 de noviembre.',
        ],
        link: ['Ver el programa de Mozambique', 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias'],
      },
      {
        h: 'Con arco',
        img: `${M}proyectos_150_namibia.jpg`, alt: 'Órix cazado con arco en Namibia',
        p: [
          'En Namibia tenemos dos fincas dedicadas solo al arco, a 40 km del aeropuerto. Seis días con un facochero y dos animales a elegir entre órix, hartebeest rojo y ñu cuestan 2.700 €.',
        ],
        link: ['Ver el programa de arco', 'caza-con-arco/namibia/namibia-caza-con-arco-africa'],
      },
      {
        h: 'Cómo se cazan',
        img: `${M}proyectos_52_captura de pantalla 2022-09-09 a las 16.22.13.png`, alt: 'Órix al atardecer en Namibia',
        p: [
          'Casi siempre a pie, con el profesional y un pistero. En las llanuras de Namibia los tiros son más largos que en el monte cerrado de Mozambique.',
          'Un calibre como el .300 o el 7 mm magnum sirve para casi todos los antílopes. Para el eland conviene algo más pesado.',
          'En el invierno austral, de junio a agosto, la hierba está más baja y los animales acuden más al agua. Se ven mejor.',
        ],
      },
    ],
    faq: [
      { q: '¿Cuánto cuesta un safari de antílopes?', a: 'Desde 1.800 € en Namibia con el [paquete económico](caza-en-africa/namibia/namibia-paquete-economico), o 3.200 € con siete trofeos incluidos en el [paquete Windhoek](caza-en-africa/namibia/namibia-paquete-windhoek).' },
      { q: '¿Qué pasa si no abato un animal del paquete?', a: 'Se le devuelve su valor. En el paquete Windhoek son 975 € por el kudu, 350 € por el hartebeest rojo y 250 € por el órix.' },
      { q: '¿Es buen destino para ir con la familia?', a: 'Namibia sí. El lodge está cerca del aeropuerto y los acompañantes pueden hacer turismo por la costa o los parques.' },
      { q: '¿Hace falta CITES para traer los trofeos?', a: 'Para kudu, órix, springbok, impala, ñu o eland, no. Sí lo necesitan el leopardo o el guepardo. Todos los trofeos llevan permiso de exportación y trámites veterinarios. Le orientamos, y el papeleo corre a cargo del cazador.' },
    ],
  },
};

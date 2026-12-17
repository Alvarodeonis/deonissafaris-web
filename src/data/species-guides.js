// Guías largas y visuales por especie (sustituyen al texto SEO corto de seo-species.json).
// De momento solo en español: en los demás idiomas sigue saliendo el texto corto hasta que se traduzcan.
const M = 'media/images/';

export const speciesGuides = {
  antilopes: {
    heading: 'Caza de antílopes en África',
    // Mapa: dónde está cada programa (lon, lat aproximados de la zona de caza).
    map: {
      bbox: [9, -35.5, 42, -8],
      countries: ['Namibia', 'South Africa'],
      pins: [
        { name: 'Paquete Windhoek', place: 'Windhoek, Namibia', price: '3.200 €', lon: 17.0, lat: -21.9, href: 'caza-en-africa/namibia/namibia-paquete-windhoek', img: 'img/namibia-kudu.jpg', note: 'Seis días 1×1, siete trofeos' },
        { name: 'Paquete económico', place: 'Windhoek, Namibia', price: '1.800 €', lon: 18.3, lat: -22.6, href: 'caza-en-africa/namibia/namibia-paquete-economico', img: `${M}proyectos_52_captura de pantalla 2022-09-09 a las 16.21.49.png`, note: 'Cuatro días, órix y dos springbok' },
        { name: 'Caza con arco', place: 'Windhoek, Namibia', price: '2.700 €', lon: 16.5, lat: -23.3, href: 'caza-con-arco/namibia/namibia-caza-con-arco-africa', img: `${M}proyectos_150_namibia.jpg`, note: 'Dos fincas solo para arco' },
        { name: 'Extensión Kalahari', place: 'Kalahari, Namibia', price: '950 €', lon: 19.2, lat: -24.9, href: 'caza-en-africa/namibia/namibia-paquete-windhoek', img: `${M}proyectos_52_captura de pantalla 2022-09-09 a las 16.22.13.png`, note: 'Dos springbok y un blesbok' },
        { name: 'Lodge de lujo en Limpopo', place: 'Limpopo, Sudáfrica', price: '3.500 €', lon: 30.9, lat: -24.2, href: 'caza-en-africa/sudafrica/sudafrica-limpopo-paquetes-en-lodge-de-lujo', img: `${M}proyectos_62_img_7715.jpg`, note: 'Unas 34 especies, junto al Kruger' },
      ],
    },
    // Tasas de abate de cada especie según el programa.
    prices: {
      head: ['Especie', 'Namibia', 'Sudáfrica'],
      rows: [
        ['Kudu', '1.950 €', '3.900 €'],
        ['Órix', '500 €', '2.300 €'],
        ['Springbok', '350 €', '740 €'],
        ['Impala', '600 €', '450 €'],
        ['Blesbok', '600 €', '500 €'],
        ['Hartebeest', '700 €', '—'],
        ['Ñu azul', '1.000 €', '1.300 €'],
        ['Ñu negro', '1.200 €', '1.300 €'],
        ['Waterbuck', '1.800 €', '2.850 €'],
        ['Eland', '2.200 €', '5.450 €'],
        ['Nyala', '2.500 €', '2.700 €'],
        ['Sable', '4.500 €', '5.700 €'],
        ['Bushbuck', '—', '1.400 €'],
      ],
      note: 'Precio por animal abatido, además del paquete o de los días de caza.',
    },
    hero: `${M}proyectos_52_img00009-20110524-1100 - copia.jpg`,
    intro: 'Los antílopes son la caza más agradecida de África. Se cazan andando, a rececho, y en un mismo viaje se pueden juntar cinco o seis especies distintas. Los organizamos en Namibia y Sudáfrica, en cazaderos en los que hemos estado nosotros.',
    facts: [
      ['1.800 €', 'desde, con 5 trofeos'],
      ['2', 'países de África'],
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
          'Casi siempre a pie, con el profesional y un pistero. En las llanuras de Namibia los tiros son más largos que en el monte cerrado de Limpopo.',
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
  facochero: {
    heading: 'Caza del facochero',
    intro: 'El facochero es una de las cazas más entretenidas de África: se ve mucho, se caza andando y, en un buen sitio, se pueden abatir varios en un mismo viaje. Lo organizamos sobre todo en Mauritania, a rifle y con arco, y también dentro de los paquetes de Namibia y Sudáfrica.',
    facts: [
      ['3.500 €', '4 días con 5 facocheros'],
      ['Nov – mar', 'temporada en Mauritania'],
      ['Sin malaria', 'en la zona de caza'],
      ['Rifle y arco', 'las dos modalidades'],
    ],
    map: {
      bbox: [-30, -36, 44, 27],
      countries: ['Mauritania', 'Namibia', 'South Africa', 'Mozambique'],
      names: { Mauritania: 'Mauritania', Namibia: 'Namibia', 'South Africa': 'Sudáfrica', Mozambique: 'Mozambique' },
      pins: [
        { name: 'Especial facocheros', place: 'Sur de Mauritania', price: '3.500 €', lon: -16.0, lat: 17.0, href: 'caza-en-africa/mauritania/mauritania-especial-facocheros', img: `${M}proyectos_49_img-20170113-wa0001.jpg`, note: 'Cuatro días, cinco facocheros' },
        { name: 'Facocheros con arco', place: 'Sur de Mauritania', price: '3.500 €', lon: -15.2, lat: 17.9, href: 'caza-con-arco/mauritania/mauritania-arco-facochero', img: `${M}proyectos_154_img_3177.jpg`, note: 'A rececho, mañana y tarde' },
        { name: 'Paquete Windhoek', place: 'Windhoek, Namibia', price: '3.200 €', lon: 17.0, lat: -21.9, href: 'caza-en-africa/namibia/namibia-paquete-windhoek', img: 'img/namibia-kudu.jpg', note: 'Facochero entre siete trofeos' },
        { name: 'Caza con arco en Namibia', place: 'Windhoek, Namibia', price: '2.700 €', lon: 16.4, lat: -23.4, href: 'caza-con-arco/namibia/namibia-caza-con-arco-africa', img: `${M}proyectos_150_facochero alvaro namibia.jpg`, note: 'Facochero y dos animales más' },
        { name: 'Limpopo · paquetes en lodge de lujo', place: 'Limpopo, Sudáfrica', price: '3.500 €', lon: 30.9, lat: -24.2, href: 'caza-en-africa/sudafrica/sudafrica-limpopo-paquetes-en-lodge-de-lujo', img: `${M}proyectos_62_img_7715.jpg`, note: 'Paquete nº 4 con facochero' },
      ],
    },
    prices: {
      head: ['Trofeo', 'País', 'Programa', 'Precio'],
      linked: true,
      rows: [
        ['Cinco facocheros incluidos', 'Mauritania', 'Especial facocheros', '3.500 €', 'caza-en-africa/mauritania/mauritania-especial-facocheros'],
        ['Facochero extra', 'Mauritania', 'Especial facocheros', '350 €', 'caza-en-africa/mauritania/mauritania-especial-facocheros'],
        ['Facochero incluido en el paquete', 'Namibia', 'Paquete Windhoek', '3.200 €', 'caza-en-africa/namibia/namibia-paquete-windhoek'],
        ['Facochero extra', 'Namibia', 'Paquete Windhoek', '390 €', 'caza-en-africa/namibia/namibia-paquete-windhoek'],
        ['Facochero incluido en el paquete nº 4', 'Sudáfrica', 'Limpopo · paquetes en lodge de lujo', '3.500 €', 'caza-en-africa/sudafrica/sudafrica-limpopo-paquetes-en-lodge-de-lujo'],
        ['Facochero extra', 'Sudáfrica', 'Limpopo · paquetes en lodge de lujo', '550 €', 'caza-en-africa/sudafrica/sudafrica-limpopo-paquetes-en-lodge-de-lujo'],
        ['Facochero de 8" o más', 'Sudáfrica', 'Limpopo · paquetes en lodge de lujo', '700 €', 'caza-en-africa/sudafrica/sudafrica-limpopo-paquetes-en-lodge-de-lujo'],
        ['Facochero', 'Mozambique', 'Búfalos Pack 7 y 10 días', 'US$ 1.100', 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias'],
      ],
      note: 'Los paquetes incluyen también los días de caza; los facocheros extra se pagan por animal abatido.',
    },
    hero: `${M}proyectos_49_img-20170212-wa0024.jpg`,
    sections: [
      {
        h: 'Mauritania, el especial facocheros',
        img: `${M}proyectos_49_img-20170113-wa0001.jpg`, alt: 'Cazador con dos facocheros en Mauritania',
        p: [
          'En el sur de Mauritania, a 110 km de Nuakchot y a 20 km de la costa, está una de las mejores zonas de facocheros que conocemos. Se caza 1×1, un cazador con un profesional, con vehículo y ayudantes.',
          'El paquete son cuatro días de caza con cinco facocheros incluidos por cazador, todo incluido, por 3.500 €. Cada facochero extra cuesta 350 €, también si queda herido. La ley permite cobrar como máximo diez por cazador.',
        ],
        cards: [
          ['Especial facocheros', '3.500 €', 'Cuatro días 1×1 a rifle, con cinco facocheros incluidos. De noviembre a marzo.', 'caza-en-africa/mauritania/mauritania-especial-facocheros'],
          ['Facocheros con arco', '3.500 €', 'Las mismas condiciones, a rececho con arco.', 'caza-con-arco/mauritania/mauritania-arco-facochero'],
        ],
      },
      {
        h: 'El campamento y el viaje',
        img: `${M}proyectos_49_img-20190123-wa0035.jpg`, alt: 'Facocheros abatidos en el campamento de Mauritania',
        p: [
          'Se duerme en un campamento de lujo con pensión completa, salvo la cena del último día. La zona es segura y no hay malaria. El vuelo llega a Nuakchot.',
          'Aparte se pagan el visado (55 €), el certificado sanitario (125 €) y el acompañante, si lo hay (600 €). Si no quiere viajar con su arma, el alquiler de rifle cuesta 50 € al día y la munición, 6 € por bala. Tenga en cuenta que el alcohol está prohibido en todo el país.',
        ],
      },
      {
        h: 'Con arco',
        img: `${M}proyectos_154_img_3177.jpg`, alt: 'Facochero cazado con arco en Mauritania',
        p: [
          'Para el arquero, Mauritania es un sitio excelente. Se caza a rececho por la mañana y por la tarde, acercándose a los facocheros mientras comen. El precio y las condiciones son los mismos que a rifle.',
          'En Namibia, el programa de arco incluye un facochero y dos animales a elegir entre órix, hartebeest rojo y ñu, en seis días, por 2.700 €.',
        ],
        link: ['Ver los facocheros con arco', 'caza-con-arco/mauritania/mauritania-arco-facochero'],
      },
      {
        h: 'Namibia y Sudáfrica, dentro de un safari',
        img: `${M}proyectos_150_facochero alvaro namibia.jpg`, alt: 'Facochero cazado con arco en Namibia',
        p: [
          'Si va a cazar antílopes, el facochero suele venir incluido. El paquete Windhoek 1 de Namibia, de 3.200 €, lleva un facochero entre sus siete trofeos; uno extra cuesta 390 €.',
          'En Limpopo, Sudáfrica, el paquete más sencillo, de 3.500 €, incluye blesbuck, impala, facochero y duiker gris. Allí un facochero adicional cuesta 550 €, y 700 € si pasa de 8 pulgadas.',
        ],
        link: ['Ver el paquete Windhoek', 'caza-en-africa/namibia/namibia-paquete-windhoek'],
      },
      {
        h: 'Cómo se caza',
        img: `${M}proyectos_49_img-20170214-wa0014.jpg`, alt: 'Facochero abatido en Mauritania',
        p: [
          'A rececho, andando con el profesional, en las horas en que el facochero sale a comer. Es un animal desconfiado: hay que acercarse despacio y con el viento a favor.',
          'El trofeo son los colmillos. En Mauritania, la preparación del cráneo cuesta 50 € por animal, y la de la piel, de 75 € a 100 €.',
        ],
      },
    ],
    faq: [
      { q: '¿Cuántos facocheros puedo cazar?', a: 'En Mauritania el paquete incluye cinco por cazador, y puede añadir más a 350 € cada uno. La ley permite cobrar como máximo diez.' },
      { q: '¿Cuándo es la temporada?', a: 'En Mauritania, de noviembre a marzo. En Namibia, de febrero a noviembre.' },
      { q: '¿Puedo ir con acompañante?', a: 'Sí. En Mauritania el acompañante paga 600 € por los cuatro días, y cada día adicional, 150 €.' },
      { q: '¿Hay malaria en la zona?', a: 'No. La zona de caza de Mauritania está libre de malaria.' },
      { q: '¿Puedo llevar mi propia arma?', a: 'Sí. Si lleva una segunda arma, el permiso cuesta 150 € más. También puede alquilar un rifle por 50 € al día.' },
    ],
  },
};

// Guías escritas a mano del resto de especies (sin mapa propio: lo completa src/lib/species-guide.js).
import { handGuides } from './species-hand.js';
Object.assign(speciesGuides, handGuides);

// Calendario de temporadas y consejos prácticos (src/data/species-practical.js).
import { practical } from './species-practical.js';
for (const [k, v] of Object.entries(practical)) speciesGuides[k] = { ...speciesGuides[k], ...v };

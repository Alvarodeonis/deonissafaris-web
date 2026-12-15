// Guías largas escritas a mano para cada especie (textos en español; las traducciones están en
// src/i18n/text/<idioma>/8x-*.json). El mapa, los datos clave, la tabla de precios y las fotos de las
// secciones salen solos de los programas (src/lib/species-guide.js). Solo datos reales de los programas.
const S = (h, p, link) => ({ h, p, link });

export const handGuides = {
  elefante: {
    heading: 'Caza del elefante',
    intro: 'El elefante es la caza más seria de África: muchos días andando detrás de un rastro y un trofeo que se mide en libras de marfil. Lo organizamos en Botswana, Sudáfrica y Mozambique, con profesionales que conocemos. Las condiciones cambian cada año, así que el precio se cierra al consultar.',
    sections: [
      S('Botswana, diez días de caza', [
        'Botswana es uno de los grandes destinos de marfil de África. El programa es de diez días de caza, que es lo que suele pedir un buen elefante.',
        'Las tarifas y los cupos los fija el outfitter cada temporada. Escríbanos y le pasamos la oferta vigente.',
      ], ['Ver el programa de Botswana', 'caza-en-africa/botswana/botswana-elefante-10-dias']),
      S('Sudáfrica, desde un lodge de lujo', [
        'En Limpopo, junto al Parque Kruger, cazamos el elefante desde un lodge de lujo, en fincas privadas. Es la opción más cómoda si viaja con acompañante.',
        'La zona tiene hasta 34 especies, así que el viaje se puede alargar con búfalo o con antílopes.',
      ], ['Ver el programa de Sudáfrica', 'caza-en-africa/sudafrica/sudafrica-elefantes']),
      S('Mozambique, junto al búfalo', [
        'En Mozambique el elefante se añade a un safari de búfalo o de leopardo, con un mínimo de 14 días de caza.',
        'En la última temporada publicada, la tasa de abate iba de US$ 27.300 por un elefante de hasta 59 libras a US$ 53.300 por uno de más de 69 libras. Para 2026, en la Coutada 10, el precio es a consultar.',
      ], ['Ver el búfalo en Mozambique', 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias']),
      S('El trofeo y los papeles', [
        'El marfil necesita permisos CITES para salir del país de caza y entrar en España. Le explicamos el trámite antes de reservar; la gestión corre a cargo del cazador.',
      ]),
    ],
    faq: [
      { q: '¿Cuántos días hacen falta para un elefante?', a: 'En Botswana planteamos diez días de caza.' },
      { q: '¿Cuánto cuesta cazar un elefante?', a: 'Depende del país, del cupo y del tamaño del marfil. En Mozambique, la última tasa publicada iba de US$ 27.300 a US$ 53.300, aparte de los días de caza.' },
      { q: '¿Se puede combinar con otros animales?', a: 'Sí. En Sudáfrica y en Mozambique lo normal es juntarlo con búfalo o con antílopes en el mismo viaje.' },
      { q: '¿Se puede importar el trofeo a España?', a: 'Necesita permisos CITES. Le explicamos el trámite antes de reservar.' },
    ],
  },

  bufalo: {
    heading: 'Caza del búfalo cafre',
    intro: 'El búfalo cafre es el animal que más cazadores lleva a África, y el que más respeto impone. Lo organizamos en Mozambique, Tanzania y Sudáfrica, a rifle y con arco, y también en Zambia y Zimbabwe. Los paquetes van de cinco a diez días.',
    sections: [
      S('Mozambique, el delta del Zambeze', [
        'Cazamos en la Coutada 10 de Marromeu, una zona clásica de búfalo, con dos campamentos de cabañas de madera. La temporada va del 1 de mayo al 30 de noviembre.',
        'Cinco días con un búfalo cuestan US$ 13.000. Con siete días, US$ 15.250, y con diez, US$ 17.500. Un segundo búfalo cuesta US$ 7.800, según cupo.',
      ], ['Ver el búfalo en 5 días', 'caza-en-africa/mozambique/mozambique-bufalo-en-5-dias']),
      S('Tanzania, dos búfalos por cazador', [
        'En la Mlele Game Reserve, el especial búfalos son siete días en 2×1, con dos búfalos por cazador, por US$ 28.000. Se duerme en un campamento de tiendas VIP.',
        'La temporada va de julio a diciembre. Septiembre y octubre son la mejor época.',
      ], ['Ver el especial búfalos de Tanzania', 'caza-en-africa/tanzania/tanzania-especial-bufalos']),
      S('Sudáfrica, Limpopo y el Kalahari', [
        'En Limpopo, junto al Parque Kruger, el búfalo de boss duro se caza desde un lodge de lujo: cinco días con un búfalo por 10.900 €.',
        'En el Kalahari se caza a la huella, con rastreadores nativos, y se puede juntar con un león: 18.900 € los dos, sin límite de pulgadas.',
      ], ['Ver el búfalo en lodge de lujo', 'caza-en-africa/sudafrica/sudafrica-bufalo-lodge-de-lujo']),
      S('Búfalo con arco', [
        'En los pajonales del Zambeze, la cantidad de búfalos y la hierba alta permiten acercarse a la distancia buena para el arco. En el último programa publicado, cinco días con un búfalo costaban US$ 11.950.',
        'En Limpopo, el búfalo con arco se caza a la huella, junto con león o con sable.',
      ], ['Ver el búfalo con arco', 'caza-con-arco/mozambique/mozambique-arco-bufalos']),
      S('Zambia y Zimbabwe', [
        'En Zambia, el último programa juntaba búfalo, hipopótamo y cocodrilo en siete días de caza 1×1. Zimbabwe tiene su propio especial búfalos. Para los dos países, consúltenos la oferta del año.',
      ]),
    ],
    faq: [
      { q: '¿Cuánto cuesta cazar un búfalo?', a: 'Desde 10.900 € en Limpopo, Sudáfrica, con cinco días de caza y el búfalo incluido. En Mozambique, desde US$ 13.000.' },
      { q: '¿Cuál es la mejor época para el búfalo?', a: 'En Mozambique, de mayo a noviembre. En Tanzania, septiembre y octubre.' },
      { q: '¿Cuántos días hacen falta?', a: 'Con cinco días suele bastar para un búfalo. Si quiere añadir leopardo o plains game, mejor siete o diez.' },
      { q: '¿Puedo ir con acompañante?', a: 'Sí. En Mozambique el acompañante paga US$ 420 al día; en Tanzania, US$ 300, y en Limpopo, 180 €.' },
    ],
  },

  leon: {
    heading: 'Caza del león a la huella',
    intro: 'El león se caza aquí a la huella: los rastreadores nativos encuentran el rastro y se sigue a pie hasta dar con él. Lo organizamos en Sudáfrica, a rifle en el Kalahari y con arco en Limpopo, en fincas grandes donde los leones viven en libertad.',
    sections: [
      S('El Kalahari, a rifle', [
        'La finca tiene 20.000 hectáreas en el desierto del Kalahari. Los rastreadores leen las huellas de la noche y el cazador las sigue con el profesional, a veces durante horas.',
        'El león macho cuesta 10.900 €, con cinco días de caza y siete de estancia. León y leona juntos, 13.500 €. El precio cambia según la edad del león y su melena.',
      ], ['Ver el león en el Kalahari', 'caza-en-africa/sudafrica/sudafrica-leones-y-bufalo-kalahari']),
      S('León y búfalo en el mismo viaje', [
        'En el Kalahari se puede juntar el león con un búfalo sin límite de pulgadas: cuatro días de caza y seis de estancia por 18.900 €. Otra opción es leona, búfalo y sable, en cinco días, por 17.000 €.',
        'Un día adicional de caza cuesta 450 €.',
      ]),
      S('Con arco en Limpopo', [
        'Para el arquero, la caza es en 60.000 hectáreas de Limpopo, junto al Parque Kruger, también a la huella. El león macho cuesta 10.900 €; león y leona, 14.800 €, y león y búfalo, 19.900 €.',
        'Son cinco días de caza y siete de estancia. Los animales heridos se cuentan como abatidos.',
      ], ['Ver los leones con arco', 'caza-con-arco/sudafrica/sudafrica-arco-leones']),
      S('Qué incluye', [
        'Pensión completa, vino y cerveza en cantidades razonables, lavandería diaria, cazador profesional con vehículo y la primera preparación de los trofeos. No incluye los vuelos, las propinas ni los animales adicionales.',
      ]),
    ],
    faq: [
      { q: '¿Los leones son de cercado?', a: 'No. Los cazamos a la huella, en fincas grandes donde viven en libertad.' },
      { q: '¿Cuánto cuesta cazar un león?', a: 'Desde 10.900 € el león macho, con cinco días de caza incluidos. El precio depende de la edad y de la melena.' },
      { q: '¿Cuánto dura el programa?', a: 'De cuatro a cinco días de caza, y de seis a siete de estancia.' },
      { q: '¿Puedo cazar el león con arco?', a: 'Sí, en Limpopo, junto al Parque Kruger, a la huella y con rastreadores.' },
    ],
  },

  leopardo: {
    heading: 'Caza del leopardo',
    intro: 'El leopardo es la caza de más paciencia de África. Primero se ceba, luego se espera en el puesto, casi siempre al caer la tarde. Lo organizamos en Namibia y en Mozambique, con un mínimo de diez a catorce días.',
    sections: [
      S('Namibia, diez días con cebado', [
        'El lodge está a 40 km del aeropuerto de Windhoek. El programa pide un mínimo de diez días de caza a 300 € al día, más 1.200 € de permisos y CITES y 1.000 € de cebado previo.',
        'La tasa de abate, 16.800 €, solo se paga si se abate el leopardo. En total, 22.000 € con el trofeo.',
      ], ['Ver el leopardo en Namibia', 'caza-en-africa/namibia/namibia-leopardo']),
      S('Mientras espera, antílopes', [
        'En Namibia, los días de espera se pueden aprovechar para cazar antílopes: kudu por 1.950 €, órix por 500 € o hartebeest rojo por 700 €. El acompañante paga 120 € al día.',
      ]),
      S('Mozambique, leopardo y búfalo', [
        'En la Coutada 10 de Marromeu, en el delta del Zambeze, el leopardo se añade al paquete de búfalo. Pide un mínimo de 14 días y su tasa de abate en 2026 es de US$ 10.000.',
        'La temporada va del 1 de mayo al 30 de noviembre. Se duerme en campamentos de cabañas de madera, nuevos y con todos los servicios.',
      ], ['Ver el búfalo y leopardo en Mozambique', 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias']),
      S('Cómo se caza', [
        'Se cuelga un cebo en un árbol, en una zona con rastro, y se vigila. Cuando el leopardo empieza a entrar con regularidad, se monta el puesto y se espera en silencio. Por eso hacen falta tantos días.',
      ]),
    ],
    faq: [
      { q: '¿Cuánto cuesta cazar un leopardo?', a: 'En Namibia, 22.000 € con diez días de caza, permisos, cebado y la tasa de abate. En Mozambique, la tasa es de US$ 10.000, más el safari de búfalo.' },
      { q: '¿Qué pasa si no se abate el leopardo?', a: 'En Namibia, la tasa de abate de 16.800 € solo se paga si se abate. Los días de caza, los permisos y el cebado sí se pagan.' },
      { q: '¿Por qué hacen falta tantos días?', a: 'Porque primero hay que cebar y después esperar a que el leopardo entre. Diez días dan margen.' },
      { q: '¿Cuál es la temporada en Mozambique?', a: 'Del 1 de mayo al 30 de noviembre.' },
    ],
  },

  rinoceronte: {
    heading: 'Rinoceronte en Sudáfrica',
    intro: 'El rinoceronte no tiene programa propio: se añade como trofeo a una cacería en Limpopo, Sudáfrica, en fincas privadas junto al Parque Kruger. La tasa se paga por pulgada de cuerno y la disponibilidad cambia cada año.',
    sections: [
      S('Limpopo, junto al Kruger', [
        'Son 88.000 hectáreas de fincas privadas, con lodge de lujo y hasta 34 especies. El rinoceronte cuesta 2.300 € por pulgada de cuerno, aparte de los días de caza.',
        'El día con un profesional de Big Five cuesta 700 € en el programa general y 460 € en el programa de búfalo.',
      ], ['Ver el programa general de Limpopo', 'caza-en-africa/sudafrica/sudafrica-limpopo-programa-general']),
      S('Con búfalo o con arco', [
        'Lo más habitual es sumarlo al búfalo en lodge de lujo, que incluye cinco días de caza y un búfalo de boss duro por 10.900 €. También es posible con arco, dentro de los paquetes en lodge de lujo.',
      ], ['Ver el búfalo en Limpopo', 'caza-en-africa/sudafrica/sudafrica-bufalo-lodge-de-lujo']),
      S('Antes de reservar', [
        'Los cupos son muy limitados y el trofeo necesita permisos especiales. Pregúntenos primero: le confirmamos si hay animal esa temporada y en qué condiciones.',
      ]),
    ],
    faq: [
      { q: '¿Cuánto cuesta el rinoceronte?', a: '2.300 € por pulgada de cuerno, más los días de caza en Limpopo.' },
      { q: '¿Dónde se caza el rinoceronte?', a: 'En Limpopo, Sudáfrica.' },
      { q: '¿Hay plazas cada temporada?', a: 'Depende del año. Le confirmamos la disponibilidad cuando nos escriba.' },
    ],
  },

  felinos: {
    heading: 'Guepardo, puma y lince',
    intro: 'El guepardo solo se puede cazar en muy pocos países, y Namibia es uno de ellos. En América, el puma, el lince y el gato montés se cazan con perros en la nieve de British Columbia, y el puma también en La Pampa argentina.',
    sections: [
      S('Guepardo en Namibia', [
        'El lodge está a 40 km del aeropuerto Hosea Kutako. El programa pide un mínimo de seis días de caza, a 300 € al día, más 1.000 € de permisos y CITES y 1.500 € de preparación especial.',
        'La tasa de abate, 7.700 €, se paga después de abatir el guepardo. En total, 12.000 €. El acompañante paga 120 € al día.',
      ], ['Ver el guepardo en Namibia', 'caza-en-africa/namibia/namibia-guepardo']),
      S('Antílopes en el mismo viaje', [
        'Desde el mismo lodge se pueden cazar antílopes del programa general de Namibia: kudu por 1.950 €, órix por 500 € o springbok por 350 €.',
      ]),
      S('Puma, lince y gato montés en Canadá', [
        'En British Columbia se buscan huellas frescas con 4x4 y motos de nieve. Cuando aparece una, los perros siguen el rastro hasta acorralar al animal.',
        'La temporada va del 15 de noviembre al 15 de febrero, en programas de siete días. Es una caza dura: hace falta buena forma física.',
      ], ['Ver los felinos de Canadá', 'caza-en-america/canada/canada-british-columbia-puma-lince-gato-montes']),
      S('Puma en Argentina', [
        'En la provincia de La Pampa, el puma entra en el programa general, con alojamiento en casa de estancia. En la última tarifa publicada costaba 9.000 €, y 11.000 € si pasaba de 13 pulgadas.',
      ], ['Ver el programa de Argentina', 'caza-en-america/argentina/argentina-programa-general']),
    ],
    faq: [
      { q: '¿Cuánto cuesta cazar un guepardo?', a: '12.000 € en Namibia, con seis días de caza, permisos, preparación especial y la tasa de abate.' },
      { q: '¿Cuántos días hacen falta para el guepardo?', a: 'Seis como mínimo.' },
      { q: '¿Cuál es la temporada en British Columbia?', a: 'Del 15 de noviembre al 15 de febrero.' },
      { q: '¿Hace falta estar en forma para el puma?', a: 'Sí. En British Columbia se anda mucho en la nieve detrás de los perros.' },
    ],
  },
};

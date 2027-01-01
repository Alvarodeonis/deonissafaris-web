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
      S('Tanzania, búfalo en Rugwa Mzombe', [
        'En Rugwa Mzombe, el especial búfalos son diez días de caza con un búfalo por cazador: US$ 14.500 en 1×1 y US$ 12.500 en 2×1. Se duerme en un campamento de tiendas.',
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
  ibex: {
    heading: 'Caza del íbex',
    intro: 'El íbex es la caza de montaña por excelencia: días de rececho a pie o a caballo, muchas horas de prismáticos y un disparo largo al final. Lo organizamos en Kazajistán y Turquía, que son los destinos que más recomendamos, y también en Tayikistán, Kirguizia, Mongolia, Irán y Austria.',
    sections: [
      S('Kazajistán, el íbice siberiano', [
        'Se caza en Dzungarian Alatau, Narynkol y Kegen, a pie, a caballo y desde campamentos volantes. Se duerme en yurtas, caravanas o tiendas, y hace falta un saco de dormir caliente. La temporada va del 1 de agosto al 15 de noviembre.',
        'El programa son nueve días, siete de caza, por 3.600 € desde Almaty. El trofeo se paga por longitud: 3.500 € hasta 110 cm, 5.000 € entre 125 y 130 cm y 7.500 € a partir de 135 cm.',
      ], ['Ver el íbice en Kazajistán', 'caza-en-asia/kazakhstan/kazakhstan-ibex-zonas-premium']),
      S('Turquía, el íbex bezoar', [
        'En el sur y el este de Turquía se caza a rececho, con una expectativa muy alta de abatir un trofeo de 100 a 110 cm. La mejor época es noviembre y diciembre.',
        'En la última tarifa publicada, el programa de cinco días costaba 4.000 € y el íbex, 15.000 €. Un consejo práctico: en la escala de Estambul retiran las ópticas que van en la mochila, así que deben viajar en el maletín del rifle.',
      ], ['Ver el íbex bezoar', 'caza-en-asia/turquia/turquia-ibex-bezoar']),
      S('Tayikistán y Kirguizia', [
        'En Tayikistán se caza en las montañas de Girgatol, a 250 km de Dusambé, entre 2.000 y 2.500 metros. Hay trofeos de un metro a 135 cm, y en la misma zona se puede cazar jabalí y lobo.',
        'En Kirguizia se sube a 3.500 y 3.700 metros, con caballos hasta donde se puede llegar. La mejor época va de septiembre a diciembre.',
      ], ['Ver el íbex en Tayikistán', 'caza-en-asia/tayikistan/tayikistan-ibex']),
      S('Mongolia, Irán y los Alpes', [
        'En Mongolia se caza el íbex del Altái o el del Gobi desde campamentos de yurtas, y se puede juntar con gacela de cola negra. En Irán organizamos íbex, carneros y uriales, y en la Baja Austria, el íbex alpino.',
      ], ['Ver el íbex en Mongolia', 'caza-en-asia/mongolia/mongolia-ibex']),
    ],
    faq: [
      { q: '¿Cuánto cuesta cazar un íbex?', a: 'En Kazajistán, 3.600 € el programa más la tasa del trofeo, desde 3.500 € hasta 110 cm. Es el destino con mejor relación entre precio y trofeo.' },
      { q: '¿Hace falta buena forma física?', a: 'Sí. Es caza de alta montaña, y en Kirguizia se pasa de los 3.500 metros.' },
      { q: '¿Se puede combinar con otras especies?', a: 'En Tayikistán, con jabalí y lobo. En Mongolia, con gacela de cola negra.' },
      { q: '¿Puedo ir con acompañante?', a: 'Sí. En Kazajistán el acompañante paga 2.700 €, más 200 € de documentación.' },
    ],
  },

  rebeco: {
    heading: 'Caza del rebeco',
    intro: 'El rebeco se caza a rececho en casi todas las montañas de Europa, y cada cordillera tiene el suyo: alpino, carpático, balcánico, pirenaico y cantábrico. Lo organizamos en Rumanía, Macedonia, Eslovenia, Croacia, Bulgaria, Italia, Austria, Francia y España, y también en Nueva Zelanda.',
    sections: [
      S('Rumanía, el rebeco carpático', [
        'Es el rebeco más grande del mundo en cuerpo y en trofeo. Se caza entre 1.500 y 2.400 metros, en los Cárpatos de Hunedoara, Vrancea, Argeș, Vâlcea, Brașov y Sibiu.',
        'El programa son tres días de caza por 1.700 €, con pensión completa. El trofeo se paga por puntos CIC: 1.300 € hasta 90 puntos. La temporada va del 1 de septiembre al 15 de diciembre, y lo mejor es de septiembre a noviembre.',
      ], ['Ver el rebeco carpático', 'caza-en-europa/rumania/rumania-rebeco-carpatico']),
      S('Eslovenia, el rebeco alpino', [
        'En los Alpes eslovenos se caza con guía 1×1 y 4×4, y los trofeos rondan los 90 a 100 puntos CIC. Tres días de caza y cuatro noches de hotel cuestan 1.790 €.',
        'La tasa del trofeo va de 1.400 € hasta 85 puntos a 3.900 € entre 105 y 110. Los mejores meses son agosto y noviembre.',
      ], ['Ver el rebeco alpino', 'caza-en-europa/eslovenia/eslovenia-rebeco-alpino']),
      S('Macedonia, Croacia y Bulgaria', [
        'En Macedonia, el rebeco balcánico se caza en el coto alpino de Karadzitza, a 50 km de Skopie, y en la última tarifa el paquete con un rebeco sin límite de puntos costaba 4.190 €.',
        'En Croacia se caza en el Parque Regional de Biokovo, con alojamiento en la costa de Makarska, y también en enero, cuando el resto de zonas ya ha cerrado. En Bulgaria, en los Ródopes, entre 1.500 y 2.000 metros.',
      ], ['Ver el rebeco en Macedonia', 'caza-en-europa/macedonia/macedonia-caza-de-rebecos']),
      S('Italia, España y Nueva Zelanda', [
        'En los Alpes italianos cazamos en Moncenisio, cerca de Turín. En España, el rebeco pirenaico en Benasque y el Pirineo catalán, de mayo al 15 de junio, y el cantábrico en la cordillera Cantábrica.',
        'En la Isla Sur de Nueva Zelanda el rebeco se caza en alta montaña, normalmente con helicóptero, y el mejor mes es mayo.',
      ]),
    ],
    faq: [
      { q: '¿Cuánto cuesta cazar un rebeco?', a: 'En Rumanía, 1.700 € los tres días de caza más el trofeo, desde 1.300 €. En Eslovenia, 1.790 € más el trofeo, desde 1.400 €.' },
      { q: '¿Cuándo es la mejor época?', a: 'En casi toda Europa, de septiembre a noviembre. El pirenaico, en mayo y junio.' },
      { q: '¿Cuántos días hacen falta?', a: 'Dos o tres días de caza.' },
      { q: '¿Qué pasa si el rebeco queda herido?', a: 'Depende del país. En Rumanía, un rebeco herido y no cobrado cuesta 1.300 €, y en Eslovenia, 1.100 €.' },
    ],
  },

  'macho-montes': {
    heading: 'Caza del macho montés',
    intro: 'El macho montés de Gredos es uno de los grandes trofeos de montaña de Europa, y lo tenemos en casa. Lo cazamos en una finca privada de la Sierra de Gredos, a rifle y con arco, con guía, caballerías y los mejores guardas.',
    sections: [
      S('Gredos, en finca privada', [
        'El programa incluye la recogida en el aeropuerto, el guía de caza y las caballerías. Son dos o tres días, y la temporada va de septiembre a marzo. Se duerme en una casa rural cerca de la finca, que paga el cazador directamente.',
        'Los días de caza cuestan 1.000 €. El macho hasta 79 cm, 6.900 €, y el de más de 79 cm, 9.400 €. Al reservar se deja un depósito de 3.250 €.',
      ], ['Ver el macho montés en Gredos', 'caza-en-europa/espana/espana-macho-montes-gredos-finca-privada']),
      S('Con arco', [
        'Es uno de los grandes retos del arco en España, en la misma finca y con las mismas condiciones. En la última tarifa publicada, el macho de más de 79 cm costaba 8.900 € con arco.',
      ], ['Ver el macho montés con arco', 'caza-con-arco/espana/espana-arco-macho-montes']),
      S('Otras piezas en la finca', [
        'Una vez cazado el macho, se puede añadir una hembra por 500 €, un ciervo por 1.900 € o un jabalí por 900 €.',
        'Si el macho queda herido y no se cobra, se paga el importe completo del animal contratado. Los cazadores extranjeros pagan además la licencia, 100 €, y pueden alquilar rifle y munición por 120 €.',
      ]),
    ],
    faq: [
      { q: '¿Cuánto cuesta cazar un macho montés?', a: 'Desde 7.900 €: 1.000 € de los días de caza y 6.900 € del macho hasta 79 cm.' },
      { q: '¿Dónde se caza?', a: 'En una finca privada de la Sierra de Gredos.' },
      { q: '¿Cuánto dura?', a: 'Dos o tres días.' },
      { q: '¿Cuál es la temporada?', a: 'De septiembre a marzo.' },
    ],
  },

  'cabras-y-carneros': {
    heading: 'Cabras y carneros de montaña',
    intro: 'Aquí están los trofeos de montaña que no son íbex ni rebeco: el Marco Polo del Pamir, el tur del Cáucaso, el tahr de Nueva Zelanda, el carnero de Dall del Yukón, los uriales de Irán y, en España, el boc balear de Mallorca.',
    sections: [
      S('Marco Polo en Tayikistán y Kirguizia', [
        'En el Pamir de Tayikistán, a seis horas de Jorog, la zona lleva un 100 % de éxito en los últimos 12 años, con trofeos medios de 55 a 56 pulgadas. Se caza por encima de 4.000 metros, con disparos de 300 a 400 metros.',
        'En la última tarifa, la caza costaba 20.000 € y el Marco Polo de unas 55 pulgadas, 18.000 €. En Kirguizia, en el Tian Shan, se caza a caballo entre 3.000 y 3.500 metros.',
      ], ['Ver el Marco Polo en Tayikistán', 'caza-en-asia/tayikistan/tayikistan-marco-polo']),
      S('Tur del Cáucaso', [
        'Se caza a pie o a caballo en Azerbaiyán, Osetia del Norte y Rusia, en grupos de uno a cuatro cazadores. Las tarifas fueron de 3.400 € a 4.000 € por cazador, según el tamaño del grupo, y el primer tur, 3.600 €.',
      ], ['Ver el tur del Cáucaso', 'caza-en-asia/azerbaiyan/azerbaiyan-caucaso-tur']),
      S('Tahr en Nueva Zelanda', [
        'El tahr del Himalaya se caza en la alta montaña de los Alpes neozelandeses, dentro del programa general de la Isla Sur. Cuesta US$ 6.000, y el helicóptero para llegar a él, de US$ 2.000 a US$ 2.500 por animal.',
      ], ['Ver el programa de Nueva Zelanda', 'caza-en-oceania/nueva-zelanda/nueva-zelanda-programa-general']),
      S('Dall, uriales y boc balear', [
        'En el Yukón, el carnero de Dall se caza en diez días 1×1, con avioneta y caballos. En Irán organizamos carneros y uriales.',
        'En Mallorca, el boc balear se caza todo el año, aunque lo mejor es noviembre, marzo y abril. En la última tarifa, el día de caza costaba 150 € y el trofeo, de 1.800 € a 4.500 € según la medalla.',
      ], ['Ver el boc balear', 'caza-en-europa/espana/espana-boc-balear']),
    ],
    faq: [
      { q: '¿Cuál es la mejor época para el Marco Polo?', a: 'De septiembre a mediados de diciembre, y también en febrero y marzo.' },
      { q: '¿Y para el boc balear?', a: 'Se caza todo el año. Lo mejor es noviembre, marzo y abril.' },
      { q: '¿Hace falta buena forma física para el Marco Polo?', a: 'Sí. El rececho final es a pie, por encima de 4.000 metros.' },
      { q: '¿Se puede cazar el tahr sin helicóptero?', a: 'Se puede ir a pie, aunque se recomienda el helicóptero.' },
    ],
  },
  jabali: {
    heading: 'Caza del jabalí',
    intro: 'El jabalí es nuestra especialidad. Organizamos batidas y recechos nocturnos en Turquía, batidas en Irán, grandes navajeros en Tayikistán, esperas y batidas en Rumanía, Bulgaria y Macedonia, y chanchos en Argentina. Con arco, esperas en España, cerca de Madrid, y noches de mucha acción en la costa turca.',
    sections: [
      S('Turquía, batidas y noches', [
        'Es nuestro destino número uno. En las batidas en reservas se caza en grupos de 8 a 14 cazadores, en concesiones de montaña con ojeadores, del 15 de octubre al 15 de febrero. Cuatro días de caza cuestan 3.990 € por cazador, con todos los jabalíes de hasta 19 cm de colmillo incluidos.',
        'Un buen resultado es un jabalí por cazador y día. En cuatro días, el grupo suele cobrar unos 40 jabalíes, con 8 a 12 machos, algunos de hasta 30 cm.',
      ], ['Ver las batidas de Turquía', 'caza-en-asia/turquia/turquia-batidas-jabali-caza-en-reservas']),
      S('Caza mixta: batida de día y rececho de noche', [
        'Para grupos de cuatro a siete cazadores, en siete reservas, seis de ellas en exclusiva. Son cuatro días con dos o tres batidas y tres o cuatro noches de rececho, por 2.990 € por cazador.',
        'Los machos de hasta 19 cm y las hembras no se pagan. De noche, un macho de 19,1 a 23,9 cm cuesta 1.190 €, y uno de más de 24 cm, 1.390 €.',
      ], ['Ver la caza mixta en Turquía', 'caza-en-asia/turquia/turquia-jabali-caza-mixta']),
      S('Irán y Tayikistán, los grandes navajeros', [
        'Irán está considerado el mejor sitio del mundo para grandes trofeos de jabalí. Las batidas son de cinco días para grupos de 4 a 10 cazadores, desde 2.000 € por cazador, y la mejor época va de noviembre a febrero.',
        'En las montañas de Sari Khosor, en Tayikistán, los grandes machos conviven con uriales y markhores. Se recechan de día, a caballo y a pie, y se esperan en luna llena en junio, julio y septiembre. Cinco días de caza, 1.400 €.',
      ], ['Ver las batidas de Irán', 'caza-en-asia/iran/iran-batidas-jabali']),
      S('Rumanía, Bulgaria y Macedonia', [
        'En Rumanía hay esperas desde torretas, tres días por 1.600 € con alojamiento en casas de caza junto a ríos o lagos, y batidas de dos días por 1.400 €, pagando cada jabalí según el colmillo.',
        'En Bulgaria, la batida de Strandja incluye todos los jabalíes abatidos. En Macedonia, las batidas con perros y ojeadores se combinan con lobo.',
      ], ['Ver las esperas de Rumanía', 'caza-en-europa/rumania/rumania-jabali-en-espera']),
      S('Argentina y el arco', [
        'En la provincia de Buenos Aires, los chanchos se cazan de mediados de abril a finales de julio, a 200 € el día con guía y 600 € el chancho, sin límite de tamaño.',
        'Con arco, hay esperas a grandes jabalíes en una finca a una hora de Madrid, con puestos a 30 o 50 metros del cebadero, y noches de espera y rececho en la costa de Turquía, con muchas oportunidades cada noche.',
      ], ['Ver los chanchos de Argentina', 'caza-en-america/argentina/argentina-chanchos-y-antilopes']),
    ],
    faq: [
      { q: '¿Cuál es el mejor destino para el jabalí?', a: 'Turquía, por cantidad y por tamaño. Para buscar un navajero de récord, Irán.' },
      { q: '¿Cuánto cuesta una batida de jabalí?', a: 'En Rumanía, desde 1.400 € más los jabalíes abatidos. En Turquía, 3.990 € con todos los jabalíes de hasta 19 cm incluidos.' },
      { q: '¿Cuándo es la temporada?', a: 'Las batidas, de octubre a febrero. Las noches en Turquía, casi todo el año.' },
      { q: '¿Puedo cazar jabalí con arco?', a: 'Sí, en espera en una finca cerca de Madrid y de noche en la costa de Turquía, de mayo a octubre.' },
    ],
  },

  ciervo: {
    heading: 'Caza del ciervo',
    intro: 'El ciervo se caza en todo el mundo, y en cada sitio de una manera. Organizamos la berrea en Rumanía, Bulgaria y Bielorrusia, grandes venados en España, ciervo colorado en Argentina, maral en Kazajistán y los ciervos más grandes del mundo en Nueva Zelanda.',
    sections: [
      S('La berrea en Europa', [
        'En Rumanía cazamos el ciervo en bosques de llanura, colina y montaña de los Cárpatos. Cuatro noches con tres días de caza cuestan 1.200 € en llanura y 1.400 € en colina y montaña. La berrea, de septiembre a octubre, es la mejor época.',
        'En Bulgaria, en el coto de Pravetz, a una hora de Sofía, tres días de caza cuestan 1.690 €, y el trofeo se paga por kilos: 2.000 € de 6 a 7 kg. En Bielorrusia hay ciervos de 12 a 14 kg en plena berrea.',
      ], ['Ver el ciervo en Rumanía', 'caza-en-europa/rumania/rumania-caza-de-ciervo']),
      S('Grandes venados en España', [
        'En una finca de Guadalajara, a una hora de Madrid, buscamos el venado de oro, en berrea a finales de septiembre o en espera el resto de la temporada. El día de caza cuesta 450 €, con alojamiento y pensión completa en la finca.',
        'El ciervo hasta 190 puntos CIC cuesta 3.500 €; de ahí en adelante se suma por punto. En la misma finca se puede cazar con arco.',
      ], ['Ver los grandes venados', 'caza-en-europa/espana/espana-grandes-venados']),
      S('Nueva Zelanda, los más grandes', [
        'En la Isla Sur se caza el ciervo en berrea, en marzo y abril, o a rececho, con trofeos de medalla de oro CIC o superiores. El paquete de cuatro días empieza en US$ 13.000 para un ciervo de 400 a 450 puntos SCI.',
        'En el mismo viaje se puede cazar wapití, gamo, rebeco y tahr. En enero y febrero no se caza el ciervo.',
      ], ['Ver el programa de Nueva Zelanda', 'caza-en-oceania/nueva-zelanda/nueva-zelanda-programa-general']),
      S('Argentina, Escocia y Asia', [
        'En Argentina, el ciervo colorado se caza en La Pampa y en los Andes, cerca de Esquel, de marzo a julio. En Escocia, en Peterhead, el macho cuesta £ 1.000 y se puede juntar con corzo.',
        'En Kazajistán, el maral se caza en septiembre, a caballo, en diez días de caza. En Turquía, el ciervo de Anatolia, a dos horas y media de Ankara.',
      ]),
    ],
    faq: [
      { q: '¿Cuándo es la berrea?', a: 'En Europa, de mediados de septiembre a mediados de octubre. En Nueva Zelanda y Argentina, en marzo y abril.' },
      { q: '¿Cuánto cuesta cazar un ciervo?', a: 'En Rumanía, desde 1.200 € los tres días de caza más el trofeo. En España, 450 € al día y 3.500 € el venado hasta 190 puntos.' },
      { q: '¿Cómo se mide el trofeo?', a: 'En Europa, normalmente por el peso de la cuerna en kilos o por puntos CIC. En Nueva Zelanda, por puntos SCI.' },
      { q: '¿Se puede cazar con arco?', a: 'Sí, en España, en una finca a una hora de Madrid, y en Nueva Zelanda.' },
    ],
  },
  corzo: {
    heading: 'Caza del corzo',
    intro: 'El corzo es la caza de la primavera. Lo organizamos a rececho en Polonia, Hungría, Rumanía, Escocia, Inglaterra y Bulgaria, grandes corzos en Guadalajara, a una hora de Madrid, y corzo siberiano en Mongolia. En casi todos los destinos el trofeo se paga por el peso del cráneo.',
    sections: [
      S('Polonia, corzos a peso', [
        'Desde el 11 de mayo. El día de caza cuesta 290 € y lleva dos salidas, hotel con desayuno, comida y cena.',
        'El corzo se paga por gramos. En las zonas de corzos grandes, uno de 200 a 350 g cuesta 390 €, de 351 a 500 g, 540 €, y de más de 501 g, 690 €. El herido y no cobrado, 250 €.',
      ]),
      S('Hungría, la gran llanura', [
        'Cazamos en el este y el noreste del país, a entre 100 y 260 km de Budapest, del 15 de abril al 30 de septiembre. Son tres días de caza y cuatro noches.',
        'Un cazador solo paga 2.400 €. En grupo de dos o tres, 1.850 € cada uno, y de cuatro en adelante, 1.700 €. El trofeo se pesa con el cráneo entero, 24 horas después de hervirlo.',
      ]),
      S('Rumanía y Escocia', [
        'En Rumanía, el macho se caza del 1 de mayo al 15 de octubre. Cuatro noches con tres días de caza cuestan 1.000 €, y el día extra, 250 €.',
        'En Escocia, en Peterhead, del 1 de abril al 20 de octubre. El macho se paga por el peso del cráneo: hasta 449 g, £ 400, y de 570 g en adelante, £ 1.000. La hembra, £ 100. El guía, el rifle y la preparación del trofeo van incluidos.',
      ]),
      S('Inglaterra y España', [
        'En West Norfolk, a dos horas de Stansted, se cuenta con cobrar de 4 a 8 corzos en tres días. En la última tarifa publicada, el día costaba £ 300 y el acompañante no pagaba.',
        'En Guadalajara, a una hora de Madrid, buscamos grandes corzos del 1 de abril al 30 de octubre. Según la última tarifa, el corzo de hasta 130 puntos costaba 1.500 €, y 100 € más por punto.',
      ], ['Ver el corzo en Inglaterra', 'caza-en-europa/inglaterra/inglaterra-caza-de-corzos']),
      S('Mongolia, el corzo siberiano', [
        'Es el más grande de los corzos. Se caza en siete días, cinco de ellos de caza, durmiendo en yurtas.',
        'En la última tarifa, el programa 1×1 con un corzo costaba US$ 5.000, y US$ 4.200 por cazador en 2×1. Cada corzo de más, US$ 1.300.',
      ]),
    ],
    faq: [
      { q: '¿Cuándo es la temporada del corzo?', a: 'En Europa, de abril a octubre según el país. En Hungría, del 15 de abril al 30 de septiembre, y en Polonia, desde el 11 de mayo.' },
      { q: '¿Cómo se pesa el trofeo?', a: 'Con el cráneo entero, 24 horas después de hervirlo. En Inglaterra se descuentan 90 g.' },
      { q: '¿Cuánto cuesta cazar un corzo?', a: 'En Rumanía, 1.000 € los tres días de caza. En Polonia, 290 € el día y el corzo según su peso, desde 390 €.' },
      { q: '¿Cuántos corzos se pueden cazar?', a: 'Depende del destino. En Inglaterra se cuenta con 4 a 8 corzos en tres días.' },
    ],
  },

  'muflon-y-gamo': {
    heading: 'Caza del muflón y el gamo',
    intro: 'El muflón y el gamo se cazan a rececho y en espera en Europa. Organizamos grandes muflones en una finca de Guadalajara, gamo en Rumanía, gamo y muflón en Bulgaria y Austria, y gamo en Nueva Zelanda. El muflón también se caza con arco, cerca de Madrid.',
    sections: [
      S('Grandes muflones en España', [
        'En una de las mejores fincas de España, a una hora de Madrid. En celo, en octubre y noviembre, se caza a rececho. El resto del año, en espera.',
        'El día de caza cuesta 450 € con alojamiento, guarda, vehículo y pensión completa. El muflón selectivo, 1.000 €. La medalla de oro, 3.500 €, y uno de 230 a 235 puntos, 8.200 €.',
      ], ['Ver los grandes muflones', 'caza-en-europa/espana/espana-grandes-muflones']),
      S('Gamo en Rumanía, tierra de récords', [
        'En bosques de llanura, en los parajes donde se filmó «Fallow Buck Paradise». En 2023 se cobró aquí un nuevo récord de gamo de Rumanía.',
        'Cuatro noches con tres días de caza cuestan 1.000 €. El trofeo se paga por kilos: hasta 2 kg, 500 €. La ronca, del 25 de septiembre al 15 de noviembre, es la mejor época para los machos.',
      ], ['Ver el gamo en Rumanía', 'caza-en-europa/rumania/rumania-rececho-de-gamo']),
      S('Bulgaria: muflón todo el año', [
        'En el coto de Pravetz, 8.000 hectáreas de montaña y robledal a una hora de Sofía. El muflón se caza todo el año, y el gamo, del 1 de septiembre al 31 de enero.',
        'Tres días de caza y cuatro noches en la casa forestal cuestan 1.690 €. El muflón de hasta 60 cm, 600 €, y el gamo de hasta 2 kg, 700 €.',
      ], ['Ver el programa de Bulgaria', 'caza-en-europa/bulgaria/bulgaria-programa-general']),
      S('Con arco, cerca de Madrid', [
        'En una finca a hora y media de Madrid, el muflón se rececha en celo y se espera el resto de la temporada. Los puestos quedan a 30 o 50 metros de los cebaderos.',
        'En la última tarifa, el día de caza costaba 150 € con pensión completa, y la medalla de oro de muflón con arco, 2.500 €.',
      ], ['Ver el muflón con arco', 'caza-con-arco/espana/espana-arco-muflon-espera-o-rececho']),
      S('Nueva Zelanda y Austria', [
        'En la Isla Sur de Nueva Zelanda, el gamo se junta con ciervo, tahr y rebeco. El gamo oro cuesta US$ 5.000 y el plata, US$ 2.500.',
        'En la Baja Austria, a 70 km de Viena, hay gamo y muflón junto a venado, rebeco y jabalí, en un programa de cuatro días con tres de caza.',
      ]),
    ],
    faq: [
      { q: '¿Cuándo está el muflón en celo?', a: 'En octubre y noviembre. Es cuando se caza a rececho.' },
      { q: '¿Cuándo es la ronca del gamo?', a: 'En Rumanía, la mejor época va del 25 de septiembre al 15 de noviembre.' },
      { q: '¿Se puede cazar el muflón todo el año?', a: 'En Bulgaria sí. En España, en espera fuera del celo.' },
      { q: '¿Cómo se paga el trofeo de gamo?', a: 'Por el peso de la cuerna en kilos, con un suplemento por cada 10 g por encima de cada tramo.' },
    ],
  },

  muntjac: {
    heading: 'Caza del muntjac y el ciervo acuático chino',
    intro: 'El muntjac y el ciervo acuático chino, el CWD, son dos de los trofeos más curiosos que se pueden cazar en Europa. Los dos viven en Inglaterra, y los cazamos en fincas de West Norfolk, a dos horas del aeropuerto de Stansted.',
    sections: [
      S('Cómo se caza', [
        'A rececho a pie y en espera desde torretas, en sesiones de unas tres horas. Cada cazador lleva su propio guía local.',
        'El muntjac se caza todo el año. El CWD, del 1 de noviembre al 31 de marzo. El programa es de tres días como mínimo.',
      ], ['Ver el muntjac y el CWD', 'caza-en-europa/inglaterra/inglaterra-caza-de-muntjac-y-cwd']),
      S('Los precios', [
        'En la última tarifa publicada, el día de caza costaba £ 300 y el acompañante no pagaba. El muntjac de medalla, £ 1.000, y el no medallable, £ 500.',
        'El CWD de medalla de plata costaba £ 900, y el de oro, £ 1.000. En las mismas fincas se puede cazar el antílope negro, por £ 3.000.',
      ]),
      S('Armas y papeles', [
        'Recomendamos no llevar arma propia. El corresponsal tiene rifles de calidad, y el rifle y las balas van incluidos.',
        'Hay que pagar aparte el permiso de armas para extranjeros y un certificado veterinario por trofeo. El alojamiento y las comidas se pagan directamente en el hotel.',
      ]),
      S('Con corzo', [
        'Entre abril y octubre, el muntjac se puede juntar con el corzo en las mismas fincas. Se cuenta con cobrar de 4 a 8 corzos en tres días.',
      ], ['Ver el corzo en Inglaterra', 'caza-en-europa/inglaterra/inglaterra-caza-de-corzos']),
    ],
    faq: [
      { q: '¿Cuántos días son?', a: 'Tres como mínimo.' },
      { q: '¿Qué aeropuerto queda más cerca?', a: 'Stansted, a unas dos horas. El traslado desde Stansted va incluido; desde Heathrow se paga aparte.' },
      { q: '¿Cuándo se caza el CWD?', a: 'Del 1 de noviembre al 31 de marzo. El muntjac, todo el año.' },
      { q: '¿Tengo que llevar mi rifle?', a: 'No hace falta. El rifle y las balas van incluidos, y le recomendamos no llevar arma propia.' },
    ],
  },

  'antilope-negro': {
    heading: 'Caza del antílope negro',
    intro: 'El antílope negro, el blackbuck, es originario de la India, pero hoy se caza en las estancias de Argentina. Lo organizamos en la provincia de Buenos Aires junto a chanchos, ciervo axis y carneros, y en La Pampa con ciervo colorado.',
    sections: [
      S('Provincia de Buenos Aires', [
        'Se caza en bañados, lagunas y sembrados, a 250 km de la capital, de mediados de abril a finales de julio.',
        'El día de caza con guía cuesta 200 € y el acompañante, 100 €. El antílope negro, sin límite de tamaño, 1.100 €.',
      ], ['Ver chanchos y antílopes', 'caza-en-america/argentina/argentina-chanchos-y-antilopes']),
      S('Un viaje con varias especies', [
        'En el mismo viaje se cazan chanchos, a 600 € sin límite de tamaño, ciervo axis, de 1.400 € a 2.400 € según la finca, y carneros, desde 900 €.',
        'El alojamiento corre por cuenta del cazador. Los traslados a los campos y las comidas en el campo van incluidos.',
      ]),
      S('La Pampa', [
        'En casa de estancia, con un mínimo de cinco días. Aquí el antílope negro se combina con el ciervo colorado, el jabalí y el puma.',
        'En la última tarifa publicada, el día de caza costaba 300 € y el antílope negro, 1.200 €. Los rifles se prestaban sin coste.',
      ], ['Ver el programa general de Argentina', 'caza-en-america/argentina/argentina-programa-general']),
    ],
    faq: [
      { q: '¿Cuál es la temporada?', a: 'De mediados de abril a finales de julio.' },
      { q: '¿Cuánto cuesta un antílope negro?', a: 'En la provincia de Buenos Aires, 1.100 € sin límite de tamaño, más 200 € por día de caza.' },
      { q: '¿Cuántos días son?', a: 'El programa general de La Pampa pide un mínimo de cinco días.' },
      { q: '¿Puedo alquilar el rifle?', a: 'Sí. En Buenos Aires cuesta 100 € por día y persona.' },
    ],
  },
  oso: {
    heading: 'Caza del oso',
    intro: 'El oso se caza en espera, en batida, desde un barco y hasta en la osera. Organizamos oso pardo en los Cárpatos de Rumanía, en Croacia y en Siberia, oso negro en Quebec, también con arco, grizzly en el Yukón y Kodiak en Alaska.',
    sections: [
      S('Rumanía, la mayor población de Europa', [
        'En los bosques de colina y montaña de los Cárpatos viven unos 8.000 osos pardos. Se cazan en primavera, del 15 de marzo al 14 de mayo, y en otoño, del 1 de octubre al 31 de diciembre.',
        'En espera, el programa cuesta 2.400 € y el oso de hasta 400 puntos CIC, 9.700 €. En batida, para grupos de cinco a siete cazadores, 2.700 € más 13.200 € por oso abatido.',
      ], ['Ver el oso en espera en Rumanía', 'caza-en-europa/rumania/rumania-osos-en-espera']),
      S('Croacia, osos de medalla', [
        'En los grandes bosques del centro del país, a dos o tres horas de Zagreb o Liubliana. Se espera de tarde y de noche en torretas sobre cebaderos controlados semanas antes.',
        'Un guarda acompaña al cazador y le ayuda a juzgar el oso. La mayoría de los osos abatidos son de medalla. En la última tarifa, la cacería costaba 1.900 € y el oso de bronce o plata, 4.900 €.',
      ], ['Ver el oso en Croacia', 'caza-en-europa/croacia/croacia-oso']),
      S('Siberia, cinco maneras de cazarlo', [
        'En el lago Baikal, en junio, desde un barco que atraca en los mejores puntos para recechar y esperar. En el Altái, en primavera, en espera sobre cebaderos.',
        'En invierno, en la osera: los tramperos localizan antes los encames y se llega en motos de nieve. Cerca de Jabárovsk está el grizzly negro, que solo vive en los bosques de Manchuria.',
      ], ['Ver el grizzly negro de Siberia', 'caza-en-asia/rusia/rusia-siberia-black-grizzly']),
      S('Oso negro en Quebec, con rifle o con arco', [
        'En Gaspé y New Brunswick, desde puestos elevados, en mayo y junio. Se puede cazar uno, dos o hasta tres osos.',
        'En la última tarifa, el primer oso con cinco días de caza costaba 3.500 €, el segundo 1.250 € y el acompañante 950 €. Hay un guía por cada cuatro cazadores.',
      ], ['Ver el oso negro con arco', 'caza-con-arco/canada/canada-arco-osos-negros']),
      S('Grizzly y Kodiak', [
        'En el Yukón, el grizzly se caza 1×1 en Devilhole, con avioneta, guías y caballos, en primavera y de agosto a octubre.',
        'En Alaska, el oso Kodiak se caza desde un yate en la isla Kodiak, en primavera y a finales de otoño. Son doce días de caza, con pesca de fletán y salmón.',
      ], ['Ver el oso Kodiak en Alaska', 'caza-en-america/eeuu/eeuu-alaska-oso-kodiak-desde-el-barco']),
    ],
    faq: [
      { q: '¿Cuándo se caza el oso en Rumanía?', a: 'En primavera, del 15 de marzo al 14 de mayo, y en otoño, del 1 de octubre al 31 de diciembre.' },
      { q: '¿Cuánto cuesta cazar un oso en Rumanía?', a: 'En espera, 2.400 € el programa y 9.700 € el oso de hasta 400 puntos CIC.' },
      { q: '¿Se puede cazar el oso con arco?', a: 'Sí, el oso negro en Quebec, desde puestos elevados.' },
      { q: '¿Qué pasa si no se caza el oso?', a: 'En los programas de Siberia se devuelve una parte, entre 2.000 € y 3.000 € según el programa.' },
    ],
  },

  lobo: {
    heading: 'Caza del lobo',
    intro: 'El lobo es un trofeo difícil, de muchas horas de espera. Lo organizamos en espera en las llanuras del sur de Macedonia, en batida con jabalí en el centro del país y en batidas por las estepas de Mongolia. En Canadá se puede añadir a una cacería de alce.',
    sections: [
      S('Macedonia, en espera', [
        'Es nuestro destino recomendado. Se caza en las llanuras del sur, a 80 km de Skopje, del 15 de octubre al 31 de marzo, con un guía profesional para cada cazador.',
        'Tres días de caza y cuatro noches cuestan 1.900 € con pensión completa. El lobo abatido, 2.900 €, y el permiso CITES, 500 €.',
      ], ['Ver el lobo en espera', 'caza-en-europa/macedonia/macedonia-lobo-en-espera']),
      S('Macedonia, en batida con jabalí', [
        'En una finca privada de montaña en el centro del país, con perros y ojeadores, de noviembre a enero. Todos los jabalíes van incluidos.',
        'En la última tarifa, el paquete de tres días costaba 2.690 €, y el lobo, 1.600 € en batida y 2.500 € en espera.',
      ], ['Ver lobo y jabalí en batida', 'caza-en-europa/macedonia/macedonia-lobo-y-jabali-en-batida']),
      S('Mongolia, las estepas', [
        'Batidas de lobo desde campamentos de yurtas, a 450 km de Ulán Bator, de abril a noviembre. Siete días de viaje, cinco de caza.',
        'En la última tarifa, el programa 1×1 con un lobo incluido costaba US$ 4.300, y cada lobo más, US$ 900. Se puede añadir corzo siberiano.',
      ], ['Ver las batidas de Mongolia', 'caza-en-asia/mongolia/mongolia-batidas-de-lobos']),
      S('Papeles del rifle', [
        'Para Macedonia basta con el DNI o el pasaporte y la tarjeta europea de armas. Nosotros preparamos la carta de invitación.',
        'Para ella necesitamos su nombre y pasaporte, la marca, el modelo y el número del rifle, cuántas balas lleva, con un máximo de 40, y los vuelos.',
      ]),
    ],
    faq: [
      { q: '¿Cuándo se caza el lobo en espera en Macedonia?', a: 'Del 15 de octubre al 31 de marzo.' },
      { q: '¿Cuánto cuesta cazar un lobo?', a: 'En Macedonia, 1.900 € los tres días de caza y 2.900 € el lobo abatido, más el CITES.' },
      { q: '¿Se puede exportar el trofeo?', a: 'Sí, con permiso CITES, que tiene su propia tasa en el programa.' },
      { q: '¿Puedo llevar mi rifle?', a: 'Sí. Con la tarjeta europea de armas y la carta de invitación que le preparamos, con un máximo de 40 balas.' },
    ],
  },

  'alce-caribu-muskox': {
    heading: 'Caza del alce, el caribú y el buey almizclero',
    intro: 'Son las grandes cacerías del norte. Organizamos el buey almizclero, o muskox, y el caribú en Groenlandia, el alce europeo y el bisonte en Bielorrusia, y el alce de Alaska-Yukón en Canadá, también con arco.',
    sections: [
      S('Muskox en Groenlandia', [
        'En primavera, de febrero a abril, se caza en los alrededores de Kangerlussuaq, en ATV sobre lagos helados y a pie en la entrada final. Hace un frío extremo y hace falta ropa técnica. El cazador paga US$ 8.500.',
        'En verano, de julio a septiembre, se sube por el río en barca y el helicóptero lleva a las zonas alejadas. Tres o cuatro días de caza con un macho incluido cuestan 6.000 €.',
      ], ['Ver el muskox en primavera', 'caza-en-europa/groenlandia/groenlandia-muskox-en-primavera']),
      S('Caribú en Narsarsuaq', [
        'De agosto a septiembre, con las mejores fechas del 24 de agosto al 30 de septiembre. Se duerme en un campamento de cabañas compartidas, en pensión completa.',
        'El caribú trofeo cuesta 11.900 €, y el combinado con buey almizclero, 20.900 €. El porcentaje de éxito es del 99 %.',
      ], ['Ver el caribú en Groenlandia', 'caza-en-europa/groenlandia/groenlandia-caribous']),
      S('Alce y bisonte en Bielorrusia', [
        'El alce europeo se caza en celo, del 8 al 20 de septiembre, y en noviembre, en grupos de dos a cuatro cazadores. Cuatro días de caza cuestan 1.800 € por persona en grupo de tres o cuatro.',
        'El trofeo se paga por kilos: el macho de hasta 6,99 kg, 2.300 €. En los mismos bosques se caza el bisonte europeo, una de las cacerías más especiales de Europa.',
      ], ['Ver el alce en Bielorrusia', 'caza-en-europa/bielorrusia/bielorrusia-alce']),
      S('Canadá, los alces más grandes', [
        'En el Yukón, el alce de Alaska-Yukón se caza 1×1, desde barca o a caballo, en once días. Al mismo viaje se pueden añadir grizzly, caribú, lobo u oso negro.',
        'Con arco, se rececha en septiembre junto al río Nisling, al que se llega en hidroavión. En British Columbia hay paquetes de alce, caribú, wapití o cabra de las Rocosas desde cinco días.',
      ], ['Ver el alce con arco en el Yukón', 'caza-con-arco/canada/yukon-arco-alce']),
    ],
    faq: [
      { q: '¿Se puede cazar el muskox con arco?', a: 'Sí, en verano en Kangerlussuaq.' },
      { q: '¿Cuándo es el celo del alce en Bielorrusia?', a: 'Del 8 al 20 de septiembre.' },
      { q: '¿Cuánto cuesta cazar un muskox?', a: 'En verano, 6.000 € con un macho incluido. En primavera, US$ 8.500.' },
      { q: '¿Qué ropa hace falta en Groenlandia?', a: 'En primavera, ropa técnica para frío extremo. Es una cacería en condiciones árticas.' },
    ],
  },
  becada: {
    heading: 'Caza de la becada',
    intro: 'La becada se caza al salto, detrás de un buen perro de muestra. La organizamos en Bulgaria, en los robledales de la montaña de Strandja, entre el mar Negro y la frontera turca, sin límite de piezas y en grupos pequeños.',
    sections: [
      S('Strandja, monte bajo y robledal', [
        'Es una montaña baja con grandes robledales, en el sudeste de Bulgaria, a 450 km de Sofía. Se caza del 15 de noviembre al 15 de febrero.',
        'Cada dos o tres cazadores llevan un guía profesional con perros de muestra. Las becadas no tienen límite.',
      ], ['Ver las becadas en Bulgaria', 'caza-en-europa/bulgaria/bulgaria-becadas']),
      S('Precio y viaje', [
        'Son cuatro noches con tres días de caza, en pensión completa, en una casa forestal o un hotel cercano. En grupo de dos o tres, 1.900 € por cazador; de cuatro en adelante, 1.700 €.',
        'El día adicional cuesta 420 € y el acompañante, 165 € al día. La recogida en el aeropuerto de Sofía y el permiso de caza van incluidos.',
      ]),
      S('Escopeta y perros', [
        'Se puede alquilar escopeta por 40 € al día, y la caja de 25 cartuchos cuesta 12 €. Si lleva sus propios perros, el alojamiento de los perros está incluido.',
      ]),
    ],
    faq: [
      { q: '¿Cuál es la temporada?', a: 'Del 15 de noviembre al 15 de febrero.' },
      { q: '¿Hay cupo de becadas?', a: 'No, se cazan sin límite.' },
      { q: '¿Cuánto cuesta?', a: 'Desde 1.700 € por cazador en grupo de cuatro o más, con tres días de caza y pensión completa.' },
      { q: '¿Puedo llevar mis perros?', a: 'Sí, y su alojamiento va incluido. Si no, hay perros de muestra con guía por 40 € al día.' },
    ],
  },

  urogallo: {
    heading: 'Caza del urogallo',
    intro: 'El urogallo se caza en primavera, cuando el gallo canta en celo al amanecer. Lo organizamos en los Ródopes de Bulgaria, y en Siberia se puede añadir urogallo y gallo lira a una cacería de oso.',
    sections: [
      S('Los Ródopes, en celo', [
        'En bosques de coníferas entre 1.200 y 2.200 metros, en el sur de Bulgaria. La temporada va del 15 de abril al 15 de mayo, y lo mejor es hasta el 5 de mayo.',
        'Se rececha por la mañana con un guía para cada cazador y 4×4. Son cuatro noches y tres días de caza por 1.900 €, y el urogallo abatido, 2.800 €.',
      ], ['Ver el urogallo en Bulgaria', 'caza-en-europa/bulgaria/bulgaria-urogallo']),
      S('Por la tarde, corzo y jabalí', [
        'Desde el 1 de mayo, las tardes se aprovechan para el corzo en rececho y espera y para el jabalí en espera. Se paga cada pieza según su trofeo.',
        'El corzo de hasta 250 g cuesta 150 €, y el jabalí de hasta 14 cm, 300 €.',
      ]),
      S('Siberia', [
        'En la cacería de oso pardo en espera del Altái se pueden añadir dos especies de urogallo, en Buriatia, y el gallo lira, por 2.200 €.',
      ], ['Ver el oso en el Altái', 'caza-en-asia/rusia/rusia-siberia-oso-pardo-espera-y-rececho']),
    ],
    faq: [
      { q: '¿Cuál es la mejor época?', a: 'Del 15 de abril al 5 de mayo.' },
      { q: '¿Cuánto dura el viaje?', a: 'Cuatro noches y tres días de caza.' },
      { q: '¿Cuánto cuesta cazar un urogallo?', a: 'En Bulgaria, 1.900 € la estancia y 2.800 € el urogallo abatido.' },
      { q: '¿Se puede combinar con otras especies?', a: 'Sí, desde el 1 de mayo, con corzo y jabalí por la tarde.' },
    ],
  },

  'acuaticas-y-faisanes': {
    heading: 'Caza de acuáticas y faisanes',
    intro: 'Jornadas de patos, gansos y faisanes a la inglesa, en fincas de West Norfolk, a una hora del aeropuerto de Stansted. Cada cazador tiene su propio guía, y las escopetas y los cartuchos van incluidos.',
    sections: [
      S('Las especies', [
        'Ánade real, silbón, cerceta, ganso común y ganso canadiense están garantizados. Son frecuentes el ánade friso, el porrón moñudo y el ganso egipcio.',
        'También se cazan faisanes, perdices, becadas y agachadizas.',
      ], ['Ver las acuáticas en Inglaterra', 'caza-en-europa/inglaterra/inglaterra-caza-de-acuaticas']),
      S('Cuándo ir', [
        'Las acuáticas se cazan del 1 de septiembre al 31 de enero, y lo mejor es octubre y noviembre. Los faisanes, del 1 de octubre al 31 de enero, mejor de noviembre a enero.',
      ]),
      S('Precios', [
        'En la última tarifa publicada, el día costaba £ 250, con un mínimo de dos días, y el acompañante no pagaba. Cada acuática, £ 20, y cada faisán, perdiz o becada, £ 30.',
        'Se duerme en el bungalow de la finca, con desayuno y taco a mediodía, y se cena en un pub de la zona.',
      ]),
      S('Con muntjac y CWD', [
        'En las mismas fincas se puede cazar el muntjac y el ciervo acuático chino. Así, el mismo viaje sirve para la escopeta y para el rifle.',
      ], ['Ver el muntjac y el CWD', 'caza-en-europa/inglaterra/inglaterra-caza-de-muntjac-y-cwd']),
    ],
    faq: [
      { q: '¿Cuál es la mejor época?', a: 'Acuáticas en octubre y noviembre; faisanes de noviembre a enero.' },
      { q: '¿Cuántos días hay que contratar?', a: 'Dos como mínimo.' },
      { q: '¿Tengo que llevar escopeta?', a: 'No. Las escopetas y los cartuchos van incluidos, y le recomendamos no llevar arma propia.' },
      { q: '¿Qué patos y gansos se cazan?', a: 'Ánade real, silbón, cerceta, ganso común y ganso canadiense, garantizados. A veces, ánade rabudo, cuchara y porrón europeo.' },
    ],
  },
};

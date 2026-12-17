// Guía práctica de cada especie: calendario de temporadas por programa y consejos (método, calibre,
// trofeo, forma física, equipo y papeles). Solo datos de los programas y conocimiento general de caza.
// m: los 12 meses de enero a diciembre. '.' cerrado, 'o' temporada abierta, 'O' mejor época.
// Mientras no esté traducida, solo sale en español (practicalAll: true la muestra en todos los idiomas).

export const practical = {
  ibex: {
    seasons: [
      { name: 'Íbice siberiano', place: 'Kazajistán · 1 ago – 15 nov', m: '.......oooo.', href: 'caza-en-asia/kazakhstan/kazakhstan-ibex-zonas-premium' },
      { name: 'Íbex de Asia Central', place: 'Tayikistán · mediados de agosto a mediados de diciembre', m: '.......ooooo', href: 'caza-en-asia/tayikistan/tayikistan-ibex' },
      { name: 'Íbex', place: 'Kirguizia · 15 ago – 1 mar', m: 'oo.....oOOOO', href: 'caza-en-asia/kirguizia/kirguizia-ibex' },
      { name: 'Íbex del Altái y del Gobi', place: 'Mongolia · 1 jun – 1 nov', m: '.....ooooo..', href: 'caza-en-asia/mongolia/mongolia-ibex' },
      { name: 'Íbex bezoar', place: 'Turquía · 1 sep – 31 mar', m: 'ooo.....ooOO', href: 'caza-en-asia/turquia/turquia-ibex-bezoar' },
    ],
    seasonNote: 'Irán y el íbex alpino de Austria no tienen fechas publicadas: pregúntenos por la temporada.',
    tips: [
      {
        icon: 'metodo', h: 'Cómo se caza',
        p: [
          'Es un rececho de montaña, y casi todo el día se pasa mirando. El guía localiza los machos con prismáticos y telescopio, a veces a varios kilómetros, y decide si merece la pena entrarles.',
          'La entrada puede llevar horas. Se intenta llegar por encima del animal y con el viento de cara. En Kazajistán, Kirguizia y Tayikistán los caballos le acercan, pero el último tramo siempre es a pie.',
        ],
      },
      {
        icon: 'calibre', h: 'Calibre y disparo',
        p: [
          'Cuente con tiros de 200 a 350 metros, muchas veces cuesta arriba o cuesta abajo. Va bien un calibre tenso con una bala que aguante, como el 7 mm Rem. Mag. o el .300 Win. Mag., y un visor de aumentos variables.',
          'Llegue con el rifle reglado a 200 metros y practique antes en casa a 300, tumbado y apoyado en la mochila. Un telémetro que corrija el ángulo ayuda mucho.',
          'Tire a la paletilla y sin prisa. Un íbex herido en una pared es muy difícil de cobrar, y en Turquía un animal herido con sangre se paga como cazado.',
        ],
      },
      {
        icon: 'trofeo', h: 'Qué es un buen trofeo',
        p: [
          'Se mide la longitud de cada cuerno por la cara delantera, de la base a la punta. En Kazajistán la tasa sube por tramos: hasta 110 cm, de 110 a 135 cm y más de 135 cm, que ya es un íbice de primera.',
          'En Tayikistán salen machos de un metro a 135 cm. El bezoar de Turquía es más corto: allí lo esperable es un trofeo de 100 a 110 cm. El íbex alpino de Austria va de 70 a 95 cm.',
          'La edad se calcula contando los anillos del cuerno. El guía se lo confirmará en el telescopio antes del disparo.',
        ],
      },
      {
        icon: 'forma', h: 'Forma física',
        p: [
          'Es caza de alta montaña y se nota. En Tayikistán se caza entre 2.000 y 2.500 metros, y en Kirguizia, entre 3.500 y 3.700. Allí el segundo día se dedica a aclimatarse y a probar los rifles.',
          'Empiece a prepararse dos o tres meses antes: cuestas con la mochila cargada, escaleras y caminatas largas. Si no ha montado nunca a caballo, unas clases le ahorrarán muchas agujetas.',
        ],
      },
      {
        icon: 'equipo', h: 'Qué llevar',
        list: [
          'Botas de montaña rígidas y ya domadas. No estrene botas en la cacería.',
          'Ropa por capas: térmica, forro polar y una chaqueta cortavientos e impermeable. En Tayikistán, en diciembre, hace unos 3 °C de día y -2 °C de noche.',
          'Un saco de dormir caliente: se duerme en yurtas, tiendas o campamentos volantes.',
          'Prismáticos, gafas de sol, guantes, gorro y bastones. Si lo tiene, un telescopio terrestre con trípode.',
          'Si vuela por Estambul, las ópticas en el maletín del rifle y no en la mochila: en la escala las retiran.',
        ],
        p: [],
      },
      {
        icon: 'papeles', h: 'El trofeo a casa',
        p: [
          'En Tayikistán y Kirguizia el programa incluye la documentación para exportar el trofeo. En Kazajistán el certificado veterinario cuesta 300 €, y el envío por DHL va aparte. En Turquía la preparación del trofeo cuesta 250 €.',
          'Para traerlo a España hacen falta el permiso de exportación del país, el certificado veterinario y la inspección sanitaria al llegar. Si caza un lobo en Tayikistán, sepa que normalmente no se puede exportar.',
          'Le orientamos en todo el proceso. El papeleo corre a cargo del cazador.',
        ],
      },
    ],
  },

  jabali: {
    seasons: [
      { name: 'Batidas en reservas', place: 'Turquía · 15 oct – 15 feb', m: 'oo.......ooo', href: 'caza-en-asia/turquia/turquia-batidas-jabali-caza-en-reservas' },
      { name: 'Batida de día y rececho de noche', place: 'Turquía · octubre a febrero', m: 'oo.......ooo', href: 'caza-en-asia/turquia/turquia-jabali-caza-mixta' },
      { name: 'Caza nocturna VIP y paquetes', place: 'Turquía · todo el año, mejor de marzo a septiembre', m: 'ooOOOOOOOooo', href: 'caza-en-asia/turquia/turquia-jabali-paquetes-caza-nocturna' },
      { name: 'Jabalí con arco', place: 'Costa de Turquía · mayo a octubre', m: '....oooooo..', href: 'caza-con-arco/turquia/turquia-arco-jabali' },
      { name: 'Batidas de jabalí', place: 'Irán · 1 jun – 15 mar', m: 'OOo..oooooOO', href: 'caza-en-asia/iran/iran-batidas-jabali' },
      { name: 'Grandes cochinos', place: 'Tayikistán · rececho todo el año; esperas en junio, julio y septiembre', m: 'OOOooooooooO', href: 'caza-en-asia/tayikistan/tayikistan-grandes-cochinos' },
      { name: 'Lobo y jabalí en batida', place: 'Macedonia · noviembre a enero', m: 'o.........oo', href: 'caza-en-europa/macedonia/macedonia-lobo-y-jabali-en-batida' },
      { name: 'Batidas de jabalí', place: 'Túnez · 1 oct – 31 ene', m: 'o........ooo', href: 'caza-en-africa/tunez/tunez-batidas-jabali' },
      { name: 'Chanchos', place: 'Argentina · mediados de abril a finales de julio', m: '...oooo.....', href: 'caza-en-america/argentina/argentina-chanchos-y-antilopes' },
      { name: 'Grandes jabalíes con arco', place: 'España, a una hora de Madrid · todo el año', m: 'oooooooooooo', href: 'caza-con-arco/espana/espana-arco-jabali-en-espera' },
    ],
    seasonNote: 'Las esperas y batidas de Rumanía siguen el calendario de cada temporada: pregúntenos por las fechas.',
    tips: [
      {
        icon: 'metodo', h: 'Tres formas de cazarlo',
        p: [
          'En batida, desde un puesto fijo, con perros y ojeadores. Los jabalíes llegan corriendo y el tiro es rápido, a menudo entre árboles. Es una caza de grupo: en las reservas de Turquía, de 8 a 14 cazadores.',
          'En espera, desde una torreta o un puesto junto al cebadero o a una zona de paso, al anochecer y de noche. Es la caza de Rumanía y de las noches de luna llena en Tayikistán.',
          'En rececho nocturno, andando de noche con el guía y un visor térmico hasta ver al macho. Es lo que hacemos en las reservas de Turquía.',
        ],
      },
      {
        icon: 'calibre', h: 'Calibre y disparo',
        p: [
          'En batida conviene una bala pesada que pare al animal: 9,3×62, 8×57, .30-06 o .300 Win. Mag. Monte un visor de pocos aumentos, de 1 a 4 o de 1 a 6, con punto iluminado.',
          'En espera y de noche los tiros son cortos. En la caza mixta de Turquía el organizador pone rifles con visores nocturnos Hikmicro y láser. En Túnez el rifle está prohibido: se caza con escopeta.',
          'Con el jabalí corriendo, adelante el disparo, y no tire nunca con un ojeador o un perro en la línea. El herido se paga casi en todas partes: 590 € en la caza mixta de Turquía y 350 € en Irán.',
        ],
      },
      {
        icon: 'trofeo', h: 'Qué es un buen trofeo',
        p: [
          'El trofeo son las navajas, los colmillos de abajo. Su medida real solo se sabe al sacarlas, porque buena parte va dentro de la mandíbula.',
          'Las tarifas suben con la medida. Una navaja de 20 cm es ya un gran macho, y de 24 cm en adelante, un trofeo excepcional. En las reservas de Turquía la media de abates pasa de 23 cm, y allí y en Tayikistán salen navajas de 30 y 31 cm.',
          'Estimar la navaja de noche no es fácil. Por eso, en las noches de Turquía, si por error abate un macho de menos de 20 cm, no se le cobra.',
        ],
      },
      {
        icon: 'forma', h: 'Forma física',
        p: [
          'Batidas y esperas piden poco: andar hasta el puesto y aguantar horas quieto y en silencio, a veces con frío.',
          'El rececho nocturno es andar despacio varias horas de noche. Lo que más cansa es dormir poco varias noches seguidas.',
          'Tayikistán es otra cosa: laderas empinadas de alta montaña, a caballo y a pie, y en invierno con nieve. Allí sí hace falta buena forma física.',
        ],
      },
      {
        icon: 'equipo', h: 'Qué llevar',
        list: [
          'Para esperas y noches, ropa de colores apagados que no haga ruido al moverse.',
          'Para batida, ropa de abrigo y un taburete plegable. Pregúntenos si en su destino es obligatorio el chaleco naranja.',
          'Una linterna de luz roja o verde, que espanta menos.',
          'Con arco en Turquía: térmico y nocturno con telémetro, visor de pines con luz en el pin y un mínimo de 40 flechas, todas con luminoso.',
        ],
        p: [],
      },
      {
        icon: 'papeles', h: 'El trofeo a casa',
        p: [
          'Los colmillos se preparan en destino: de 50 a 60 € por jabalí en Turquía y 30 € la extracción en Irán. En Argentina, la limpieza de colmillos cuesta 20 € por pieza.',
          'Por la peste porcina africana, los trofeos de jabalí deben llegar a España limpios, hervidos y sin restos de carne, con su certificado veterinario. Si quiere la piel o la cabeza naturalizada, consúltenos antes de ir.',
          'Le orientamos en todo el proceso. El papeleo corre a cargo del cazador.',
        ],
      },
    ],
  },
};

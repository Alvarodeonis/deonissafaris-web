// Guía práctica de cada especie: calendario de temporadas por programa y consejos (método, calibre,
// trofeo, forma física, equipo y papeles). Solo datos de los programas y conocimiento general de caza.
// m: los 12 meses de enero a diciembre. '.' cerrado, 'o' temporada abierta, 'O' mejor época.
// Traducciones: src/i18n/text/<idioma>/88-practica.json (si cambia un texto aquí, cámbielo también allí).

export const practical = {

  oso: {
    seasons: [
      { name: 'Oso en espera', place: 'Rumanía · primavera y otoño', m: '..OOO....oOo', href: 'caza-en-europa/rumania/rumania-osos-en-espera' },
      { name: 'Oso en batida', place: 'Rumanía · primavera y otoño', m: '..OOO....oOo', href: 'caza-en-europa/rumania/rumania-caza-de-oso-en-batida' },
      { name: 'Oso pardo', place: 'Croacia · 16 feb – 15 may y 15 sep – 15 dic', m: '.oooo...oooo', href: 'caza-en-europa/croacia/croacia-oso' },
      { name: 'Oso negro', place: 'Quebec (Canadá) · mayo y principios de junio', m: '....Oo......', href: 'caza-en-america/canada/canada-oso-negro-en-quebec' },
      { name: 'Oso negro con arco', place: 'Quebec (Canadá) · 20 may – 20 jun', m: '....oo......', href: 'caza-con-arco/canada/canada-arco-osos-negros' },
      { name: 'Oso pardo siberiano', place: 'Rusia · 20 abr – 15 jun', m: '...ooo......', href: 'caza-en-asia/rusia/rusia-siberia-oso-pardo-espera-y-rececho' },
      { name: 'Oso Kodiak desde el barco', place: 'Alaska (EE. UU.) · primavera y otoño', m: '...oo....oo.', href: 'caza-en-america/eeuu/eeuu-alaska-oso-kodiak-desde-el-barco' },
      { name: 'Grizzly', place: 'Yukón (Canadá) · 15 abr – 21 jun y 15 ago – 30 oct', m: '...ooo.ooo..', href: 'caza-en-america/canada/canada-yukon-alce-dall-grizzly' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'Casi siempre en espera, desde una torreta junto a un cebadero preparado semanas antes, por la tarde y de noche. En Croacia se aprovecha la luna llena. Un guarda le acompaña y le dice si el oso merece la pena.',
        'En Rumanía también hay batidas, con un mínimo de cinco o seis cazadores. En Kodiak se caza a rececho desde un yate, y en el Yukón, con avioneta y caballos.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Para el oso pardo, un .300 Win. Mag., un 8×68 S o un 9,3×62, con bala pesada de expansión controlada. Para el oso negro de Quebec basta un .30-06.',
        'En espera el tiro es corto pero con poca luz: lleve un visor luminoso. Espere a que el oso se ponga de costado. Un oso herido cuesta 3.000 € en batida y 2.000 € en espera en Rumanía.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El oso se mide por el cráneo, sumando largo y ancho, en puntos CIC. En Croacia la tarifa cambia a los 300, 350 y 450 puntos, y la mayoría de los osos abatidos son de medalla. En Rumanía sube a partir de 400 puntos.',
        'La piel también cuenta: en primavera y otoño el pelo está mejor que en verano.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'La espera no pide forma, pero sí aguantar quieto y callado muchas horas. Kodiak, Siberia y el Yukón son cacerías duras, de montaña y de varios días.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Ropa de abrigo silenciosa: en la torreta se enfría uno rápido. En el Altái, en primavera, de -3 a -7 °C de noche.',
        'Un cojín para el asiento y guantes finos para disparar.',
        'En Quebec, repelente de mosquitos.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El oso está en CITES, también el pardo cazado dentro de la Unión Europea. En Quebec la preparación de la piel, el CITES y la documentación cuestan 200 € por oso.',
        'Para España puede hacer falta permiso de importación según el país. Se lo explicamos antes de reservar; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  lobo: {
    seasons: [
      { name: 'Lobo en espera', place: 'Macedonia · 15 oct – 31 mar', m: 'ooo......ooo', href: 'caza-en-europa/macedonia/macedonia-lobo-en-espera' },
      { name: 'Lobo y jabalí en batida', place: 'Macedonia · noviembre a enero', m: 'o.........oo', href: 'caza-en-europa/macedonia/macedonia-lobo-y-jabali-en-batida' },
      { name: 'Batidas de lobos', place: 'Mongolia · abril a octubre', m: '...ooooooo..', href: 'caza-en-asia/mongolia/mongolia-batidas-de-lobos' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'En espera, en las llanuras del sur de Macedonia, a 80 km de Skopie, con un guía por cazador durante tres días. Es caza de paciencia y de suerte.',
        'En batida, con perros y ojeadores en una finca de montaña del centro de Macedonia, junto con el jabalí. En Mongolia, en las estepas, desde campamentos de yurtas, con un lobo incluido en el precio.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'En espera, un calibre tenso que no destroce la piel, como el .243 o el .308. En batida, el mismo rifle de jabalí.',
        'El lobo ve y oye muy bien. Tendrá una sola ocasión, y en Macedonia un lobo herido y no cobrado cuesta 1.000 €.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El trofeo es la piel, y la mejor es la de invierno, más larga y espesa. El cráneo también se mide en puntos CIC.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Ropa de abrigo silenciosa para las esperas de invierno.',
        'Para Macedonia, el pasaporte europeo de armas o la licencia. Preparamos la invitación del rifle con su pasaporte, los datos del arma y los vuelos; el máximo son 40 balas.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El lobo necesita CITES: en la espera de Macedonia cuesta 500 €, y en la batida está incluido en la tasa. El lobo de Tayikistán normalmente no se puede exportar.',
        'Para España puede hacer falta permiso de importación. Le orientamos antes de reservar; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  'alce-caribu-muskox': {
    seasons: [
      { name: 'Muskox en primavera', place: 'Groenlandia · 15 feb – 15 abr', m: '.ooo........', href: 'caza-en-europa/groenlandia/groenlandia-muskox-en-primavera' },
      { name: 'Muskox en verano', place: 'Groenlandia · julio a septiembre', m: '......ooo...', href: 'caza-en-europa/groenlandia/groenlandia-muskox-en-verano' },
      { name: 'Muskox con arco', place: 'Groenlandia · julio a septiembre', m: '......ooo...', href: 'caza-con-arco/groenlandia/groenlandia-arco-muskox' },
      { name: 'Caribú', place: 'Groenlandia · agosto y septiembre', m: '.......oO...', href: 'caza-en-europa/groenlandia/groenlandia-caribous' },
      { name: 'Alce en celo', place: 'Bielorrusia · 8 – 20 sep y noviembre', m: '........o.o.', href: 'caza-en-europa/bielorrusia/bielorrusia-alce' },
      { name: 'Alce, Dall y grizzly', place: 'Yukón (Canadá) · 1 ago – 3 oct', m: '.......oo...', href: 'caza-en-america/canada/canada-yukon-alce-dall-grizzly' },
      { name: 'Alce con arco', place: 'Yukón (Canadá) · septiembre', m: '........o...', href: 'caza-con-arco/canada/yukon-arco-alce' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'El buey almizclero, en primavera, se busca en ATV sobre los lagos helados de Kangerlussuaq y la entrada final es a pie. En verano se llega al campamento en barca y se caza a pie.',
        'El caribú de Narsarsuaq tiene un 99 % de éxito. El alce se caza en celo: en Bielorrusia, en grupos de dos a cuatro cazadores; en el Yukón, desde barca o a caballo.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Para el alce, un 9,3×62, un .338 o un .300 Win. Mag. con bala pesada. Para caribú y muskox, un .300 basta. En la tundra los tiros pueden ser largos, de 200 a 300 metros.',
        'En Groenlandia se puede alquilar el rifle por US$ 250 para toda la cacería. En Bielorrusia, un alce herido se paga.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El alce europeo se paga por el peso de la cuerna: en Bielorrusia, hasta 7 kg, de 7 a 9 kg y más de 9 kg. El caribú se juzga por la longitud y las puntas de la cuerna.',
        'El muskox se valora por la base de los cuernos, el boss, que debe ser ancho y duro, y por la longitud de las puntas.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Groenlandia pide aguantar el frío más que andar mucho. El Yukón es otra cosa: diez u once días 1×1, con avioneta y caballos, en montaña.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'En la primavera de Groenlandia, ropa técnica para frío extremo: es imprescindible.',
        'Botas impermeables y aislantes, guantes y gorro de repuesto.',
        'Prismáticos y gafas de sol: la nieve deslumbra.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'En Bielorrusia un taxidermista certificado prepara el trofeo, que llega a España por avión vía Fráncfort con su control veterinario. En Groenlandia el envío y la documentación de un trofeo adicional cuestan US$ 500.',
        'Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  becada: {
    seasons: [
      { name: 'Becadas', place: 'Bulgaria · 15 nov – 15 feb', m: 'oo........oo', href: 'caza-en-europa/bulgaria/bulgaria-becadas' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'Al salto, con perros de muestra y un guía profesional por cada dos o tres cazadores. Se caza en los robledales y el monte bajo de Strandja, entre el mar Negro y la frontera turca, y sin límite de piezas.',
      ] },
      { icon: 'calibre', h: 'Escopeta y cartucho', p: [
        'El tiro es corto y rápido, entre árboles. Use choques abiertos y perdigón fino, del 8 o del 9. Una escopeta ligera se agradece al final del día.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Se anda todo el día detrás de los perros por monte bajo. No es duro, pero conviene estar acostumbrado a caminar.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Pantalón y chaqueta resistentes a las zarzas.',
        'Botas impermeables: en invierno el monte está húmedo.',
        'El pasaporte europeo de armas si lleva su escopeta.',
      ], p: [] },
    ],
  },

  urogallo: {
    seasons: [
      { name: 'Urogallo en celo', place: 'Bulgaria · 15 abr – 15 may', m: '...Oo.......', href: 'caza-en-europa/bulgaria/bulgaria-urogallo' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A rececho al canto, de madrugada, en los bosques de coníferas de los Ródopes, entre 1.200 y 2.200 metros. Se avanza solo mientras el gallo canta la parte final de su canción, cuando no oye, y se para en cuanto calla.',
        'Lo mejor es hasta el 5 de mayo. Desde el 1 de mayo, por la tarde, se puede cazar corzo y jabalí.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'El tiro es a poca distancia, en el árbol o en el suelo. Pregúntenos qué arma conviene llevar. Un urogallo herido y no cobrado cuesta 1.200 €.',
      ] },
      { icon: 'trofeo', h: 'El trofeo', p: [
        'El urogallo se naturaliza entero. Trate el ave con cuidado para no estropear el plumaje y désela al guía para la primera preparación.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Madrugones de noche cerrada y subidas por el bosque de montaña. Es exigente, aunque las jornadas no son largas.',
      ] },
    ],
  },

  'acuaticas-y-faisanes': {
    seasons: [
      { name: 'Acuáticas', place: 'Inglaterra · 1 sep – 31 ene', m: 'o.......oOO.', href: 'caza-en-europa/inglaterra/inglaterra-caza-de-acuaticas' },
      { name: 'Faisanes', place: 'Inglaterra · 1 oct – 31 ene', m: 'O........oOO', href: 'caza-en-europa/inglaterra/inglaterra-caza-de-acuaticas' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'Jornadas en fincas de West Norfolk, a una hora de Stansted, con un guía local por cazador. Ánade real, silbón, cerceta, ganso común y ganso canadiense están garantizados; el friso, el porrón moñudo y el ganso egipcio son frecuentes.',
        'Se puede juntar con muntjac y ciervo acuático chino en el mismo viaje.',
      ] },
      { icon: 'calibre', h: 'Escopeta y cartucho', p: [
        'Recomendamos no llevar arma propia: el guía pone escopetas buenas y los cartuchos están incluidos. Para las acuáticas, en Inglaterra la munición debe ser sin plomo.',
        'Cada pieza se paga: 20 libras las acuáticas y 30 los faisanes, perdices, becadas y agachadizas. Las heridas se cobran igual.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Botas altas o vadeadores para las lagunas.',
        'Ropa impermeable de colores apagados.',
        'Gorro y guantes para los pasos del amanecer.',
      ], p: [] },
    ],
  },

  ciervo: {
    seasons: [
      { name: 'Ciervo rojo y wapití', place: 'Nueva Zelanda · marzo a agosto', m: '..OOoooo....', href: 'caza-en-oceania/nueva-zelanda/nueva-zelanda-programa-general' },
      { name: 'Ciervo con arco', place: 'Nueva Zelanda · marzo a agosto', m: '..OOoooo....', href: 'caza-con-arco/nueva-zelanda/nueva-zelanda-arco-ciervos' },
      { name: 'Ciervo de los Cárpatos', place: 'Rumanía · 1 sep – 31 dic', m: '........OOoo', href: 'caza-en-europa/rumania/rumania-caza-de-ciervo' },
      { name: 'Ciervo en berrea', place: 'Bielorrusia · septiembre', m: '........O...', href: 'caza-en-europa/bielorrusia/bielorrusia-ciervos-grandes' },
      { name: 'Maral', place: 'Kazajistán · 10 sep – 5 oct', m: '........o...', href: 'caza-en-asia/kazakhstan/kazakhstan-maral' },
      { name: 'Corzos y ciervos', place: 'Escocia · 1 jul – 20 oct', m: '......oooo..', href: 'caza-en-europa/escocia/escocia-corzos-y-ciervos' },
      { name: 'Ciervo en los Andes', place: 'Argentina · 15 mar – 15 abr', m: '..oo........', href: 'caza-en-america/argentina/argentina-ciervo-en-los-andes' },
    ],
    seasonNote: 'En la finca de Guadalajara el venado se caza en berrea a finales de septiembre y en espera el resto de la temporada.',
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'En berrea, cuando los machos braman y se dejan ver, se recechan siguiendo la voz al amanecer y al atardecer. Fuera del celo se caza en espera o a rececho tranquilo.',
        'Cada sitio tiene su época. En Europa la berrea es en septiembre y octubre. En Argentina y Nueva Zelanda, al otro lado del mundo, en marzo y abril.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'El ciervo es grande y aguanta. Use un .300, un 7 mm magnum, un 8×57 o un 9,3×62, con bala que penetre bien. En berrea los tiros suelen ser de 80 a 200 metros.',
        'Un ciervo herido cuesta caro: 1.500 € en Rumanía, la tarifa completa en Bielorrusia y en la finca de Guadalajara se considera abatido.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'En Europa se pesa la cuerna con el cráneo, en kilos, y se puntúa en CIC. En Rumanía la tarifa sube cada kilo a partir de 7, y pasar de 11 kg es un gran ciervo. En Bielorrusia salen ciervos de 12 a 14 kg.',
        'En Nueva Zelanda y Argentina se usan los puntos SCI o CIC. En los Andes la media de trofeos supera los 195 puntos CIC, y en Guadalajara se busca el venado de oro.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'En llanura y en finca, poca. En los Cárpatos de montaña y en Kazajistán, donde el maral se caza a caballo y a pie durante diez días, sí hace falta estar en forma.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Ropa silenciosa de colores apagados: en la berrea se entra muy cerca.',
        'Botas cómodas e impermeables.',
        'Prismáticos y un cortavientos para las madrugadas.',
        'Para Kazajistán, saco de dormir: se duerme en tiendas, yurtas o campamentos volantes.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'Dentro de la Unión Europea el trofeo viaja con su certificado veterinario. Bielorrusia no es de la UE: allí el trofeo debe ir bien preparado y seco para el control veterinario en España.',
        'Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  corzo: {
    seasons: [
      { name: 'Corzos a peso', place: 'Polonia · desde el 11 de mayo', m: '....ooooo...', href: 'caza-en-europa/polonia/polonia-caza-de-corzos-a-peso' },
      { name: 'Corzos a peso', place: 'Hungría · 15 abr – 30 sep', m: '...oooooo...', href: 'caza-en-europa/hungria/hungria-corzos-a-peso' },
      { name: 'Corzos', place: 'Rumanía · 1 may – 15 oct', m: '....OOOOoo..', href: 'caza-en-europa/rumania/rumania-caza-de-corzos' },
      { name: 'Corzos', place: 'Inglaterra · abril a octubre', m: '...ooooooo..', href: 'caza-en-europa/inglaterra/inglaterra-caza-de-corzos' },
      { name: 'Corzos y ciervos', place: 'Escocia · 1 abr – 20 oct', m: '...ooooooo..', href: 'caza-en-europa/escocia/escocia-corzos-y-ciervos' },
      { name: 'Grandes corzos', place: 'España · 1 abr – 30 oct', m: '...ooooooo..', href: 'caza-en-europa/espana/espana-grandes-corzos' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A rececho y en espera desde torretas, al amanecer y al atardecer. En Inglaterra cada sesión dura unas tres horas, y la expectativa es de cuatro a ocho corzos en tres días.',
        'En Rumanía hay dos momentos buenos: del 1 de mayo al 15 de junio, con la vegetación baja, y del 20 de julio al 10 de agosto, en el celo, cuando se puede llamar al macho con reclamo.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Basta un calibre ligero, como el .243, el 6,5×55 o el .270. Los tiros van de 80 a 200 metros.',
        'Cuide dónde pone la bala. En Inglaterra se cobran 2,5 libras por kilo de carne estropeada, y recomendamos no llevar arma propia: el guía presta rifles buenos sin coste.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El corzo se paga por el peso del trofeo, en gramos, con el cráneo entero y 24 horas después de hervirlo. En Inglaterra se descuentan 90 g. En Hungría el peso oficial lo fija la junta de homologación.',
        'A partir de 400 g es un buen corzo, y de 500 g, un trofeo excepcional. En la finca de Guadalajara se busca el oro, de 130 puntos CIC en adelante.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Es una caza tranquila, apta para cualquier cazador. Lo que más cansa son los madrugones.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'Dentro de la Unión Europea, con su certificado veterinario. Desde Inglaterra y Escocia, fuera de la UE desde el Brexit, el trofeo necesita certificado veterinario de exportación.',
        'Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  'muflon-y-gamo': {
    seasons: [
      { name: 'Gamo en la ronca', place: 'Rumanía · 1 sep – 15 dic', m: '........oOOo', href: 'caza-en-europa/rumania/rumania-rececho-de-gamo' },
      { name: 'Grandes muflones', place: 'España · todo el año, celo en octubre y noviembre', m: 'oooooooooOOo', href: 'caza-en-europa/espana/espana-grandes-muflones' },
      { name: 'Muflón con arco', place: 'España · todo el año, celo en octubre y noviembre', m: 'oooooooooOOo', href: 'caza-con-arco/espana/espana-arco-muflon-espera-o-rececho' },
      { name: 'Muflón, ciervo y gamo', place: 'Bulgaria · muflón todo el año; gamo de septiembre a enero', m: 'oooooooooooo', href: 'caza-en-europa/bulgaria/bulgaria-programa-general' },
      { name: 'Rebeco y muflón', place: 'Croacia · septiembre a enero', m: 'o.......oooo', href: 'caza-en-europa/croacia/croacia-rebeco-y-muflon' },
      { name: 'Gamo', place: 'Nueva Zelanda · enero a agosto', m: 'oooooooo....', href: 'caza-en-oceania/nueva-zelanda/nueva-zelanda-programa-general' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'El gamo se caza en la ronca, su celo, cuando los machos se juntan en los mismos sitios. En Rumanía va del 25 de septiembre al 15 de noviembre, en bosques de llanura.',
        'El muflón, a rececho en su celo de octubre y noviembre, o en espera el resto del año. En la finca de Guadalajara los puestos están a 30-50 metros del cebadero, ideales para el arco.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Un .270, un 7 mm o un .308 sirven para los dos. El muflón es duro para su tamaño: apunte a la paletilla.',
        'En Guadalajara cualquier animal herido se considera abatido, y en Rumanía un gamo herido paga la mitad de su valor estimado.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El gamo se paga por el peso de la cuerna, en kilos. En Rumanía la tarifa sube por tramos de medio kilo, y de 4,5 kg en adelante es un gamo extraordinario. Allí se cobró en 2023 el récord de Rumanía.',
        'El muflón se mide en puntos CIC, por la longitud y el grosor de los cuernos. En España, con arco, el bronce empieza en 185 puntos, la plata en 195 y el oro en 200.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Caza llevadera en finca y en llanura. El muflón de Croacia y Bulgaria, en monte, pide algo más de piernas.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'Dentro de la Unión Europea, con su certificado veterinario. Desde Nueva Zelanda hacen falta permisos de exportación y control veterinario al llegar.',
        'Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  muntjac: {
    seasons: [
      { name: 'Muntjac', place: 'Inglaterra · todo el año', m: 'oooooooooooo', href: 'caza-en-europa/inglaterra/inglaterra-caza-de-muntjac-y-cwd' },
      { name: 'Ciervo acuático chino (CWD)', place: 'Inglaterra · 1 nov – 31 mar', m: 'ooo.......oo', href: 'caza-en-europa/inglaterra/inglaterra-caza-de-muntjac-y-cwd' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A rececho a pie y en espera en torretas, en sesiones de unas tres horas, con un guía local por cazador. Las fincas están en West Norfolk, a dos horas del aeropuerto de Stansted.',
        'El muntjac se caza todo el año, así que se puede juntar con el corzo de abril a octubre o con el CWD de noviembre a marzo.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Recomendamos no llevar arma propia: el guía tiene rifles de calidad y las balas están incluidas. Así se evitan los trámites de entrada de armas en el Reino Unido.',
        'Son animales pequeños. Un mal tiro estropea la carne, y se cobra a 2,5 libras por kilo.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El muntjac tiene cuernas cortas y colmillos. El medallable cuesta 1.000 libras y el que no llega, 500.',
        'El CWD no tiene cuerna: su trofeo son dos colmillos largos que asoman de la boca. Se paga por medalla de plata u oro.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El Reino Unido no es de la Unión Europea: el trofeo necesita certificado veterinario de exportación. Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  'antilope-negro': {
    seasons: [
      { name: 'Chanchos y antílopes', place: 'Argentina · mediados de abril a finales de julio', m: '...oooo.....', href: 'caza-en-america/argentina/argentina-chanchos-y-antilopes' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A rececho en las estancias de la provincia de Buenos Aires, a 250 km de la capital. El antílope negro vive en campo abierto y ve muy bien: hay que entrar con cuidado.',
        'Se combina con chanchos, ciervo axis y carneros en el mismo viaje. Los días de caza con guía cuestan 200 €.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Tiros largos en campo abierto, de 150 a 250 metros. Va bien un calibre tenso, como el .270 o el 7 mm. Si no lleva su arma, se alquila por 100 € al día, y la caja de 20 balas cuesta 120 €.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'Se mide la longitud de los cuernos en espiral, en pulgadas. El macho viejo es casi negro por encima y blanco por debajo; el joven, más marrón.',
        'En Argentina se paga 1.100 € por antílope, sin límite de tamaño.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'Los certificados para exportar el trofeo no están incluidos. La preparación del cuero y el descuerne cuestan 100 € por pieza. Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  rebeco: {
    seasons: [
      { name: 'Rebeco carpático', place: 'Rumanía · 1 sep – 15 dic', m: '........OOOo', href: 'caza-en-europa/rumania/rumania-rebeco-carpatico' },
      { name: 'Rebeco balcánico', place: 'Macedonia · agosto a diciembre', m: '.......ooooo', href: 'caza-en-europa/macedonia/macedonia-caza-de-rebecos' },
      { name: 'Rebeco alpino', place: 'Eslovenia · agosto a diciembre', m: '.......OooOo', href: 'caza-en-europa/eslovenia/eslovenia-rebeco-alpino' },
      { name: 'Rebeco y muflón', place: 'Croacia · septiembre a enero', m: 'o.......oooo', href: 'caza-en-europa/croacia/croacia-rebeco-y-muflon' },
      { name: 'Rebeco balcánico', place: 'Bulgaria · 10 abr – 10 may y 1 dic – 15 ene', m: 'o..oo......o', href: 'caza-en-europa/bulgaria/bulgaria-rebeco-balcanico' },
      { name: 'Rebeco de los Alpes', place: 'Italia · septiembre a noviembre', m: '........oOo.', href: 'caza-en-europa/italia/italia-caza-de-rebecos-en-los-alpes' },
      { name: 'Rebeco pirenaico', place: 'España · mayo al 15 de junio', m: '....oo......', href: 'caza-en-europa/espana/espana-rebeco-pirineo' },
      { name: 'Rebeco y tahr', place: 'Nueva Zelanda · enero a junio', m: 'ooooOo......', href: 'caza-en-oceania/nueva-zelanda/nueva-zelanda-programa-general' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A rececho, con un guía por cazador. Se localiza el macho con prismáticos desde lejos y se entra por la ladera, aprovechando las rocas y el viento.',
        'La dureza depende del sitio. En los Cárpatos se caza entre 1.500 y 2.400 metros. En Biokovo, Croacia, hay una meseta a 1.000-1.300 metros con carretera hasta la cima. En Italia, si hace falta, se sube en helicóptero por 350 €.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Tiros de 150 a 300 metros, casi siempre con pendiente. Va bien un calibre tenso y ligero de retroceso, como el .270, el 7 mm-08 o el .308, en un rifle que no pese mucho.',
        'Afine el rifle antes de ir. Un rebeco herido se paga como cazado: 1.300 € en Rumanía, 1.100 € en Eslovenia y el precio completo en Italia.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'Se mide en puntos CIC: longitud de los cuernos, grosor de la base, altura y abertura. En Eslovenia la media de trofeos va de 90 a 100 puntos. Pasar de 100 es un rebeco muy bueno, y de 110, excepcional.',
        'El carpático de Rumanía es el más grande del mundo, en cuerpo y en trofeo. El macho tiene los ganchos más gruesos y más cerrados que la hembra.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Pide piernas: subidas fuertes y bajadas por pedreras. Prepárese con cuestas y escaleras en las semanas anteriores.',
        'Si viaja con la familia o no está en plena forma, Croacia es la opción más cómoda, con alojamiento en la costa de Makarska.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Botas de montaña rígidas, con buena suela.',
        'Ropa por capas y un cortavientos: en otoño, arriba hace frío y cambia el tiempo rápido.',
        'Prismáticos, bastones y guantes.',
        'Una mochila con apoyo para el rifle.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'Dentro de Europa se viaja con el pasaporte europeo de armas. Para Macedonia preparamos la invitación del rifle: necesitamos su pasaporte, los datos del arma y los vuelos, y el máximo son 40 balas.',
        'El rebeco no necesita CITES. Sí hace falta el certificado veterinario del trofeo. Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  'macho-montes': {
    seasons: [
      { name: 'Macho montés en finca privada', place: 'Gredos · septiembre a marzo', m: 'ooo.....oooo', href: 'caza-en-europa/espana/espana-macho-montes-gredos-finca-privada' },
      { name: 'Macho montés con arco', place: 'Gredos · septiembre a marzo', m: 'ooo.....oooo', href: 'caza-con-arco/espana/espana-arco-macho-montes' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A rececho, con el guía de la finca y caballerías para las subidas largas. Se busca el macho desde lejos y se entra a pie entre los berrocales de granito.',
        'La caza termina cuando se abate el animal contratado. Por eso son solo dos o tres días.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Tiros de 150 a 300 metros, con pendiente. Sirven el .270, el 7 mm o el .300, con buen visor. Los cazadores extranjeros pueden alquilar rifle y munición por 120 €.',
        'Con arco hay que entrar a menos de 40 metros, y ahí está el reto. Un macho herido y no cobrado se paga completo.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'Se mide la longitud de los cuernos. En la finca el precio cambia a los 79 cm: por debajo, 6.900 €; por encima, 9.400 € a rifle y 8.900 € con arco.',
        'Además de la longitud cuentan el grosor y la edad. Un macho de Gredos con más de diez años es un trofeo muy serio.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Es sierra de verdad, con piedra suelta y desniveles. Las caballerías ayudan mucho, pero el final es a pie.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El programa incluye la recogida en el aeropuerto y la primera preparación del trofeo. Los cazadores extranjeros pagan 100 € de licencia.',
        'Al ser caza en España no hay trámites de importación: el trofeo va directo a su taxidermista.',
      ] },
    ],
  },

  'cabras-y-carneros': {
    seasons: [
      { name: 'Marco Polo', place: 'Tayikistán · 1 sep – 15 dic, febrero y marzo', m: '.oo.....oooo', href: 'caza-en-asia/tayikistan/tayikistan-marco-polo' },
      { name: 'Marco Polo', place: 'Kirguizia · 15 ago – 1 mar', m: 'oo.....ooOOo', href: 'caza-en-asia/kirguizia/kirguizia-marco-polo' },
      { name: 'Tur del Cáucaso', place: 'Azerbaiyán · junio a noviembre', m: '.....oooooo.', href: 'caza-en-asia/azerbaiyan/azerbaiyan-caucaso-tur' },
      { name: 'Tur del Cáucaso', place: 'Rusia · agosto a noviembre', m: '.......oooo.', href: 'caza-en-asia/rusia/rusia-caucaso-tur' },
      { name: 'Carnero de Dall', place: 'Yukón (Canadá) · 1 ago – 3 oct', m: '.......oo...', href: 'caza-en-america/canada/canada-yukon-alce-dall-grizzly' },
      { name: 'Tahr', place: 'Nueva Zelanda · enero a agosto', m: 'oooooooo....', href: 'caza-en-oceania/nueva-zelanda/nueva-zelanda-programa-general' },
      { name: 'Boc balear', place: 'Mallorca · todo el año', m: 'ooOO......Oo', href: 'caza-en-europa/espana/espana-boc-balear' },
    ],
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'El Marco Polo se busca de mañana recorriendo los valles del Pamir en jeep, con prismáticos. Cuando se ve un buen macho, el rececho final es a pie. En Tayikistán no se caza a caballo; en Kirguizia, sí.',
        'El tur se caza a pie o a caballo en el Cáucaso. El carnero de Dall del Yukón, con avioneta, guía 1×1 y caballos.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Con el Marco Polo los tiros habituales son de 300 a 400 metros. Hace falta un calibre tenso, como el .300 Win. Mag. o el 7 mm Rem. Mag., un buen telémetro y práctica previa a esas distancias.',
        'En el Cáucaso, un tur herido y no cobrado se considera abatido, aunque se puede seguir cazando con la segunda licencia.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El carnero se mide por la longitud del cuerno, en pulgadas, siguiendo la espiral. En la zona de Tayikistán la media es de 55 a 56 pulgadas, y cada temporada salen machos de 60 a 62. Pasar de 60 cambia la tasa: 38.000 € frente a 18.000 €.',
        'El boc balear se paga por medalla: representativo, bronce, plata u oro, de 1.800 € a 4.500 €.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'El Marco Polo es la caza de montaña más exigente: el rececho final es por encima de 4.000 metros, y el campamento está a 3.600-4.000. En Kirguizia se caza entre 3.000 y 3.500 metros.',
        'Entrene con tiempo y cuente con el frío: en noviembre, en el Pamir, de 0 a 10 °C de día y de -10 a -15 °C de noche. En diciembre, en Kirguizia, la noche baja a -25 °C.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Un saco de dormir para temperaturas bajo cero.',
        'Ropa térmica y por capas, guantes, gorro y gafas de sol.',
        'Un telescopio terrestre con trípode.',
        'Bolsas para los trofeos.',
        'Si vuela a Dusambé vía Estambul, las ópticas en el maletín del rifle.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El Marco Polo necesita CITES y permiso de importación a la Unión Europea. En Kirguizia, el CITES y la documentación de exportación están en la tarifa. El lobo de Tayikistán no se puede exportar.',
        'En el Cáucaso se incluye el certificado veterinario internacional. Le orientamos en todo; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  bufalo: {
    seasons: [
      { name: 'Búfalo en 5, 7 o 10 días', place: 'Mozambique · mayo a noviembre', m: '....ooooooo.', href: 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias' },
      { name: 'Búfalo con arco', place: 'Mozambique · mayo a noviembre', m: '....ooooooo.', href: 'caza-con-arco/mozambique/mozambique-arco-bufalos' },
      { name: 'Especial búfalos', place: 'Tanzania · julio a diciembre', m: '......ooOOoo', href: 'caza-en-africa/tanzania/tanzania-especial-bufalos' },
    ],
    seasonNote: 'En Sudáfrica las fechas se cierran con cada reserva: pregúntenos.',
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A la huella. Se buscan rastros frescos en las charcas por la mañana y se siguen a pie con el profesional y los pisteros, a veces durante horas.',
        'Los machos viejos van solos o en grupos pequeños. Con la manada hay que entrar despacio y con el viento de cara, porque cien ojos le ven antes que usted a ellos.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'En la mayoría de países africanos el mínimo legal para el búfalo es el .375. Un .416 o un .458 dan más margen. Use balas sólidas o de expansión controlada, de las que no se rompen.',
        'Los tiros son cortos, de 30 a 80 metros, muchas veces con palos de tiro. Entrene en casa de pie y apoyado. Siga disparando mientras el búfalo esté de pie: un búfalo herido en la espesura es el momento más peligroso del safari.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'Se mide la apertura de los cuernos en pulgadas, de fuera a fuera. A partir de 40 pulgadas es un buen búfalo; en Limpopo la tasa cambia justo ahí.',
        'Cuenta tanto como la apertura que el boss, la base de los cuernos, sea duro y sin pelo en el centro. Es la señal de un macho viejo, que es el que se debe cazar.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Seguir un rastro son muchos kilómetros a pie, con calor y por terreno blando o con hierba alta. Prepárese con caminatas largas en los meses anteriores.',
        'En Tanzania se caza 2×1 y en Mozambique 1×1. Si va justo de forma, dígaselo al profesional: adaptará el ritmo.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Ropa de colores tierra o verde oliva, nunca blanca ni de camuflaje militar.',
        'Botas ligeras y silenciosas, ya domadas.',
        'Prismáticos de 8 o 10 aumentos, gorra, crema solar y una cantimplora.',
        'Munición suficiente para practicar allí. A Mozambique se llega en avioneta desde Beira: consulte el peso del equipaje.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'Los paquetes incluyen la primera preparación del trofeo, y en Mozambique, el permiso de exportación del búfalo. En Tanzania se incluyen también la documentación y el embalaje.',
        'Para traerlo a España hacen falta los permisos veterinarios de exportación e importación. Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  elefante: {
    seasons: [
      { name: 'Elefante con búfalo o leopardo', place: 'Mozambique · mayo a noviembre', m: '....ooooooo.', href: 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias' },
    ],
    seasonNote: 'En Botswana y Sudáfrica las fechas se cierran con el cupo de cada año: pregúntenos.',
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'Se buscan huellas grandes en caminos y charcas y se siguen a pie. Un buen macho puede llevar muchos kilómetros de ventaja, por eso hacen falta días: diez en Botswana y un mínimo de catorce en Mozambique.',
        'Antes del disparo el profesional valora el marfil con prismáticos. A menudo hay que dejar ir machos jóvenes.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Es el animal que pide más calibre: .416, .458 o mayores, siempre con balas sólidas. El .375 es el mínimo legal en muchos países, pero se queda justo.',
        'El tiro es corto y hay que conocer bien la anatomía: cerebro o corazón. Estudie los puntos de impacto con el profesional antes de salir.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El elefante se mide por el peso de cada colmillo, en libras. En Mozambique la tasa sube por tramos: hasta 59 libras, hasta 69 y de 69 en adelante.',
        'Un macho viejo puede tener colmillos gastados o rotos. El profesional mira grosor y longitud para estimar el peso.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Es la caza más larga a pie de África. Cuente con jornadas enteras andando con calor. Si no anda habitualmente, empiece a entrenar meses antes.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El marfil necesita CITES y permisos de importación, y las normas cambian. Antes de reservar le contamos cómo está el trámite ese año.',
        'Le orientamos en todo; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  leon: {
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A la huella, con rastreadores nativos. En el Kalahari y en Limpopo los leones viven en libertad en fincas de 20.000 y 60.000 hectáreas. Se busca el rastro fresco al amanecer y se sigue hasta dar con él.',
        'Es una caza de enorme intensidad. El final suele ser a poca distancia y con muy poco tiempo para decidir.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Un .375 como mínimo, con balas de expansión controlada. El león es menos duro que el búfalo, pero un león herido carga rápido y bajo.',
        'Con arco se caza en Limpopo con el mismo método. El profesional cubre siempre al arquero con rifle.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'El precio varía según la edad del león y su melena. Se busca un macho maduro, con buena melena oscura, que ya no esté al frente de la manada.',
        'En los programas se puede cazar también leona, o combinar el león con búfalo y sable.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Seguir una huella por la arena del Kalahari cansa. Las jornadas son largas y calurosas: llegue en buena forma.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El león necesita CITES y permiso de importación a la Unión Europea, y no siempre se concede. Antes de reservar le explicamos cómo está el trámite.',
        'Los programas incluyen la primera preparación del trofeo. El papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  leopardo: {
    seasons: [
      { name: 'Leopardo con búfalo', place: 'Mozambique · mayo a noviembre', m: '....ooooooo.', href: 'caza-en-africa/mozambique/mozambique-bufalos-pack-7-y-10-dias' },
    ],
    seasonNote: 'En Namibia las fechas se cierran con cada reserva, porque el cebo se prepara antes de su llegada.',
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'Con cebo y desde un puesto oculto. Antes de su llegada se cuelgan cebos en árboles y se vigilan; en Namibia este cebado previo cuesta 1.000 €.',
        'Cuando un macho grande come con regularidad, se monta el puesto y se espera al atardecer, en silencio absoluto. Por eso hacen falta muchos días: diez como mínimo en Namibia y catorce en Mozambique.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'El tiro es corto, de 50 a 80 metros, y casi siempre con poca luz. Un .300 o un .375 con bala de expansión y un visor luminoso de pocos aumentos.',
        'Hay un solo tiro, y tiene que ser bueno. Un leopardo herido es muy peligroso para los rastreadores.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'Se busca un macho grande y viejo. Se mide por el cráneo y por la longitud del cuerpo. El profesional distingue macho y hembra en el cebo, a veces con cámaras.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'No pide mucho físico, pero sí paciencia: horas inmóvil en el puesto, tarde tras tarde.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El leopardo necesita CITES. En Namibia los permisos y el CITES cuestan 1.200 €, incluidos en el programa. Para entrar en España hace falta además el permiso de importación.',
        'Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  rinoceronte: {
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'En Sudáfrica, como trofeo adicional en las fincas privadas de Limpopo, junto al Parque Kruger. Se busca la huella y se entra a pie con el profesional.',
        'La disponibilidad y las condiciones cambian cada año. Escríbanos antes de planear el viaje.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Un calibre de caza peligrosa, del .375 en adelante, con balas sólidas. El tiro es corto y debe ser certero.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El rinoceronte está en CITES y su importación a la Unión Europea es muy restrictiva. Le contamos la situación real antes de reservar. El papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  felinos: {
    seasons: [
      { name: 'Puma, lince y gato montés', place: 'British Columbia (Canadá) · 15 nov – 15 feb', m: 'oo........oo', href: 'caza-en-america/canada/canada-british-columbia-puma-lince-gato-montes' },
    ],
    seasonNote: 'El guepardo de Namibia se caza con un mínimo de seis días; las fechas se cierran con cada reserva.',
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'En Namibia, el guepardo se caza desde un lodge a 40 km de Windhoek, con un mínimo de seis días. Se puede juntar con antílopes del programa general.',
        'En British Columbia se buscan huellas frescas en la nieve con 4×4 y motos de nieve. Cuando aparecen, los perros siguen el rastro hasta que el felino sube a un árbol.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Para el guepardo basta un calibre medio, como el .270 o el .308, con bala que no destroce la piel.',
        'El puma y el lince se tiran a poca distancia, en el árbol. Un calibre pequeño o una escopeta basta, y así se cuida la piel.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'La caza con perros en Canadá es dura: se sigue a los perros a pie por la nieve y el monte. El programa pide buena forma física.',
        'El guepardo en Namibia es mucho más llevadero.',
      ] },
      { icon: 'equipo', h: 'Qué llevar a Canadá', list: [
        'Ropa térmica por capas y botas de nieve impermeables.',
        'Polainas, guantes de repuesto y gorro.',
        'Una mochila pequeña con agua y algo de comida para el día.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'El guepardo necesita CITES: en Namibia los permisos y el CITES cuestan 1.000 €, y la preparación especial, 1.500 €. Puma y lince también llevan CITES.',
        'Para España hace falta además el permiso de importación. Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  antilopes: {
    seasons: [
      { name: 'Paquete Windhoek y paquete económico', place: 'Namibia · febrero a noviembre', m: '.oooooooooo.', href: 'caza-en-africa/namibia/namibia-paquete-windhoek' },
      { name: 'Caza con arco', place: 'Namibia · mayo a noviembre', m: '....ooooOOO.', href: 'caza-con-arco/namibia/namibia-caza-con-arco-africa' },
    ],
    seasonNote: 'En Limpopo, Sudáfrica, las fechas se cierran con cada reserva.',
    tips: [
      { icon: 'metodo', h: 'Cómo se caza', p: [
        'A rececho: se recorre la finca en vehículo y, cuando se ve un buen macho, se sigue a pie. En las llanuras de Namibia los tiros son más largos; en el monte cerrado de Limpopo, más cortos.',
        'Con arco se espera en charcas y saladeros, en puestos a ras de suelo o en árboles, a 20 o 45 metros.',
      ] },
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Un .300 o un 7 mm magnum sirve para casi todos. Para el eland conviene algo más pesado, y para los pequeños, como el steenbuck, basta un calibre medio.',
        'Los tiros van de 100 a 250 metros, casi siempre con palos de tiro. Practique en casa con ellos: es como se dispara allí.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'Cada especie se mide por la longitud de los cuernos, en pulgadas. El kudu es el más llamativo: su cuerno en espiral pasa de las 50 pulgadas en los grandes machos.',
        'El profesional le dirá cuándo merece la pena. Si un animal del paquete no se abate, se le devuelve su valor.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Es un safari asequible para casi todo el mundo. Se anda, pero con el vehículo cerca. Es buen destino para ir en familia.',
      ] },
      { icon: 'equipo', h: 'Qué llevar', list: [
        'Ropa de colores tierra o verde oliva y un forro polar: en el invierno austral las mañanas son frías.',
        'Botas ligeras, gorra y crema solar.',
        'Prismáticos de 8 o 10 aumentos.',
      ], p: [] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'Los paquetes incluyen la primera preparación del trofeo. Kudu, órix, springbok o ñu no necesitan CITES, pero sí permiso de exportación y trámites veterinarios.',
        'Le orientamos; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },

  facochero: {
    seasons: [
      { name: 'Especial facocheros', place: 'Mauritania · noviembre a marzo', m: 'ooo.......oo', href: 'caza-en-africa/mauritania/mauritania-especial-facocheros' },
      { name: 'Facocheros con arco', place: 'Mauritania · noviembre a marzo', m: 'ooo.......oo', href: 'caza-con-arco/mauritania/mauritania-arco-facochero' },
      { name: 'Paquete Windhoek', place: 'Namibia · febrero a noviembre', m: '.oooooooooo.', href: 'caza-en-africa/namibia/namibia-paquete-windhoek' },
    ],
    tips: [
      { icon: 'calibre', h: 'Calibre y disparo', p: [
        'Cualquier calibre de antílopes sirve, del .270 al .300. Es un animal pequeño y duro: apunte a la paletilla y no al cuello.',
        'Si no quiere viajar con su arma, en Mauritania se alquila un rifle por 50 € al día, y la munición cuesta 6 € por bala.',
      ] },
      { icon: 'trofeo', h: 'Qué es un buen trofeo', p: [
        'Se mide el colmillo de arriba, en pulgadas. A partir de 8 pulgadas es un facochero grande; en Limpopo pasa de 550 € a 700 € justo ahí.',
        'Los machos viejos tienen los colmillos gruesos y curvados. Las verrugas de la cara ayudan a distinguir macho y hembra.',
      ] },
      { icon: 'forma', h: 'Forma física', p: [
        'Es una caza llevadera, a rececho y sin grandes desniveles. Se aprovechan las primeras y últimas horas del día, cuando hace menos calor.',
      ] },
      { icon: 'papeles', h: 'El trofeo a casa', p: [
        'En Mauritania, el cráneo se prepara por 50 € y la piel del pecho por 75 €. Hace falta un certificado sanitario, que cuesta 125 €.',
        'Le orientamos con el trámite de importación; el papeleo corre a cargo del cazador.',
      ] },
    ],
  },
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

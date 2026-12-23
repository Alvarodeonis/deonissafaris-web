# Informe semanal de la web (miércoles 7:00, Madrid)

Destinatarios: alvaro@deonissafaris.com y arturo@deonissafaris.com (las pruebas, solo a alvarodeonis@gmail.com).
Se envía con el conector de Gmail (`send_message`, `htmlBody` = el HTML generado, logo `scripts/informe/logo-correo.png`
como primer adjunto con `inline: true`). Solo datos reales: lo que no se mida aún, se dice.

## 1. Leer los datos (Chrome "Browser 1" del Mac de Álvaro)

Semana = de miércoles a martes (los 7 días anteriores al envío). Analytics nuevo: cuenta `authuser=2`, propiedad `p569614929`
(la cuenta 0 y 1 son de otros negocios). Fechas en la URL como `_u.date00=AAAAMMDD&_u.date01=AAAAMMDD`
(comparar: `_u.date10`/`_u.date11`). Leer con get_page_text.

- Eventos: `https://analytics.google.com/analytics/web/?authuser=2#/p569614929/reports/explorer?params=_u.date00%3DINI%26_u.date01%3DFIN%26_r.explorerCard..rowsPerPage%3D100&r=top-events`
  Contactos: clic_whatsapp (clics en WhatsApp, NO mensajes enviados), clic_telefono, clic_correo, presupuesto_enviado, formulario_contacto.
  Lectura: video_reproducido, noticia_leida, guia_leida (desde el 22-12-2026). Para ver por programa/vídeo/noticia, pinchar
  en el evento y mirar los parámetros (programa, pais, video, titulo, noticia, guia).
- Visitas por canal: `...&r=lifecycle-traffic-acquisition-v2` (fila Total = visitas/sesiones).
- Países: `...&r=user-demographics-detail`.
- Páginas: `...%26_r.explorerCard..rowsPerPage%3D250%26_r.explorerCard..seldim%3D%5B%22unifiedPagePathScreen%22%5D&r=all-pages-and-screens`
  Sumar todos los idiomas de la misma página (/xx/ delante). Programas = /caza-*/pais/programa/; noticias /noticias/...; guías /guias/...
- Search Console: `https://search.google.com/u/2/search-console/performance/search-analytics?resource_id=sc-domain%3Adeonissafaris.com&num_of_days=7&compare_date=PREV`
  (clics, veces que salimos, posición; búsquedas en posición 8-20 = ideas de mejora).

## 2. Comparaciones

- 30 días contra los 30 anteriores. La web nueva mide desde el 14-12-2026; antes, `/mnt/project-files/analytics/visitas-web-antigua.csv`
  (web antigua, contaba a todos; la nueva solo a quien acepta cookies). Hasta mediados de febrero 2027 la cifra mezcla las dos:
  marcarla con ≈ y explicarlo en la nota.
- Semana contra la semana anterior (desde el 30-12-2026 ya hay semana anterior completa en la web nueva).

## 3. Generar y enviar

Copiar `ejemplo-datos.json`, poner las cifras nuevas (sin campo `aviso` en el envío real) y:
`python3 scripts/informe/informe.py datos.json informe.html`
Formato SIMPLE (Álvaro, 23-12-2026: «hay que simplificar», lo lee en el móvil): ver el comentario al principio de informe.py
y ejemplo-datos.json. Resumen de dos frases; 4 cifras (visitas 30 días con ≈ y variación, visitas semana con variación,
clics en WhatsApp con «+N llamadas, correos y presupuestos» en el detalle, vídeos abiertos); 5 programas y 3 noticias/guías;
dos líneas de «De dónde vienen» (países + Google y qué buscan); 3 mejoras de una línea; aclaraciones solo en «Notas».
Nada de párrafos largos.

## Mejoras ya en marcha (no repetirlas como nuevas)

- 22-12-2026, Álvaro aprobó y están en otros hilos: ampliar las páginas de país (Turquía, Argentina, Tayikistán/Marco Polo)
  para subir en Google, y ampliar y crear guías nuevas. En el informe del 23-12 ponerlas como «en marcha»; después, mirar si
  esas páginas suben de posición y contarlo.

## Modo oscuro

Gmail en iPhone con modo oscuro invierte los colores. Nada de texto claro sobre fondo oscuro (la cabecera marrón con letras
blancas salía ilegible el 23-12): siempre fondo claro y texto oscuro, que se invierte bien.

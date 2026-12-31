# Informe semanal de la web (miércoles 7:00, Madrid)

Destinatarios: alvaro@deonissafaris.com y arturo@deonissafaris.com (las pruebas, solo a alvarodeonis@gmail.com).
Se envía con el conector de Gmail (`send_message`, `htmlBody` = el HTML generado, logo `scripts/informe/logo-correo.png`
como primer adjunto con `inline: true`). Solo datos reales: lo que no se mida aún, se dice.

## 1. Leer los datos (por la API de Google, sin navegador, desde el 31-12-2026)

Semana = de miércoles a martes (los 7 días anteriores al envío). Todo se lee con las herramientas de **OpenSEO**,
proyecto «de Onís Safaris ES» (`32e6cf1f-097f-4ea8-a09c-a36bb97c03d9`). Ahí están conectados Analytics (propiedad
569614929) y Search Console (`sc-domain:deonissafaris.com`) con la cuenta hola@reyvinilo.es, que tiene permiso de solo
lectura (Álvaro lo aprobó el 31-12-2026). No gasta créditos.

- Visitas por canal y semana anterior: `get_analytics_traffic_acquisition` (startDate/endDate, `comparePreviousPeriod: true`).
  Visitas = suma de `sessions` de todos los canales. 30 días: misma llamada con 30 días.
- Países: `get_google_analytics_audience_breakdown` con `breakdown: country`, `channel: all`.
- Páginas: `get_google_analytics_page_performance` con `channel: all`, `limit: 1000`. Sumar todos los idiomas de la misma
  página (/xx/ delante). Programas = /caza-*/pais/programa/; noticias /noticias/...; guías /guias/...
- Contactos: `get_analytics_conversions` (`channel: all`) da los eventos clave clic_whatsapp, clic_telefono,
  presupuesto_enviado, formulario_contacto (clic_correo aún no está marcado como clave).
  OJO: cuenta solo desde que cada evento se marcó como clave; el número exacto de eventos y los de lectura
  (video_reproducido, noticia_leida, guia_leida) no salen en OpenSEO. Si no se pueden leer, en el informe usar las vistas
  de /noticias/ y /guias/ y decir en «Notas» que los vídeos no se han podido medir esa semana. Nunca inventar cifras.
- Búsquedas en Google: `get_search_console_performance` (dimensions `date` para el total de clics; para ideas de mejora
  `minPosition 5, maxPosition 20, minImpressions 20`). Search Console va 2-3 días por detrás.
- Plan B (solo si OpenSEO falla): el Chrome de Álvaro, Analytics con su gmail (`authuser` cambia: elegir la cuenta en
  el avatar), informe de eventos `#/p569614929/reports/explorer?...&r=top-events`.
- `datos_google.py` es la versión con cuenta de servicio propia: no se usa porque Google no deja añadir cuentas de
  servicio nuevas a Analytics ni a Search Console (fallo de Google desde abril de 2026, «email not found»).

- Publicado esta semana (Álvaro, 31-12-2026): noticias, guías y programas nuevos o actualizados de la semana, agrupados
  por idioma («En los 13 idiomas», «Español», «Portugués»...), con el título SIEMPRE en español (traducir los de otros
  idiomas). Sacarlo del repositorio: `git log --since=INI --until=FIN` y los campos `date:` de `src/data/news*.js`
  (cada noticia lleva `lang`) y `src/data/guides/*.js`. Va en el campo `publicado` de datos.json. Si un idioma no tuvo
  nada, decirlo en una línea.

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

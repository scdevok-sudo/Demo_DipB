# Auditoría v2.7: correcciones de Juan sobre el mobile (docx del 3/12)

Rama local `v2.7` (commits A a J), sin push ni deploy. Capturas a 390 px, 1x, "antes" = v2.6 (commit `656ee4c1`), "después" = esta rama, con los defaults de v2.7. Imágenes en `img-v2-7/` (se muestran con `antes` a la izquierda y `después` a la derecha donde se comparan). Las capturas se tomaron con Playwright sobre `file://`, con la barra inferior y el botón de subir ocultos solo para la captura.

## 1. Home mobile (puntos 1 a 14)

| # | Punto de Juan | Resultado | Antes / después | Notas |
|---|---|---|---|---|
| 1 | Lupa blanca | **Cumple** | `01-tapa-lupa-antes.jpg` / `01-tapa-lupa-despues.jpg` | Blanca, sin círculo; `lupa=oscura` restaura el círculo. No hizo falta sacarla. |
| 2 | Bajada en la tapa | **Cumple** | idem | Cintillo, título, bajada y foto. Solo la nota de tapa; el resto de las tarjetas sigue sin bajada (interpretación 1). Suma ~52 px de alto al home. |
| 3 | Delimitar el módulo de legisladores | **Cumple** | `02-legisladores-antes.jpg` / `02-legisladores-despues.jpg` | Filete fino de 1 px (`--filete`) arriba y abajo. Sin el filete de acento de 2 px: no hizo falta. |
| 4 | Sin contador "6 de 16" | **Cumple** | idem | El carrusel sigue deslizando. |
| 5 | Color más gris | **Cumple** | `02-legisladores-despues.jpg` y `02-legisladores-despues-celeste.jpg` | Gris `#f3f3f3`; `legis=celeste` restaura el celeste con contador. Ojo: en v2.6 el módulo ya era blanco con filetes si `fondos=blanco`; lo que Juan vio era el gris/celeste del build anterior. |
| 6 | Sin la nota grande tras el módulo | **Cumple** | `03-chicas-tras-modulo-antes.jpg` / `03-chicas-tras-modulo-despues.jpg` | Se oculta la grande del uno-dos espejo y quedan sus 2 chicas. La nota oculta sigue en el HTML para desktop. |
| 7 | 4 notas en formato grande | **Cumple** | `04-grandes-antes.jpg` / `04-grandes-despues.jpg` | El Formato 2 de Diputados pasa a cintillo, título y foto 16:9 con la sección sobre la foto. Son notas que ya existían en el home (no se sumaron ni repiten). |
| 8 | Recomendadas en formato grande, título arriba, encabezado serif | **Cumple con aviso** | `05-recomendadas-antes.jpg` / `05-recomendadas-despues.jpg` | **Hay 3 recomendadas, no 4** (son 3 fijas en `data/recomendadas.json`); no se inventó una cuarta. Encabezado serif 700 a 22 px. |
| 9 | Vuelta al formato chico | **Cumple** | `continua-despues.jpg` | Grilla de 3 (6 notas) y Formato 2 del Senado (4) en formato chico. |
| 10 | Secciones: orden, menos aire, sin dobles líneas | **Cumple** | `06-secciones-antes.jpg` / `06-secciones-despues.jpg` | Municipios, Provincia, Congreso, Nación; filete simple; 16 px de aire a cada lado (antes 32 px de margen más la doble línea de 3 px). |
| 11 | Filete antes del banner | **Cumple** | `continua-despues.jpg` (final) | Filete bajo la franja de secciones. |
| 12 | Banner cuadrado más chico (es una pregunta) | **Cumple** | `07-banner-cuadrado-antes.jpg`, `07-banner-cuadrado-despues.jpg`, `07-banner-cuadrado-despues-grande.jpg` | 75 % del ancho del contenedor (268 px a 390). El "grande" era 300 px (84 %): la diferencia es de ~11 %. **Recomendación: `chico`**, pero si Juan lo quiere más chico todavía es un número en el CSS. |
| 13 | Horizontal rodante, más arriba | **Cumple** | `08-banner-horizontal-antes.jpg` / `08-banner-horizontal-despues.jpg` | Los 7 banners de desktop, auto cada 5 s, pausa al tocar; no rota con `prefers-reduced-motion` (`tools/test-v27-rodante.mjs`: 7 slides, cambia de 0 a 1 a los 5,6 s; con reduced-motion se queda). Después de Provincia (propuesta); el cuadrado queda al final. Alto 64 px: a 1180×90 en 358 px de ancho los banners se ven chicos. |
| 14 | Zócalo corto | **Cumple con placeholder** | `09-zocalo-antes.jpg` / `09-zocalo-despues.jpg` | Nombre del Foro de Medios Digitales Bonaerenses como **texto** (falta el archivo del logo), 4 íconos de redes y términos. Redes y términos son enlaces de muestra. |

Recorrido de punta a punta: `img-v2-7/continua-despues.jpg` (el home completo a 390 px en 6 columnas).

## 2. Interior de la nota (1 a 5)

| # | Punto | Resultado | Antes / después | Notas |
|---|---|---|---|---|
| 1 | Sin línea doble bajo la bajada | **Cumple** | `10-nota-meta-antes.jpg` / `10-nota-meta-despues.jpg` | La línea ya no estaba desde v2.6 (`lineas=simple`); con `lineas=doble` vuelve. Se sumó 14 px de aire entre la bajada y la foto, sin línea. |
| 2 | Sin badge; fecha a la izquierda, compartir a la derecha | **Cumple** | idem | Fecha y "3 min de lectura" apiladas a la izquierda; WhatsApp y copiar link a la derecha, misma fila. |
| 3 | Compartir con botones redondos | **Cumple** | `11-nota-compartir-etiquetas-antes.jpg` / `...-despues.jpg` | 6 botones de 44 px en una fila, solo ícono (el nombre queda para lectores de pantalla). |
| 4 | Etiquetas ocultas | **Cumple** | idem | `visually-hidden` (siguen en el HTML); `etiquetas=visibles` las muestra. Solo mobile. |
| 5 | Zócalo corto | **Cumple** | `09-zocalo-despues.jpg` | El mismo del punto 14. |

## 3. Páginas de legisladores (1 a 6)

| # | Punto | Resultado | Antes / después | Notas |
|---|---|---|---|---|
| 1 | Sin pestañas | **Cumple** | `12-legisladores-pagina-antes.jpg` / `...-despues.jpg` | Solo en mobile; en desktop siguen. |
| 2 y 3 | Texto bajo el título | **Cumple, texto a validar** | idem | Se usó la versión precisa (92 legisladores; 4 años de mandato; renovación por mitades cada 2 años). **Santi: validar con Juan.** |
| 4 | Texto de Senadores | **Cumple, texto a validar** | idem | "El Senado bonaerense está integrado por 46 legisladores…" (corregido "bonaense"). |
| 5 | Perfil centrado | **Cumple** | `13-perfil-antes.jpg` / `13-perfil-despues.jpg` | Bloque, mandato, sección y ciudad centrados, uno debajo del otro. |
| 6 | Sin doble barra | **Cumple** | idem | Ya era filete simple desde v2.6 (`lineas=simple`). |

## 4. Redes sociales en notas y fotos

**No se pudo auditar sobre notas reales**: las 44 páginas de nota de la maqueta no tienen embeds (el build elimina `iframe`, `script` y los widgets al limpiar el cuerpo, aunque `data/11_notas_extra.json` trae 23 `iframe` y 9 `twitter-tweet`). Se armó `tools/embeds-test.html` (fuera del build publicable) con el marcado que emiten los proveedores: X (renderizado y blockquote), Instagram (iframe y blockquote), YouTube 560×315, Facebook 500×650 y `fb-post`, video de 640 px, foto de 1600 px, tabla y URL larga.

| Ancho | Antes del CSS | Después del CSS |
|---|---|---|
| 360 px | **Desborda** (scrollWidth 821: URL, YouTube, Facebook, `fb-post`, video) | **Sin desborde** |
| 390 px | Desborda (822) | Sin desborde |
| 412 px | Desborda (821) | Sin desborde |

`tools/test-v27-embeds.mjs` repite la medición. Captura: `capturas/v2-7/i-embeds-despues.png` (local, no versionada). X e Instagram no desbordaban solos; lo que los hacía romper en otros casos eran los anchos en línea (`min-width`, `width:550px`), ahora con `!important`. **Pendiente real (CMS):** que WordPress deje pasar `iframe` y scripts, que los embeds queden dentro de `.art__body` y el salto de layout que producen X e Instagram al cargar (no se mide en la maqueta).

## 5. Comparación de parámetros

| Parámetro | Valores | Dónde se ve |
|---|---|---|
| `legis` | gris · celeste | `02-legisladores-despues.jpg` / `-despues-celeste.jpg` |
| `banner_m` | chico · grande | `07-banner-cuadrado-despues.jpg` / `-despues-grande.jpg` |
| `home_m` | juan · anterior | `continua-despues.jpg` y pares 03 a 06 (el "antes" es v2.6) |
| `zocalo_m` | corto · largo | `09-zocalo-despues.jpg` / `09-zocalo-antes.jpg` (largo = v2.6) |

Verificación de la vuelta atrás (`tools/cmp-v27-mobile-vuelta.mjs`, alto de página a 390 px, v2.6 contra esta rama con `home_m=anterior&legis=celeste&lupa=oscura&banner_m=grande&zocalo_m=largo&etiquetas=visibles`): home +52 px (la bajada de la tapa, que es siempre), nota -112 px (meta y compartir de G, sin parámetro de vuelta), diputados +50 px (texto de contexto, sin parámetro) y perfil +15 px.

## 6. Medición

- **Scroll horizontal** (`tools/audit-v27-overflow.mjs`): ninguno en 360, 390, 412, 1280 y 1440 px, en index, seccion, nota, diputados, senadores, perfil e index-anterior.
- **CLS y LCP** (`tools/perf.mjs`, mobile, sobre `file://`): CLS 0,0000 en index, nota, diputados y perfil; LCP 1,31 s (index), 1,18 s (nota), 0,54 s (diputados) y 0,78 s (perfil). **Aviso:** sobre `file://` no se aplica la red lenta emulada y no hay servidor, así que los LCP son optimistas; el CLS sí es representativo. Conviene repetir `node tools/perf.mjs` con servidor local en tu máquina.
- **Desktop sin cambios** (`tools/cmp-v27-desktop.mjs`, 1280 px, píxel a píxel contra v2.6): index, nota, diputados, senadores, perfil y seccion **idénticos**. En una primera corrida el index difería en un divisor vertical de 1 px de la franja de secciones: era una regresión mía (el rodante mobile insertado entre columnas cortaba el selector `.strip__col+.strip__col`), corregida moviendo el rodante al final del DOM.
- Chequeo anti-repetidas del build: "sin notas repetidas en el home" en todas las corridas. No se agregaron notas.

## 7. Interpretaciones y avisos

1. Bajada solo en la nota de tapa (no en las demás).
2. "Más gris" = gris neutro `#f3f3f3`.
3. Recomendadas: 3, no 4.
4. Secciones: orden pedido y 16 px de aire (la mitad del anterior).
5. Cuadrado al 75 % del ancho del contenedor.
6. Horizontal rotando 7 slides, después de Provincia.
7. Zócalo corto: el logo del Foro es **texto**, redes y términos son enlaces de muestra.
8. Fecha y compartir en la misma fila; se mantiene el tiempo de lectura.
9. Textos de legisladores corregidos en precisión y ortografía: **validar con Juan**.
10. **Tapa**: en mobile las dos notas de la tapa siguen en formato grande (`tapa2=fila`) antes de las 3 chicas; Juan pidió "chicas hasta el módulo". Si quiere más chicas antes del módulo, `tapa2=chica` las pasa a chicas (no se cambió el default).
11. **Pages**: el servidor de Pages sirve la rama `main`, no `gh-pages` como dice el README (ver sección "Publicar" del README). Esta rama `v2.7` no se publicó.
12. `data/sesiones.json`: el build avisa que la próxima sesión (26/11) ya pasó; no afecta (la franja de sesiones está apagada).
13. Un servidor local (`python -m http.server`) fue bloqueado por el clasificador de permisos de Claude Code en esta sesión; todo se verificó con Playwright sobre `file://`.

## 8. Instagram para mobile (fuera de alcance, solo opciones técnicas)

Juan pide un módulo que levante posteos de Instagram (tarjetas de video horizontales con flechas, como infocaucete, o carrusel vertical tipo historias, como 0221). **No se implementó.** Opciones: (a) **Instagram Graph API** con token de larga duración: da control total del diseño (tarjetas propias), pero exige cuenta Business o Creator vinculada a una página de Facebook y una app aprobada, el token vence a los 60 días y hay que renovarlo, tiene límites de llamadas y hay que cachear las respuestas del lado del servidor; los videos requieren cuidado con las URL temporales de la CDN. (b) **Plugin de feed para WordPress** (tipo Smash Balloon o similar): es lo más rápido y maneja token y caché, pero el diseño queda limitado a sus plantillas, suma peso de JS y depende del mantenimiento del plugin y de que Meta no cambie la API. (c) **Embeds oficiales** de cada posteo: sin token ni cuenta Business, pero hay que cargar el post a mano y el embed trae el diseño de Instagram, pesa (script de terceros) y salta de alto al cargar, difícil de lograr un carrusel prolijo. Para el estilo de las referencias, (a) o (b) con un wrapper propio; la cotización es aparte, como indicó Santi.

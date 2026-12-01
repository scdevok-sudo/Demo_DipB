# Auditoría v2.6 · correcciones de Juan sobre el desktop (PDF del 25/11)

Commits A a J sobre `main` (sin push, sin deploy). "Antes" = v2.5.5 (`1e6619f9`, capturas `v255-*`); "después" = estado final. Capturas en `capturas/v2-6/` (`antes/`, `despues/`), a 1280 y 1440 px. Cada cambio tiene su parámetro o variable para comparar (`lineas`, `fondos`, `grilla3`, `tapa2`, `unodos`, `--tapa-foto`).

## Los 20 puntos

| # | Punto | Commit | Antes (1280) | Después (1280) | Resultado | Motivo / medida |
|---|---|---|---|---|---|---|
| 1 | Sin doble línea bajo el menú | A | v255-home / v255-seccion / v255-nota | A-home / A-seccion / A-nota | **Cumple** | `.rule-double--hdr` y `.art__rule` en `display:none` con `lineas=simple` (home, sección y nota). `lineas=doble` la restaura |
| 2 | Título de la tapa más horizontal | C | v255-home | C-home, C-comparacion-tapa | **Cumple** | 1280 y 1440: 6 líneas / 11,2 caracteres por línea → **4 líneas / 16,8**. 1024: 6 → 5 líneas (13,4). Foto/texto 65/35 → 55/45; el tamaño (52 px) no se tocó |
| 3 | Bajada entre título y foto en las chicas | C | v255-home | C-home | **Cumple** | cintillo, título, bajada y foto; las dos fotos alineadas por subgrid |
| 4 | Filete entre la tapa y lo siguiente | C | v255-home | C-home | **Cumple** | `.band--tapa-pdf{border-bottom}` en desktop |
| 5 | Uno-dos opuestos | D | v255-home (ambos con la grande a la derecha) | D-home | **Cumple** | arriba grande a la izquierda y chicas a la derecha; abajo el espejo. `unodos=alterna` es el default (`derecha` sigue disponible) |
| 6 | Títulos de las chicas a todo el ancho | C | v255-home | C-home | **Cumple** | medido: el padding era 0 en ambos lados; la causa era `text-wrap:balance` (el texto llegaba a 409 de 624 px). Con `pretty`, lleno hasta el borde. Las chicas del uno-dos también pasaron a `pretty` |
| 7 | Filete vertical a toda la altura | D | v255-home | D-home | **Cumple** | `.ud{align-items:stretch}`; el filete cubre el alto completo de los dos bloques |
| 8 | Filete horizontal bajo cada bloque | D | v255-home | D-home | **Cumple** | `border-bottom` en `.udband`; el de arriba usa el filete de la barra de Diputados (sin duplicar) |
| 9 | Barras de legisladores seguidas | E | v255-home | E-home | **Cumple** | orden: …espejo → Senadores → rodante de 7 banners. Mobile sin cambios |
| 10 | Filete entre Formato 2 y recomendadas | F | v255-home | F-home | **Cumple** | filete entre bloques en desktop (home=pdf); antes de las recomendadas, 2 px y más aire (ajuste pedido por Santi) |
| 11 | Título de recomendadas en serif | F | v255-home | F-home | **Cumple** | Source Serif 4, 700, 18 px, filete de acento debajo |
| 12 | Grilla de 3 sin tarjeta | F | v255-home | F-home, F-comparacion-grilla3 | **Cumple** | `grilla3=plana` (default): título arriba, foto 16:10, filetes verticales y horizontal; `grilla3=tarjeta` restaura la de v2.5 |
| 13 | Una línea simple sobre la franja final | A | v255-home | A-home | **Cumple** | medida: 1208 px, centrada (x=36). Antes quedaba cortada: `margin:24px 0` de los breakpoints anulaba `margin-inline:auto` |
| 14 | Sin fondos de color a todo el ancho | B | v255-home | B-home, B-home-color | **Cumple** | con `fondos=blanco` ningún bloque de `main` ni el zócalo tiene fondo de color (medido; la franja de sesiones, apagada por defecto, también queda blanca con `franja=1`). `fondos=color` los restaura |
| 15 | Zócalo blanco y horizontal | B | v255-home | B-home | **Cumple** | logo y descripción a la izquierda, secciones en fila (2 filas), Institucional y Contacto a la derecha. Mobile vertical. Logo azul `logo-claro.png` provisorio |
| 16 | Formato 2 sin bajada | G | v255-home | G-home | **Cumple** | se quitó del markup (home=pdf) |
| 17 | Nota sin líneas dobles ni etiqueta de sección | A + H | v255-nota | H-nota | **Cumple** | quedan fecha y tiempo de lectura |
| 18 | "Leé también" horizontal | H | v255-nota | H-nota | **Cumple** | 3 notas de la misma sección, foto arriba, sin bajada, antes del banner. Verificado en las 43 notas: no repite la abierta ni las del lateral (que ahora se llama "Últimas noticias"). La tapa de la home no aparece en la nota |
| 19 | Sección sin dobles ni bajadas | A + G | v255-seccion | G-seccion | **Cumple** | filas sin bajada en desktop; una sola línea (antes se apilaban 3); la bajada de la nota principal se mantiene |
| 20 | Notas vinculadas como los listados de sección | G | v255-perfil | G-perfil | **Cumple** | mismo componente `.srow` (foto 280×187, fila de 860×236, idéntico a sección); banner lateral sticky (ya lo era) |

## Comparaciones
- **`tapa2`** (1280 y 1440): `despues/I-comparacion-tapa2-1280.png` y `-1440.png` (fila | chica | texto). `texto` es la que mejor resuelve la repetición de fotos: libera la tapa y no repite la tarjeta compacta del uno-dos que viene justo debajo. `chica` es la que menos conviene (queda igual al uno-dos). `fila` conserva dos fotos anchas.
- **`fondos`**: `B-home-1280.png` (blanco) y `B-home-color-1280.png` (color, con `lineas=doble`).
- **`lineas`**: `A-home-1280.png` (simple) y `A-home-doble-1280.png` (doble + color).
- **`grilla3`**: `F-comparacion-grilla3-1280.png` y `-1440.png` (tarjeta | plana).

## Controles
- **Scroll horizontal**: ninguno en 360, 390, 412, 1280 y 1440 en index, seccion, nota, diputados, senadores, perfil e index-anterior (`tools/audit-v26-overflow.mjs`).
- **LCP y CLS (desktop, `tools/perf.mjs`)**: index 1280 LCP 0,41 s · CLS 0,0022; index 1440 0,42 s · 0,0016; seccion 0,24 s · 0,0036 (v2.5.5: 0,28 s · 0,0021); nota 0,25 s · 0,0019; perfil 0,31 s · 0,0019. Todos con CLS < 0,1. Una medición aislada de sección dio LCP 3,04 s y no se repitió (0,24 s en la segunda).
- **Mobile**: alto de página v2.5.5 → v2.6 a 390 px: index 10433 → 10551, sección 6705 → 6735, nota 11124 → 10747, perfil 3696 → 3827. Se corrigió que, en mobile, la grilla plana y "Leé también" tuvieran el título pegado a la foto (ahora foto arriba y texto debajo, como las recomendadas).
- **Avatares**: los 48 retratos del carrusel de legisladores cargan; las iniciales de la captura E-home-1440 eran carga diferida al capturar, no un fallback real.

## Lo que se ve peor o a vigilar
1. Grilla de 3 plana y recomendadas se leen parecidas; las separa el filete de 2 px y el título de las recomendadas.
2. La etiqueta de sección sobre la foto se repite ("LEGISLATURA BONAERENSE") en casi todas las notas.
3. En la tapa, cuando un título tiene 3 líneas y el vecino 2, queda un hueco bajo la bajada más corta (las fotos quedan alineadas).
4. Filas de sección y de perfil sin bajada: la altura la marca la foto y queda aire junto al texto (Santi pidió no agregar `min-height`).
5. Primer Formato 2 (Diputados) debajo de la barra de Senadores: duda de contenido para el CMS (README).

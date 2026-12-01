# Brief para Claude Code: Maqueta v2.6, correcciones de Juan sobre el desktop (PDF del 25/11)

Fecha: 30/11/2026. Continúa los briefs v2.3, v2.4 y v2.5. **Este documento reemplaza lo que contradiga a esos briefs** (ver sección 0). Lo que no se menciona acá sigue vigente.

Fuente: **CORRECCIONES_25.11.pdf** (15 páginas, **20 puntos numerados**; Juan dice "18" en el audio, pero el PDF llega a 20) y un audio de Juan (transcripción automática, puede tener errores). Santi te adjunta el PDF: **leelo página por página antes de planificar**. Casi todo está marcado en rojo sobre capturas de la maqueta v2.5, así que lo que se ve ahí manda sobre mi descripción.

Es **solo desktop**. Juan todavía no revisó el mobile y manda sus correcciones aparte (será un v2.7). Acá el mobile solo se adapta para que nada se rompa (sección 9).

Antes de empezar: `git log`, confirmar qué está publicado y trabajar sobre el estado actual. Un commit por etapa. **Sin push, sin deploy.**

## 0. Qué cambia respecto de los briefs anteriores

| Tema | Antes | Ahora (Juan) |
|---|---|---|
| Doble línea separadora (v2.4 §2) | Se conservaba | **Se saca**: línea simple y fina en todo el sitio |
| Fondos grises, celestes y crema a todo el ancho (módulos Diputados/Senadores, Formato 2, recomendadas, zócalo) | Sí | **Blanco**, separado con filetes (punto 14 y 15) |
| Grilla de 3 columnas con tarjeta con sombra (v2.5 §6) | Tarjeta | **Sin tarjeta**: título arriba, estilo "recomendadas", con filetes (punto 12) |
| Formato 2 y listados con bajada | Con bajada | **Sin bajada** (puntos 16 y 19) |
| Bajada de las 2 notas chicas de la tapa | Debajo de la foto (parece epígrafe) | **Debajo del título, arriba de la foto** (punto 3) |
| Orden de la home | v2.5 §2 | Nuevo orden (sección 3) |
| Zócalo (pie de página) | Bloque celeste oscuro, secciones en vertical | Blanco y **horizontal en desktop** (punto 15) |
| Interior de la nota | Doble línea y etiqueta de sección bajo la foto | Sin ambas; se suma "Leé también" horizontal (puntos 17 y 18) |

Por qué importa: varias cosas que pensamos bien en el papel no se ven bien implementadas (palabras de Juan: "uno piensa que va a funcionar y cuando lo ves implementado decís: esto no lo va a leer nadie"). Por eso cada cambio va **por parámetro** y se compara con capturas.

## 1. Parámetros nuevos (para poder volver atrás y comparar)

- **`lineas=simple|doble`**, default `simple`. `doble` restaura la doble línea anterior.
- **`fondos=blanco|color`**, default `blanco`. `color` restaura los grises, celestes y crema.
- **`tapa2=fila|chica|texto`**, default `fila` (ver sección 8, duda de Juan sobre la tapa).
- Agregarlos al panel `?demo=1`, a "Copiar link de esta variante" y al README.

## 2. Los 20 puntos, agrupados por componente

Entre paréntesis, el número de Juan.

### 2.1 Líneas (1, 13, 15, 17, 19)

- **(1)** "La línea de arriba no va": la doble línea que está justo debajo del menú de secciones se saca. Aplica a la home, a la sección y a la nota.
- **(13)** La doble línea sobre la franja final de secciones **quedó cortada** (solo cubre la mitad izquierda) y es "muy fuerte, muy grande y llamativa". Va **una línea simple**, del ancho completo del contenedor.
- **(15)** Misma doble línea sobre el zócalo: simple o ninguna (ver 2.8).
- **(17, 19)** En la nota y en la sección: sacar las dos líneas dobles (la de debajo del menú y la de debajo de la bajada o del bloque principal).
- Implementación: una sola variable `--filete` (1 px, gris suave) y eliminar la clase de doble línea de todos los componentes. Buscar **todos** los usos (`grep` de `double`, `border-top: 3px`, `border-bottom: 3px`, pseudo-elementos). `lineas=doble` vuelve al estilo anterior.

### 2.2 Tapa (2, 3, 4, 6)

- **(2)** El título de la nota grande queda **demasiado vertical** (5 o 6 líneas con 1 o 2 palabras cada una). Tiene que quedar **más horizontal**. Juan: "en las anteriores versiones estaba mejor". Hacer `git log -p` del componente de tapa y ver qué proporción de foto y texto tenía v2.2 o v2.3 antes de v2.5. Meta medible a 1280 y 1440 px: el título de "Minnaard reclamó obras para Bahía Blanca ante la amenaza de El Niño" en **no más de 4 líneas** y con un promedio de **14 o más caracteres por línea**. Ajustar proporción foto/texto (probar ≈ 52/48 o 50/50) y bajar un escalón el tamaño del título si hace falta. Mantener foto a la izquierda y texto a la derecha.
- **(3)** En las dos notas chicas de la tapa, la bajada pasó a estar **debajo de la foto** y parece un epígrafe. **La bajada va siempre debajo del título.** Orden: cintillo, título, **bajada**, foto.
- **(4)** Falta un **filete horizontal** que divida las tres primeras notas (la tapa) de las que vienen después.
- **(6)** Juan marca el espacio entre los títulos de las dos notas chicas: "está quedando mucho espacio en ese título, lo está alineando mal". **Mi lectura:** los títulos cortan la línea antes de llegar al borde de su columna (probablemente `text-wrap: balance`, un `max-width` o padding de más) y quedan con aire de más contra el filete vertical. **Que cada título use el ancho completo de su columna**, alineado a la izquierda con el borde de la foto, `text-wrap: pretty` y no `balance`, y el mismo padding a ambos lados del filete vertical. Si esta lectura es incorrecta, avisarlo en el reporte (Santi manda captura).

### 2.3 Bloque "una grande y dos chicas" (5, 7, 8)

- **(5)** Hoy los dos bloques (arriba y abajo de la barra de Diputados) tienen la misma orientación. Tienen que ser **opuestos**: en el de **arriba** la nota grande va a la **izquierda** y las dos chicas a la **derecha** (foto cuadrada de las chicas a la derecha del texto); el de **abajo** queda como está ahora (dos chicas a la izquierda y grande a la derecha, el espejo). Referencia que dio Juan: el bloque de The New York Times con la grande a la izquierda y las chicas a la derecha con su foto.
- **(7, 8)** Los dos bloques: el **filete vertical** del medio no llega hasta abajo y falta una **línea horizontal** debajo del bloque. El filete vertical debe cubrir **toda la altura** del bloque (columnas con `align-items: stretch` y `border-left` en la columna derecha o izquierda según orientación) y cada bloque cierra con un filete horizontal simple.

### 2.4 Barras de Diputados y Senadores y banner (9, 14)

- **(9)** Las dos barras de legisladores quedan muy separadas. Tienen que estar **seguidas**: "donde está el banner debiese estar la segunda barra de legisladores y el banner abajo". Ver el orden nuevo en la sección 3.
- **(14)** Los fondos grises del módulo de legisladores y de las franjas de noticias que ocupan todo el ancho "quedan raro": al no haber medios (publicidad lateral) que llenen los costados, el color se ve cortado. **Deben quedar en blanco y buscarle solución.** Propuesta mía: barra blanca con filete arriba y abajo, título "Diputados" / "Senadores" a la izquierda en texto chico, "Ver todos" a la derecha, y las fotos redondas con nombre y bloque. Con `fondos=color` se ve la versión anterior para comparar. Si se ve plano o pierde jerarquía, probar un filete de acento de 2 px arriba de la barra. Documentar la decisión.

### 2.5 Orden de las notas por tamaño (último párrafo del PDF)

Juan: "las notas que van de a tres deberían estar antes que las de a dos (las que hay que sacarle la bajada)" y, en el audio, "ir achicándose el sitio para abajo". Criterio: **de más notas por fila a menos densidad visual hacia abajo**: tapa (1+2), uno-dos, **grilla de 3**, recomendadas (3), **Formato 2 (2 columnas, sin bajada)**, franja final de 4 columnas de texto. El ejemplo del PDF (págs. 14 a 16) muestra este orden: tapa, uno-dos, grilla de 3 con foto, recomendadas, Formato 2 dos veces.

### 2.6 Recomendadas y grilla de 3 (10, 11, 12)

- **(10)** Falta un **filete divisorio** entre el último Formato 2 y "Las recomendadas de la semana" (aplica a cualquier cambio de bloque sin separación).
- **(11)** El título "Las recomendadas de la semana" tiene una **tipografía muy distinta**; debe usar la **misma familia con remate (serif)** de los títulos de notas, en peso 700, tamaño ~17 a 18 px, con el filete de acento debajo.
- **(12)** "Las notas de abajo que quedaron tipo tarjetas": hacerlas **con el título arriba y sin formato tarjeta**, como las recomendadas, "con las líneas divisorias". Entonces `grilla3`: sin sombra ni fondo de tarjeta; por columna: cintillo, título, foto (16:10) y sección sobre la foto según `seccion`; **filetes verticales finos entre columnas y filete horizontal entre filas**. Las recomendadas y la grilla pasan a compartir el mismo componente (mismo ritmo visual).

### 2.7 Formato 2 y listados: sin bajada (16, 19)

- **(16)** En el Formato 2 (2 columnas con foto a la izquierda, ver cintillo y título) **sacar la bajada**: "se pierden, no se llega a leer, no se le presta atención".
- **(19)** En las **páginas de sección**: sacar las líneas dobles y **las bajadas de los ítems del listado** (distraen). **Mi lectura:** la bajada de la nota principal grande del encabezado (la de Minnaard) **se mantiene**, porque Juan no la marcó. Avisar si se interpreta distinto.

### 2.8 Zócalo (15)

"Es mucho ese bloque celeste oscuro, se lleva toda la atención, hay que resolverlo de otra manera. Lo mismo con las secciones en vertical." Hoy: bloque azul oscuro y secciones en columna vertical.
- **Desktop:** fondo **blanco** con un filete simple arriba, logo y texto de descripción a la izquierda, las **secciones en horizontal** (fila con separación entre ítems, o 2 filas si no entran), y las columnas "Institucional" y "Contacto y redes" a la derecha, todo en texto oscuro. La distribución en PC es horizontal; en mobile queda como está (vertical).
- `fondos=color` restaura el celeste oscuro. Entregar la captura de las dos.

### 2.9 Interior de la nota (17, 18)

- **(17)** Sacar las **dos líneas dobles** (debajo del menú y debajo de la bajada) y **la etiqueta de sección que está abajo de la foto** (la caja "LEGISLATURA BONAERENSE" junto a la fecha y el tiempo de lectura). Se mantiene fecha y tiempo de lectura.
- **(18)** Agregar al final de la nota, **después de las etiquetas y antes del banner**, un **"Leé también" horizontal**: 3 notas en una fila (foto arriba, cintillo y título abajo, sin bajada), con filetes verticales finos y el mismo encabezado de estilo que las recomendadas. Referencia del PDF: "Otras noticias de Papa Francisco" (tres columnas, foto, título). Las 3 notas salen de la misma sección que la nota abierta, sin repetirla.

### 2.10 Páginas de diputados y senadores (20)

En el perfil de cada legislador, "Notas vinculadas" se muestra en 4 columnas con el texto apilado, ilegible. Juan: "las noticias deberían verse igual que en las otras secciones para homogeneizar. Igualar el formato de las noticias de las otras noticias." **Mi lectura:** usar el **mismo componente de listado de las páginas de sección** (fila con título a la izquierda y foto a la derecha, sin bajada, filetes entre ítems), en una sola columna junto al banner lateral. Avisar si es preferible la grilla de 3.

## 3. Orden de la home (`home=pdf`, actualizado)

1. Súper destacada (opcional, `super=off` por defecto)
2. Franja superior: contador de sesiones y encuesta
3. **Tapa** (1 grande + 2 chicas) y **filete** (punto 4)
4. **Uno-dos**: grande a la **izquierda**, dos chicas a la derecha (punto 5)
5. **Módulo Diputados** (blanco)
6. **Uno-dos espejo**: dos chicas a la izquierda, grande a la **derecha**
7. **Módulo Senadores** (blanco, **pegado** a la sección anterior; punto 9)
8. **Rodante horizontal de publicidad** (el de 7 banners), ahora **debajo** de la barra de Senadores
9. **Grilla de 3** (sin tarjeta, filetes) y **Recomendadas de la semana**, con filete entre ambas
10. **Formato 2** (sin bajada) con notas de Diputados
11. **Rodante de anunciantes** cuadrados (fino)
12. **Formato 2** (sin bajada) con notas del Senado
13. **Franja final de secciones** (4 columnas de texto), con filete simple arriba
14. Zócalo (blanco, horizontal)

Cada paso separado del siguiente con un filete simple. Usar notas distintas en cada bloque, sin repetir. **Duda de contenido (no bloquea):** con el módulo Senadores adelantado, el primer Formato 2 de notas de Diputados queda debajo de la barra de Senadores. Como la maqueta usa notas de ejemplo, no cambia nada visual, pero en el CMS real habrá que ver cómo se asocian los módulos con las notas. Dejarlo anotado en el README.

## 4. Duda de Juan sobre la tapa: variantes para comparar

Juan: "me queda duda, no me llega a terminar de gustar del todo, más allá de las correcciones que te marqué, es lo de la tapa. Las dos notas de abajo como que no quedan muy lindas y no le estoy encontrando la vuelta."

Aplicar primero los puntos 2, 3, 4 y 6. Después implementar **`tapa2=fila|chica|texto`** y entregar capturas de las tres a 1280 y 1440 px:

- **`fila`** (default): las dos chicas en fila con cintillo, título, bajada y foto 16:9 (la actual, corregida).
- **`chica`**: tarjetas compactas con texto a la izquierda y foto cuadrada a la derecha, apiladas debajo de la nota grande. Es la tarjeta que ya existe del v2.4 y la misma de las chicas del uno-dos.
- **`texto`**: las dos notas **sin foto**, solo cintillo, título y bajada, en dos columnas con filete vertical. Alivia la tapa y la diferencia del uno-dos que viene después.

Hipótesis para el reporte: con la foto grande a la izquierda, dos fotos anchas debajo y un uno-dos con más fotos inmediatamente después, la parte superior se ve **repetitiva y cargada de fotos**. No decidir por Santi: mostrar las tres y decir cuál parece resolver mejor esa repetición.

## 5. Criterios de aceptación (por punto)

| Punto | Cumple cuando |
|---|---|
| 1 | No hay doble línea debajo del menú en home, sección ni nota |
| 2 | Título de la tapa ≤ 4 líneas, ≥ 14 caracteres por línea, a 1280 y 1440 px |
| 3 | Bajada entre título y foto en las 2 notas chicas de la tapa |
| 4 | Filete horizontal entre la tapa y el bloque siguiente |
| 5 | Bloque de arriba con grande a la izquierda; el de abajo, grande a la derecha |
| 6 | Títulos de las chicas usan todo el ancho de su columna, simétricos respecto del filete |
| 7, 8 | Filete vertical llega al borde inferior y hay filete horizontal bajo cada bloque |
| 9 | Barra Senadores justo después del uno-dos espejo; banner debajo de ella |
| 10 | Filete entre Formato 2 y recomendadas |
| 11 | Título de recomendadas en serif, mismo estilo de títulos |
| 12 | Grilla de 3 sin tarjeta, título arriba, filetes verticales y horizontales |
| 13 | Una sola línea simple, ancho completo, sobre la franja final |
| 14 | Con `fondos=blanco`, ningún bloque tiene fondo de color a todo el ancho |
| 15 | Zócalo blanco y secciones en horizontal en desktop (mobile sin cambio) |
| 16 | Formato 2 sin bajada |
| 17 | Nota sin líneas dobles ni etiqueta de sección bajo la foto |
| 18 | "Leé también" de 3 columnas antes del banner, al final de la nota |
| 19 | Sección sin líneas dobles ni bajadas en el listado (se mantiene la de la nota principal) |
| 20 | "Notas vinculadas" con el mismo formato que los listados de sección |

Además: sin scroll horizontal en 1280 y 1440 px (y 360, 390, 412 en mobile), CLS < 0,1 y LCP re-medido con `tools/perf.mjs`.

## 6. Interpretaciones que tomé (avisar en el reporte si alguna parece equivocada)

1. Punto 6: "alineando mal" = títulos que no usan el ancho de su columna.
2. Punto 9: la barra de Senadores ocupa el lugar del banner y el banner pasa abajo.
3. Punto 12: grilla de 3 con el mismo estilo que recomendadas (título arriba, sin tarjeta).
4. Punto 15: "secciones en vertical" = la lista de secciones del zócalo; en desktop va horizontal.
5. Punto 18: "Leé también" entre etiquetas y banner.
6. Punto 19: la bajada de la nota principal del encabezado se mantiene.
7. Punto 20: perfil de legislador usa el listado de sección.
8. Línea simple: reemplaza **todas** las dobles, no solo las marcadas.

## 7. Cómo trabajar

1. Leer este brief, el PDF y los briefs v2.4 y v2.5. Proponer un plan corto antes de tocar código.
2. Commits en este orden: (A) parámetros y líneas (1, 13); (B) fondos en blanco (14) y zócalo (15); (C) tapa (2, 3, 4, 6); (D) uno-dos y espejo (5, 7, 8); (E) nuevo orden y barras (9, 3 antes que 2); (F) recomendadas y grilla de 3 (10, 11, 12); (G) Formato 2, secciones y perfil sin bajada (16, 19, 20); (H) interior de la nota (17, 18); (I) variantes de tapa (sección 4); (J) adaptación mobile, auditoría, capturas y README.
3. **Auditoría en `capturas/auditoria-v2-6.md`**: una fila por punto (1 a 20) con captura antes y después a 1280 px, "cumple" o "no cumple" y el motivo. Más una sección con la comparación de `tapa2`, de `fondos` y de `lineas`.
4. Si algo no se puede o no conviene, decirlo y proponer una alternativa, no resolverlo en silencio. En especial, si al implementar un cambio **se ve peor de lo que se pensó** (Juan lo reconoce como riesgo), reportarlo con captura.
5. No desplegar ni hacer `git push`.

## 8. Fuera de alcance

- Mobile: llega en un brief aparte cuando Juan lo revise.
- Paleta definitiva y logo nuevo.
- WordPress (Hito 2).

## 9. Mobile: solo que no se rompa

- Las variables nuevas (`--filete`, fondos blancos) aplican también en mobile; **mantener lo de v2.4** (compacto, sin bajadas, tarjeta con foto a la derecha, publicidad al final).
- Zócalo: color nuevo, pero distribución vertical como está.
- Uno-dos, grilla de 3, recomendadas y "Leé también": una columna, foto arriba o a la derecha según el componente mobile ya existente. Marcarlo como propuesta.

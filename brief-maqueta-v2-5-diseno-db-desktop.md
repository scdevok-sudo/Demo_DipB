# Brief para Claude Code: Maqueta v2.5, nuevo inicio de desktop según el PDF "DISEÑO DB" de Juan

Fecha: 21/11/2026. Continúa los briefs v2.3 y v2.4 (que ya están hechos). Santi te adjunta el PDF **DISEÑO DB.pdf** (6 páginas). **Léelo página por página antes de planificar y comparalo con las capturas al final**: es el diseño que armó Juan para "que no quede tan monótono ni cuadrado todo" (su audio del 20/11).

Este brief es **solo desktop** (Juan dijo que el PDF es "variante en cuanto a la versión de computadora"). El mobile solo se adapta para que los bloques nuevos no se rompan (sección 9). Lo ya acordado en v2.3 y v2.4 sigue vigente salvo donde este documento diga lo contrario.

Antes de empezar: `git log`, confirmar qué está publicado y trabajar sobre el estado actual. Un commit por etapa. Sin push, sin deploy.

## 0. Reglas que mandan sobre lo que se ve en el PDF

El PDF usa capturas viejas de la maqueta, así que muestra cosas que ya se decidieron sacar. **No se copian**:

- Sin pie de foto en el home ("Pie de foto de ejemplo… FOTO: ARCHIVO").
- Sin "LA PLATA" como etiqueta bajo el título (el cintillo va arriba, la sección es el texto gris o la etiqueta sobre la foto según `seccion` y `etiqueta`).
- Sin rótulos "Anunciantes" ni "PUBLICIDAD".
- El módulo de Diputados/Senadores es el gris y chico de v2.3, no el celeste de una sola línea.
- La franja final de secciones queda con una nota menos por columna (v2.3).
- Tipografía, pesos, espaciados compactos y etiquetas: los de v2.4 (peso 700, interlineado cerrado, sección en texto gris).
- **No copiar contenido de otros medios.** Las notas, fotos, títulos y autores que aparecen en el PDF (La Nación, Infoplatense, Ámbito, etc.) son solo referencia de estructura. Usar las notas de la maqueta y autores de fantasía.

## 1. Cómo se activa

- Parámetro **`home=pdf|anterior`**. **Default `pdf`**: es el diseño que pidió Juan y es lo que tiene que ver cuando abra el link. `home=anterior` conserva el flujo actual (con el rodante horizontal en el medio del primer Formato 1) para poder comparar.
- El flujo sigue definido en una lista configurable (`FLOW`, y `FLOW_MOBILE` para mobile), para mover bloques cambiando una línea.
- Agregar `home` al panel `?demo=1`, a "Copiar link de esta variante" y al README.

## 2. Flujo de la home (`home=pdf`), de arriba hacia abajo

Páginas del PDF entre paréntesis.

1. **Súper destacada** (opcional, `super=off|foto|texto`, default `off`) (pág. 5).
2. **Franja superior** con **Contador de sesiones** y **Encuestas** (pág. 1).
3. **Tapa** de 3 notas (pág. 1).
4. **Bloque "una grande y dos chicas"** (pág. 2).
5. **Módulo Diputados** (gris, v2.3).
6. **Mismo bloque, espejado** (pág. 2).
7. **Rodante horizontal de publicidad** (el de los 7 banners, sin rótulo) (pág. 2, "Construí tu futuro").
8. **Formato 2** con notas de Diputados (pág. 3).
9. **Rodante de anunciantes** cuadrados (fino, sin rótulos) (pág. 3).
10. **Módulo Senadores** (gris).
11. **Formato 2** con notas del Senado (pág. 3).
12. **Las recomendadas de la semana** (pág. 3).
13. **Noticias comunes**: grilla de 3 columnas, 2 filas (pág. 4).
14. **Franja final de secciones** (Congreso, Nación, Provincia, Municipios) (pág. 4).

Bloques disponibles en el `FLOW` pero **fuera del flujo por defecto**: **texto en 3 columnas** y **grilla de 4 columnas** (pág. 6), y las dos súper destacadas (pág. 5).

Usar notas **distintas** en cada bloque (sin repetir una nota dentro de la misma página). Para los dos Formato 2, usar notas de Diputados en el primero y del Senado en el segundo, como en el PDF.

## 3. Tapa (pág. 1)

- **Foto a la izquierda y texto a la derecha** para la nota principal: **default `tapa=foto-izq`** (el PDF lo muestra así; el 13/11 Juan recordaba lo contrario, el PDF es más reciente). La otra orientación sigue por parámetro.
- Texto: cintillo arriba, título grande, bajada. Sin pie de foto, sin "LA PLATA".
- Debajo, las **dos notas chicas en fila**. Las marcas rojas del PDF indican, **según mi lectura**, que en estas dos notas **el título va arriba de la foto** (las flechas salen de los títulos y apuntan arriba de las fotos) y que una **línea fina horizontal** separa la nota grande de las dos de abajo. Implementar así: cintillo y título arriba, foto debajo, bajada, y filete fino entre la nota grande y la fila. Informar en el reporte si la interpretación parece equivocada.
- Una vez cargado, la doble línea y las separaciones siguen el criterio de espaciado compacto de v2.4.

## 4. Bloque "una grande y dos chicas" (pág. 2)

Nuevo formato (nombre interno `uno-dos`).

- **Dos columnas** separadas por un filete vertical fino (la izquierda ≈ 55%, la derecha ≈ 45%).
- **Columna izquierda: nota grande.** Foto horizontal arriba (aprox. 2:1), debajo cintillo, título grande (~28 a 30 px) y **autor** en mayúsculas grises y chicas.
- **Columna derecha: dos tarjetas apiladas** con un filete fino en el medio. Cada una: texto a la izquierda (cintillo, título de hasta 4 líneas, autor) y **foto cuadrada a la derecha** (~35% del ancho de la columna, ≈ 130 px).
- **Variante espejada** (nombre `uno-dos-espejo`): la nota grande a la derecha y las dos chicas a la izquierda, con su foto a la izquierda del texto. En el PDF aparece rotada 180°; **entiendo que significa "espejado"**, para alternar. Informar si lo entendiste distinto.
- Sin bajadas y sin pie de foto. Sección como texto gris chico o etiqueta según los parámetros existentes.

## 5. Las recomendadas de la semana (pág. 3)

Módulo con **exactamente 3 notas fijas** (Juan: "son solo estas"). No se genera automáticamente ni crece.

- Fondo suave propio (token `--recomendadas-bg`, un tono crema o durazno claro como en el PDF) y un título chico ("Las recomendadas de la semana") con un **filete de acento** debajo.
- **Tres columnas**: título en negrita media (~19 a 20 px), **"Por [autor]"** chico, y debajo una **foto horizontal** (~16:10).
- Los 3 ids salen de un archivo de datos aparte (`data/recomendadas.json`), editable a mano.
- Mantener sin bajada y sin pie de foto.

## 6. Noticias comunes: grilla de 3 columnas (pág. 4)

Nuevo formato `grilla3` para la corriente general de noticias.

- **3 columnas × 2 filas** (6 notas) como mínimo, con la posibilidad de agregar más filas por el `FLOW`.
- **Tarjeta blanca con sombra muy suave** (`box-shadow` sutil), foto arriba (~16:9), debajo cintillo, título en negrita (~18 px) y **"Por [autor]"** chico con el color de acento.
- No copiar la mini-etiqueta en mayúsculas del PDF: usar la anatomía de tarjeta del resto del sitio (cintillo arriba del título; sección como texto gris si aplica), solo cambia la disposición.

## 7. Franja superior: Contador de sesiones y Encuestas (pág. 1)

En el PDF solo están **nombrados**, sin diseño. Hacer una propuesta mínima, **marcada como "diseño a definir"**.

- Una franja delgada arriba de la tapa, en dos zonas:
  - **Contador de sesiones** (compacto): por ejemplo "Sesiones 2026: Diputados 38, Senado 24" y la fecha de la última sesión. Datos de ejemplo en `data/sesiones.json`.
  - **Encuesta** (compacta): una pregunta, 3 opciones, botón "Votar" y, al votar, barras de resultado. Ejemplo estático en `data/encuesta.json`. Estado solo en memoria (sin persistencia).
- Altura total de la franja ≲ 160 px para no empujar la tapa hacia abajo. Colores desde variables.
- Dejar claro en el README que en producción serán un shortcode o widget propio de WordPress (Hito 2).

## 8. Súper destacadas (pág. 5) y recursos opcionales (pág. 6)

Estos bloques están entre líneas de asteriscos en el PDF: son **opcionales**, no van fijos.

- **`super=foto` (Súper destacada 1):** a todo el ancho. **El título va arriba de la foto, no encima** (lo aclara el PDF). Foto muy apaisada (~2,4:1) con **flechas** a los costados y puntos, para un carrusel de 2 a 3 notas; el título cambia con cada una.
- **`super=texto` (Súper destacada 2):** solo texto, a todo el ancho: título **centrado y grande**, el autor ("Por …") chico debajo, con un filete fino arriba y otro abajo. Sin foto.
- **Ya existe un parámetro `super` en la maqueta:** revisarlo y alinearlo con estos dos formatos. Si choca, reemplazarlo y documentarlo.
- **Texto en 3 columnas** (`texto3`, pág. 6 arriba): tres columnas solo texto (cintillo, título en negrita, autor), con un filete fino arriba y abajo de cada una. Reutilizar el bloque de solo texto que ya existe en `ritmo=c`.
- **Grilla de 4 columnas** (`grilla4`, pág. 6 abajo): 4 columnas × 2 filas, foto cuadrada arriba, título en negrita con la primera frase destacada, autor chico y **filetes verticales finos** entre columnas.
- Los dos recursos de la pág. 6 quedan disponibles en el `FLOW` pero **no activados por defecto**.

## 9. Mobile (solo adaptación)

Juan no pidió cambios de mobile en este PDF. Para que nada se rompa, proponer (y marcarlo como propuesta):
- Franja superior: contador en una línea y encuesta como tarjeta.
- `uno-dos` y su espejo: nota grande arriba y las dos chicas debajo, como tarjetas compactas con foto a la derecha (igual a `tapa2=chica`).
- `recomendadas`: las 3 apiladas, una por fila, con foto arriba.
- `grilla3`: una columna con foto arriba y filetes finos.
- Súper destacadas: ancho completo, título arriba de la foto.
- Mantener lo de v2.4 (sin bajadas, compacto, publicidad al final de todo, etc.) y el zócalo inferior.

## 10. Datos nuevos

- Campo **`autor`** en las notas de la maqueta (nombres de fantasía; en el PDF aparecen "Por …"). En producción será el autor de WordPress o un campo propio (Hito 2); documentarlo en el README.
- Archivos: `data/recomendadas.json`, `data/sesiones.json`, `data/encuesta.json`. Los datos de ejemplo se mantienen aparte de los JSON grandes de notas.
- Las notas con foto horizontal, cuadrada y apaisada tienen que verse bien con `object-fit: cover` y sin deformarse.

## 11. Criterios de aceptación

- El flujo de la sección 2 se ve, en ese orden, a 1280 y 1440 px, y `home=anterior` conserva el anterior.
- **Tapa** con foto a la izquierda por defecto, y las dos notas chicas con título arriba de la foto.
- **Bloque `uno-dos`** y su **espejo** a las dos columnas, con foto cuadrada en las chicas, y autor.
- **Recomendadas**: exactamente 3 notas, desde el JSON, con autor y foto.
- **Grilla de 3 columnas** con tarjetas con sombra suave.
- **Contador y encuesta** funcionando como ejemplo, altura de la franja ≲ 160 px.
- **`super=foto` y `super=texto`** con título arriba de la foto en el primero.
- **Sin** pie de foto, "LA PLATA", "Anunciantes", "PUBLICIDAD" ni contenido de otros medios.
- Sin scroll horizontal en 360, 390, 412, 1280 y 1440 px. CLS < 0,1. LCP re-medido con `tools/perf.mjs`.
- Panel `?demo=1`, "Copiar link" y README al día (`home`, `super`, bloques nuevos, campos de datos).

## 12. Cómo trabajar

1. Leer este brief y el PDF. Proponer un plan corto antes de tocar código.
2. Commits en este orden: (A) datos y `home`; (B) tapa y flujo; (C) `uno-dos` y espejo; (D) recomendadas; (E) `grilla3`; (F) franja superior; (G) súper destacadas y recursos opcionales; (H) mobile; (I) auditoría, capturas, README y mediciones.
3. **Auditoría en `capturas/auditoria-v2-5.md`**: una tabla "página del PDF → qué se hizo → cumple / no cumple / decisión", con una captura por bloque a 1280 px.
4. **Interpretaciones que tomé** (avisar en el reporte si no parecen correctas): flecha roja = título arriba de la foto en las dos notas chicas de la tapa; imagen rotada = bloque espejado; el módulo Diputados va entre el bloque y su espejo (pág. 2), el de Senadores antes del segundo Formato 2; Contador y Encuestas arriba de la tapa; súper destacadas opcionales; `home=pdf` como default.
5. Si algo no se puede o no conviene, decirlo y proponer una alternativa en lugar de resolverlo en silencio.
6. No desplegar ni hacer `git push`.

# Brief para Claude Code: Maqueta v2.7, correcciones de Juan sobre el mobile (docx del 3/12)

Fecha: 03/12/2026. Continúa los briefs v2.4, v2.5 y v2.6. **Este documento reemplaza lo que contradiga a esos briefs** (ver sección 0). Lo que no se menciona acá sigue vigente.

Fuente: **correcciones mobile 03.12.docx** (3 bloques: home mobile, interior de notas, módulo de legisladores, más dos notas sueltas). Santi te lo adjunta: **leelo completo antes de planificar**. Las capturas del docx tienen marcas en rojo y lo que se ve ahí manda sobre mi descripción. Las imágenes 1 a 11 son la home, 12 a 14 el interior de la nota, 15 a 17 el módulo de legisladores, 18 y 19 son referencias de Instagram.

Es **solo mobile** (360, 390 y 412 px). El desktop (v2.6) no se toca, salvo lo que se indica en la sección 9.

Antes de empezar: `git log`, confirmar que v2.6 está en la rama de trabajo y trabajar sobre ese estado. Un commit por etapa. **Sin push, sin deploy.**

## 0. Qué cambia respecto de los briefs anteriores

| Tema | Antes | Ahora (Juan) |
|---|---|---|
| Módulo Legisladores en la home mobile | Fondo celeste, contador "6 de 16" | **Gris neutro**, filetes finos arriba y abajo, **sin contador** |
| Nota grande después del módulo | Una nota en formato grande | **Se saca**: antes y después del módulo van notas chicas |
| Lista de la home mobile | Chicas todo el tiempo (v2.4) | **Se intercalan 4 notas en formato grande** y las recomendadas en formato grande |
| Orden de los módulos de sección | Según v2.4 | **Municipios, Provincia, Congreso, Nación**, con menos aire |
| Banner cuadrado y horizontal | Cuadrado grande, horizontal fijo y abajo | Cuadrado **más chico**, horizontal **rotando** y más arriba |
| Zócalo mobile | Largo, con todas las secciones | **Corto** (logo, redes, términos) |
| Interior de nota | Doble línea, sección bajo la foto | Sin doble línea; **fecha a la izquierda, compartir a la derecha**; sin etiqueta de sección |
| Páginas de legisladores | Pestañas Diputados/Senadores, dobles barras | Sin pestañas, con texto de contexto, perfil centrado, sin barras dobles |

Por qué importa: igual que en v2.6, algunas cosas se ven distintas a lo pensado. Cada cambio visual va **por parámetro** para comparar con capturas.

## 1. Parámetros nuevos

- **`lupa=blanca|oscura`**, default `blanca` (punto 1). `oscura` restaura el círculo oscuro.
- **`legis=gris|celeste`**, default `gris` (puntos 3 a 5). `celeste` restaura el módulo anterior.
- **`home_m=juan|anterior`**, default `juan` (puntos 6 a 9). `anterior` restaura el orden y los formatos de v2.6.
- **`banner_m=chico|grande`**, default `chico` (punto 12).
- **`etiquetas=ocultas|visibles`**, default `ocultas` (interior, punto 4).
- **`zocalo_m=corto|largo`**, default `corto` (punto 14).
- Agregarlos al panel `?demo=1`, a "Copiar link de esta variante" y al README.

## 2. Home mobile (puntos 1 a 14 del docx)

Entre paréntesis, el número de Juan.

### 2.1 Cabecera y tapa (1, 2)

- **(1)** La **lupa** hoy es un círculo oscuro que desentona. Va **blanca, sin círculo**, igual que el ícono del menú. Si queda mal, sacarla y dejar el buscador dentro del menú; decirlo en el reporte.
- **(2)** La tapa mobile **no tiene bajada** bajo el título. Agregarla. Orden: cintillo, título, **bajada**, foto. Ojo: v2.4 decía "sin bajadas" para el resto de las notas; **acá es solo la nota de tapa**. Marcarlo como interpretación (sección 6).

### 2.2 Módulo de legisladores (3, 4, 5, 6)

- **(3)** Delimitarlo más: **filete fino arriba y abajo** del módulo (Juan marcó en rojo el tope y el pie), con el mismo `--filete` de v2.6. Opcional un filete de acento de 2 px arriba si se ve plano.
- **(4)** Sacar el contador **"6 de 16" / "4 de 8"**. El carrusel sigue deslizando, pero sin número.
- **(5)** El color "no termina de funcionar". **Mi lectura:** el celeste tiene tinte azulado fuerte; va a un **gris neutro claro** (probar `#F2F2F2` a `#F5F5F5`). Con `legis=celeste` se ve el anterior. Entregar captura de ambos.
- **(6)** Sacar la **nota grande que viene justo después** del módulo (la de la UCR bonaerense). Antes y después del módulo va el **mismo formato de nota chica**.

### 2.3 Ritmo de la lista de notas (7, 8, 9)

Juan: la lista se vuelve **monótona** (muchas chicas seguidas). Nuevo ritmo, `home_m=juan`:

1. Tapa (con bajada, punto 2)
2. Notas chicas hasta el módulo de legisladores
3. Módulo de legisladores (punto 3 a 5)
4. **Dos notas chicas** (formato v2.4: texto a la izquierda, foto a la derecha)
5. **(7) Cuatro notas en formato grande**: cintillo, título, **foto 16:9 con la sección sobre la foto** (referencia: imagen 5, "Camporistas cruzaron a Kicillof...")
6. **(8) "Las recomendadas de la semana"** en formato grande, **título arriba de la foto**, como en desktop. El encabezado en **serif**, peso 700, mismo estilo que los títulos de notas (igual que el punto 11 de v2.6).
7. **(9)** Vuelta al **formato chico** (imagen 7)
8. Módulos de sección (punto 10)
9. Banners y zócalo (puntos 11 a 14)

**Duda a resolver (no bloquea):** Juan escribe "cuatro" recomendadas, pero en desktop son **3 fijas**. Revisar cuántas hay hoy en mobile y **no inventar una cuarta**: dejar las que existen y avisar en el reporte.

Usar **notas distintas en cada bloque**, sin repetir.

### 2.4 Módulos de sección (10, 11)

- **(10)** Achicar el **espacio en blanco** entre módulos y sacar las **dobles líneas pesadas** que los separan (Juan las marcó en un círculo). Va filete simple. Orden nuevo: **Municipios, Provincia, Congreso, Nación**. Reducir padding vertical entre módulos a aproximadamente la mitad (probar 16 a 20 px).
- **(11)** Falta un **filete** entre el final de la última nota y el banner.

### 2.5 Banners (12, 13)

- **(12)** El banner **cuadrado** (JAUR) "se ve muy grande, ¿no se puede achicar un poco? Es pregunta". Respuesta: sí. `banner_m=chico`: reducir a **~75% del ancho** del contenedor, centrado, manteniendo la proporción 1:1. Con `banner_m=grande` se ve el actual. Juan lo plantea como pregunta: mostrar las dos capturas y recomendar.
- **(13)** El banner **horizontal** no rota: muestra solo "Nuevas líneas de créditos", y faltan los demás banners del sitio. En desktop hay un carrusel horizontal de 7 slides. **Hacer que el mobile rote los mismos 7** (auto, ~5 s, con pausa al tocar y respetando `prefers-reduced-motion`). Juan sugiere subirlo **entre secciones**, porque ocupa poco: ponerlo **después de Provincia** (entre módulos 2 y 3) y dejar el cuadrado al final. Marcarlo como propuesta; si prefiere otra posición, es un cambio de una línea.

### 2.6 Zócalo (14)

"Muy largo, ocupa mucho espacio." Sacar las secciones y los bloques de menú. Dejar **corto, como el sitio actual en producción** (imagen 11): logo del Foro de Medios Digitales Bonaerenses, íconos de redes y "Términos, condiciones y políticas de privacidad". Esto es **igual** a lo que Juan dijo del zócalo desktop; si al hacerlo ves que conviene el mismo recorte en desktop, **no lo hagas**, proponelo en el reporte (es otro alcance).

## 3. Interior de nota mobile (1 a 5 del docx, imágenes 12 a 14)

- **(1)** Debajo de la bajada: **sin línea doble** y sin nada. (Se mantiene la línea simple solo si hace falta separar la foto; marcarlo.)
- **(2)** Debajo de la foto: **sacar el cuadrado de sección** (badge) y poner la **fecha a la izquierda** y los botones de **compartir y copiar link a la derecha**, en la misma fila. Mantener "3 min de lectura" (v2.6).
- **(3)** Bloque "Compartir" del final: botones **redondos, solo ícono**, alineados en una fila.
- **(4)** **Etiquetas**: Juan pregunta si se pueden ocultar (que estén en la nota pero no visibles). Sí: `etiquetas=ocultas` las deja en el HTML (para SEO y para el CMS) pero sin mostrarlas (`visually-hidden`, no `display:none`). Con `visibles` se ven como hoy.
- **(5)** Zócalo: el mismo corto del punto 14.

## 4. Páginas del módulo de legisladores (1 a 6 del docx, imágenes 15 a 17)

- **(1)** Sacar las **pestañas Diputados/Senadores** de arriba (la barra inferior ya las tiene).
- **(2)** Bajo el título central "Diputados", un texto corto. Juan propone: *"La Cámara de Diputados bonaerense está integrada por 92 legisladores que renuevan mandato cada cuatro años"*. **Ojo con la precisión:** el mandato es de cuatro años, pero la Cámara se renueva **por mitades cada dos años**. Usar: *"La Cámara de Diputados bonaerense está integrada por 92 legisladores. Cada legislador dura cuatro años en el cargo y la Cámara se renueva por mitades cada dos años."* y **avisar a Santi** para que valide con Juan.
- **(3)** Lo mismo para **Senadores**.
- **(4)** Texto de Senadores de Juan: *"El Senado bonaense..."*. Tiene un typo: va **"bonaerense"**. Mismo criterio de precisión del punto 2 (46 senadores, renovación por mitades).
- **(5)** En los **perfiles**, bloque, mandato, sección y ciudad van **centrados, uno debajo del otro**.
- **(6)** Sacar la **doble barra** de separación ("muy grotesca") previa al recuadro "Dato de muestra". Va filete simple o nada.

## 5. Redes sociales dentro de notas y fotos (nota suelta de Juan)

Juan pide **revisar cómo se ven en mobile los elementos de redes** insertados en notas y fotos (embeds de X, Instagram, YouTube, etc.). Hacer una **auditoría**: capturas a 360, 390 y 412 px de cada tipo de embed que exista en la maqueta, y listar los que desbordan, se cortan o generan scroll horizontal. **Corregir los de la maqueta** (ancho 100%, `max-width`, contenedor responsive). Los que dependen del CMS real solo se anotan en el README.

## 6. Interpretaciones que tomé (avisar en el reporte si alguna parece equivocada)

1. Punto 2: la bajada vuelve **solo en la nota de tapa**, no en el resto de las chicas.
2. Punto 5: "color más gris" = gris neutro, menos azulado.
3. Punto 8: recomendadas en formato grande, con **las que hay hoy**, sin inventar una cuarta.
4. Punto 10: orden Municipios, Provincia, Congreso, Nación y padding vertical reducido a la mitad.
5. Punto 12: banner cuadrado al ~75% del ancho.
6. Punto 13: horizontal rotando los mismos 7 que en desktop, ubicado después de Provincia.
7. Punto 14: zócalo corto igual al del sitio en producción.
8. Interior (2): la fecha y el compartir van en la misma fila, y el tiempo de lectura se mantiene.
9. Legisladores (2 a 4): texto corregido en precisión y en ortografía; se avisa a Santi.

## 7. Cómo trabajar

1. Leer este brief, el docx y los briefs v2.4, v2.5 y v2.6. Proponer un plan corto antes de tocar código.
2. Commits en este orden: (A) parámetros y variables; (B) cabecera, tapa y módulo de legisladores (1 a 6); (C) ritmo de la lista y recomendadas (7 a 9); (D) módulos de sección y filetes (10, 11); (E) banners (12, 13); (F) zócalo corto (14); (G) interior de nota; (H) páginas de legisladores; (I) auditoría de embeds de redes; (J) auditoría, capturas y README.
3. **Auditoría en `capturas/auditoria-v2-7.md`**: una fila por punto (home 1 a 14, interior 1 a 5, legisladores 1 a 6, embeds) con captura antes y después a 390 px, "cumple" o "no cumple" y el motivo. Más una comparación de `legis`, `banner_m`, `home_m` y `zocalo_m`.
4. Si algo no se puede o no conviene, decirlo y proponer una alternativa, no resolverlo en silencio. Si algo **se ve peor** de lo pensado, reportarlo con captura.
5. Sin scroll horizontal a 360, 390 y 412 px, CLS < 0,1 y LCP re-medido con `tools/perf.mjs`.
6. No desplegar ni hacer `git push`.

## 8. Criterios de aceptación (resumen)

| Punto | Cumple cuando |
|---|---|
| Home 1 | Lupa blanca sin círculo (o removida, con aviso) |
| Home 2 | La nota de tapa tiene bajada entre título y foto |
| Home 3, 4 | Filetes arriba y abajo del módulo; sin contador |
| Home 5 | Fondo gris neutro; `legis=celeste` restaura el anterior |
| Home 6 | No hay nota grande pegada al módulo |
| Home 7 | 4 notas en formato grande con sección sobre la foto |
| Home 8 | Recomendadas con título arriba de la foto y encabezado en serif |
| Home 9 | Vuelta al formato chico después de las recomendadas |
| Home 10 | Orden Municipios, Provincia, Congreso, Nación; sin dobles líneas; menos aire |
| Home 11 | Filete entre la última nota y el banner |
| Home 12 | Cuadrado ~75% del ancho |
| Home 13 | Horizontal rotando 7 slides, después de Provincia |
| Home 14 | Zócalo corto: logo, redes, términos |
| Interior 1 a 5 | Sin línea doble; fecha a la izquierda y compartir a la derecha; sin badge; compartir redondo; etiquetas ocultas; zócalo corto |
| Legisladores 1 a 6 | Sin pestañas; textos de contexto correctos; perfil centrado; sin doble barra |
| Embeds | Sin desborde a 360, 390 y 412 px |

## 9. Que no se rompa

- Desktop de v2.6 sin cambios visuales. Si algún componente es compartido (por ejemplo el zócalo o las páginas de legisladores), usar media query mobile o variables, y **verificar con captura a 1280 px** que el desktop sigue igual.
- Mantener de v2.4 lo no mencionado acá: compacto, tarjeta con foto a la derecha, publicidad al final.
- El zócalo desktop horizontal de v2.6 no cambia.

## 10. Fuera de alcance

- **Módulo de Instagram para mobile.** Juan lo pide ("estoy casi seguro que se puede") con dos referencias: infocaucete (tarjetas de video horizontales con flechas, imagen 18) y 0221.com.ar (carrusel vertical tipo historias con puntos, imagen 19). **No implementar ahora.** Es una funcionalidad nueva fuera del alcance acordado; Santi lo cotiza aparte. Si querés aportar, en el reporte decí en un párrafo qué opciones técnicas ves (Instagram Graph API con token de larga duración, plugin de feed para WordPress, embeds oficiales) y qué riesgos tiene cada una (tokens que vencen, límites de la API, cuenta Business requerida). Sin código.
- Paleta definitiva y logo nuevo.
- WordPress (Hito 2).
- Los documentos pendientes de Juan (las 6 páginas y "Mas estas web que quedaron sin hacer"): llegan aparte.

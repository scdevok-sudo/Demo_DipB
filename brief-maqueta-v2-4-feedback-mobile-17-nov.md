# Brief para Claude Code: Maqueta v2.4, feedback de Juan sobre el mobile (17/11)

Fecha: 21/11/2026. Continúa los briefs v2.2 y v2.3. **Este documento reemplaza lo que contradiga a esos briefs** (ver sección 0). Lo que no se menciona acá sigue vigente.

Fuente: audios y capturas de Juan Manuel Negri del 17/11 sobre la versión mobile publicada (https://scdevok-sudo.github.io/Demo_DipB/), más una referencia de Clarín mobile (tarjetas con foto a la derecha). Las frases entre comillas son de Juan (transcripción automática, puede tener errores).

Antes de empezar: `git log` y confirmar qué está publicado. Trabajar sobre el estado actual, sin rehacer lo que está bien. Un commit por etapa, sin push, sin deploy.

## 0. Qué cambia respecto del v2.3

| Tema | En el v2.3 | Ahora |
|---|---|---|
| Peso de títulos | Default 800, "más gordita" | **Más fino.** Default 700 en mobile y desktop |
| Tamaño de títulos en mobile | +1/+2 px | **Un poco más chicos** |
| Interlineado de títulos | Generoso | **Más cerrado** |
| Espacios verticales | Sin criterio explícito | **Todo verticalmente más compacto** |
| Formato 2 en mobile | Foto de 96x72 a la derecha | **Foto más grande**, estilo Clarín |
| Etiqueta de sección bajo el título | Caja con fondo oscuro | **Texto chico gris**, sin caja |

Por qué el cambio de peso: el 13/11 Juan pidió "más gordita" mirando el desktop. Después se corrigió un bug (los títulos de mobile salían en peso 400 por una variable inexistente) y el mobile pasó a 800. Al verlo en el celular, Juan lo encontró excesivo. Es una corrección de calibración, no un capricho: dejar el parámetro `peso` para comparar.

## 1. Tipografía: más fina, más chica, interlineado cerrado

Palabras de Juan: "hay que sacarle la negrita a toda la tipografía nuestra, da la sensación de que es negrita… tiene que estar un poco más fina para que permita entrar un poco más de texto", "me parece muy gorda… ocupa mucho espacio", "bajarle el interlineado… o en su defecto achicarle un poquito el tamaño". Referencia: Clarín (remate parecido, pero con menos peso).

- **`peso`: default 700** (antes 800), en mobile y desktop. Se mantienen 600, 700, 800 y 900 por parámetro.
- **Tamaño en mobile**: bajar un poco los títulos de tapa y de tarjetas (orientativo: tapa ~26 a 28 px, tarjetas ~21 a 23 px; ajustar mirando la referencia de Clarín). Meta medible en 390 px: el título de la nota de la tapa "Minnaard reclamó obras para Bahía Blanca ante la amenaza de El Niño" no debe pasar de 4 líneas, y los títulos de Formato 1 y Formato 2 no deben pasar de 3 a 4 líneas.
- **Interlineado de títulos**: bajar a ~1.15 o 1.2 en mobile (hoy "ocupa un lugar súper grande").
- **Cuerpo de la nota**: no se toca (el aumento acordado el 13/11 se mantiene).
- Probar con `font=actual`, `merriweather` y `literata` que ninguna se rompa con el nuevo peso. Si Merriweather o Literata se ven mal en 700, avisarlo.
- Capturas comparativas a 390 px con `peso=600`, `700` y `800`.

## 2. Compactar los espacios verticales

Palabras de Juan: "entre la primera y segunda noticia aparece un montón de blanco que no tiene sentido", "entre noticia y noticia también veo esos blancos, hay mucho espacio como desperdiciado… todo verticalmente más compacto". En sus capturas marcó con rojo: el aire arriba de la primera etiqueta/cintillo, el espacio entre la foto de la tapa y la nota siguiente, y el espacio arriba de cada cintillo.

- Auditar con el navegador (medir el DOM) los márgenes y paddings entre: header y primera nota, foto y siguiente tarjeta, tarjeta y filete, filete y siguiente tarjeta.
- Meta medible en 360, 390 y 412 px: **entre el borde inferior de la foto (o del último elemento) de una tarjeta y el primer elemento de la siguiente no más de ~24 px en total**, con el filete de 1 px en el medio (~12 px de aire a cada lado). Sin dobles márgenes (por ejemplo `margin-bottom` de la foto sumado al `padding-top` de la tarjeta siguiente).
- Aplicar a: tapa, Formato 1, Formato 2, franja de secciones, listados y páginas de sección.
- **En desktop**: hacer la misma auditoría y reducir solo los espacios claramente excesivos (Juan dijo que el desktop todavía no lo revisó a fondo). No reestructurar nada. Informar qué se ajustó.
- Conservar el filete fino entre tarjetas (v2.2) y la doble línea de separación de bloques.

## 3. Formato 2 en mobile: foto más grande, estilo Clarín

Palabras de Juan: "en la versión mobile quedaron desconfiguradas… la foto quedó en un cuadradito muy chiquito, se ve choto", "a ellos les queda la foto entrada".

Referencia Clarín (mobile): fila con texto a la izquierda (cintillo en color, título en negrita media, sección en texto chico gris en mayúsculas) y una foto cuadrada a la derecha de ~32% del ancho, con un filete fino arriba y abajo.

- Foto **cuadrada (1:1) o 4:3, ~32 a 35% del ancho** (≈ 120 a 135 px en 390 px), alineada arriba con el cintillo, `object-fit: cover`, a la derecha. Reemplaza al 96x72 actual.
- Texto a la izquierda: cintillo, título (≤ 4 líneas, ver sección 1) y sección (ver sección 4). Sin bajada.
- Mantener el fondo suave del Formato 2 y los filetes entre tarjetas.
- El parámetro `tapa2=chica` (notas 2 y 3 de la tapa como tarjetas compactas) usa la misma tarjeta nueva.
- Verificar que un título corto y uno largo conviven sin dejar huecos.

## 4. Etiqueta de sección: menos protagonismo

Palabras de Juan: "lo de la sección abajo llama mucho la atención, muy grande… cuando miro la noticia lo que más me llama la atención es LEGISLATURA BONAERENSE y no le presto atención al título… una cuestión de diseño." y "desentona, se ve muy grande, muy contrastante… no sé si en ese formato hay que eliminarlo o resolverlo de otra manera".

- **Etiqueta bajo el título** (Formato 2, listados, secciones, "Leé también", tarjetas sin foto): pasa de caja oscura a **texto chico gris en mayúsculas** (11 a 12 px, peso 600, letra espaciada ~0,04em, color de la variable de gris, sin fondo ni padding de caja), como "DEPORTES" o "POLÍTICA" en Clarín. Aplica a mobile y desktop.
- **Etiqueta sobre la foto** (`seccion=foto`, la que ya existe en Formato 1 y tapa): Juan no la objetó expresamente. Mantenerla, pero **reducirla un escalón** (por ejemplo 10 a 11 px y padding 2px 6px) para que no compita con el título. Decisión mía: avisar en el reporte.
- Dejar un parámetro `etiqueta=texto|caja` (default `texto`) para poder volver a la caja y compararlas.
- Variables de color: `--seccion-texto` (gris) y las de la caja existentes. La paleta definitiva todavía no está.

## 5. Barra superior (header) en mobile y desktop: color de marca

Palabras de Juan (audio largo del 20/11, transcripción poco clara): quiere que la barra superior donde dice "Diputados Bonaerenses" (el "techo") tenga **el color de Diputados Bonaerenses**, porque el azul muy oscuro actual "no se ajusta al color que tenemos", "más allá de que veamos el tema de la paleta después, pero el color es el que tenemos en el medio". La transcripción nombra un color ("Heather"?) que no se entiende.

- **No hay un valor confirmado.** No cambiar el default.
- Agregar `--header-bg` en `:root` y un parámetro `header=actual|marca` (default `actual`).
- Para `marca`, tomar el color principal del logo (el azul de la "D" y del texto "Bonaerenses") de los assets de la maqueta y probar **2 candidatas** (una tal cual, otra un poco más clara/oscura para contraste del texto del logo). Verificar que el logo blanco o claro se lea (contraste AA).
- Entregar capturas del header en mobile y desktop con las 3 opciones. Santi elige con Juan.

## 6. Fuera de alcance de este brief

- El PDF con la nueva idea para el inicio del sitio en desktop ("DISEÑO DB": contador de sesiones, encuestas, súper destacadas, recomendadas de la semana, bloques con variantes, etc.). Va en un brief aparte (v2.5) cuando Santi confirme algunas decisiones.
- Paleta definitiva y logo nuevo.
- WordPress.

## 7. Criterios de aceptación

- **Tipografía**: `peso` default 700. Títulos mobile más chicos y con interlineado ~1.15 a 1.2. La nota de la tapa de Minnaard ≤ 4 líneas en 390 px.
- **Espaciado**: sin dobles márgenes. Gap entre tarjetas ≤ ~24 px con filete en el medio, medido en 360, 390 y 412 px. Tabla antes/después en la auditoría.
- **Formato 2 mobile**: foto ~32 a 35% del ancho, cuadrada o 4:3, sin bajada, con sección en texto gris.
- **Etiquetas**: bajo el título, texto gris sin caja. Sobre la foto, un escalón más chica. `etiqueta=caja` restaura la versión anterior.
- **Header**: `header=actual|marca`, 2 candidatas con captura, logo legible. Default sin cambios.
- Sin scroll horizontal. CLS < 0,1 y LCP re-medidos (`tools/perf.mjs`) y anotados en el README con el método.
- Panel `?demo=1`, "Copiar link de esta variante" y README al día con `peso`, `etiqueta` y `header`.

## 8. Cómo trabajar

1. Leer este brief y los anteriores. Proponer un plan corto antes de tocar código.
2. Commits en este orden: (A) tipografía; (B) espaciado; (C) Formato 2 mobile y `tapa2`; (D) etiquetas; (E) header; (F) auditoría, capturas y README.
3. Probar primero en mobile (360, 390, 412 px) y después en desktop (1280 y 1440 px).
4. Auditoría en `capturas/auditoria-v2-4.md`: una captura por punto, con "cumple" o "no cumple" y el motivo. Incluir la tabla de medidas antes/después de espaciado.
5. Si algo no se puede o no conviene hacerlo así, decirlo y proponer una alternativa.
6. **Decisiones provisorias mías** (avisar si se cambian): peso 700 como default también en desktop, etiqueta sobre la foto un escalón más chica, foto del Formato 2 cuadrada, `header` por parámetro sin cambiar el default.
7. No desplegar ni hacer `git push`.

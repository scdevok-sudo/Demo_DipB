// v2.7 etapa I: pagina de prueba de embeds de redes DENTRO de una nota (X, Instagram, YouTube, Facebook), con el marcado y los estilos en linea que emiten los proveedores (sin cargar sus scripts ni la red).
// Queda en tools/embeds-test.html: NO es parte del build publicable (publish.mjs solo copia los *.html de la raiz). Uso: node tools/gen-embeds-test.mjs && node tools/test-v27-embeds.mjs
import fs from 'node:fs'; import path from 'node:path';
const R = path.resolve(import.meta.dirname, '..');
const nota = fs.readFileSync(path.join(R, 'nota-413361.html'), 'utf8');
const htmlTag = nota.match(/<html[^>]*>/)[0];
const ph = (t, bg) => `data:text/html;charset=utf-8,${encodeURIComponent(`<body style="margin:0;display:grid;place-items:center;height:100vh;background:${bg};font:600 16px sans-serif;color:#333">${t}</body>`)}`;
const body = `
<p>Párrafo de control con una URL muy larga que no se puede cortar sola: https://www.ejemplo.gob.ar/documentos/proyectos-de-ley/2026/expediente-d-1234-26-27-modificacion-del-codigo-de-procedimiento-administrativo-provincial-texto-completo.pdf</p>

<h3>X (Twitter), ya renderizado por widgets.js</h3>
<div class="twitter-tweet twitter-tweet-rendered" style="display:flex;max-width:550px;width:100%;margin-top:10px;margin-bottom:10px"><iframe title="Tweet" style="position:static;visibility:visible;width:550px;height:260px;display:block;flex-grow:1;border:0" src="${ph('Tweet de ejemplo (iframe 550 px)', '#e8f2fb')}"></iframe></div>
<h3>X (Twitter), antes de cargar el script (blockquote)</h3>
<blockquote class="twitter-tweet"><p lang="es" dir="ltr">Texto de un tuit de ejemplo con un enlace largo <a href="https://t.co/abcdefghijklmnopqrstuvwxyz0123456789abcdefghijklmnopqrstuvwxyz">https://t.co/abcdefghijklmnopqrstuvwxyz0123456789abcdefghijklmnopqrstuvwxyz</a></p>&mdash; Cuenta de ejemplo (@ejemplo) <a href="https://twitter.com/ejemplo/status/1">3 de diciembre de 2026</a></blockquote>

<h3>Instagram</h3>
<iframe class="instagram-media instagram-media-rendered" src="${ph('Post de Instagram de ejemplo', '#fbeaf3')}" allowtransparency="true" allowfullscreen="true" frameborder="0" height="720" data-instgrm-payload-id="instagram-media-payload-0" scrolling="no" style="background:white;max-width:540px;width:calc(100% - 2px);border-radius:3px;border:1px solid rgb(219,219,219);box-shadow:none;display:block;margin:0 0 12px;min-width:326px;padding:0"></iframe>
<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/XXXX/" style="background:#FFF;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);margin:1px;max-width:540px;min-width:326px;padding:0;width:99.375%;width:-webkit-calc(100% - 2px);width:calc(100% - 2px)"><div style="padding:16px"><a href="https://www.instagram.com/p/XXXX/" style="color:#000;font-family:Arial,sans-serif;font-size:14px;text-decoration:none;word-break:break-all">Ver esta publicación en Instagram</a></div></blockquote>

<h3>YouTube (código de insertar de siempre: 560 x 315 fijos)</h3>
<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

<h3>Facebook (iframe de 500 x 650 fijos)</h3>
<iframe src="${ph('Publicación de Facebook de ejemplo', '#e8eefb')}" width="500" height="650" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
<div class="fb-post" data-href="https://www.facebook.com/ejemplo/posts/1" data-width="500"><span style="display:inline-block;width:500px;height:120px;background:#e8eefb">fb-post con span de 500 px</span></div>

<h3>Video y foto con ancho fijo</h3>
<video controls width="640" height="360" poster="assets/img/notas/413361-m.webp"></video>
<img src="assets/img/notas/413361-full.webp" width="1600" height="1000" alt="Foto en el cuerpo de la nota, mas ancha que la pantalla">
<table><tr><td>Tabla de ejemplo con una columna ancha ancha ancha ancha ancha ancha</td><td>Otra columna</td></tr></table>
<p>Párrafo final.</p>`;
const html = `<!DOCTYPE html>${htmlTag}<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Prueba de embeds (no publicable)</title><link rel="stylesheet" href="../assets/css/main.min.css"></head>
<body><main id="main"><div class="wrap"><div class="row art-row"><article class="span-9 art"><header class="art__head"><h1>Prueba de embeds de redes en una nota</h1></header><div class="art__body">${body.replace(/src="assets\//g, 'src="../assets/').replace(/poster="assets\//g, 'poster="../assets/')}</div></article></div></div></main></body></html>`;
fs.writeFileSync(path.join(R, 'tools', 'embeds-test.html'), html); console.log('ok tools/embeds-test.html', (html.length / 1024).toFixed(0) + ' KB');

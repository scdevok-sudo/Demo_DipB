/* Diputados Bonaerenses · Maqueta · JS vanilla, sin dependencias */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;

  /* Toast (también para enlaces que no existen en la maqueta) */
  const tEl = $('.toast'); let tt;
  const toast = msg => { if (!tEl) return; tEl.textContent = msg; tEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => tEl.classList.remove('is-on'), 2600); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-stub]'); if (!a) return;
    e.preventDefault(); toast(a.dataset.stub || 'Esta página no está incluida en la maqueta.');
  });

  /* Header compacto + volver arriba + barra de compartir (se oculta al bajar, reaparece al subir) */
  const hdr = $('.hdr'), top = $('.totop'), bar = $('.sharebar');
  let lastY = scrollY, tick = false;
  const onScroll = () => {
    const y = scrollY;
    hdr?.classList.toggle('is-compact', y > 60);
    top?.classList.toggle('is-on', y > innerHeight * 1.5);
    if (bar) { if (y > lastY + 6 && y > 200) bar.classList.add('is-hidden'); else if (y < lastY - 6 || y < 200) bar.classList.remove('is-hidden'); }
    lastY = y; tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  top?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* Menú: panel a pantalla completa en mobile/tablet */
  const nav = $('#nav'), burger = $('.burger'), search = $('.search');
  const setNav = open => {
    nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open);
    $$('.js-dock-menu').forEach(b => b.setAttribute('aria-expanded', open));
    body.style.overflow = open ? 'hidden' : '';
    const back = [burger, ...$$('.js-dock-menu')].find(b => b.offsetParent) || burger;
    if (open) $('.nav ul a', nav)?.focus(); else back.focus({ preventScroll: true });
  };
  if (nav && burger) {
    burger.addEventListener('click', () => setNav(true));
    $$('.js-dock-menu').forEach(b => b.addEventListener('click', () => setNav(!nav.classList.contains('is-open'))));
    $('.nav__close', nav)?.addEventListener('click', () => setNav(false));
    addEventListener('keydown', e => { if (e.key === 'Escape') { if (nav.classList.contains('is-open')) setNav(false); search?.classList.remove('is-open'); } });
    matchMedia('(min-width:1024px)').addEventListener('change', e => { if (e.matches) { nav.classList.remove('is-open'); body.style.overflow = ''; } });
  }

  /* Fecha del día en la franja de la cabecera (se actualiza sola, en español) */
  $$('[data-hoy]').forEach(t => {
    const f = new Intl.DateTimeFormat('es-AR', { dateStyle: 'full' }).format(new Date()).replace(',', '');
    t.textContent = f.charAt(0).toUpperCase() + f.slice(1);
  });

  /* Buscador */
  const setSearch = (o, trigger) => {
    search.classList.toggle('is-open', o); $$('.js-search').forEach(x => x.setAttribute('aria-expanded', o));
    $$('.hdr__buscar-t').forEach(t => { t.textContent = o ? 'Cerrar' : 'Buscar'; });
    if (o) { searchTrigger = trigger || searchTrigger; $('input', search).focus(); }
    else { const f = $('.hdr__buscar'); (f && f.offsetParent ? f : searchTrigger)?.focus(); }
  };
  let searchTrigger = null;
  $$('.js-search').forEach(b => b.addEventListener('click', () => setSearch(!search.classList.contains('is-open'), b)));
  $$('.js-search-close').forEach(b => b.addEventListener('click', () => setSearch(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && search.classList.contains('is-open')) setSearch(false); });
  document.addEventListener('click', e => { if (search.classList.contains('is-open') && !e.target.closest('.search, .js-search')) setSearch(false); });
  $$('form[role=search]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); toast('El buscador real se conecta en el Hito 2.'); }));

  /* Última hora (apagada por defecto): un titular por vez */
  const tl = $('.lasthour__list');
  if (tl) {
    const items = $$('.lasthour__item', tl); let i = 0;
    items[0]?.classList.add('is-active');
    if (!reduce) setInterval(() => { if (document.documentElement.dataset.hora !== 'on') return; items[i].classList.remove('is-active'); i = (i + 1) % items.length; items[i].classList.add('is-active'); }, 4500);
  }

  /* Copiar link */
  document.addEventListener('click', e => {
    const b = e.target.closest('.js-copy'); if (!b) return;
    const url = new URL(b.dataset.url || location.href, location.href).href;
    (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Link copiado'), () => toast(url));
  });

  /* "Ver más": revela de a N elementos ocultos (simula carga incremental) */
  $$('.js-more').forEach(btn => {
    const grid = $(btn.dataset.target), step = +btn.dataset.step || 4;
    const left = () => $$('.is-extra:not(.is-shown)', grid);
    if (!left().length) btn.parentElement.hidden = true;
    btn.addEventListener('click', () => {
      left().slice(0, step).forEach(el => el.classList.add('is-shown'));
      if (!left().length) btn.parentElement.hidden = true;
    });
  });

  /* Biografía: "Leer más / Leer menos" */
  $$('.js-bio').forEach(btn => {
    const box = $('#' + btn.getAttribute('aria-controls'));
    if (box.scrollHeight <= box.clientHeight + 4) { btn.hidden = true; box.classList.add('is-open'); box.style.maxHeight = 'none'; return; }
    const closed = getComputedStyle(box).maxHeight;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Leer menos' : 'Leer más';
      box.classList.toggle('is-open', open); box.style.maxHeight = open ? box.scrollHeight + 'px' : closed;
    });
  });

  /* Listado de legisladores: buscador por nombre (sin acentos ni mayúsculas) + filtro por bloque + contador */
  const fb = $('#f-bloque'), fs = $('#f-seccion'), fn = $('#f-nombre'), grid = $('#legs');
  if (grid) {
    const cards = $$('.leg', grid), cnt = $('#f-count'), empty = $('#legs-empty');
    const norm = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
    const apply = () => {
      const q = norm(fn.value); let v = 0;
      cards.forEach(c => { const ok = (!fb.value || c.dataset.bloque === fb.value) && (!fs || !fs.value || c.dataset.seccion === fs.value) && (!q || c.dataset.nombre.includes(q)); c.hidden = !ok; v += ok; });
      cnt.textContent = `${v} ${v === 1 ? 'resultado' : 'resultados'}`; if (empty) empty.hidden = v > 0;
    };
    fb.addEventListener('change', apply); fs && fs.addEventListener('change', apply); fn.addEventListener('input', apply);
    $('#f-reset').addEventListener('click', () => { fb.value = fn.value = ''; if (fs) fs.value = ''; apply(); });
    apply();
  }

  /* Scroll infinito de la sección interna: IntersectionObserver + esqueleto con altura reservada + botón de respaldo */
  const sflow = $('#sflow'), tpl = $('#sec-tpl'), more = $('#sec-more');
  if (sflow && tpl && more) {
    const pending = [...tpl.content.children]; const chunk = +more.dataset.chunk || 10;
    let busy = false;
    /* esqueleto de UN BLOQUE COMPLETO (misma cantidad de filas, misma altura mínima): el footer se corre de una vez, fuera de pantalla, y al reemplazar casi no hay salto */
    const sk = () => { const d = document.createElement('div'); d.className = 'sflow-skel'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = Array(chunk).fill('<div class="srow srow--skel"><div><span class="skel skel--t"></span><span class="skel skel--l"></span><span class="skel skel--l" style="width:60%"></span></div><span class="skel skel--i"></span></div>').join(''); return d; };
    const load = () => {
      if (busy || !pending.length) return; busy = true;
      const s1 = sk(); sflow.appendChild(s1);
      setTimeout(() => {
        let n = 0; const frag = document.createDocumentFragment();
        while (pending.length && n < chunk) { const el = pending.shift(); frag.appendChild(el); if (!el.classList.contains('srow-ad')) n++; }
        while (pending[0] && pending[0].classList.contains('srow-ad')) frag.appendChild(pending.shift());
        s1.replaceWith(frag); busy = false; if (window.initAdz) window.initAdz(sflow);
        if (!pending.length) { more.hidden = true; io.disconnect(); } else if (more.getBoundingClientRect().top < innerHeight + 600) load();
      }, reduce ? 0 : 450);
    };
    const io = new IntersectionObserver(e => { if (e[0].isIntersecting) load(); }, { rootMargin: '600px 0px' });
    io.observe(more);
    $('.js-infinite', more).addEventListener('click', load);
  }

  /* Panel de variantes: ?demo=1 (queda activo durante la sesión). Cada control cambia <html data-*> y se recuerda; "Copiar link" arma la URL con la variante. */
  let demo = new URLSearchParams(location.search).get('demo') === '1';
  try { if (demo) sessionStorage.setItem('demo', '1'); else demo = sessionStorage.getItem('demo') === '1'; } catch (e) {}
  if (demo) {
    const root = document.documentElement; root.setAttribute('data-demo', '1');
    const rows = [
      ['home', 'Inicio (desktop)', [['pdf', 'Diseño DB (PDF de Juan)'], ['anterior', 'Anterior']]],
      ['super', 'Superdestacada', [['off', 'Sin ella'], ['1', '1 · foto, 3 notas con flechas'], ['2', '2 · solo texto']]],
      ['texto3', 'Notas de texto en 3 columnas', [['off', 'No'], ['1', 'Sí']]],
      ['grilla4', 'Grilla de 4 columnas', [['off', 'No'], ['1', 'Sí']]],
      ['franja', 'Franja de sesiones y encuesta', [['off', 'No'], ['1', 'Sí']]],
      ['unodos', 'Uno-dos (grande a la derecha en ambos)', [['derecha', 'Ambos con la grande a la derecha'], ['alterna', 'Alterna (como el PDF)']]],
      ['seccion', 'Etiqueta de sección', [['foto', 'Sobre la foto'], ['abajo', 'Debajo de la foto']]],
      ['etiqueta', 'Etiqueta de sección bajo el título', [['texto', 'Texto gris'], ['caja', 'Caja oscura']]],
      ['ultimas_lateral', 'Últimas noticias lateral (notas y secciones, desktop)', [['on', 'Sí, con banner debajo'], ['off', 'No (anterior)']]],
      ['nav_web', 'Barra de navegación (desktop)', [['texto', 'Solo texto, sin fondo'], ['azul', 'Azul (anterior)']]],
      ['header_web', 'Franja del logo (desktop)', [['blanco', 'Blanca, logo centrado'], ['azul', 'Celeste (anterior)']]],
      ['header', 'Barra superior y menú', [['prod', 'Oficial (celeste y azul)'], ['actual', 'Navy anterior']]],
      ['recomendadas', 'Recomendadas de la semana (desktop)', [['texto', 'Solo texto'], ['anterior', 'Con fotos (anterior)']]],
      ['rodantes', 'Rodantes de legisladores (desktop)', [['on', 'Visibles'], ['off', 'Ocultos']]],
      ['bloques4', 'Bloques de 4 notas Diputados/Senado (desktop)', [['off', 'Ocultos'], ['on', 'Visibles (anterior)']]],
      ['nota_texto', 'Nota de solo texto 2+1+2 (mobile)', [['editorial', 'Editorial (izquierda, con bajada)'], ['centrada', 'Centrada (anterior)']]],
      ['notas_ocultas_m', '2 notas ocultas del bloque Legislatura (mobile)', [['on', 'Ocultas'], ['off', 'Visibles']]],
      ['intro_camara', 'Texto introductorio Diputados/Senadores', [['off', 'Oculto'], ['on', 'Visible']]],
      ['bloque_leg_m', 'Bloque Legislatura: rodantes + notas (mobile)', [['on', 'Sí'], ['off', 'No (anterior)']]],
      ['pub_cada', 'Publicidad en listados de seccion', [['15', 'Cada 15 notas'], ['10', 'Cada 10'], ['5', 'Cada 5'], ['off', 'Sin publicidad']]],
      ['notas_post_video', '2 notas grandes debajo de videos (mobile)', [['on', 'Sí'], ['off', 'No (en la grilla)']]],
      ['m1_principal', 'Módulo 1: nota principal (mobile)', [['off', 'Oculta'], ['on', 'Visible']]],
      ['secciones', 'Columnas por sección (desktop)', [['3', '3: Legislatura, Provincia, Municipios'], ['4', '4: Congreso, Nación, Provincia, Municipios']]],
      ['videos', 'Videos destacados (desktop)', [['on', 'Sí'], ['off', 'No']]],
      ['bloque_notas', 'Bloque de notas 2+1+2 (desktop)', [['on', 'Sí'], ['off', 'No']]],
      ['banner_web', 'Banner horizontal (desktop)', [['abajo', 'Al final, antes del pie'], ['anterior', 'Entre módulos (anterior)']]],
      ['encuesta', 'Encuesta (desktop)', [['on', 'Sí'], ['off', 'No']]],
      ['orden', 'Orden de módulos (desktop)', [['nuevo', 'Nuevo (Diputados, uno-dos, Senadores)'], ['anterior', 'Anterior']]],
      ['tapa3', 'Tapa 3 (desktop)', [['on', 'Tapa 3 (nota + 3 laterales)'], ['off', 'Tapa actual']]],
      ['tapa2', 'Tapa: notas 2 y 3', [['fila', 'En fila (foto 16:9)'], ['chica', 'Chicas con foto al costado'], ['texto', 'Solo texto (desktop)']]],
      ['tapa', 'Tapa (desktop)', [['texto-izq', 'Texto a la izquierda'], ['foto-izq', 'Foto a la izquierda']]],
      ['vermas', 'Ver más de X', [['flecha', 'Texto con flecha'], ['boton', 'Botón con borde']]],
      ['bajada', 'Bajada (mobile: sin por defecto)', [['auto', 'Auto'], ['on', 'Con'], ['off', 'Sin']]],
      ['peso', 'Peso de los títulos', [['600', '600'], ['700', '700'], ['800', '800'], ['900', '900']]],
      ['tiempo', 'Hora en las tarjetas', [['off', 'No'], ['on', 'Sí']]],
      ['ad', 'Banner 1180×90', [['on', 'Sí'], ['off', 'No']]],
      ['fondos', 'Fondos (módulos a todo el ancho)', [['blanco', 'Blanco con filetes'], ['color', 'Grises y celestes']]],
      ['grilla3', 'Grilla de 3 notas', [['plana', 'Plana (sin tarjeta, con filetes)'], ['tarjeta', 'Tarjeta con sombra']]],
      ['lineas', 'Líneas separadoras', [['simple', 'Simple y fina'], ['doble', 'Doble (anterior)']]],
      ['fotos', 'Fotos de legisladores', [['ejemplo', 'Ejemplo'], ['iniciales', 'Iniciales']]],
      ['lupa', 'Lupa (mobile)', [['blanca', 'Blanca, sin círculo'], ['oscura', 'Círculo oscuro (anterior)']]],
      ['legis', 'Módulo Legisladores (rodantes)', [['blanco', 'Sin fondo'], ['gris', 'Gris neutro, sin contador'], ['celeste', 'Celeste con contador (anterior)']]],
      ['home_m', 'Ritmo del home (mobile)', [['juan', 'Juan 3/12 (grandes intercaladas)'], ['anterior', 'v2.6 (todo chicas)']]],
      ['banner_m', 'Banner cuadrado (mobile)', [['chico', '75% del ancho'], ['grande', 'Ancho completo (anterior)']]],
      ['zocalo_m', 'Zócalo (mobile)', [['corto', 'Corto: logo, redes, términos'], ['largo', 'Largo (anterior)']]],
      ['etiquetas', 'Etiquetas al pie de la nota', [['ocultas', 'Ocultas (en el HTML)'], ['visibles', 'Visibles']]],
      ['ritmo', 'Ritmo del home (desktop)', [['actual', 'Actual'], ['b', 'B · una grande y dos chicas'], ['c', 'C · bloque de solo texto']]],
      ['hora', '"Última hora"', [['off', 'No'], ['on', 'Sí']]],
      ['diario', 'Detalles de diario', [['on', 'Con'], ['off', 'Sin']]],
      ['credito', 'Crédito de foto', [['on', 'Sí'], ['off', 'No']]],
    ];
    if (document.querySelector('.autor')) rows.splice(3, 0, ['autores', 'Autores ("Por autor") en las notas', [['off', 'No'], ['1', 'Sí']]]);   // solo si el HTML se construyo con SHOW_AUTOR=true
    const box = document.createElement('div'); box.className = 'demo';
    box.innerHTML = '<div class="demo__box" id="demo-box"><h2>Variantes</h2></div><button class="demo__btn" type="button" aria-expanded="false" aria-controls="demo-box">Variantes</button>';
    const inner = $('.demo__box', box);
    const sync = () => $$('.demo__row', inner).forEach(r => $$('button', r).forEach(b => b.setAttribute('aria-pressed', root.getAttribute('data-' + r.dataset.k) === b.dataset.v)));
    const store = () => { try { const S = {}; rows.forEach(([k]) => { S[k] = root.getAttribute('data-' + k); }); sessionStorage.setItem('dbv', JSON.stringify(S)); } catch (e) {} };
    rows.forEach(([k, label, opts]) => {
      const row = document.createElement('div'); row.className = 'demo__row'; row.dataset.k = k;
      row.innerHTML = '<span>' + label + '</span><div class="demo__opts">' + opts.map(([v, t]) => '<button type="button" data-v="' + v + '">' + t + '</button>').join('') + '</div>';
      row.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; root.setAttribute('data-' + k, b.dataset.v); store(); sync();
        /* el inicio de cada versión es un archivo distinto (index.html / index-anterior.html): al cambiar `home` se navega */
        if (k === 'home' && /(^|\/)(index(-anterior)?\.html)?$/.test(location.pathname)) { const u = new URL(location.href); u.pathname = u.pathname.replace(/[^/]*$/, b.dataset.v === 'anterior' ? 'index-anterior.html' : 'index.html'); u.searchParams.set('home', b.dataset.v); location.href = u.href; } });
      inner.appendChild(row);
    });
    const acts = document.createElement('div'); acts.className = 'demo__acts';
    acts.innerHTML = '<button type="button" data-a="copy">Copiar link de esta variante</button><button type="button" data-a="reset">Restablecer</button>';
    acts.addEventListener('click', e => {
      const bt = e.target.closest('button'); const a = bt && bt.dataset.a; if (!a) return;
      if (a === 'reset') { try { sessionStorage.removeItem('dbv'); } catch (x) {} location.href = location.pathname + '?demo=1&reset=1'; return; }
      const u = new URL(location.href); u.search = ''; u.searchParams.set('demo', '1'); rows.forEach(([k]) => u.searchParams.set(k, root.getAttribute('data-' + k)));
      (navigator.clipboard ? navigator.clipboard.writeText(u.href) : Promise.reject()).then(() => toast('Link de la variante copiado'), () => toast(u.href));
    });
    inner.appendChild(acts);
    $('.demo__btn', box).addEventListener('click', e => { const o = box.classList.toggle('is-open'); e.currentTarget.setAttribute('aria-expanded', o); });
    body.appendChild(box); sync();
  }
  /* Encuesta de la franja superior (diseño a definir): el voto vive solo en memoria, no se guarda */
  $$('[data-poll]').forEach(poll => {
    const opts = $('.fr__opts', poll), res = $('.fr__res', poll), vote = $('.fr__vote', poll); let sel = null;
    const show = v => {
      const rows = $$('.fr__row', res).map(r => ({ r, v: +r.dataset.v + (r.dataset.id === v ? 1 : 0) }));
      const tot = rows.reduce((a, x) => a + x.v, 0);
      rows.forEach(({ r, v: n }) => { const pct = Math.round(n * 100 / tot); $('.fr__bar i', r).style.width = pct + '%'; $('.fr__pct', r).textContent = pct + '%'; r.classList.toggle('is-mine', r.dataset.id === v); });
      poll.classList.add('is-voted');   // las opciones y las barras comparten la misma celda: la franja no cambia de alto
    };
    opts.addEventListener('click', e => {
      const b = e.target.closest('.fr__opt'); if (b) { sel = b.dataset.id; $$('.fr__opt', opts).forEach(o => o.setAttribute('aria-pressed', o === b ? 'true' : 'false')); vote.disabled = false; return; }
      if (e.target.closest('.fr__vote') && sel) show(sel);
    });
  });
  /* Encuesta-nota del home (v2.8, orden=nuevo, solo desktop): voto simulado en memoria, una vez por carga de pagina; "Ver resultados" muestra las barras sin votar */
  $$('[data-enc]').forEach(el => {
    const rows = $$('.enc__row', el), opts = $$('.enc__opt', el), sum = $('.enc__sum', el), fmt = n => n.toLocaleString('es-AR'); let voted = false;
    const show = id => {
      const vals = rows.map(r => +r.dataset.v + (r.dataset.id === id ? 1 : 0)), tot = vals.reduce((a, b) => a + b, 0);
      rows.forEach((r, i) => { const pct = Math.round(vals[i] * 100 / tot); $('.enc__bar i', r).style.width = pct + '%'; $('.enc__pct', r).textContent = pct + ' %'; r.classList.toggle('is-mine', r.dataset.id === id); });
      $('.enc__tot', el).textContent = fmt(tot) + ' votos';
      el.classList.toggle('is-voted', !!id); el.classList.add('is-results');
      opts.forEach(b => { b.disabled = voted; });
      sum.focus({ preventScroll: true });
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('.enc__opt, .enc__see, .enc__back'); if (!b) return;
      if (b.classList.contains('enc__opt')) { if (voted) return; voted = true; show(b.dataset.id); }
      else if (b.classList.contains('enc__see')) show(null);
      else { el.classList.remove('is-results'); b.blur(); const f = $('.enc__opt', el); if (f) f.focus({ preventScroll: true }); }
    });
  });
  /* Videos destacados (v2.8, orden=nuevo, solo desktop): carrusel horizontal con scroll-snap, flechas que avanzan una tarjeta (la izquierda se oculta al inicio y la derecha al final) y paginacion; el clic en las tarjetas no hace nada por ahora */
  $$('[data-vid]').forEach(v => {
    const track = $('.vid__track', v), prev = $('.vid__btn--prev', v), next = $('.vid__btn--next', v), dotsBox = $('.vid__dots', v), view = $('.vid__view', v), cards = $$('.vid__card', track);
    const step = () => cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    const max = () => track.scrollWidth - track.clientWidth;
    const pages = () => Math.max(1, Math.min(cards.length, Math.ceil(max() / step() - 0.05) + 1));
    const dots = [];
    const buildDots = () => { dotsBox.textContent = ''; dots.length = 0; for (let i = 0; i < pages(); i++) { const d = document.createElement('span'); d.className = 'vid__dot'; dotsBox.appendChild(d); dots.push(d); } };
    const sync = () => {
      const x = track.scrollLeft, m = max();
      prev.hidden = x <= 1; next.hidden = x >= m - 1;
      const i = m <= 0 ? 0 : Math.min(dots.length - 1, Math.round(x / m * (dots.length - 1)));
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    };
    const size = () => { const f = $('.vid__media', v); if (f) view.style.setProperty('--ph', f.offsetHeight + 'px'); buildDots(); sync(); };
    const go = d => track.scrollBy({ left: d * step(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    addEventListener('resize', size); size();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    $$('img', track).forEach(im => { if (!im.complete) im.addEventListener('load', size, { once: true }); });
  });
  /* Carrusel de la superdestacada 1 (super=1): flechas, puntos y teclado; sin autoplay */
  $$('[data-scar]').forEach(sc => {
    const slides = $$('.scar__slide', sc); let cur = 0;
    const go = n => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { s.classList.toggle('is-on', i === cur); s.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); $('h2 a', s).tabIndex = i === cur ? 0 : -1; $$('.scar__dot', s).forEach((d, k) => { if (k === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); }); });
    };
    sc.addEventListener('click', e => { const b = e.target.closest('.scar__btn,.scar__dot'); if (!b) return; if (b.dataset.d) go(cur + +b.dataset.d); else go(+b.dataset.i); });
    sc.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(cur - 1); else if (e.key === 'ArrowRight') go(cur + 1); });
  });
})();

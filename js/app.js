/* Lógica de la página. Para cambiar enlaces o proyectos edita js/config.js. */
{
  const C = window.CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const VERDE = '#00C805', ROJO = '#FF3B30', ORO = '#D9AE55';

  /* ---------- Datos generales ---------- */
  $$('[data-nombre]').forEach((e) => (e.textContent = C.nombre));
  $$('[data-github]').forEach((e) => (e.href = C.github));
  if ($('#imagen-hero').getAttribute('src') !== C.imagenHero) $('#imagen-hero').src = C.imagenHero;
  $('#anio').textContent = new Date().getFullYear();
  $('#redes').innerHTML = C.redes
    .filter((r) => r.url || C.mostrarPendientes)
    .map((r) => r.url
      ? `<a class="enlace" href="${esc(r.url)}">${esc(r.nombre)}</a>`
      : `<span class="inline-flex min-h-[44px] items-center text-gris/70" title="Agrega el enlace en js/config.js">${esc(r.nombre)} (pendiente)</span>`)
    .join('');

  /* ---------- Menú móvil ---------- */
  const menu = $('#menu'), boton = $('#abrir-menu');
  const alternar = (abrir) => {
    menu.classList.toggle('hidden', !abrir);
    menu.classList.toggle('flex', abrir);
    boton.setAttribute('aria-expanded', abrir);
    boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  };
  boton.addEventListener('click', () => alternar(menu.classList.contains('hidden')));
  menu.addEventListener('click', (e) => e.target.closest('a') && alternar(false));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.classList.contains('hidden')) { alternar(false); boton.focus(); }
  });

  /* ---------- Tarjetas de proyectos ---------- */
  const ESTADOS = { 'Bot Activo': VERDE, 'Open Source': VERDE, 'Código público': VERDE, 'Indicador': ORO, 'En desarrollo': ROJO };
  const TIPOS = { todos: 'Todos', bot: 'Bots', indicador: 'Indicadores', backtesting: 'Backtesting', plataforma: 'Plataformas' };
  const gh = '<svg class="h-5 w-5 flex-none" aria-hidden="true"><use href="#ico-github"/></svg>';

  const tarjeta = (p) => {
    const base = 'relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 font-medium';
    const repo = p.repo
      ? `<a href="${esc(p.repo)}" aria-label="Ver ${esc(p.titulo)} en GitHub" class="${base} bg-tinta text-carbon transition-colors hover:bg-oro">${gh}Ver en GitHub</a>`
      : C.mostrarPendientes ? `<span class="${base} border border-dashed border-white/25 text-gris" title="Agrega el enlace en js/config.js">${gh}Ver en GitHub</span>` : '';
    const demo = p.demo
      ? `<a href="${esc(p.demo)}" aria-label="Ver demo de ${esc(p.titulo)}" class="${base} border border-white/25 transition-colors hover:border-oro">Demo</a>`
      : C.mostrarPendientes ? `<span class="${base} border border-dashed border-white/25 text-gris" title="Agrega el enlace en js/config.js">Demo</span>` : '';
    return `<article class="vidrio brillo flex flex-col p-6">
      <div class="flex items-center justify-between gap-3 text-sm">
        <span class="inline-flex items-center gap-2"><i class="h-2.5 w-2.5 rounded-full" style="background:${ESTADOS[p.estado] || ORO}"></i>${esc(p.estado)}</span>
        ${p.ejemplo ? '<span class="text-gris">Ejemplo</span>' : ''}
      </div>
      <h3 class="mt-4 break-words font-titulo text-[1.4rem] font-semibold leading-tight">${esc(p.titulo)}</h3>
      <p class="mt-2.5 flex-1 leading-relaxed text-gris">${esc(p.descripcion)}</p>
      <ul class="mt-5 flex list-none flex-wrap gap-2 p-0">${p.tecnologias.map((t) => `<li class="rounded-md bg-oro/15 px-2.5 py-1 text-sm text-[#F0D596]">${esc(t)}</li>`).join('')}</ul>
      <div class="mt-6 flex flex-wrap gap-2.5">${repo}${demo}</div>
    </article>`;
  };

  let filtro = 'todos';
  const pintarProyectos = () => {
    const lista = C.proyectos.filter((p) => filtro === 'todos' || p.tipo === filtro);
    $('#tarjetas').innerHTML = lista.map(tarjeta).join('');
    $('#nota-ejemplos').hidden = !lista.some((p) => p.ejemplo);
    $$('#filtros button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tipo === filtro));
  };
  $('#filtros').innerHTML = Object.entries(TIPOS)
    .filter(([k]) => k === 'todos' || C.proyectos.some((p) => p.tipo === k))
    .map(([k, v]) => `<button type="button" data-tipo="${k}" class="min-h-[44px] rounded-lg border border-white/15 px-4 text-gris transition-colors hover:text-tinta aria-pressed:border-oro aria-pressed:bg-oro/15 aria-pressed:text-tinta">${v}</button>`)
    .join('');
  $('#filtros').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) { filtro = b.dataset.tipo; pintarProyectos(); }
  });
  pintarProyectos();
  // Con un solo tipo de proyecto los filtros sobran; con dos tarjetas o menos, dos columnas
  if (new Set(C.proyectos.map((p) => p.tipo)).size < 2) $('#filtros').classList.replace('flex', 'hidden');
  if (C.proyectos.length < 3) $('#tarjetas').classList.remove('lg:grid-cols-3');
  $('#tarjetas').addEventListener('pointermove', (e) => {
    const t = e.target.closest('.brillo');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--x', `${e.clientX - r.left}px`);
    t.style.setProperty('--y', `${e.clientY - r.top}px`);
  });

  /* ---------- Videos tutoriales ---------- */
  const videos = C.tutoriales || [];
  const enLocal = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  const idYouTube = (u) => (u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/) || [])[1];
  $$('[data-tutoriales]').forEach((e) => (e.hidden = !videos.length && !enLocal));
  if (!videos.length) {
    // Este aviso solo se ve en tu equipo, nunca en el sitio publicado
    $('#lista-videos').innerHTML = `<div class="rounded-2xl border border-dashed border-white/25 p-6 md:col-span-2 lg:col-span-3">
      <h3 class="font-titulo text-xl font-semibold">Todavía no hay videos</h3>
      <p class="mt-2 max-w-[65ch] text-gris">Agrega el primero en js/config.js, en «tutoriales»: un enlace de YouTube o un archivo en assets/videos. Mientras esté vacía, esta sección solo se ve en tu equipo.</p></div>`;
  } else {
    const portada = (v) => {
      const yt = idYouTube(v.url), img = v.portada || (yt && `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`), cls = 'absolute inset-0 h-full w-full object-cover';
      return img ? `<img src="${esc(img)}" alt="" loading="lazy" class="${cls}">` : `<video src="${esc(v.url)}#t=0.5" preload="metadata" muted playsinline tabindex="-1" class="${cls}"></video>`;
    };
    $('#lista-videos').innerHTML = videos.map((v, i) => `<button type="button" data-video="${i}" class="vidrio brillo flex flex-col overflow-hidden text-left">
      <span class="relative block aspect-video w-full bg-black">${portada(v)}
        <span class="metal absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"><svg viewBox="0 0 24 24" class="ml-1 h-6 w-6" fill="#0B0E11" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg></span>
        ${v.duracion ? `<span class="absolute bottom-2.5 right-2.5 rounded bg-black/80 px-2 py-0.5 text-sm tabular-nums">${esc(v.duracion)}</span>` : ''}</span>
      <span class="block p-5"><span class="block font-titulo text-xl font-semibold leading-tight">${esc(v.titulo)}</span>
        ${v.descripcion ? `<span class="mt-2 block leading-relaxed text-gris">${esc(v.descripcion)}</span>` : ''}</span>
    </button>`).join('');
    const rep = $('#reproductor'), marco = $('#marco-video');
    $('#lista-videos').addEventListener('click', (e) => {
      const b = e.target.closest('[data-video]');
      if (!b) return;
      const v = videos[b.dataset.video], yt = idYouTube(v.url);
      $('#titulo-video').textContent = v.titulo;
      // El reproductor de YouTube se carga solo al pulsar, para que la página abra rápido
      marco.innerHTML = yt
        ? `<iframe class="h-full w-full border-0" src="https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0" title="${esc(v.titulo)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
        : `<video class="h-full w-full" src="${esc(v.url)}" controls autoplay playsinline></video>`;
      const propio = marco.querySelector('video');
      if (propio) propio.addEventListener('error', () => { if (rep.open) marco.innerHTML = '<p class="grid h-full place-items-center p-6 text-center text-gris">No se pudo cargar este video.</p>'; });
      rep.showModal();
    });
    $('#cerrar-video').addEventListener('click', () => rep.close());
    rep.addEventListener('click', (e) => e.target === rep && rep.close());
    rep.addEventListener('close', () => (marco.innerHTML = '')); // detiene el video al cerrar
  }

  /* ---------- Velas simuladas (siempre las mismas, por la semilla) ---------- */
  const velas = (n, semilla, deriva, paso, inicio) => {
    let s = semilla, c = inicio;
    const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: n }, (_, i) => {
      const o = c;
      c = o + (azar() - 0.5) * paso * 2 + deriva(i / n);
      return { o, c, h: Math.max(o, c) + azar() * paso * 0.6, l: Math.min(o, c) - azar() * paso * 0.6, v: 40 + azar() * 60 + Math.abs(c - o) * 30 };
    });
  };
  const ema = (d, n) => { let e = d[0]; return d.map((x) => (e += (2 / (n + 1)) * (x - e))); };
  const linea = (v, x, y) => v.map((q, i) => (q == null ? null : [i, q])).filter(Boolean).map(([i, q], k) => `${k ? 'L' : 'M'}${x(i).toFixed(1)} ${y(q).toFixed(1)}`).join('');
  const cuerpos = (d, x, y, w) => d.map((k, i) => {
    const col = k.c >= k.o ? VERDE : ROJO, a = y(Math.max(k.o, k.c)), b = y(Math.min(k.o, k.c));
    return `<path d="M${x(i).toFixed(1)} ${y(k.h).toFixed(1)}V${y(k.l).toFixed(1)}" stroke="${col}"/><rect x="${(x(i) - w / 2).toFixed(1)}" y="${a.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(1, b - a).toFixed(1)}" fill="${col}"/>`;
  }).join('');

  /* ---------- Fondo del hero: sube del lado del toro, cae del lado del oso ---------- */
  const fondo = $('#fondo-velas');
  const pintarFondo = () => {
    const W = fondo.clientWidth, H = fondo.clientHeight;
    if (!W) return;
    const n = Math.round(W / 17), d = velas(n, 4242, (t) => (t < 0.52 ? 0.42 : -0.5) * (80 / n), 1.5, 100);
    const lo = Math.min(...d.map((k) => k.l)), hi = Math.max(...d.map((k) => k.h));
    const x = (i) => (i + 0.5) * (W / n), y = (p) => H * 0.94 - ((p - lo) / (hi - lo)) * H * 0.8;
    const cierre = d.map((k) => k.c);
    let rejilla = '';
    for (let g = 1; g < 9; g++) rejilla += `M0 ${(H * g) / 9}H${W}`;
    fondo.innerHTML = `<path d="${rejilla}" stroke="#fff" opacity=".05"/><g opacity="${W < 640 ? 0.12 : 0.2}">${cuerpos(d, x, y, 8)}</g>
      <path d="${linea(ema(cierre, 9), x, y)}" fill="none" stroke="${ORO}" stroke-width="1.5" opacity=".45"/>
      <path d="${linea(ema(cierre, 26), x, y)}" fill="none" stroke="#A3ADB3" stroke-width="1.5" opacity=".3"/>`;
  };
  const obsFondo = new ResizeObserver(pintarFondo);
  if (C.fondoVelas) obsFondo.observe(fondo);

  /* ---------- Demostración de indicadores ---------- */
  const INDICADORES = [
    { id: 'ema', nombre: 'EMA 20', color: ORO, activo: true, texto: 'Tendencia: da más peso a los precios recientes.' },
    { id: 'bb', nombre: 'Bandas de Bollinger', color: '#A3ADB3', activo: true, texto: 'Volatilidad: media de 20 velas y 2 desviaciones estándar.' },
    { id: 'vwap', nombre: 'VWAP', color: '#6CB8FF', activo: false, texto: 'Precio medio ponderado por volumen desde el inicio.' },
    { id: 'rsi', nombre: 'RSI 14', color: '#F2F4F3', activo: true, texto: 'Impulso: compara subidas y bajadas en una escala de 0 a 100.' },
  ];
  const HIST = 30; // velas previas para que los indicadores lleguen formados
  const todo = velas(120, 90210, (t) => Math.sin(t * 9) * 0.32 + 0.05, 1.15, 100);
  const cierres = todo.map((k) => k.c);
  const calc = { ema: ema(cierres, 20) };
  calc.bb = cierres.map((_, i) => {
    if (i < 19) return null;
    const v = cierres.slice(i - 19, i + 1), m = v.reduce((a, b) => a + b) / 20;
    const s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / 20);
    return [m + 2 * s, m - 2 * s];
  });
  { let pv = 0, vol = 0; calc.vwap = todo.map((k, i) => { if (i < HIST) return null; pv += ((k.h + k.l + k.c) / 3) * k.v; vol += k.v; return pv / vol; }); }
  { // RSI con el suavizado de Wilder
    let g = 0, p = 0;
    calc.rsi = cierres.map((c, i) => {
      if (!i) return null;
      const dif = c - cierres[i - 1], sube = Math.max(dif, 0), baja = Math.max(-dif, 0);
      if (i <= 14) { g += sube / 14; p += baja / 14; if (i < 14) return null; }
      else { g = (g * 13 + sube) / 14; p = (p * 13 + baja) / 14; }
      return 100 - 100 / (1 + g / (p || 1e-9));
    });
  }

  const activo = (id) => INDICADORES.find((k) => k.id === id).activo;
  const graf = $('#grafico');
  let geo = null, cursor = null;

  const pintarLectura = () => {
    if (!geo) return;
    const j = geo.ini + (cursor ?? geo.n - 1), k = todo[j], f = (v) => v.toFixed(2);
    const dato = (t, v, col = '#F2F4F3') => `<span class="mr-4 inline-block">${t} <b class="font-medium" style="color:${col}">${v}</b></span>`;
    $('#lectura').innerHTML = dato('Apertura', f(k.o)) + dato('Máx.', f(k.h)) + dato('Mín.', f(k.l)) + dato('Cierre', f(k.c), k.c >= k.o ? VERDE : '#FF6A61')
      + (activo('ema') ? dato('EMA', f(calc.ema[j]), ORO) : '')
      + (activo('bb') ? dato('Bandas', `${f(calc.bb[j][1])} a ${f(calc.bb[j][0])}`) : '')
      + (activo('vwap') ? dato('VWAP', f(calc.vwap[j]), '#6CB8FF') : '')
      + (activo('rsi') ? dato('RSI', calc.rsi[j].toFixed(1)) : '');
    const cruz = graf.querySelector('#cruz');
    if (cruz) cruz.setAttribute('d', cursor == null ? '' : `M${geo.x(cursor)} 0V${geo.H}`);
  };

  const pintarGrafico = () => {
    const W = graf.clientWidth, H = graf.clientHeight;
    if (!W) return;
    const n = Math.min(todo.length - HIST, Math.floor((W - 48) / 8)), ini = todo.length - n;
    const d = todo.slice(ini), corte = (a) => a.slice(ini), xMax = W - 48, conRsi = activo('rsi');
    const Hp = conRsi ? H * 0.72 : H - 8, bb = corte(calc.bb);
    const lo = Math.min(...d.map((k) => k.l), ...bb.map((b) => b[1])), hi = Math.max(...d.map((k) => k.h), ...bb.map((b) => b[0]));
    const x = (i) => (i + 0.5) * (xMax / n), y = (p) => 12 + ((hi - p) / (hi - lo)) * (Hp - 24);
    let s = '';
    const salto = hi - lo > 16 ? 5 : 2;
    for (let p = Math.ceil(lo / salto) * salto; p <= hi; p += salto)
      s += `<path d="M0 ${y(p)}H${xMax}" stroke="#fff" opacity=".07"/><text x="${W}" y="${y(p) + 4}" text-anchor="end" font-size="13" fill="#A3ADB3">${p}</text>`;
    if (activo('bb')) {
      const sup = linea(bb.map((b) => b[0]), x, y), inf = linea(bb.map((b) => b[1]), x, y);
      const vuelta = bb.map((b, i) => `L${x(i).toFixed(1)} ${y(b[1]).toFixed(1)}`).reverse().join('');
      s += `<path d="${sup}${vuelta}Z" fill="#A3ADB3" opacity=".09"/><path d="${sup}${inf}" fill="none" stroke="#A3ADB3" opacity=".7"/>`;
    }
    s += cuerpos(d, x, y, (xMax / n) * 0.62);
    if (activo('vwap')) s += `<path d="${linea(corte(calc.vwap), x, y)}" fill="none" stroke="#6CB8FF" stroke-width="2"/>`;
    if (activo('ema')) s += `<path d="${linea(corte(calc.ema), x, y)}" fill="none" stroke="${ORO}" stroke-width="2.5"/>`;
    if (conRsi) {
      const yr = (v) => Hp + 14 + ((100 - v) / 100) * (H - Hp - 18);
      s += `<path d="M0 ${Hp + 4}H${W}" stroke="#fff" opacity=".15"/><rect x="0" y="${yr(70)}" width="${xMax}" height="${yr(30) - yr(70)}" fill="#fff" opacity=".04"/>`;
      for (const [v, c] of [[70, ROJO], [30, VERDE]]) s += `<path d="M0 ${yr(v)}H${xMax}" stroke="${c}" stroke-dasharray="4 4" opacity=".7"/><text x="${W}" y="${yr(v) + 4}" text-anchor="end" font-size="13" fill="#A3ADB3">${v}</text>`;
      s += `<path d="${linea(corte(calc.rsi), x, yr)}" fill="none" stroke="#F2F4F3" stroke-width="1.8"/>`;
    }
    graf.innerHTML = s + '<path id="cruz" stroke="#D9AE55" stroke-dasharray="3 3"/>';
    geo = { n, ini, x, H, xMax };
    if (cursor != null && cursor >= n) cursor = null;
    pintarLectura();
  };

  $('#lista-indicadores').innerHTML = INDICADORES.map((k) => `
    <button type="button" id="ind-${k.id}" aria-pressed="${k.activo}" class="group rounded-xl border border-white/10 p-4 text-left transition-colors hover:border-white/30 aria-pressed:border-white/30 aria-pressed:bg-white/[.06]">
      <span class="flex items-center justify-between gap-3"><span class="flex items-center gap-2.5 font-semibold"><i class="h-1 w-5 rounded" style="background:${k.color}"></i>${k.nombre}</span>
        <span class="relative h-6 w-10 flex-none rounded-full bg-white/20 transition-colors group-aria-pressed:bg-oro"><i class="absolute left-1 top-1 h-4 w-4 rounded-full bg-carbon transition-transform group-aria-pressed:translate-x-4"></i></span></span>
      <span class="mt-1.5 block text-[15px] leading-snug text-gris">${k.texto}</span>
    </button>`).join('');
  INDICADORES.forEach((k) => $(`#ind-${k.id}`).addEventListener('click', (e) => {
    k.activo = !k.activo;
    e.currentTarget.setAttribute('aria-pressed', k.activo);
    pintarGrafico();
  }));
  const mover = (e) => {
    if (!geo) return;
    const px = e.clientX - graf.getBoundingClientRect().left;
    cursor = Math.max(0, Math.min(geo.n - 1, Math.floor((px / geo.xMax) * geo.n)));
    pintarLectura();
  };
  graf.addEventListener('pointermove', mover);
  graf.addEventListener('pointerdown', mover);
  graf.addEventListener('pointerleave', () => { cursor = null; pintarLectura(); });
  const obsGrafico = new ResizeObserver(pintarGrafico);
  obsGrafico.observe(graf);
}

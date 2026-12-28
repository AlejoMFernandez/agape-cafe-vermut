import { initKit } from '../kit/kit.js?v=1';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement, body = document.body;
const quieto = matchMedia('(prefers-reduced-motion: reduce)'), compu = matchMedia('(min-width: 900px)');
const espera = (ms) => new Promise(r => setTimeout(r, ms));
const cargada = (i) => i.complete ? Promise.resolve() : new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); });
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- intro: el brindis arma el hero ---------- */
const abierto = (async () => {
  if (!html.classList.contains('con-intro')) return;
  await Promise.race([Promise.all([document.fonts.load('400 40px Ham'), document.fonts.load('400 18px Fig'), cargada($('.mi')), cargada($('.md'))]), espera(2600)]);
  html.classList.add('listo'); await espera(1700); html.classList.remove('fijo', 'con-intro', 'listo');
})();

/* ---------- el chin: la web pasa de café a vermut ---------- */
let tarde = false, brindando = false, tocado = false;
const alCambiar = [];
function hora(pm) { tarde = pm; body.classList.toggle('pm', pm); body.classList.toggle('am', !pm); alCambiar.forEach(f => f(pm)); $('.toca').setAttribute('aria-label', pm ? 'Brindar: volver al café' : 'Brindar: pasar de café a vermut'); }
async function chin(desde) {
  if (brindando) return; brindando = true;
  const sec = desde?.closest('[data-pared]') || $('.hero'), hero = $('.hero'), esHero = sec === hero;
  if (esHero) sec.style.removeProperty('--x'), sec.style.removeProperty('--y');
  const r = sec.getBoundingClientRect();
  if (esHero) { const g = $('.giro').getBoundingClientRect(); sec.style.setProperty('--x', g.left - r.left + 'px'); sec.style.setProperty('--y', g.top - r.top + 'px'); }
  else { const b = ($('.lin', sec)?.offsetParent ? $('.lin', sec) : desde).getBoundingClientRect(); sec.style.setProperty('--x', b.left + b.width / 2 - r.left + 'px'); sec.style.setProperty('--y', b.top + b.height / 2 - r.top + 'px'); }
  const que = esHero ? hero : $('.lin', sec);
  if (!quieto.matches && que) { que.classList.add('choca'); await espera(esHero ? 470 : 400); }
  $$('[data-pared]').forEach(s => s.classList.toggle('seco', s !== sec));
  hora(!tarde);
  if (!quieto.matches && que) await espera(760);
  que?.classList.remove('choca'); $$('.seco').forEach(s => s.classList.remove('seco')); brindando = false;
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-chin]'); if (b) { tocado = true; chin(b); } });
abierto.then(async () => { await espera(4200); if (!tocado && !tarde && scrollY < innerHeight * .3 && !quieto.matches && !document.hidden && !body.classList.contains('con-menu')) chin(); });

/* ---------- navegación: las dos mitades se juntan ---------- */
new IntersectionObserver(([e]) => html.classList.toggle('pasado', !e.isIntersecting), { rootMargin: '-90px 0px 0px 0px' }).observe($('.hero'));
new IntersectionObserver(([e]) => html.classList.toggle('en-pie', e.isIntersecting)).observe($('.pie'));
{
  const m = $('#menu'), bs = $$('.nav-m'); let volver = null, y = 0;
  const abre = async () => { volver = document.activeElement; m.hidden = false; void m.offsetWidth; m.classList.add('abre'); html.classList.add('fijo'); body.classList.add('con-menu'); bs.forEach(b => b.setAttribute('aria-expanded', 'true')); $('.me-x').focus({ preventScroll: true }); };
  const cierra = async (foco = true) => { if (m.hidden) return; m.classList.add('cierra'); m.classList.remove('abre'); html.classList.remove('fijo'); body.classList.remove('con-menu'); bs.forEach(b => b.setAttribute('aria-expanded', 'false')); if (foco) volver?.focus({ preventScroll: true }); await espera(quieto.matches ? 0 : 340); m.hidden = true; m.classList.remove('cierra'); };
  bs.forEach(b => b.addEventListener('click', abre)); $('.me-x').addEventListener('click', () => cierra());
  $$('a,[data-silla]', m).forEach(a => a.addEventListener('click', () => cierra(false)));
  m.addEventListener('keydown', (e) => { if (e.key === 'Escape') cierra(); if (e.key === 'Tab') { const f = $$('a,button', m), i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } });
}
const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .18 });
$$('.rv').forEach(e => io.observe(e));

/* ---------- carta ---------- */
const DE_TARDE = ['rojo', 'blanco', 'rosso', 'tapas', 'mix', 'sandwiches', 'vermuteros', 'botellas'];
const FOTO_CAT = { cafe: 'cafe', frio: 'tonic', dulces: 'dulces', salados: 'fungi', combos: 'medialunas', rojo: 'fulano-vaso', blanco: 'mengano-vaso', rosso: 'etiquetas', tapas: 'tapas3', mix: 'tapas', sandwiches: 'sandwich', vermuteros: 'tapas', botellas: 'fulano-vaso' };
const carta = (() => {
  const box = $('.carta [data-kit="carta"]'), foto = $('.ca-foto'), inf = $('.ca-info'); let prods = [], pag = 0, turno = 0; const imgs = {};
  const POR = () => compu.matches ? 20 : 10;
  const cat = (el) => el.id.split('-').slice(2).join('-');
  const panel = () => $$('.kit-carta__panel', box).find(p => !p.hidden);
  async function ver(id) {
    const p = prods.find(x => x.id === id); if (!p) return; const n = ++turno;
    $('h3', inf).textContent = p.nombre; $('p', inf).textContent = p.descripcion || '';
    $$('.fila', box).forEach(f => f.setAttribute('aria-pressed', f.dataset.p === id));
    const src = p.foto || `img/c-${FOTO_CAT[p.categoria] || 'cafe'}.webp`;
    if (!imgs[src]) { const i = new Image(); i.alt = ''; i.width = 600; i.height = 840; i.draggable = false; i.loading = 'lazy'; i.decoding = 'async'; i.src = src; imgs[src] = i; foto.append(i); await cargada(i); void i.offsetWidth; }
    if (n !== turno) return; Object.entries(imgs).forEach(([k, i]) => i.classList.toggle('on', k === src));
  }
  function mostrar(elegir = true) {
    const p = panel(); if (!p) return; const it = $$('.kit-item', p), tot = Math.max(1, Math.ceil(it.length / POR())); p.classList.toggle('pocos', it.length <= 10); pag = Math.max(0, Math.min(pag, tot - 1));
    it.forEach((x, i) => x.classList.toggle('fuera', Math.floor(i / POR()) !== pag));
    const [a, b] = $$('.pag'); a.disabled = pag === 0; b.disabled = pag >= tot - 1; $('.ca-n').textContent = tot > 1 ? `${pag + 1} de ${tot}` : ''; [a, b].forEach(x => { x.style.visibility = tot > 1 ? '' : 'hidden'; });
    if (elegir) ver(it.find(x => !x.classList.contains('fuera'))?.dataset.id);
  }
  function filtrar(cambio) {
    const tabs = $$('.kit-tab', box); tabs.forEach(t => t.classList.toggle('fuera', DE_TARDE.includes(cat(t)) !== tarde));
    const on = tabs.find(t => t.classList.contains('is-on')); if (cambio || !on || on.classList.contains('fuera')) tabs.find(t => !t.classList.contains('fuera'))?.click();
    const cont = $('.kit-tabs', box); if (cambio && cont) cont.scrollLeft = 0; pag = 0; mostrar();
  }
  document.addEventListener('kit:carta', (e) => { prods = e.detail.productos || []; filtrar(false); });
  alCambiar.push(() => filtrar(true));
  box.addEventListener('click', (e) => { const f = e.target.closest('.fila'); if (f) return ver(f.dataset.p); if (e.target.closest('.kit-tab')) requestAnimationFrame(() => { pag = 0; mostrar(); }); });
  box.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const f = e.target.closest('.fila'); if (f && f.getAttribute('aria-pressed') !== 'true') ver(f.dataset.p); });
  $$('.pag').forEach(b => b.addEventListener('click', () => { pag += Number(b.dataset.pag); mostrar(); }));
  compu.addEventListener('change', () => { pag = 0; mostrar(); });
  return { template: (p, ctx) => `<button class="fila" type="button" data-p="${esc(p.id)}" aria-pressed="false"><span>${esc(p.nombre)}</span><span class="fi-p">${ctx.money(p.precio) ?? 'Consultar'}</span>${p.descripcion ? `<span class="fi-d">${esc(p.descripcion)}</span>` : ''}</button>` };
})();

/* ---------- kit ---------- */
const kit = await initKit({ config: 'cliente.json', carta: { template: carta.template }, carrito: { label: 'Tus botellas' }, imagenes: { lqip: 'img/lqip.json' }, badgeTexto: 'Probá el panel del dueño' });
const anotar = (evento, comentario = '', nombre = '') => {
  kit.reservas.abrir({ evento, personas: 1 });
  requestAnimationFrame(() => { const f = $$('.kit-resv').at(-1); const pon = (n, v) => { const c = f && $(`[name=${n}]`, f); if (c && v) { c.value = v; c.dispatchEvent(new Event('input', { bubbles: true })); } }; pon('comentario', comentario); pon('nombre', nombre); });
};
const vozLin = () => '<span class="lin choca" aria-hidden="true"><img src="img/linea-vaso.svg" width="459" height="309" alt=""><img src="img/linea-taza.svg" width="584" height="296" alt=""></span>';
document.addEventListener('kit:reserva-lista', (e) => {
  e.preventDefault(); const { resumen: r, el } = e.detail;
  el.innerHTML = `<div class="brindis">${vozLin()}<h3>Nos vemos en la mesa</h3><p>${esc(r.nombre)}, guardamos ${r.personas.startsWith('1 ') ? '1 silla' : parseInt(r.personas) + ' sillas'} para el ${larga(e.detail.reserva?.fecha || planes.elegido().fecha).toLowerCase()} a las ${esc(r.hora.replace(/ ?hs?$/, ''))} hs. Te confirmamos por WhatsApp.</p></div>`;
});

/* ---------- la mesa larga ---------- */
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const larga = (f) => { const [a, m, d] = f.split('-').map(Number); return `${DIAS[new Date(a, m - 1, d).getDay()]} ${d} de ${MESES[m - 1]}`; };
const planes = (() => {
  const box = $('.planes'), TONO = { degustacion: ['#13620e', '#fffff2', 780, 1000, 62], astrologia: ['#b4234a', '#fffff2', 780, 1000, 60], ceramica: ['#f3ae57', '#17301a', 720, 924, 14], elaboracion: ['#a9cdb0', '#17301a', 780, 1000, 40], pinguino: ['#17301a', '#fffff2', 640, 820, 62] };
  const SILLA = '<path d="M4 2Q12 5 20 2L19 13Q12 15 5 13ZM4 17Q12 14 20 17L20 21H4ZM5 21L3 33M19 21L21 33" stroke-width="2.2" stroke-linecap="round"/>';
  let L = [], es = null;
  const abrir = (tipo) => { es = tipo; const ps = $$('.plan', box), i = L.findIndex(e => e.tipo === tipo); ps.forEach((p, k) => { p.classList.toggle('es', k === i); $('.pl-b', p).setAttribute('aria-expanded', k === i); }); medir(); };
  function medir() {
    if (!compu.matches) { box.style.gridTemplateColumns = ''; return; }
    const n = L.length, w = box.clientWidth, gap = 12, chico = Math.max(84, Math.min(124, w * .088)), grande = n > 1 ? w - (n - 1) * (chico + gap) : w;
    box.style.setProperty('--ancho', grande + 'px'); box.style.gridTemplateColumns = L.map(e => (e.tipo === es ? grande : chico) + 'px').join(' ');
  }
  async function armar() {
    const vistos = new Set(); L = kit.eventos.proximos().filter(e => e.reserva && !vistos.has(e.tipo) && vistos.add(e.tipo));
    const orden = Object.keys(TONO); L.sort((a, b) => (orden.indexOf(a.tipo) + 99) % 99 - (orden.indexOf(b.tipo) + 99) % 99); L = L.slice(0, 5);
    if (!L.length) { box.innerHTML = '<p>Estamos armando los próximos planes.</p>'; return; }
    const libres = await Promise.all(L.map(async e => (await kit.reservas.turnos(e.fecha, 1)).find(t => t.hora === e.hora && t.servicio === 'ev-' + e.id)?.libres ?? e.cupo));
    box.innerHTML = L.map((e, k) => {
      const t = TONO[e.tipo] || TONO.degustacion, f = TONO[e.tipo] ? e.tipo : 'degustacion', q = libres[k], n = 12, oc = n - Math.round(q / e.cupo * n);
      return `<article class="plan" style="--bg:${t[0]};--fg:${t[1]};--py:${t[4]}%"><button class="pl-b" type="button" data-t="${esc(e.tipo)}" aria-expanded="false"><span>${esc(e.nombre)}</span></button><div class="pl-c"><div class="pl-f"><img src="img/t-${f}.webp" srcset="img/t-${f}-m.webp 480w, img/t-${f}.webp ${t[2]}w" sizes="(min-width:900px) 30vw, 100vw" width="${t[2]}" height="${t[3]}" alt="${esc(e.nombre)} en Ágape" loading="lazy" decoding="async"></div><div class="pl-t"><div><h3>${esc(e.nombre)}</h3><p class="pl-d">${esc(e.descripcion)}</p><p class="pl-h">${larga(e.fecha)}, ${e.hora} hs</p></div><div><div class="sillas" aria-hidden="true">${Array.from({ length: n }, (_, s) => `<svg class="${s < oc ? 'oc' : ''}" viewBox="0 0 24 35">${SILLA}</svg>`).join('')}</div><p class="pl-q">${q > 1 ? `Quedan ${q} sillas` : q === 1 ? 'Queda 1 silla' : 'Mesa completa'}</p><button class="bt" type="button" data-ev="${esc(e.id)}" ${q ? '' : 'disabled'}>Guardar mi silla</button></div></div></div></article>`;
    }).join('');
    abrir(L.some(e => e.tipo === es) ? es : (L.find(e => e.tipo === 'ceramica') || L[0]).tipo);
  }
  box.addEventListener('click', (e) => { const b = e.target.closest('.pl-b'); if (b) { abrir(b.dataset.t); return; } const s = e.target.closest('[data-ev]'); if (s) anotar(s.dataset.ev); });
  document.addEventListener('kit:eventos', armar); document.addEventListener('kit:reserva', () => setTimeout(armar, 60)); addEventListener('resize', medir);
  return { armar, elegido: () => L.find(e => e.tipo === es), de: (t) => L.find(e => e.tipo === t) };
})();
await planes.armar();
$$('[data-silla]').forEach(b => b.addEventListener('click', () => { const r = $('#talleres').getBoundingClientRect(); if (r.top < innerHeight * .5 && r.bottom > innerHeight * .4) { const e = planes.elegido(); if (e) return anotar(e.id); } $('#talleres').scrollIntoView(); }));

/* ---------- Fulano, Mengano y vos ---------- */
{
  const W = $('.wow'), b3 = $('.b3'), inp = $('input', W), tp = $('.e-nom textPath'), tx = $('.e-nom'); let base = 'rojo', esp = 'ajenjo';
  const salta = () => { b3.classList.remove('salta'); void b3.offsetWidth; b3.classList.add('salta'); };
  const nombre = () => { const n = (inp.value.trim() || 'vos').toUpperCase(); tp.textContent = n; let s = 46; tx.setAttribute('font-size', s); const w = tx.getComputedTextLength(); if (w > 158) s = s * 158 / w; tx.setAttribute('font-size', s.toFixed(1)); };
  inp.addEventListener('input', nombre); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); }); document.fonts.ready.then(nombre);
  W.addEventListener('click', (e) => {
    const b = e.target.closest('[data-base]'), p = e.target.closest('[data-esp]');
    if (b) { base = b.dataset.base; b3.classList.toggle('rojo', base === 'rojo'); b3.classList.toggle('blanco', base !== 'rojo'); $('.e-tipo').textContent = base === 'rojo' ? 'VERMUT ROJO' : 'VERMUT BLANCO'; $$('[data-base]').forEach(x => x.setAttribute('aria-pressed', x === b)); salta(); }
    if (p) { esp = p.dataset.esp; $$('.e-img').forEach(i => i.classList.toggle('on', i.dataset.e === esp)); $$('[data-esp]').forEach(x => x.setAttribute('aria-pressed', x === p)); salta(); }
    if (e.target.closest('[data-hacelo]')) { const ev = planes.de('elaboracion') || planes.elegido(); if (ev) anotar(ev.id, `Mi etiqueta: ${inp.value.trim() || 'sin nombre todavía'}, base ${base === 'rojo' ? 'roja' : 'blanca'}, espejo con ${{ ajenjo: 'ajenjo', naranja: 'naranja', cafe: 'café' }[esp]}.`, inp.value.trim()); }
  });
}

/* ---------- una pared, dos luces ---------- */
{
  const box = $('.pares'), ps = $$('.par', box); let i = 0, t = 0;
  const ir = async (d) => {
    const n = (i + d + ps.length) % ps.length, a = ps[i], b = ps[n], m = ++t; if (a === b) return;
    $$('img', b).forEach(x => { x.loading = 'eager'; }); await Promise.race([Promise.all($$('img', b).map(cargada)), espera(1500)]); if (m !== t) return;
    ps.forEach(p => { p.classList.remove('on', 'antes', 'entra'); p.setAttribute('aria-hidden', 'true'); }); a.classList.add('antes'); void b.offsetWidth; b.classList.add('on', 'entra'); b.setAttribute('aria-hidden', 'false'); i = n;
    setTimeout(() => { if (m === t) a.classList.remove('antes'); }, 800);
  };
  $$('[data-par]').forEach(b => b.addEventListener('click', () => ir(Number(b.dataset.par))));
  let x0 = null; box.addEventListener('pointerdown', (e) => { x0 = e.clientX; box.classList.add('arr'); });
  addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; box.classList.remove('arr'); if (Math.abs(d) > 40) ir(d < 0 ? 1 : -1); }); addEventListener('pointercancel', () => { x0 = null; box.classList.remove('arr'); });
  box.addEventListener('dragstart', (e) => e.preventDefault());
}

/* ---------- ¿abierto? ---------- */
{
  const f = kit.hoy(), a = kit.abierto(), si = (a?.abierto ?? a) === true, d = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })), w = d.getDay(), m = d.getHours() * 60 + d.getMinutes();
  const abre = (k) => k === 6 ? '9:00' : '8:00', min = (k) => k === 6 ? 540 : 480; let k = w, off = 0; if (k === 0 || m >= min(k)) { do { k = (k + 1) % 7; off++; } while (k === 0); }
  $('.estado').textContent = f >= '2026-12-24' && f <= '2027-01-03' ? 'De vacaciones hasta el 3 de enero. Volvemos el lunes 4 a las 8:00 hs.' : si ? 'Abierto ahora, hasta las 20:00 hs.' : `Ahora cerrado. Abrimos ${off === 0 ? 'hoy' : off === 1 ? 'mañana' : 'el ' + DIAS[k].toLowerCase()} a las ${abre(k)} hs.`;
}

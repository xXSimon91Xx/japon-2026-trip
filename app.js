// app.js — render de la web v30
import {
  ROUTE, BASES, MAPS_DATA, POIS, POI_ORDER, COMIDA_DATA, FIESTA_DATA,
  VIDEOS, TIPS, CHECK_DATA, BUDGET, BUDGET_EXTRA, CREDITOS,
} from './datos.js';

const $ = (s, c = document) => c.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const LS = {
  get(k, def) { try { const v = localStorage.getItem(k); return v === null ? def : JSON.parse(v); } catch { return def; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// ---------------------------------------------------------------- Google Maps
function coordsDe(url) {
  if (!url) return null;
  const m = String(url).match(/maps\/dir\/[^/]+\/(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (m) return [parseFloat(m[1]), parseFloat(m[2])];
  const q = String(url).match(/[?&]query=(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (q) return [parseFloat(q[1]), parseFloat(q[2])];
  return null;
}
function baseCercana(lat, lng) {
  let mejor = BASES[0], dmin = Infinity;
  for (const b of BASES) {
    const d = (b.c[0] - lat) ** 2 + (b.c[1] - lng) ** 2;
    if (d < dmin) { dmin = d; mejor = b; }
  }
  return mejor;
}
function mapsDir(dest, origen, modo = 'transit') {
  const o = origen ? `${origen[0]},${origen[1]}` : '';
  if (!dest) return 'https://www.google.com/maps';
  const d = Array.isArray(dest) ? `${dest[0]},${dest[1]}` : dest;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(d)}${o ? `&origin=${o}` : ''}&travelmode=${modo}&hl=es`;
}
function botonMaps(href, texto = 'Ruta en Maps', clase = 'btn ghost') {
  return `<a class="${clase}" style="min-height:44px;padding:9px 15px;font-size:15px" href="${esc(href)}" target="_blank" rel="noopener">📍 ${esc(texto)}</a>`;
}

// ---------------------------------------------------------------- RUTA
function pintarRuta() {
  const cont = $('#rutaLista');
  cont.innerHTML = ROUTE.map((r) => {
    const b = baseCercana(...(r.city.includes('TOKIO') ? BASES[1].c : BASES[0].c));
    return `<article class="diacard" data-i="${r.d}" data-ciudad="${esc(r.city)}">
      ${r.img ? `<div class="fotoWrap"><img class="foto" src="${esc(r.img)}" alt="${esc(r.title)} · ${esc(r.city)}" loading="lazy" decoding="async"></div>` : ''}
      <div class="top"><span class="n">DÍA ${String(r.d).padStart(2, '0')}</span><span class="f">${esc(r.fecha)}</span></div>
      <div class="kicker" style="margin:0;color:var(--yellow)">${esc(r.city)}</div>
      <h3>${esc(r.title)}${r.badge ? ` <span class="tag p">${esc(r.badge)}</span>` : ''}</h3>
      <div class="slot">
        <b>MAÑANA</b><span>${esc(r.m)}</span>
        <b>TARDE</b><span>${esc(r.t)}</span>
        <b>NOCHE</b><span>${esc(r.n)}</span>
      </div>
      <div class="slot" style="margin-top:6px">
        <b>MOVERSE</b><span>${esc(r.tr)}</span>
        <b>COMER</b><span>${esc(r.food)}</span>
      </div>
      ${r.extra ? `<p class="tag x" style="margin:0;display:inline-block">⚠️ ${esc(r.extra)}</p>` : ''}
      <div class="pie">
        <span class="tag">${esc(r.price)} /día</span>
        ${botonMaps(mapsDir(b.c, null, 'transit'), b.n.replace('Base ', ''), 'btn ghost')}
      </div>
    </article>`;
  }).join('');

  // rail sincronizado con el scroll real del carrusel
  const railDia = $('#railDia'), railCiudad = $('#railCiudad'), railFecha = $('#railFecha'),
        railBarra = $('#railBarra'), railCont = $('#railCont');
  const cards = [...cont.querySelectorAll('.diacard')];

  function pintarRail() {
    const x = cont.scrollLeft;
    let best = 0, dmin = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - cont.offsetLeft - x);
      if (d < dmin) { dmin = d; best = i; }
    });
    const r = ROUTE[best];
    railDia.textContent = String(r.d).padStart(2, '0');
    railCiudad.textContent = r.city;
    railFecha.textContent = r.fecha;
    railCont.textContent = `${best + 1} / ${ROUTE.length}`;
    railBarra.style.width = `${((best + 1) / ROUTE.length) * 100}%`;
    cards.forEach((c, i) => c.classList.toggle('activa', i === best));
  }

  let pend = false;
  cont.addEventListener('scroll', () => {
    if (pend) return;
    pend = true;
    requestAnimationFrame(() => { pend = false; pintarRail(); });
  }, { passive: true });
  addEventListener('resize', pintarRail);
  pintarRail();
}

// ---------------------------------------------------------------- MAPA
let mapa = null, capa = null;
function pintarMapa() {
  if (typeof L === 'undefined') {
    $('#mapaCaja').innerHTML = '<p style="padding:20px">El mapa no ha cargado (sin conexión). Los enlaces de Google Maps de abajo siguen funcionando.</p>';
    return;
  }
  mapa = L.map('mapaCaja', { scrollWheelZoom: true, zoomControl: true }).setView([35.2, 136.4], 7);
  // Esri World Street Map: aspecto de mapa de calles claro, sin API key ni marca de agua
  capa = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; OpenStreetMap', maxZoom: 19,
  }).addTo(mapa);

  const COLOR = { base: '#f5c518', 'Ciudad y ocio': '#00c2ff', Naturaleza: '#3ddc84', Cultura: '#f5c518', 'Museos y parques': '#a13dff', spot: '#3ddcff', food: '#ff3b5c', light: '#f5c518' };
  const ETIQUETA = { base: 'Base', spot: 'Spot', food: 'Comida', light: 'Iluminación' };
  const icono = (color, emoji) => L.divIcon({
    className: '', iconSize: [30, 30], iconAnchor: [15, 15],
    html: `<div style="width:30px;height:30px;border-radius:50%;background:${color};display:grid;place-items:center;font-size:14px;border:2px solid #0b0e14;box-shadow:0 0 12px ${color}88">${emoji}</div>`,
  });

  const puntos = [...MAPS_DATA, ...POIS.map((p) => ({ n: `${p.f} ${p.n}`, d: p.d, c: [p.lat, p.lng], t: p.cat }))];

  puntos.forEach((p) => {
    if (!p.c) return;
    const col = COLOR[p.t] || '#7c5cff';
    const esBase = p.t === 'base';
    const mk = L.marker(p.c, { icon: icono(col, esBase ? '🏠' : '•'), title: p.n }).addTo(mapa);
    const base = baseCercana(...p.c);
    mk.bindPopup(`<b>${esc(p.n)}</b><br>${esc(p.d || '')}<br><a href="${mapsDir(p.c, base.c)}" target="_blank" rel="noopener">Ruta desde ${esc(base.n.split(' · ')[1])}</a>`);
  });

  // botones de ciudad
  const AREAS = {
    Todo: { c: [35.2, 136.4], z: 7 },
    Osaka: { c: [34.6686, 135.5017], z: 13 },
    Kioto: { c: [35.0036, 135.7681], z: 13 },
    Nara: { c: [34.6851, 135.8048], z: 14 },
    Tokio: { c: [35.6938, 139.7000], z: 12 },
    'Casa Osaka': { c: BASES[0].c, z: 16 },
    'Casa Tokio': { c: BASES[1].c, z: 17 },
  };
  const bc = $('#mapaCiudades');
  bc.innerHTML = Object.keys(AREAS).map((k, i) => `<button data-k="${esc(k)}" class="${i === 0 ? 'on' : ''}">${esc(k)}</button>`).join('');
  bc.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    bc.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    const a = AREAS[b.dataset.k];
    mapa.setView(a.c, a.z, { animate: true, duration: 0.6 });
  });

  // leyenda
  const cats = {};
  puntos.forEach((p) => { if (p.c) cats[p.t] = (cats[p.t] || 0) + 1; });
  $('#mapaLeyenda').innerHTML = Object.entries(cats)
    .map(([c, n]) => `<span><i style="background:${COLOR[c] || '#7c5cff'}"></i>${esc(ETIQUETA[c] || c)} (${n})</span>`).join('');

  // lista ordenada por cercanía a la base de Osaka por defecto
  pintarListaMapa(BASES[0]);
}
function pintarListaMapa(base) {
  const items = [...MAPS_DATA, ...POIS.map((p) => ({ n: `${p.f} ${p.n}`, d: p.d, c: [p.lat, p.lng], t: p.cat }))]
    .filter((p) => p.c)
    .map((p) => ({ ...p, dist: Math.round(haversine(base.c, p.c)) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 24);
  $('#mapaLista').innerHTML = items.map((p) => `<article class="card">
    <div class="cuerpo">
      <h3>${esc(p.n)}</h3>
      <p>${esc(p.d || '')}</p>
      <div class="meta"><span class="tag">${p.dist} m de ${esc(base.n.split(' · ')[1])}</span>${botonMaps(mapsDir(p.c, base.c, p.dist < 200 ? 'walking' : 'transit'))}</div>
    </div>
  </article>`).join('');
}
function haversine(a, b) {
  const R = 6371000, t = (x) => (x * Math.PI) / 180;
  const dLat = t(b[0] - a[0]), dLng = t(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(t(a[0])) * Math.cos(t(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// ---------------------------------------------------------------- COMIDA / FIESTA
function pintarFichas(datos, cont) {
  const out = [];
  for (const x of datos) {
    if (x.tipo === 'grupo') { out.push(`<h3 class="grupo">${esc(x.titulo)}</h3>`); continue; }
    const dest = coordsDe(x.maps);
    const base = dest ? baseCercana(...dest) : BASES[0];
    const img = x.img ? `<img src="${esc(x.img)}" alt="" loading="lazy" decoding="async">` : '';
    out.push(`<article class="card">${img}<div class="cuerpo">
      <h3>${esc(x.tit)}</h3><p>${esc(x.desc || '')}</p>
      <div class="meta">
        ${x.precio ? `<span class="tag p">${esc(x.precio)}</span>` : ''}
        ${x.horario ? `<span class="tag">${esc(x.horario)}</span>` : ''}
        ${dest ? botonMaps(mapsDir(dest, base.c, 'walking')) : ''}
      </div></div></article>`);
  }
  cont.innerHTML = `<div class="rejilla">${out.join('')}</div>`;
}

// ---------------------------------------------------------------- VIDEOS
function pintarVideos() {
  const hecho = LS.get('jp_videos', {});
  const cont = $('#videosLista');
  cont.innerHTML = VIDEOS.map((v, i) => {
    const ok = !!hecho[i];
    return `<article class="card ${ok ? 'hecho' : ''}" data-i="${i}" style="${ok ? 'opacity:.55' : ''}">
      <div class="cuerpo">
        <div class="kicker" style="margin:0">${esc(v.d || '')} · ${esc(v.f || '')}</div>
        <h3>${esc(v.t)}</h3>
        <p>${esc(v.hook || '')}</p>
        <div class="meta">
          ${v.c ? `<span class="tag p">${esc(v.c)}</span>` : ''}
          ${v.h ? `<span class="tag">${esc(v.h)}</span>` : ''}
          ${v.y ? `<a class="tag" style="text-decoration:none;color:var(--cyan)" href="${esc(v.y)}" target="_blank" rel="noopener">▶ Ver uno parecido</a>` : ''}
          ${v.lat ? botonMaps(mapsDir([v.lat, v.lng], baseCercana(v.lat, v.lng).c, 'transit')) : ''}
          <label class="tag" style="cursor:pointer;display:inline-flex;gap:8px;align-items:center;min-height:44px">
            <input type="checkbox" ${ok ? 'checked' : ''} style="width:20px;height:20px;accent-color:var(--green)"> Grabado
          </label>
        </div>
      </div>
    </article>`;
  }).join('');

  cont.addEventListener('change', (e) => {
    const card = e.target.closest('.card'); if (!card) return;
    const i = card.dataset.i;
    const estado = LS.get('jp_videos', {});
    estado[i] = e.target.checked;
    LS.set('jp_videos', estado);
    card.style.opacity = e.target.checked ? '.55' : '1';
    contarVideos();
  });
  contarVideos();
}
function contarVideos() {
  const e = LS.get('jp_videos', {});
  const n = Object.values(e).filter(Boolean).length;
  $('#videosProgreso').textContent = `${n} / ${VIDEOS.length} grabadas`;
}

// ---------------------------------------------------------------- PRESUPUESTO
function pintarPresupuesto() {
  const max = Math.max(...BUDGET.map((b) => b[1]));
  $('#budgetDetalle').innerHTML = BUDGET.map((b) => `
    <div class="fila"><span>${esc(b[0])}</span><b>${b[1]} €</b></div>
    <div class="barra"><i style="width:${(b[1] / max) * 100}%;background:${b[2]}"></i></div>`).join('');
  $('#budgetTotal').textContent = `${BUDGET.reduce((a, b) => a + b[1], 0)} €`;
  $('#budgetExtra').innerHTML = BUDGET_EXTRA.map(([k, v]) => `<div class="fila"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
}

// ---------------------------------------------------------------- CHECKLIST
function pintarChecklist() {
  const guardado = LS.get('jp_check', {});
  const cont = $('#checkLista');
  let idx = 0;
  cont.innerHTML = CHECK_DATA.map(([grupo, items]) => `
    <div class="grupoC"><h3>${esc(grupo)}</h3>
      ${items.map((it) => {
        const [emoji, titulo, desc, coste, hecho, link, maps, textoLink] = it;
        const i = idx++;
        const ok = guardado[i] ?? !!hecho;
        return `<div class="item ${ok ? 'hecho' : ''} ${!ok && coste !== '—' ? 'pend' : ''}" data-i="${i}">
          <input type="checkbox" ${ok ? 'checked' : ''} aria-label="${esc(titulo)}">
          <div><div class="t">${esc(emoji)} ${esc(titulo)}</div><div class="d">${esc(desc)}
            ${link ? ` · <a href="${esc(link)}" target="_blank" rel="noopener">${esc(textoLink || 'reservar')}</a>` : ''}
            ${maps ? ` · <a href="${esc(maps)}" target="_blank" rel="noopener">cómo llegar</a>` : ''}
          </div></div>
          <div class="coste">${esc(coste)}</div>
        </div>`;
      }).join('')}
    </div>`).join('');

  cont.addEventListener('change', (e) => {
    const fila = e.target.closest('.item'); if (!fila) return;
    const i = fila.dataset.i;
    const est = LS.get('jp_check', {});
    est[i] = e.target.checked;
    LS.set('jp_check', est);
    fila.classList.toggle('hecho', e.target.checked);
    contarCheck();
  });
  contarCheck();
}
function contarCheck() {
  const est = LS.get('jp_check', {});
  const total = CHECK_DATA.reduce((a, g) => a + g[1].length, 0);
  let hechos = 0, i = 0;
  CHECK_DATA.forEach((g) => g[1].forEach((it) => { const v = est[i] ?? !!it[4]; if (v) hechos++; i++; }));
  $('#checkTxt').textContent = `${hechos} / ${total}`;
  $('#checkFill').style.width = `${(hechos / total) * 100}%`;
}

// ---------------------------------------------------------------- CUMPLE
const HASH = '719eb782f9af462110edfa21d9c7f0fd477c9307b61bd01ccc9d73349fca260f';
async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function montarCumple() {
  const btn = document.createElement('button');
  btn.className = 'btn prim';
  btn.textContent = 'Desbloquear';
  $('#passCumple').insertAdjacentElement('afterend', btn);
  const intentar = async () => {
    const v = $('#passCumple').value.trim().toLowerCase();
    if ((await sha256(v)) === HASH) {
      $('#cumpleAbierto').classList.add('on');
      $('#cumpleError').textContent = '';
      $('#cumpleAbierto').innerHTML = `
        <h3>Plan real (28-nov)</h3>
        <ul>
          <li><b>10 dic</b> — llegada a KIX 18:40, cena ligera en Dotonbori, tarta y regalo en el Airbnb.</li>
          <li><b>11 dic</b> — día completo de dos: Kuromon, Mizuno (11:00), Umeda Sky 16:00 para el atardecer, cena wagyu a las 20:00 en Matsusakagyu M, paseo por Hozenji Yokocho.</li>
          <li><b>12 dic</b> — llegan los 4 y se celebra de verdad: karaoke Kan, 6 pax.</li>
        </ul>
        <p class="sub">Sin reserva de 6 el día 10: el avión aterriza a las 18:40 y no da tiempo.</p>`;
    } else {
      $('#cumpleError').textContent = 'No es esa.';
    }
  };
  btn.addEventListener('click', intentar);
  $('#passCumple').addEventListener('keydown', (e) => { if (e.key === 'Enter') intentar(); });
}

// ---------------------------------------------------------------- TEMA + NAV
function montarTema() {
  const guardado = LS.get('jp_tema', null);
  const inicial = guardado === 'dia' || guardado === 'noche' ? guardado : 'noche';
  document.documentElement.dataset.tema = inicial;
  $('#btnTema').addEventListener('click', () => {
    const nuevo = document.documentElement.dataset.tema === 'noche' ? 'dia' : 'noche';
    document.documentElement.dataset.tema = nuevo;
    LS.set('jp_tema', nuevo);
  });
}
function montarNav() {
  const links = [...document.querySelectorAll('#navlinks a')];
  const secs = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`));
    });
  }, { threshold: 0.25 });
  secs.forEach((s) => io.observe(s));
}

// ir al hash cuando el contenido ya existe
function arreglarHash() {
  const ir = () => {
    const h = location.hash;
    if (!h || h.length < 2) return;
    let t; try { t = document.querySelector(h); } catch { return; }
    if (!t) return;
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - 64 });
  };
  addEventListener('hashchange', () => setTimeout(ir, 60));
  addEventListener('load', () => setTimeout(ir, 400));
  setTimeout(ir, 700);
}

function pintarCreditos() {
  const cont = $('#footDatos');
  if (!cont) return;
  const filas = Object.entries(CREDITOS)
    .map(([k, v]) => `<li>${esc(k)} — ${esc(v.autor || 'anónimo')} · ${esc(v.licencia || '')} · ${esc(v.fuente || '')}</li>`)
    .join('');
  cont.innerHTML = `Datos verificados el 28-nov-2026 ·
    <details style="display:inline-block;margin-left:8px">
      <summary style="cursor:pointer;display:inline">Fotos (${Object.keys(CREDITOS).length})</summary>
      <ul style="font-size:15px;margin:8px 0 0;padding-left:18px;max-width:70ch">${filas}</ul>
    </details>`;
}

// ---------------------------------------------------------------- INIT
document.body.classList.remove('nojs');
pintarRuta();
pintarMapa();
pintarFichas(COMIDA_DATA, $('#comidaLista'));
pintarFichas(FIESTA_DATA, $('#fiestaLista'));
pintarVideos();
pintarPresupuesto();
pintarChecklist();
montarCumple();
montarTema();
montarNav();
pintarCreditos();
arreglarHash();
console.log('[app v30] listo ·', ROUTE.length, 'días ·', CHECK_DATA.reduce((a, g) => a + g[1].length, 0), 'ítems de checklist');

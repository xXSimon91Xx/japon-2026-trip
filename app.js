// app.js — render de la web v31
import {
  ROUTE, BASES, MAPS_DATA, POIS, POI_ORDER, COMIDA_DATA, FIESTA_DATA,
  VIDEOS, TIPS, CHECK_DATA, BUDGET, BUDGET_EXTRA, CREDITOS,
} from './datos.js';
import { RUTA_DIA, ANCLAS, ANCLA_NOMBRE, TIENDAS, DIRECTOS, STREAMERS, ZONA_IMG, CREDITOS_ZONAS, AVISOS, PASOS, ESPECIALES, DISCOS } from './datos-plan.js';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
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
    const cfg = RUTA_DIA[r.d] || {};
    const url = rutaDelDia(r.d);
    return `<article class="diacard" data-i="${r.d}" data-ciudad="${esc(r.city)}" data-bk="${esc(r.title)}" data-bk-sub="Día ${r.d} · ${esc(r.city)} · ${esc(r.fecha)}">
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
        ${url ? `<a class="btn prim" style="min-height:44px;padding:9px 15px;font-size:15px" href="${esc(url)}" target="_blank" rel="noopener">🧭 Ruta del día</a>` : ''}
        ${(cfg.tickets || []).map((t) => `<a class="btn ghost" style="min-height:44px;padding:9px 15px;font-size:15px" href="${esc(t.u)}" target="_blank" rel="noopener">🎫 ${esc(t.t.split(' ')[0])}</a>`).join('')}
        <button class="btn ghost" style="min-height:44px;padding:9px 15px;font-size:15px" data-mapa="${r.d}">🗺️ Mapa</button>
      </div>
    </article>`;
  }).join('');
  cont.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mapa]');
    if (b) verDiaEnMapa(Number(b.dataset.mapa));
  });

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

// (mapa v30 retirado: la implementación vive en «MAPA v31», más abajo)

function haversine(a, b) {
  const R = 6371000, t = (x) => (x * Math.PI) / 180;
  const dLat = t(b[0] - a[0]), dLng = t(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(t(a[0])) * Math.cos(t(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// ---------------------------------------------------------------- COMIDA / FIESTA (fichas ricas + filtros)
const filtroFichas = { comida: 'todo', fiesta: 'todo' };
function gruposDe(datos) {
  const g = []; let act = null;
  for (const x of datos) {
    if (x.tipo === 'grupo') { act = { nombre: x.titulo, items: [] }; g.push(act); continue; }
    if (!act) { act = { nombre: 'Otros', items: [] }; g.push(act); }
    act.items.push(x);
  }
  return g;
}
function fichaHTML(x) {
  const dest = coordsDe(x.maps);
  const base = dest ? baseCercana(...dest) : BASES[0];
  const ciudad = base.n.includes('Tokio') ? 'Tokio' : 'Osaka';
  const dist = dest ? Math.round(haversine(dest, base.c)) : null;
  const img = x.img ? `<img src="${esc(x.img)}" alt="" loading="lazy" decoding="async">` : '';
  return `<article class="card" data-bk="${esc(x.tit)}" data-bk-sub="${esc(x.desc || '')}">${img}<div class="cuerpo">
    <span class="tipo">${esc(ciudad)}</span>
    <h3>${esc(x.tit)}</h3>
    <p>${esc(x.desc || '')}</p>
    ${dist !== null ? `<p class="dir">📍 a ${dist < 1000 ? dist + ' m' : (dist / 1000).toFixed(1).replace('.', ',') + ' km'} de ${esc(base.n.split(' · ')[1])}</p>` : ''}
    <div class="meta">
      ${x.precio ? `<span class="tag p">${esc(x.precio)}</span>` : ''}
      ${x.horario ? `<span class="tag">${esc(x.horario)}</span>` : ''}
      ${dest ? botonMaps(mapsDir(dest, base.c, dist !== null && dist < 300 ? 'walking' : 'transit'), 'Cómo llegar') : ''}
    </div></div></article>`;
}
function pintarFichas(datos, cont, clave) {
  if (!cont) return;
  const grupos = gruposDe(datos);
  const total = grupos.reduce((a, g) => a + g.items.length, 0);
  const chips = document.getElementById(`${clave}Filtros`);
  const sel = filtroFichas[clave] || 'todo';
  if (chips) {
    chips.innerHTML = `<button data-g="todo" class="${sel === 'todo' ? 'on' : ''}">Todo<span class="n">${total}</span></button>` +
      grupos.map((g) => `<button data-g="${esc(g.nombre)}" class="${sel === g.nombre ? 'on' : ''}">${esc(g.nombre)}<span class="n">${g.items.length}</span></button>`).join('');
    chips.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      filtroFichas[clave] = b.dataset.g;
      pintarFichas(datos, cont, clave);
    };
  }
  const visibles = sel === 'todo' ? grupos : grupos.filter((g) => g.nombre === sel);
  cont.innerHTML = visibles.map((g) => `
    <h3 class="grupo">${esc(g.nombre)}</h3>
    <div class="rejilla">${g.items.map(fichaHTML).join('')}</div>`).join('');
}

// ---------------------------------------------------------------- VIDEOS
function pintarVideos() {
  const hecho = LS.get('jp_videos', {});
  const cont = $('#videosLista');
  cont.innerHTML = VIDEOS.map((v, i) => {
    const ok = !!hecho[i];
    return `<article class="card ${ok ? 'hecho' : ''}" data-i="${i}" style="${ok ? 'opacity:.55' : ''}" data-bk="${esc(v.t)}" data-bk-sub="${esc((v.d || '') + ' · ' + (v.f || ''))}">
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
  const caja = $('#avisos');
  if (caja && AVISOS.length) {
    caja.innerHTML = `<h3>⚠️ Avisos de última hora (dic-2026)</h3>` +
      AVISOS.map((a) => `<div class="fila" style="display:block"><b>${esc(a.t)}</b><div class="d" style="font-size:15px;color:var(--muted);margin-top:4px">${esc(a.d)}</div></div>`).join('');
  }
  let idx = 0;
  cont.innerHTML = CHECK_DATA.map(([grupo, items]) => `
    <div class="grupoC"><h3>${esc(grupo)}</h3>
      ${items.map((it) => {
        const [emoji, titulo, desc, coste, hecho, link, maps, textoLink] = it;
        const i = idx++;
        const ok = guardado[i] ?? !!hecho;
        return `<div class="item ${ok ? 'hecho' : ''} ${!ok && coste !== '—' ? 'pend' : ''}" data-i="${i}" data-bk="${esc(titulo)}" data-bk-sub="${esc(desc)}">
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


// ---------------------------------------------------------------- RUTA DEL DÍA (1 clic)
function ancla(k) {
  if (!k) return null;
  if (k === 'base') return BASES[0].c;
  if (k === 'baseTokio') return BASES[1].c;
  return ANCLAS[k] || null;
}
function rutaDelDia(d) {
  const cfg = RUTA_DIA[d];
  if (!cfg) return null;
  const o = ancla(cfg.origen), dest = ancla(cfg.destino);
  if (!o || !dest) return null;
  const paradas = (cfg.paradas || []).map(ancla).filter(Boolean);
  let url = `https://www.google.com/maps/dir/?api=1&origin=${o.join(',')}&destination=${dest.join(',')}`;
  if (paradas.length) url += `&waypoints=${paradas.map((x) => x.join(',')).join('|')}`;
  return `${url}&travelmode=${cfg.modo || 'transit'}&hl=es`;
}
function puntosDelDia(d) {
  const cfg = RUTA_DIA[d];
  if (!cfg) return [];
  return [ancla(cfg.origen), ...(cfg.paradas || []).map(ancla), ancla(cfg.destino)]
    .filter(Boolean).filter((x, i, a) => i === 0 || x[0] !== a[i - 1][0] || x[1] !== a[i - 1][1]);
}


// ---------------------------------------------------------------- TRAMOS DEL DÍA (cada pierna con su acción)
function ticketDeTramo(a, b) {
  const T = {
    'base>shinosaka': ['Shinkansen · SmartEX', 'https://smart-ex.jp/en/'],
    'shinosaka>tokyoSt': ['Shinkansen · SmartEX', 'https://smart-ex.jp/en/'],
    'tokyoSt>narita': ["N'EX · JR East", 'https://www.jreast.co.jp/e/'],
    'base>usj': ['USJ · entrada', 'https://www.usj.co.jp/web/en/us'],
    'baseTokio>teamlab': ['teamLab · entrada', 'https://www.teamlab.art/e/tokyo/'],
    'base>nara': ['Kintetsu · billete', 'https://www.kintetsu.co.jp/foreign/english/'],
    'base>gion': ['JR West · billete', 'https://www.westjr.co.jp/global/en/'],
    'base>kinkakuji': ['Bus Kioto · día', 'https://www.city.kyoto.lg.jp/kotsu/page/0000028337.html'],
  };
  const t = T[`${a}>${b}`];
  return t ? { t: t[0], u: t[1] } : null;
}
function tramosDelDia(d) {
  const cfg = RUTA_DIA[d];
  if (!cfg) return [];
  const claves = [cfg.origen, ...(cfg.paradas || []), cfg.destino];
  const out = [];
  for (let i = 0; i < claves.length - 1; i++) {
    const c1 = ancla(claves[i]), c2 = ancla(claves[i + 1]);
    if (!c1 || !c2) continue;
    const km = haversine(c1, c2) / 1000;
    const modo = km < 1.6 ? 'walking' : (cfg.modo || 'transit');
    const vel = km > 150 ? 180 : km > 30 ? 90 : 22; // shinkansen / expreso / urbano
    const min = modo === 'walking' ? Math.max(3, Math.round((km / 4.6) * 60)) : Math.round((km / vel) * 60) + 8;
    out.push({
      de: ANCLA_NOMBRE[claves[i]] || claves[i],
      a: ANCLA_NOMBRE[claves[i + 1]] || claves[i + 1],
      km, modo, min,
      maps: `https://www.google.com/maps/dir/?api=1&origin=${c1.join(',')}&destination=${c2.join(',')}&travelmode=${modo}&hl=es`,
      ticket: ticketDeTramo(claves[i], claves[i + 1]),
    });
  }
  return out;
}

// ---------------------------------------------------------------- HOY
const DIA_DE = (() => {
  const hoy = new Date();
  return Math.floor((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(2026, 11, 10)) / 86400000) + 1;
})();
function diaSeleccionado() {
  const guardado = LS.get('jp_dia', null);
  if (Number.isInteger(guardado) && guardado >= 1 && guardado <= ROUTE.length) return guardado;
  return Math.min(Math.max(DIA_DE, 1), ROUTE.length);
}
function textoEstado(d) {
  if (DIA_DE < 1) return `Faltan ${1 - DIA_DE} día${1 - DIA_DE === 1 ? '' : 's'} para el viaje · viendo el día ${d}`;
  if (DIA_DE > ROUTE.length) return 'Viaje terminado · repasa los días';
  return `Hoy es el día ${DIA_DE} de ${ROUTE.length}`;
}
function pintarHoy() {
  const cont = $('#hoyCaja');
  if (!cont) return;
  const d = diaSeleccionado();
  const r = ROUTE[d - 1]; if (!r) return;
  const cfg = RUTA_DIA[d] || {};
  const url = rutaDelDia(d);
  const base = r.city.includes('TOKIO') ? BASES[1] : BASES[0];
  cont.innerHTML = `
    <div class="hoyTop">
      <div class="hoyDia">${String(r.d).padStart(2, '0')}</div>
      <div class="hoyMeta">
        <span class="c">${esc(r.city)}</span>
        <span class="f">${esc(r.fecha)} · ${esc(textoEstado(r.d))}</span>
      </div>
      <div class="hoyNav">
        <button id="hoyPrev" aria-label="Día anterior">‹</button>
        <span class="hoyProg">${d} / ${ROUTE.length}</span>
        <button id="hoyNext" aria-label="Día siguiente">›</button>
      </div>
    </div>
    <h3 style="font-size:clamp(24px,2.4vw,38px);margin:0">${esc(r.title)} ${r.badge ? `<span class="tag p">${esc(r.badge)}</span>` : ''}</h3>
    <div class="hoyBtns">
      ${url ? `<a class="btn prim" href="${esc(url)}" target="_blank" rel="noopener">🧭 Ruta del día en Google Maps</a>` : ''}
      ${(cfg.tickets || []).map((t) => `<a class="btn ghost" href="${esc(t.u)}" target="_blank" rel="noopener">🎫 ${esc(t.t)}</a>`).join('')}
      <button class="btn ghost" id="hoyMapa">🗺️ Ver el día en el mapa</button>
      <a class="btn ghost" href="#ruta" id="hoyTarjeta">📋 Tarjeta del día</a>
    </div>
    <div class="hoySlots">
      <div><b>MAÑANA</b><p>${esc(r.m)}</p></div>
      <div><b>TARDE</b><p>${esc(r.t)}</p></div>
      <div><b>NOCHE</b><p>${esc(r.n)}</p></div>
      <div><b>MOVERSE</b><p>${esc(r.tr)}</p></div>
      <div><b>COMER</b><p>${esc(r.food)}</p></div>
      <div><b>DORMIR</b><p>${esc(base.n)}</p></div>
    </div>
    <div class="tramos">
      <b class="tt">TRAMOS DEL DÍA</b>
      ${tramosDelDia(d).map((t) => `<div class="tramo">
        <span class="ic">${t.modo === 'walking' ? '🚶' : '🚇'}</span>
        <span class="tx"><b>${esc(t.de)} → ${esc(t.a)}</b><small>${t.km < 1 ? Math.round(t.km * 1000) + ' m' : t.km.toFixed(1) + ' km'} · ~${t.min} min ${t.modo === 'walking' ? 'andando' : 'en tren/metro'}</small></span>
        <a class="btn ghost mini" href="${esc(t.maps)}" target="_blank" rel="noopener">Abrir</a>
        ${t.ticket ? `<a class="btn ghost mini" href="${esc(t.ticket.u)}" target="_blank" rel="noopener">🎫 ${esc(t.ticket.t)}</a>` : ''}
      </div>`).join('')}
    </div>
    ${ESPECIALES[d] ? `<div class="especial">
      <b class="tt">${esc(ESPECIALES[d].titulo)}</b>
      <p class="sub" style="margin:4px 0 10px;font-size:15px">${esc(ESPECIALES[d].sub || '')}</p>
      <div class="opciones">${(ESPECIALES[d].opciones || []).map((o) => `<article class="opcion ${o.rec || o.sel ? 'rec' : ''}">
        <div class="to"><b>${esc(o.n)}</b>${o.sel ? '<span class="tag" style="color:var(--green);border-color:var(--green)">elegida</span>' : o.rec ? '<span class="tag p">recomendada</span>' : ''}</div>
        <div class="pre">${esc(o.p)}</div>
        <p>${esc(o.w)}</p>
        <div class="res">📞 ${esc(o.r)}</div>
        <div class="meta">
          ${o.u ? `<a class="tag" style="text-decoration:none;color:var(--cyan)" href="${esc(o.u)}" target="_blank" rel="noopener">Reservar / ver</a>` : ''}
          ${o.c ? botonMaps(mapsDir(o.c, BASES[0].c, 'walking'), 'Cómo llegar') : ''}
        </div>
      </article>`).join('')}</div>
      ${ESPECIALES[d].ojo ? `<p class="tag x" style="margin:10px 0 0;display:inline-block">⚠️ ${esc(ESPECIALES[d].ojo)}</p>` : ''}
    </div>` : ''}
    ${(PASOS[d] || []).length ? `<div class="pasos">
      <b class="tt">PASO A PASO</b>
      <ol>${PASOS[d].map((p) => `<li><span class="ic">${p.i || '•'}</span><span>${esc(p.t)}</span></li>`).join('')}</ol>
    </div>` : ''}`;;
  $('#hoyPrev').addEventListener('click', () => { LS.set('jp_dia', Math.max(1, d - 1)); pintarHoy(); });
  $('#hoyNext').addEventListener('click', () => { LS.set('jp_dia', Math.min(ROUTE.length, d + 1)); pintarHoy(); });
  $('#hoyMapa').addEventListener('click', () => verDiaEnMapa(d));
  $('#hoyTarjeta').addEventListener('click', (e) => {
    e.preventDefault();
    const card = $(`.diacard[data-i="${d}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'center' });
    card.classList.add('flash');
    setTimeout(() => card.classList.remove('flash'), 1800);
  });
}

// ---------------------------------------------------------------- LUCES DE NAVIDAD
function pintarLuces() {
  const cont = $('#luces');
  if (!cont) return;
  const luces = MAPS_DATA.filter((x) => x.t === 'light');
  cont.innerHTML = `<span class="tag" style="border:0;padding-left:0">🎄 Navidad gratis:</span>` +
    luces.map((x) => {
      const base = baseCercana(...x.c);
      return `<a class="tag" style="text-decoration:none;color:inherit" href="${esc(mapsDir(x.c, base.c, 'transit'))}" target="_blank" rel="noopener">${esc(x.n)} · ${esc(x.d)}</a>`;
    }).join('');
}

// ---------------------------------------------------------------- MAPA v31 (filtros + ruta del día)
let mapa = null, capa = null, capaPuntos = null, capaRuta = null;
const COLOR = { base: '#f5c518', spot: '#00c2ff', food: '#ff3b5c', fiesta: '#a13dff', bar: '#ff8a3d', tienda: '#3ddc84', friki: '#ff9f1c', light: '#f5c518', idea: '#8b95a7' };
const ETIQUETA = { base: 'Casas', spot: 'Ruta', food: 'Comida', fiesta: 'Discotecas', bar: 'Bares', tienda: 'Ropa', friki: 'Friki', light: 'Luces', idea: 'Ideas' };
const IDEAS = /Nikko|Takayama|Hiroshima|Hakone|Okinawa|DisneySea|Ghibli/i;
let filtroMapa = 'todo';

function catalogo() {
  const out = [];
  BASES.forEach((b) => out.push({ n: b.n, d: b.d, c: b.c, cat: 'base' }));
  MAPS_DATA.forEach((x) => out.push({ n: x.n, d: x.d, c: x.c, cat: x.t === 'light' ? 'light' : x.t === 'food' ? 'food' : x.t === 'fiesta' ? 'fiesta' : 'spot' }));
  POIS.forEach((x) => out.push({ n: `${x.f} ${x.n}`, d: x.d, c: [x.lat, x.lng], cat: IDEAS.test(x.n) ? 'idea' : 'spot' }));
  TIENDAS.forEach((t) => {
    if (!t.c) return;
    const tipos = t.tipos || [t.tipo];
    out.push({ n: t.n, d: `${t.zona || t.ciudad} · ${t.que || ''}`, c: t.c, cat: (tipos.includes('friki') || tipos.includes('cartas')) ? 'friki' : 'tienda' });
  });
  STREAMERS.forEach((x) => { if (x.c) out.push({ n: x.n, d: x.que || '', c: x.c, cat: 'spot' }); });
  DISCOS.forEach((d) => out.push({ n: d.n, d: `${d.zona} · ${d.musica}${d.fuerte ? ' · fuerte: ' + d.fuerte : ''}`, c: d.c, cat: d.nicho ? 'bar' : 'fiesta' }));
  const vistos = new Set();
  return out.filter((x) => {
    if (!x.c) return false;
    const k = `${x.n}|${x.c[0].toFixed(4)},${x.c[1].toFixed(4)}`;
    if (vistos.has(k)) return false;
    vistos.add(k);
    return true;
  });
}
function iconoMapa(color, emoji, num) {
  if (num) {
    return L.divIcon({
      className: '', iconSize: [30, 30], iconAnchor: [15, 15],
      html: `<div style="width:30px;height:30px;border-radius:50%;background:${color};display:grid;place-items:center;font-family:var(--f-mono);font-size:14px;font-weight:700;color:#0b0e14;border:2px solid #0b0e14;box-shadow:0 0 0 3px ${color}44">${num}</div>`,
    });
  }
  return L.divIcon({
    className: '', iconSize: [28, 28], iconAnchor: [14, 14],
    html: `<div style="width:28px;height:28px;border-radius:50%;background:${color};display:grid;place-items:center;font-size:13px;border:2px solid #0b0e14;box-shadow:0 0 12px ${color}88">${emoji}</div>`,
  });
}
function pintarMapa() {
  if (typeof L === 'undefined') {
    $('#mapaCaja').innerHTML = '<p style="padding:20px">El mapa no ha cargado (sin conexión). Los enlaces de Google Maps de abajo siguen funcionando.</p>';
    return;
  }
  mapa = L.map('mapaCaja', { scrollWheelZoom: true, zoomControl: true }).setView([35.2, 136.4], 7);
  capa = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; OpenStreetMap', maxZoom: 19,
  }).addTo(mapa);
  // red de seguridad: si Esri no responde (wifi de hotel, roaming), se cambia sola a OSM
  let fallosTile = 0, enOsm = false;
  capa.on('tileerror', () => {
    if (enOsm || ++fallosTile < 3) return;
    enOsm = true;
    mapa.removeLayer(capa);
    capa = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap', maxZoom: 19,
    }).addTo(mapa);
  });
  capaPuntos = L.layerGroup().addTo(mapa);
  capaRuta = L.layerGroup().addTo(mapa);

  const todos = catalogo();
  const cuenta = {};
  todos.forEach((x) => { cuenta[x.cat] = (cuenta[x.cat] || 0) + 1; });
  const orden = ['todo', 'base', 'spot', 'food', 'fiesta', 'tienda', 'friki', 'light', 'idea'];
  const fc = $('#mapaFiltros');
  fc.innerHTML = orden.filter((k) => k === 'todo' || cuenta[k])
    .map((k) => `<button data-f="${k}" class="${k === filtroMapa ? 'on' : ''}">${k === 'todo' ? 'Todo' : esc(ETIQUETA[k])}<span class="n">${k === 'todo' ? todos.length : cuenta[k]}</span></button>`).join('');

  function pintarPuntos() {
    capaPuntos.clearLayers();
    todos.filter((x) => filtroMapa === 'todo' || x.cat === filtroMapa).forEach((x) => {
      const col = COLOR[x.cat] || '#7c5cff';
      const esBase = x.cat === 'base';
      const mk = L.marker(x.c, { icon: iconoMapa(col, esBase ? '🏠' : '•'), title: x.n }).addTo(capaPuntos);
      const base = baseCercana(...x.c);
      mk.bindPopup(`<b>${esc(x.n)}</b><br>${esc(x.d || '')}<br><a href="${mapsDir(x.c, base.c)}" target="_blank" rel="noopener">Ruta desde ${esc(base.n.split(' · ')[1])}</a>`);
    });
  }
  fc.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    filtroMapa = b.dataset.f;
    fc.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    pintarPuntos();
  });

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

  const sel = $('#mapaDia');
  if (sel) {
    sel.innerHTML = '<option value="">Ruta de un día…</option>' +
      ROUTE.map((r) => `<option value="${r.d}">Día ${r.d} · ${esc(r.fecha)} · ${esc(r.title)}</option>`).join('');
    sel.addEventListener('change', () => { if (sel.value) dibujarDia(Number(sel.value), true); else capaRuta.clearLayers(); });
  }

  $('#mapaLeyenda').innerHTML = orden.filter((k) => k !== 'todo' && cuenta[k])
    .map((c) => `<span><i style="background:${COLOR[c]}"></i>${esc(ETIQUETA[c])} (${cuenta[c]})</span>`).join('');

  pintarPuntos();
  pintarListaMapa(BASES[0]);
}
const osrmCache = new Map();
async function osrm(a, b) {
  const k = `${a[0]},${a[1]};${b[0]},${b[1]}`;
  if (osrmCache.has(k)) return osrmCache.get(k);
  try {
    const r = await fetch(`https://router.project-osrm.org/route/v1/foot/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`);
    const j = await r.json();
    const c = j.routes && j.routes[0] && j.routes[0].geometry && j.routes[0].geometry.coordinates;
    if (!c || !c.length) return null;
    const linea = c.map(([lng, lat]) => [lat, lng]);
    osrmCache.set(k, linea);
    return linea;
  } catch { return null; }
}
async function dibujarDia(d, mover = true) {
  if (!mapa || !capaRuta) return;
  capaRuta.clearLayers();
  const pts = puntosDelDia(d);
  if (!pts.length) return;
  const cfg = RUTA_DIA[d] || {};
  const col = cfg.modo === 'walking' ? '#3ddc84' : '#ff3b5c';
  // un trazo por tramo: por calles (OSRM) si es urbano, recto si es interurbano
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const km = haversine(a, b) / 1000;
    const linea = km <= 40 ? ((await osrm(a, b)) || [a, b]) : [a, b];
    L.polyline(linea, { color: '#ffffff', weight: 9, opacity: 0.85, lineCap: 'round', lineJoin: 'round' }).addTo(capaRuta);
    L.polyline(linea, { color: col, weight: 5, opacity: 0.95, lineCap: 'round', lineJoin: 'round' }).addTo(capaRuta);
  }
  pts.forEach((x, i) => {
    L.marker(x, { icon: iconoMapa(col, '•', i + 1), title: `Parada ${i + 1} del día ${d}` }).addTo(capaRuta)
      .bindPopup(`<b>Día ${d} · parada ${i + 1}</b><br>${esc(ROUTE[d - 1].fecha)}<br><a href="${mapsDir(x, pts[0], cfg.modo || 'transit')}" target="_blank" rel="noopener">Ruta desde la salida</a>`);
  });
  pintarListaDia(d);
  if (mover) {
    mapa.flyToBounds(L.latLngBounds(pts).pad(0.25), { duration: 0.8 });
    const sel = $('#mapaDia'); if (sel) sel.value = String(d);
    const caja = $('#mapaCaja');
    if (caja) caja.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
function verDiaEnMapa(d) {
  LS.set('jp_dia', d);
  pintarHoy();
  dibujarDia(d, true);
}
function pintarListaDia(d) {
  const cfg = RUTA_DIA[d] || {};
  const claves = [cfg.origen, ...(cfg.paradas || []), cfg.destino];
  const cont = $('#mapaLista');
  if (!cont) return;
  cont.innerHTML = `<div style="grid-column:1/-1;font-family:var(--f-mono);font-size:15px;letter-spacing:.12em;color:var(--yellow)">PARADAS DEL DÍA ${d} · ${esc(ROUTE[d - 1].fecha)}</div>` +
    claves.map((k, i) => {
      const c = ancla(k);
      const base = c ? baseCercana(...c) : BASES[0];
      return `<article class="card"><div class="cuerpo">
        <h3>${i + 1}. ${esc(ANCLA_NOMBRE[k] || k)}</h3>
        <p>${esc(ROUTE[d - 1].title)}</p>
        <div class="meta">${c ? botonMaps(mapsDir(c, base.c, 'transit'), 'Cómo llegar') : ''}</div>
      </div></article>`;
    }).join('');
}
function pintarListaMapa(base) {
  const items = catalogo()
    .map((x) => ({ ...x, dist: Math.round(haversine(base.c, x.c)) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 24);
  $('#mapaLista').innerHTML = items.map((x) => `<article class="card" data-bk="${esc(x.n)}" data-bk-sub="${esc(x.d || '')}">
    <div class="cuerpo">
      <h3>${esc(x.n)}</h3>
      <p>${esc(x.d || '')}</p>
      <div class="meta"><span class="tag">${x.dist} m de ${esc(base.n.split(' · ')[1])}</span>${botonMaps(mapsDir(x.c, base.c, x.dist < 200 ? 'walking' : 'transit'))}</div>
    </div>
  </article>`).join('');
}

// ---------------------------------------------------------------- TIENDAS
let filtroTienda = 'todo';
function tipoEtiqueta(t) {
  return { ropa: 'Ropa', vintage: 'Vintage', elegante: 'Elegante', retro: 'Retro', friki: 'Friki', cartas: 'Cartas' }[t] || t;
}
function pintarTiendas() {
  const lista = $('#tiendasLista'), filtros = $('#tiendasFiltros');
  if (!lista) return;
  if (!TIENDAS.length) {
    const sec = $('#tiendas'); if (sec) sec.hidden = true;
    const link = document.querySelector('#navlinks a[href="#tiendas"]'); if (link) link.hidden = true;
    return;
  }
  const tipos = {};
  TIENDAS.forEach((t) => (t.tipos || [t.tipo]).forEach((x) => { tipos[x] = (tipos[x] || 0) + 1; }));
  const orden = ['todo', 'ropa', 'vintage', 'elegante', 'retro', 'cartas', 'friki'].filter((k) => k === 'todo' || tipos[k]);
  filtros.innerHTML = orden.map((k) => `<button data-f="${k}" class="${k === filtroTienda ? 'on' : ''}">${k === 'todo' ? 'Todo' : tipoEtiqueta(k)}<span class="n">${k === 'todo' ? TIENDAS.length : tipos[k]}</span></button>`).join('');
  filtros.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    filtroTienda = b.dataset.f;
    pintarTiendas();
  };
  const visibles = TIENDAS.filter((t) => filtroTienda === 'todo' || (t.tipos || [t.tipo]).includes(filtroTienda));
  const cue = $('#tiendasCuenta');
  if (cue) cue.textContent = `${visibles.length} de ${TIENDAS.length} tiendas`;
  lista.innerHTML = visibles.map((t) => {
    const c = t.c || null;
    const base = c ? baseCercana(...c) : BASES[0];
    const zona = ZONA_IMG[t.zona];
    const img = (t.img || zona) ? `<img src="${esc(t.img || `img/zonas/${zona}.jpg`)}" alt="" loading="lazy" decoding="async">` : '';
    return `<article class="card" data-bk="${esc(t.n)}" data-bk-sub="${esc((t.zona || t.ciudad) + ' · ' + (t.que || ''))}">${img}<div class="cuerpo">
      <span class="tipo">${(t.tipos || [t.tipo]).map(tipoEtiqueta).join(' · ')}</span>
      <h3>${esc(t.n)} ${t.jp ? `<span class="jp">${esc(t.jp)}</span>` : ''}</h3>
      <p>${esc(t.que || '')}</p>
      <p class="dir">📍 ${esc(t.dir || '')}${t.est ? ` · ${esc(t.est)}` : ''}</p>
      <div class="meta">
        ${t.precio ? `<span class="tag p">${esc(t.precio)}</span>` : ''}
        ${t.hor ? `<span class="tag">🕐 ${esc(t.hor)}</span>` : ''}
        ${t.web ? `<a class="tag" style="text-decoration:none;color:var(--cyan)" href="${esc(t.web)}" target="_blank" rel="noopener">Web</a>` : ''}
        ${c ? botonMaps(mapsDir(c, base.c, 'transit'), 'Cómo llegar') : (t.maps ? botonMaps(t.maps, 'Cómo llegar') : '')}
      </div></div></article>`;
  }).join('');
}

// ---------------------------------------------------------------- DISCOTECAS
let filtroDisco = 'todo';
function pintarDiscos() {
  const cont = $('#discoLista'), chips = $('#discoFiltros');
  if (!cont) return;
  const ciudades = [...new Set(DISCOS.map((d) => d.ciudad))];
  if (chips) {
    chips.innerHTML = `<button data-c="todo" class="${filtroDisco === 'todo' ? 'on' : ''}">Todas<span class="n">${DISCOS.length}</span></button>` +
      ciudades.map((c) => `<button data-c="${esc(c)}" class="${filtroDisco === c ? 'on' : ''}">${esc(c)}<span class="n">${DISCOS.filter((d) => d.ciudad === c).length}</span></button>`).join('');
    chips.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      filtroDisco = b.dataset.c;
      pintarDiscos();
    };
  }
  const lista = DISCOS.filter((d) => filtroDisco === 'todo' || d.ciudad === filtroDisco)
    .slice().sort((a, b) => b.rating - a.rating);
  cont.innerHTML = `<div class="rejilla">${lista.map((d) => {
    const base = baseCercana(...d.c);
    const dist = Math.round(haversine(d.c, base.c));
    const estrellas = '★'.repeat(Math.round(d.rating / 2)).padEnd(5, '☆');
    const minAndando = Math.round(dist / 75);            // ~4,5 km/h
    const minTaxi = Math.max(4, Math.round(dist / 400));   // ~24 km/h media urbana
    const yenTaxi = 500 + Math.round(dist / 1000 * 410 / 100) * 100; // tarifa Tokio/Osaka aprox
    const caminando = minAndando <= 30
      ? `🚶 ${minAndando} min andando`
      : `🚶 ${minAndando} min andando · 🚕 ${minTaxi} min (~¥${yenTaxi.toLocaleString('es-ES')})`;
    return `<article class="card disco" data-bk="${esc(d.n)}" data-bk-sub="${esc(d.ciudad + ' · ' + d.musica)}">
      <div class="cuerpo">
        <div class="to"><span class="tipo">${esc(d.ciudad)} · ${esc(d.zona)}</span>
          <span class="rate" title="${d.rating}/10">${estrellas} <b>${d.rating}/10</b></span></div>
        <h3>${esc(d.n)}</h3>
        <p class="mus">🎵 ${esc(d.musica)}</p>
        <p>${esc(d.nota)}</p>
        <div class="meta">
          <span class="tag p">${esc(d.precio)}</span>
          ${d.fuerte ? `<span class="tag libre">📅 fuerte: ${esc(d.fuerte)}</span>` : ''}
          ${d.nicho ? '<span class="tag">🎧 techno de nicho</span>' : ''}
          <span class="tag">🕐 ${esc(d.fuerteHor || d.hor)}</span>
          <span class="tag">${minAndando <= 30 ? '🚶 ' + minAndando + ' min andando' : '🚕 ' + minTaxi + ' min (~¥' + yenTaxi.toLocaleString('es-ES') + ')'}</span>
          ${d.web ? `<a class="tag" style="text-decoration:none;color:var(--cyan)" href="${esc(d.web)}" target="_blank" rel="noopener">Entradas</a>` : ''}
          ${botonMaps(mapsDir(d.c, base.c, dist < 1500 ? 'walking' : 'transit'), 'Cómo llegar')}
          ${botonMaps(mapsDir(d.c, base.c, 'transit'), 'Taxi')}
        </div>
      </div>
    </article>`;
  }).join('')}</div>`;
}

// ---------------------------------------------------------------- BUSCADOR
function montarBusqueda() {
  const input = $('#buscar'), res = $('#buscarRes');
  if (!input || !res) return;
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let items = [];
  const recolectar = () => { items = $$('[data-bk]').map((el) => ({ el, t: el.dataset.bk || '', s: el.dataset.bkSub || '' })).filter((x) => x.t); };
  setTimeout(recolectar, 400);
  function pintar() {
    if ($$('[data-bk]').length !== items.length) recolectar();
    const q = norm(input.value).trim();
    if (q.length < 2) { res.classList.remove('on'); res.innerHTML = ''; return; }
    const hits = items.filter((x) => norm(x.t).includes(q) || norm(x.s).includes(q)).slice(0, 10);
    res.innerHTML = hits.length
      ? hits.map((x, i) => `<a href="#" data-i="${i}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></a>`).join('')
      : '<a href="#" data-i="-1"><b>Nada</b><small>Prueba con “ramen”, “vintage”, “teamLab”…</small></a>';
    res.classList.add('on');
    res.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      const i = Number(a.dataset.i);
      if (i < 0) return;
      const el = hits[i].el;
      res.classList.remove('on'); input.value = '';
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 1800);
    }));
  }
  input.addEventListener('input', pintar);
  input.addEventListener('focus', pintar);
  document.addEventListener('click', (e) => { if (!e.target.closest('#buscarWrap')) res.classList.remove('on'); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
    if (e.key === 'Escape') { res.classList.remove('on'); input.blur(); }
  });
}

// ---------------------------------------------------------------- REVEAL / PROGRESO / CONTADORES
function montarReveals() {
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$('.head').forEach((el) => { el.classList.add('aparece'); });
  $$('.aparece').forEach((el) => io.observe(el));
  // red de seguridad: nada se queda invisible si el observer no dispara
  setTimeout(() => $$('.aparece:not(.in)').forEach((el) => el.classList.add('in')), 2500);

  const prog = $('#prog');
  if (prog) {
    const pinta = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = `${h > 0 ? Math.min(100, (scrollY / h) * 100) : 0}%`;
    };
    addEventListener('scroll', pinta, { passive: true });
    addEventListener('resize', pinta);
    pinta();
  }

  const io2 = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      io2.unobserve(e.target);
      const el = e.target;
      const txt = el.textContent.trim();
      const m = txt.match(/^([\d.,]+)\s*(.*)$/);
      if (!m) return;
      const fin = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
      const cola = m[2] ? ` ${m[2]}` : '';
      if (!isFinite(fin)) return;
      let t0 = null;
      const paso = (ts) => {
        if (!t0) t0 = ts;
        const p = Math.min(1, (ts - t0) / 900);
        el.textContent = `${Math.round(fin * (1 - Math.pow(1 - p, 3)))}${cola}`;
        if (p < 1) requestAnimationFrame(paso); else el.textContent = txt;
      };
      requestAnimationFrame(paso);
    });
  }, { threshold: 0.6 });
  $$('.stats b').forEach((s) => io2.observe(s));
}


// ---------------------------------------------------------------- DIRECTOS (IlloJuan / Grenheir)
function pintarDirectos() {
  const cont = $('#directosLista');
  if (!cont || !DIRECTOS.length) return;
  const grupos = {};
  DIRECTOS.forEach((d) => { (grupos[d.q] = grupos[d.q] || []).push(d); });
  cont.innerHTML = Object.entries(grupos).map(([q, arr]) => `
    <h3 class="grupo">${esc(q)} · ${arr.length} sitios</h3>
    <div class="rejilla">${arr.map((d) => `<article class="card" data-bk="${esc(d.n)}" data-bk-sub="${esc(d.ciudad + ' · ' + d.que)}">
      <div class="cuerpo">
        <span class="tipo">${esc(d.ciudad)}</span>
        <h3>${esc(d.n)}</h3>
        <p>${esc(d.que)}</p>
        <p class="dir">💬 ${esc(d.por)}</p>
        <div class="meta">
          <a class="tag" style="text-decoration:none;color:var(--cyan)" href="${esc(d.vid)}" target="_blank" rel="noopener">▶ Ver el momento</a>
          ${d.c ? botonMaps(mapsDir(d.c, baseCercana(...d.c).c, 'transit'), 'Cómo llegar') : ''}
        </div>
      </div></article>`).join('')}</div>`).join('');
}

function pintarCreditos() {
  const cont = $('#footDatos');
  if (!cont) return;
  const todos = { ...CREDITOS, ...CREDITOS_ZONAS };
  const filas = Object.entries(todos)
    .map(([k, v]) => `<li>${esc(k)} — ${esc(v.autor || 'anónimo')} · ${esc(v.licencia || '')} · ${esc(v.fuente || '')}</li>`)
    .join('');
  cont.innerHTML = `Datos verificados el 28-nov-2026 ·
    <details style="display:inline-block;margin-left:8px">
      <summary style="cursor:pointer;display:inline">Fotos (${Object.keys(todos).length})</summary>
      <ul style="font-size:15px;margin:8px 0 0;padding-left:18px;max-width:70ch">${filas}</ul>
    </details>`;
}

// ---------------------------------------------------------------- INIT
document.body.classList.remove('nojs');
pintarHoy();
pintarLuces();
pintarRuta();
pintarMapa();
pintarFichas(COMIDA_DATA, $('#comidaLista'), 'comida');
pintarDiscos();
pintarFichas(FIESTA_DATA, $('#fiestaLista'), 'fiesta');
pintarTiendas();
pintarVideos();
pintarDirectos();
pintarPresupuesto();
pintarChecklist();
montarCumple();
montarTema();
montarNav();
montarBusqueda();
montarReveals();
pintarCreditos();
arreglarHash();
console.log('[app v31] listo ·', ROUTE.length, 'días ·', TIENDAS.length, 'tiendas ·', CHECK_DATA.reduce((a, g) => a + g[1].length, 0), 'ítems');

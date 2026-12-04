# Japón 2026 — LA WEB (única fuente de verdad)

> **10–30 dic 2026 · 6 amigos · Osaka + Tokio** · https://xxsimon91xx.github.io/japon-2026-trip/

El Excel está **retirado**: todo vive en la web. Los `.xlsx` antiguos están en `anteriores/`
solo como archivo histórico. Si un dato no está en la web, no existe.

## Qué hace

- **HOY** — detecta el día del viaje y muestra el plan con un botón que abre la ruta completa
  del día en Google Maps (`origin` + paradas + `travelmode`).
- **Ruta** — 21 días en carrusel horizontal, cada uno con su ruta de 1 clic y sus tickets.
- **Mapa** — filtros por categoría (casas, ruta, comida, fiesta, ropa, friki, luces, ideas) y
  selector de día que dibuja la ruta con paradas numeradas.
- **Comida / Fiesta / Tiendas** — fichas con precio, horario y ruta desde la base.
- **Buscador** global (atajo `/`) sobre días, sitios, tiendas, comida y reservas.
- **Reservas** — checklist con enlaces de compra; **Cumple** — candado con hash.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | estructura + CSS (sin build, sin framework) |
| `app.js` | render, mapa, HOY, buscador (módulo ES) |
| `datos.js` | ruta, comidas, fiesta, vídeos, presupuesto, checklist |
| `datos-plan.js` | ruta de 1 clic por día, anclas de coordenadas, tiendas |
| `escena.js` | hero 3D (torii) con fallback a póster |
| `vendor/` | Leaflet y three self-hosteados (la web no depende de CDNs) |
| `img/` | fotos optimizadas (1100 px, q76) |

## Local

```bash
python -m http.server 8899 --bind 127.0.0.1
# http://127.0.0.1:8899
```

## Publicar

```bash
TOKEN=$(gh auth token)
GIT_TERMINAL_PROMPT=0 git push "https://x-access-token:${TOKEN}@github.com/xXSimon91Xx/japon-2026-trip.git" main
```

Pages tarda ~45 s. Verificar **lo servido**, no el repo:
`curl -s https://xxsimon91xx.github.io/japon-2026-trip/index.html | grep -c "<algo nuevo>"`.

## Datos del viaje

Dos PNR: **QJ8B3P** (Simon + Marc, salen 9-dic, llegan 10-dic) y **QWKX47** (los otros 4,
salen 11-dic, llegan 12-dic). Vuelta 30-dic NRT 19:00, escala 26 h en Shenzhen.
Base Osaka: Shimanouchi 1-13-19 (10-20 dic). Base Tokio: Nishi-Shinjuku (20-30 dic).

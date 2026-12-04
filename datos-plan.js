// datos-plan.js — ruta "1 clic" por día + tiendas (v31)
// Cada día: origen, destino, paradas intermedias y tickets. Con esto se construye
// un único enlace de Google Maps con la ruta entera del día.

export const ANCLAS = {
  kix:        [34.4326, 135.2325],
  namba:      [34.6667, 135.5000],
  shinosaka:  [34.7335, 135.5003],
  tokyoSt:    [35.6812, 139.7671],
  narita:     [35.7719, 140.3929],
  usj:        [34.6654, 135.4322],
  kaiyukan:   [34.6545, 135.4289],
  kuromon:    [34.6650, 135.5063],
  umedaSky:   [34.7051, 135.4896],
  hozenji:    [34.6677, 135.5023],
  karaokeKan: [34.6659, 135.5045],
  dotonbori:  [34.6687, 135.5013],
  castillo:   [34.6873, 135.5262],
  shinsekai:  [34.6525, 135.5063],
  midosuji:   [34.6992, 135.4986],
  fushimi:    [34.9671, 135.7727],
  gion:       [35.0037, 135.7788],
  arashiyama: [35.0094, 135.6668],
  kinkakuji:  [35.0394, 135.7292],
  nara:       [34.6887, 135.8398],
  shibuya:    [35.6595, 139.7005],
  shibuyaSky: [35.6580, 139.7016],
  shinjuku:   [35.6938, 139.7034],
  akihabara:  [35.6984, 139.7731],
  asakusa:    [35.7148, 139.7967],
  teamlab:    [35.6605, 139.7400],
  odaiba:     [35.6297, 139.7756],
  shimokita:  [35.6614, 139.6680],
  harajuku:   [35.6702, 139.7027],
  tsukiji:    [35.6655, 139.7708],
  ginza:      [35.6717, 139.7651],
  donki:      [35.6957, 139.7062],
};

// modo: 'transit' | 'walking' | 'driving'
export const RUTA_DIA = {
  1:  { modo: 'transit', origen: 'kix',   destino: 'namba',      paradas: ['dotonbori'], tickets: [] },
  2:  { modo: 'walking', origen: 'base',  destino: 'hozenji',    paradas: ['kuromon', 'umedaSky'],
        tickets: [{ t: 'Cena cumple 20:00 · Matsusakagyu', u: 'https://s.tabelog.com/en/osaka/A2701/A270202/27012741' }] },
  3:  { modo: 'transit', origen: 'kix',   destino: 'base',       paradas: ['namba'], tickets: [{ t: 'Karaoke Kan 6 pax', u: 'https://www.karaokekan.jp/' }] },
  4:  { modo: 'transit', origen: 'base',  destino: 'gion',       paradas: ['fushimi'], tickets: [] },
  5:  { modo: 'transit', origen: 'base',  destino: 'kinkakuji',  paradas: ['arashiyama'], tickets: [] },
  6:  { modo: 'transit', origen: 'base',  destino: 'nara',       paradas: [], tickets: [] },
  7:  { modo: 'transit', origen: 'base',  destino: 'shinsekai',  paradas: ['castillo'], tickets: [] },
  8:  { modo: 'transit', origen: 'base',  destino: 'usj',        paradas: [], tickets: [{ t: 'USJ + Express (timed entry)', u: 'https://www.usj.co.jp/web/en/us' }] },
  9:  { modo: 'transit', origen: 'base',  destino: 'kaiyukan',   paradas: [], tickets: [] },
  10: { modo: 'transit', origen: 'base',  destino: 'midosuji',   paradas: ['umedaSky'], tickets: [] },
  11: { modo: 'transit', origen: 'base',  destino: 'baseTokio',  paradas: ['shinosaka', 'tokyoSt'],
        tickets: [{ t: 'Shinkansen 10:00 · SmartEX', u: 'https://smart-ex.jp/en/' }] },
  12: { modo: 'transit', origen: 'baseTokio', destino: 'shibuyaSky', paradas: ['shibuya'], tickets: [] },
  13: { modo: 'transit', origen: 'baseTokio', destino: 'shinjuku', paradas: [], tickets: [] },
  14: { modo: 'transit', origen: 'baseTokio', destino: 'akihabara', paradas: [], tickets: [] },
  15: { modo: 'transit', origen: 'baseTokio', destino: 'asakusa',  paradas: [], tickets: [] },
  16: { modo: 'transit', origen: 'baseTokio', destino: 'odaiba',  paradas: ['teamlab'], tickets: [{ t: 'teamLab Borderless', u: 'https://www.teamlab.art/e/tokyo/' }] },
  17: { modo: 'transit', origen: 'baseTokio', destino: 'harajuku', paradas: ['shimokita'], tickets: [] },
  18: { modo: 'transit', origen: 'baseTokio', destino: 'ginza',   paradas: ['tsukiji'], tickets: [] },
  19: { modo: 'transit', origen: 'baseTokio', destino: 'shinjuku', paradas: [], tickets: [] },
  20: { modo: 'transit', origen: 'baseTokio', destino: 'donki',   paradas: [], tickets: [] },
  21: { modo: 'transit', origen: 'baseTokio', destino: 'narita',  paradas: ['tokyoSt'], tickets: [{ t: "N'EX 15:30 → NRT", u: 'https://www.jreast.co.jp/e/' }] },
};

// Tiendas (se rellena con la investigación de diciembre 2026)
// tipo: ropa | vintage | elegante | retro | friki | cartas
export const TIENDAS = [
  // --- se rellena abajo ---
];

export const STREAMERS = [];

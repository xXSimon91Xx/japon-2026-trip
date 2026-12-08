// datos-plan.js — ruta "1 clic" por día + tiendas (v31)
// Cada día: origen, destino, paradas intermedias y tickets. Con esto se construye
// un único enlace de Google Maps con la ruta entera del día.

export const ANCLAS = {
  amerikamura: [34.6711, 135.4982],
  horie: [34.6716, 135.4956],
  koenji: [35.7048, 139.6497],
  nipponbashi: [34.6590, 135.5060],
  shinjukuCumple: [35.6938, 139.7034],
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
        tickets: [{ t: 'Cena 11 · Chibo 19:00', u: 'https://s.tabelog.com/en/osaka/A2701/A270202/27002621' }] },
  3:  { modo: 'transit', origen: 'kix',   destino: 'base',       paradas: ['namba'], tickets: [{ t: 'Karaoke Kan 6 pax', u: 'https://www.karaokekan.jp/' }] },
  4:  { modo: 'transit', origen: 'base',  destino: 'gion',       paradas: ['fushimi'], tickets: [] },
  5:  { modo: 'transit', origen: 'base',  destino: 'kinkakuji',  paradas: ['arashiyama'], tickets: [] },
  6:  { modo: 'transit', origen: 'base',  destino: 'nara',       paradas: [], tickets: [] },
  7:  { modo: 'transit', origen: 'base',  destino: 'shinsekai',  paradas: ['castillo'], tickets: [] },
  8:  { modo: 'transit', origen: 'base',  destino: 'usj',        paradas: [], tickets: [{ t: 'USJ + Express', u: 'https://www.usj.co.jp/web/en/us' }] },
  9:  { modo: 'transit', origen: 'base',  destino: 'kaiyukan',   paradas: [], tickets: [] },
  10: { modo: 'transit', origen: 'base',  destino: 'nipponbashi',paradas: ['kuromon'], tickets: [] },
  11: { modo: 'transit', origen: 'base',  destino: 'horie',      paradas: ['amerikamura'], tickets: [] },
  12: { modo: 'transit', origen: 'base',  destino: 'midosuji', paradas: [], tickets: [] },
  13: { modo: 'transit', origen: 'base',  destino: 'baseTokio',  paradas: ['shinosaka', 'tokyoSt'],
        tickets: [{ t: 'Nozomi 22 dic · SmartEX', u: 'https://smart-ex.jp/en/' }] },
  14: { modo: 'transit', origen: 'baseTokio', destino: 'shibuyaSky', paradas: ['harajuku'], tickets: [] },
  15: { modo: 'transit', origen: 'baseTokio', destino: 'akihabara', paradas: ['asakusa'], tickets: [] },
  16: { modo: 'transit', origen: 'baseTokio', destino: 'odaiba',  paradas: ['teamlab'], tickets: [{ t: 'teamLab Borderless', u: 'https://www.teamlab.art/e/tokyo/' }] },
  17: { modo: 'transit', origen: 'baseTokio', destino: 'koenji',  paradas: ['shimokita'], tickets: [] },
  18: { modo: 'transit', origen: 'baseTokio', destino: 'ginza',   paradas: ['tsukiji'], tickets: [] },
  19: { modo: 'transit', origen: 'baseTokio', destino: 'shinjuku', paradas: [], tickets: [] },
  20: { modo: 'transit', origen: 'baseTokio', destino: 'donki',   paradas: [], tickets: [] },
  21: { modo: 'transit', origen: 'baseTokio', destino: 'narita',  paradas: ['tokyoSt'], tickets: [{ t: "N'EX 15:30 → NRT", u: 'https://www.jreast.co.jp/e/' }] },
};


// Tiendas verificadas en diciembre 2026 (34 fichas: ropa, vintage, elegante, retro, friki y cartas)
export const TIENDAS = [
  { n: "Flamingo Shimokitazawa", jp: "フラミンゴ 下北沢", ciudad: "Tokio", zona: "Shimokitazawa", dir: "Kitazawa 2-25-12, Setagaya-ku, Tokio", est: "Shimokitazawa, 1 min", hor: "12:00–21:00 (finde desde 11:00)", precio: "Camisetas 1.500–4.000¥ · chaquetas 6.000–20.000¥", que: "El vintage más seleccionado de Shimokita: americano y europeo de los 70s–90s (Levi's, college, hawaianas). Tres tiendas en la misma calle; empieza aquí para calibrar precios.", web: "https://www.shimokitazawa-board.com/flamingo-shimokitazawa", tipos: ["vintage"], c: [35.662739, 139.667130], maps: "https://www.google.com/maps/search/?api=1&query=Flamingo%20Shimokitazawa%20Shimokitazawa%20Tokio%20Japan" },
  { n: "New York Joe Exchange", jp: "ニューヨークジョーエクスチェンジ", ciudad: "Tokio", zona: "Shimokitazawa", dir: "Kitazawa 3-26-4, Setagaya-ku, Tokio", est: "Shimokitazawa, 5 min", hor: "12:00–20:00 diario", precio: "Camisetas 500–2.500¥ · denim 2.000–8.000¥", que: "Antigua casa de baños (sento) reconvertida: montañas de ropa sin ordenar. Aquí se rebusca y se encuentran gangas de los 80s–90s.", web: "https://www.shimokitazawa-board.com/newyork-joe", tipos: ["vintage"], c: [35.663887, 139.668121], maps: "https://www.google.com/maps/search/?api=1&query=New%20York%20Joe%20Exchange%20Shimokitazawa%20Tokio%20Japan" },
  { n: "BerBerJin", jp: "ベルベルジン", ciudad: "Tokio", zona: "Harajuku", dir: "Jingumae 3-26-11, Shibuya-ku, Tokio", est: "Meiji-Jingumae, 3 min", hor: "13:00–19:00, sin cierre", precio: "Vintage 5.000–20.000¥ · Levi's 15.000–150.000¥", que: "Referencia mundial en vintage americano desde 1998: Levi's Big E, Lee, Harley, militar y denim de archivo. Si buscas una pieza de colección, es la parada obligatoria.", web: "https://berberjin.com/", tipos: ["vintage"], c: [35.671185, 139.708145], maps: "https://www.google.com/maps/search/?api=1&query=BerBerJin%20Harajuku%20Tokio%20Japan" },
  { n: "Laforet Harajuku", jp: "ラフォーレ原宿", ciudad: "Tokio", zona: "Harajuku", dir: "Jingumae 1-11-6, Shibuya-ku, Tokio", est: "JR Harajuku, 1 min", hor: "11:00–20:00", precio: "Camisetas 4.000–12.000¥ · piezas 10.000–40.000¥", que: "Seis plantas de moda joven japonesa y subculturas (lolita, gyaru, punk, avant-garde). El termómetro de lo que se lleva en Tokio, y regalos raros.", web: "https://www.laforet.ne.jp/", tipos: ["ropa"], c: [35.669077, 139.705396], maps: "https://www.google.com/maps/search/?api=1&query=Laforet%20Harajuku%20Harajuku%20Tokio%20Japan" },
  { n: "Undercover Aoyama", jp: "アンダーカバー青山", ciudad: "Tokio", zona: "Aoyama / Omotesando", dir: "Minami-Aoyama 5-3-22, Minato-ku, Tokio", est: "Omotesando, 5 min", hor: "11:00–20:00 diario", precio: "Camisetas 15.000–30.000¥ · abrigos 80.000–250.000¥", que: "Flagship de Jun Takahashi: B1F hombre y planta principal. Piezas de colección y siluetas que solo se ven en Japón.", web: "https://undercoverism.com/", tipos: ["elegante"], c: [35.663170, 139.715271], maps: "https://www.google.com/maps/search/?api=1&query=Undercover%20Aoyama%20Aoyama%20/%20Omotesando%20Tokio%20Japan" },
  { n: "Kapital Tokyo Naked Store", jp: "キャピタル 東京ネイキッドストア", ciudad: "Tokio", zona: "Ebisu", dir: "Ebisuminami 2-20-2, Shibuya-ku, Tokio", est: "Ebisu, 4 min", hor: "11:00–20:00", precio: "Camisetas 8.000–15.000¥ · denim 40.000–150.000¥", que: "Denim boro, parches, siluetas anchas y teñidos. La marca japonesa más copiada y menos disponible en Europa, con stock real y tallas.", web: "https://www.kapital.jp/shop/detail/2", tipos: ["elegante", "ropa"], c: [35.643707, 139.709885], maps: "https://www.google.com/maps/search/?api=1&query=Kapital%20Tokyo%20Naked%20Store%20Ebisu%20Tokio%20Japan" },
  { n: "Visvim General Store", jp: "ヴィスヴィム ジェネラルストア", ciudad: "Tokio", zona: "Nakameguro", dir: "Aobadai 1-22-11, Meguro-ku, Tokio", est: "Naka-Meguro, 5 min", hor: "11:00–20:00", precio: "Camisetas 15.000–30.000¥ · botas 80.000–200.000¥", que: "El santuario de Hiroki Nakamura: denim, botas Virgil y artesanía llevada al extremo. Tiene cafetería dentro. Caro, pero ves la colección completa.", web: "https://www.visvim.tv/", tipos: ["elegante"], c: [35.646328, 139.697266], maps: "https://www.google.com/maps/search/?api=1&query=Visvim%20General%20Store%20Nakameguro%20Tokio%20Japan" },
  { n: "Whistler", jp: "ウィスラー", ciudad: "Tokio", zona: "Koenji", dir: "Koenji Minami 4-30-8, Suginami-ku, Tokio", est: "JR Koenji, 2 min", hor: "12:00–21:00 diario", precio: "Camisas 2.000–6.000¥ · chaquetas 5.000–20.000¥", que: "Caos puro: zapatos de piel en la fachada, chaquetas del techo, corbatas apiladas. El Koenji clásico a precios de barrio.", web: "https://experience-suginami.tokyo/2017/10/whistler", tipos: ["vintage"], c: [35.704163, 139.651382], maps: "https://www.google.com/maps/search/?api=1&query=Whistler%20Koenji%20Tokio%20Japan" },
  { n: "Super Old", jp: "スーパーオールド", ciudad: "Tokio", zona: "Koenji", dir: "Koenji Minami 4-22-1, Suginami-ku, Tokio", est: "JR Koenji, 2 min", hor: "13:00–19:00 diario", precio: "Trench Burberry 8.000–25.000¥ · piel 10.000–30.000¥", que: "Más de 30 años comprando en EE.UU.: trench Burberry, cuero, militar y lana a precios bajos. El dueño es estricto: sin auriculares ni comida dentro.", web: "https://doppry.net/super-old-koenji", tipos: ["vintage"], c: [35.703278, 139.650467], maps: "https://www.google.com/maps/search/?api=1&query=Super%20Old%20Koenji%20Tokio%20Japan" },
  { n: "Beams Japan", jp: "ビームス ジャパン", ciudad: "Tokio", zona: "Shinjuku", dir: "Shinjuku 3-32-6, Shinjuku-ku, Tokio", est: "Shinjuku-sanchome, 1 min", hor: "11:00–20:00", precio: "Camisetas 4.000–10.000¥ · chaquetas 25.000–80.000¥", que: "Seis plantas dedicadas a Japón: artesanía, moda, colaboraciones, sake y papelería. El selector que define el gusto japonés contemporáneo.", web: "https://www.beams.co.jp/en/shop/j", tipos: ["ropa"], c: [35.690388, 139.703949], maps: "https://www.google.com/maps/search/?api=1&query=Beams%20Japan%20Shinjuku%20Tokio%20Japan" },
  { n: "Issey Miyake Ginza", jp: "イッセイ ミヤケ ギンザ", ciudad: "Tokio", zona: "Ginza", dir: "Ginza 4-4-2, Chuo-ku, Tokio", est: "Ginza, 1 min", hor: "11:00–20:00", precio: "Camisetas 20.000–40.000¥ · Pleats Please 30.000–70.000¥", que: "Cuatro plantas con todas las líneas del grupo y espacio de exposiciones, interior de Tokujin Yoshioka. La elegancia japonesa de autor que no llega a España.", web: "https://www.isseymiyake.com/", tipos: ["elegante"], c: [35.672227, 139.764686], maps: "https://www.google.com/maps/search/?api=1&query=Issey%20Miyake%20Ginza%20Ginza%20Tokio%20Japan" },
  { n: "Dover Street Market Ginza", jp: "ドーバー ストリート マーケット ギンザ", ciudad: "Tokio", zona: "Ginza", dir: "Ginza 6-9-5, Chuo-ku, Tokio", est: "Ginza, 3 min", hor: "11:00–20:00", precio: "Camisetas 15.000–40.000¥ · diseñador 50.000–300.000¥", que: "Concept store de Comme des Garçons: CDG, Junya Watanabe, Noir Kei Ninomiya, sacai, Undercover. Cambian las instalaciones cada temporada.", web: "https://ginza.doverstreetmarket.com/", tipos: ["elegante", "ropa"], c: [35.670458, 139.763147], maps: "https://www.google.com/maps/search/?api=1&query=Dover%20Street%20Market%20Ginza%20Ginza%20Tokio%20Japan" },
  { n: "Okura (Blue Blue Japan)", jp: "オクラ", ciudad: "Tokio", zona: "Daikanyama", dir: "Sarugakucho 20-11, Shibuya-ku, Tokio", est: "Daikanyama, 3 min", hor: "11:30–20:00 (finde 11:00–20:30)", precio: "Camisas 15.000–30.000¥ · chaquetas 30.000–80.000¥", que: "Índigo natural, sashiko y cortes holgados en un edificio de madera con jardín. Ropa de autor sin logo, para llevar todos los días.", web: "https://www.timeout.com/tokyo/shopping/okura", tipos: ["elegante", "ropa"], c: [35.649078, 139.701218], maps: "https://www.google.com/maps/search/?api=1&query=Okura%20%28Blue%20Blue%20Japan%29%20Daikanyama%20Tokio%20Japan" },
  { n: "JAM Amerikamura", jp: "古着屋JAM アメリカ村店", ciudad: "Osaka", zona: "Amerikamura", dir: "Nishi-Shinsaibashi 2-9-28, Chuo-ku, Osaka", est: "Shinsaibashi, 8 min", hor: "11:00–20:00", precio: "Camisetas 1.000–4.000¥ · denim 3.000–12.000¥", que: "360 m² dentro de Big Step con miles de piezas: militar, workwear, sport, denim y una pared de Dr. Martens. Abundante, barato y ordenado por tallas.", web: "https://jamtrading.jp/f/shop-list/shop-05", tipos: ["vintage"], c: [34.671062, 135.498245], maps: "https://www.google.com/maps/search/?api=1&query=JAM%20Amerikamura%20Amerikamura%20Osaka%20Japan" },
  { n: "ACORN Buy&Sell Vintage", jp: "エイコーン バイアンドセル", ciudad: "Osaka", zona: "Shinsaibashi", dir: "Minamisenba 4-9-5, Chuo-ku, Osaka", est: "Yotsubashi, 5 min", hor: "12:00–20:00, cierre irregular", precio: "Piezas 10.000–50.000¥ · archivo 50.000–300.000¥", que: "Uno de los mejores vintage de Osaka: militar, euro workwear y americana de los 40s–70s en estado de museo. Justo enfrente está POST ACORN, más barato.", web: "https://acorn-vtg.com/", tipos: ["vintage", "elegante"], c: [34.677639, 135.498734], maps: "https://www.google.com/maps/search/?api=1&query=ACORN%20Buy%26Sell%20Vintage%20Shinsaibashi%20Osaka%20Japan" },
  { n: "Hedy Osaka", jp: "ヘディ 大阪 南堀江店", ciudad: "Osaka", zona: "Horie", dir: "Minamihorie 1-14-2, Nishi-ku, Osaka", est: "Yotsubashi, 3 min", hor: "11:00–20:00", precio: "Camisetas 8.000–20.000¥ · bolsos 50.000–300.000¥", que: "Vintage de lujo y diseñador seleccionado pieza a pieza (Margiela, Prada, Chanel, Issey Miyake). Tax-free y tallas buenas.", web: "https://www.hedy.jp/pages/hedy-osaka", tipos: ["elegante", "vintage"], c: [34.671616, 135.495590], maps: "https://www.google.com/maps/search/?api=1&query=Hedy%20Osaka%20Horie%20Osaka%20Japan" },
  { n: "Ruin", jp: "古着屋 Ruin", ciudad: "Osaka", zona: "Tenma", dir: "Tenjinbashi 5-8-9, Kita-ku, Osaka", est: "Tenjinbashisuji 6-chome, 3 min", hor: "15:00–22:00 (finde desde 13:00)", precio: "Camisetas 1.500–5.000¥ · trajes 8.000–20.000¥", que: "Tienda rara de verdad: abre por la tarde, llena de trajes, cuero y piezas retro. En Tenma, junto al shotengai más largo de Japón. Cierra sin avisar: mira Instagram.", web: "https://www.instagram.com/ruin_shoposaka/", tipos: ["vintage"], c: [34.708233, 135.510971], maps: "https://www.google.com/maps/search/?api=1&query=Ruin%20Tenma%20Osaka%20Japan" },
  { n: "United Arrows Shinsaibashi", jp: "ユナイテッドアローズ 心斎橋", ciudad: "Osaka", zona: "Shinsaibashi", dir: "Shinsaibashisuji 1-8-3, Chuo-ku, Osaka (PARCO 3F)", est: "Shinsaibashi, 2 min", hor: "10:00–20:00", precio: "Camisas 12.000–25.000¥ · trajes 60.000–150.000¥", que: "El smart casual japonés bien hecho: marcas propias, mezcla Italia/Japón y tallas asiáticas. Servicio de ajuste impecable, dentro de PARCO.", web: "https://shinsaibashi.parco.jp/shop/detail?cd=026305", tipos: ["elegante"], c: [34.674038, 135.501312], maps: "https://www.google.com/maps/search/?api=1&query=United%20Arrows%20Shinsaibashi%20Shinsaibashi%20Osaka%20Japan" },
  { n: "Pokémon Center OSAKA", jp: "ポケモンセンターオーサカ", ciudad: "Osaka", zona: "Umeda (LUCUA South)", dir: "LUCUA South 13F, Umeda 3-1-1, Kita-ku, Osaka", est: "JR Osaka, 5 min", hor: "10:00–20:00", precio: "Sobres 200¥ · caja 30 sobres ~6.000¥", que: "TCG, peluches, figuras y limitados; Card Station para jugar. Ojo: ya no está en Daimaru Umeda, el edificio se llama LUCUA South desde abril 2026.", web: "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-osaka", tipos: ["cartas", "friki"], c: [34.701881, 135.496338], maps: "https://www.google.com/maps/search/?api=1&query=Pok%C3%A9mon%20Center%20OSAKA%20Umeda%20%28LUCUA%20South%29%20Osaka%20Japan" },
  { n: "Mandarake Grand Chaos", jp: "まんだらけ グランドカオス", ciudad: "Osaka", zona: "Nipponbashi (Den Den Town)", dir: "Nipponbashi 4-12-6, Naniwa-ku, Osaka", est: "Ebisucho, 6 min", hor: "12:00–20:00, todos los días", precio: "Figuras 1.000–30.000¥ · cartas desde 100¥", que: "6 plantas: manga vintage, figuras, juguetes retro y cartas en la 6F (Pokémon, Bikkuriman). Tax-free hasta las 19:30.", web: "https://www.mandarake.co.jp/dir/gcs/", tipos: ["friki", "retro"], c: [34.659140, 135.505562], maps: "https://www.google.com/maps/search/?api=1&query=Mandarake%20Grand%20Chaos%20Nipponbashi%20%28Den%20Den%20Town%29%20Osaka%20Japan" },
  { n: "Surugaya Nihonbashi", jp: "駿河屋 大阪日本橋本館", ciudad: "Osaka", zona: "Nipponbashi (Den Den Town)", dir: "Nipponbashi 4-11-3, Naniwa-ku, Osaka", est: "Nankai Namba, 7 min", hor: "10:00–21:00, sin cierre", precio: "Figuras 1.000–20.000¥ · retro 500–10.000¥", que: "Figuras (2F con ~13.500), consolas y juegos retro, manga, CD y cartas Pokémon. La mejor relación precio/stock de Den Den Town.", web: "https://www.suruga-ya.jp/feature/realstore/nihonbashi_main/index.html", tipos: ["friki", "retro"], c: [34.660154, 135.505657], maps: "https://www.google.com/maps/search/?api=1&query=Surugaya%20Nihonbashi%20Nipponbashi%20%28Den%20Den%20Town%29%20Osaka%20Japan" },
  { n: "Super Potato Retro-kan", jp: "スーパーポテト レトロ館", ciudad: "Osaka", zona: "Nipponbashi (Ota Road)", dir: "Nipponbashi 3-8-18, Naniwa-ku, Osaka", est: "Nipponbashi, 8 min", hor: "11:00–20:00 (finde desde 10:00)", precio: "Carts desde 300–500¥ · rarezas 30.000¥+", que: "Retro puro: Famicom, Super Famicom, Mega Drive, PC Engine, Neo Geo, Saturn y Dreamcast. Carts sueltos y boxed.", web: "https://www.superpotato.com/shop/otaroad/", tipos: ["retro"], c: [34.661911, 135.505005], maps: "https://www.google.com/maps/search/?api=1&query=Super%20Potato%20Retro-kan%20Nipponbashi%20%28Ota%20Road%29%20Osaka%20Japan" },
  { n: "GIRAFULL Namba", jp: "GIRAFULL なんば店", ciudad: "Osaka", zona: "Namba", dir: "Nanbasennichimae 13-13, Chuo-ku, Osaka", est: "Nankai Namba, 1 min", hor: "13:00–21:00 (finde desde 10:00)", precio: "Singles desde 50–100¥ · chasers 10.000¥+", que: "Edificio entero de TCG: Pokémon, Yu-Gi-Oh!, One Piece, Duel Masters, Weiss Schwarz, Hololive, Lorcana. Singles, sellado y 300+ plazas de duelo.", web: "https://girafull.co.jp/", tipos: ["cartas"], c: [34.664196, 135.502548], maps: "https://www.google.com/maps/search/?api=1&query=GIRAFULL%20Namba%20Namba%20Osaka%20Japan" },
  { n: "Hareruya 2 Namba", jp: "晴れる屋2 なんば店", ciudad: "Osaka", zona: "Namba", dir: "Nanbasennichimae 7-10, Chuo-ku, Osaka (COCONAMBA 5F)", est: "Nankai Namba, 2 min", hor: "12:00–21:00 (finde desde 10:00)", precio: "Singles desde 100¥ · sobres 200¥", que: "Solo Pokémon TCG: singles standard/extra/old back, sellado, supplies y ~80 plazas de juego gratis. Compraventa.", web: "https://www.hareruya2.com/pages/store_namba", tipos: ["cartas"], c: [34.663235, 135.504395], maps: "https://www.google.com/maps/search/?api=1&query=Hareruya%202%20Namba%20Namba%20Osaka%20Japan" },
  { n: "Pokémon Center SHIBUYA", jp: "ポケモンセンターシブヤ", ciudad: "Tokio", zona: "Shibuya", dir: "Shibuya PARCO 6F, Udagawacho 15-1, Shibuya-ku, Tokio", est: "JR Shibuya, 5 min", hor: "10:00–21:00", precio: "Sobres 200¥ · cajas ~6.000¥", que: "TCG, peluches y exclusivos de Shibuya. En la misma planta: Nintendo TOKYO, Jump Shop y Capcom Store.", web: "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-shibuya", tipos: ["cartas", "friki"], c: [35.661965, 139.698418], maps: "https://www.google.com/maps/search/?api=1&query=Pok%C3%A9mon%20Center%20SHIBUYA%20Shibuya%20Tokio%20Japan" },
  { n: "Nintendo TOKYO", jp: "ニンテンドートウキョウ", ciudad: "Tokio", zona: "Shibuya", dir: "Shibuya PARCO 6F, Udagawacho 15-1, Shibuya-ku, Tokio", est: "JR Shibuya, 5 min", hor: "10:00–21:00", precio: "Llaveros 1.000–3.000¥ · camisetas 3.000–5.000¥", que: "Merch oficial: Mario, Zelda, Splatoon, Animal Crossing, Kirby. Consolas a PVP y exclusivos. No vende cartas.", web: "https://www.nintendo.co.jp/officialstore/", tipos: ["friki"], c: [35.662037, 139.698697], maps: "https://www.google.com/maps/search/?api=1&query=Nintendo%20TOKYO%20Shibuya%20Tokio%20Japan" },
  { n: "Pokémon Center MEGA TOKYO", jp: "ポケモンセンターメガトウキョー", ciudad: "Tokio", zona: "Ikebukuro", dir: "Sunshine City alpa 2F, Higashi-Ikebukuro 3-1-2, Toshima-ku, Tokio", est: "Higashi-Ikebukuro, 3 min", hor: "10:00–20:00", precio: "Sobres 200¥ · peluches 1.650–4.400¥", que: "La tienda Pokémon más grande: TCG, peluches, figuras y exclusivos; Pikachu Sweets y Pokémon Cafe (con reserva).", web: "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-megatokyo", tipos: ["cartas", "friki"], c: [35.728894, 139.719183], maps: "https://www.google.com/maps/search/?api=1&query=Pok%C3%A9mon%20Center%20MEGA%20TOKYO%20Ikebukuro%20Tokio%20Japan" },
  { n: "Mandarake Complex", jp: "まんだらけ コンプレックス", ciudad: "Tokio", zona: "Akihabara", dir: "Sotokanda 3-11-12, Chiyoda-ku, Tokio", est: "JR Akihabara, 4 min", hor: "12:00–20:00, todos los días", precio: "Figuras 500–50.000¥ · vintage 1.000–200.000¥", que: "8 plantas: manga vintage, doujinshi, figuras, sofubi y cel art. Las cartas están enfrente, en Mandarake Complex 2.", web: "https://www.mandarake.co.jp/dir/cmp/", tipos: ["friki", "retro"], c: [35.700310, 139.770599], maps: "https://www.google.com/maps/search/?api=1&query=Mandarake%20Complex%20Akihabara%20Tokio%20Japan" },
  { n: "Surugaya Akihabara", jp: "駿河屋 秋葉原本館", ciudad: "Tokio", zona: "Akihabara", dir: "Sotokanda 3-11-3, Chiyoda-ku, Tokio", est: "JR Akihabara, 5 min", hor: "11:00–21:00 (finde desde 10:00)", precio: "Figuras 1.000–20.000¥ · retro 500–10.000¥", que: "8 plantas: figuras, juguetes, juegos retro y actuales, manga y cartas Pokémon nuevas y viejas.", web: "https://www.suruga-ya.jp/feature/realstore/akihabara_main/index.html", tipos: ["friki", "retro"], c: [35.700621, 139.770541], maps: "https://www.google.com/maps/search/?api=1&query=Surugaya%20Akihabara%20Akihabara%20Tokio%20Japan" },
  { n: "Super Potato Akihabara", jp: "スーパーポテト 秋葉原店", ciudad: "Tokio", zona: "Akihabara", dir: "Sotokanda 1-11-2, Chiyoda-ku, Tokio", est: "JR Akihabara, 4 min", hor: "11:00–20:00", precio: "Carts desde 500¥ · arcade 100¥/partida", que: "Retro de 3F a 5F y arcade clásico en la última planta. Rarezas de Famicom, Neo Geo y PC Engine.", web: "https://www.superpotato.com/shop/akihabara/", tipos: ["retro"], c: [35.699394, 139.770645], maps: "https://www.google.com/maps/search/?api=1&query=Super%20Potato%20Akihabara%20Akihabara%20Tokio%20Japan" },
  { n: "Hareruya 2 Akihabara Tower", jp: "晴れる屋2 秋葉原タワー店", ciudad: "Tokio", zona: "Akihabara", dir: "Sotokanda 1-2-13, Chiyoda-ku, Tokio", est: "JR Akihabara, 3 min", hor: "10:00–22:00", precio: "Singles desde 100¥ · chasers 10.000–300.000¥", que: "Edificio entero (B1–6F) solo Pokémon TCG: ~550.000 cartas, old back, sellado y 152 plazas gratis.", web: "https://www.hareruya2.com/pages/store_tower", tipos: ["cartas"], c: [35.697990, 139.770676], maps: "https://www.google.com/maps/search/?api=1&query=Hareruya%202%20Akihabara%20Tower%20Akihabara%20Tokio%20Japan" },
  { n: "Card Rush Akihabara", jp: "カードラッシュ 秋葉原0号店", ciudad: "Tokio", zona: "Akihabara", dir: "Sotokanda 1-18-18, Chiyoda-ku, Tokio (BiTO AKIBA 7F)", est: "JR Akihabara, 30 s", hor: "13:00–21:00 (finde desde 11:00)", precio: "Singles desde 50–100¥ · meta 300–3.000¥", que: "Singles de Pokémon, Yu-Gi-Oh!, One Piece, MTG, Duel Masters, Vanguard y más. 92 plazas y gimnasio Pokémon oficial.", web: "https://www.cardrush.jp/page/57", tipos: ["cartas"], c: [35.698704, 139.772141], maps: "https://www.google.com/maps/search/?api=1&query=Card%20Rush%20Akihabara%20Akihabara%20Tokio%20Japan" },
  { n: "Mandarake Nakano", jp: "まんだらけ 中野店", ciudad: "Tokio", zona: "Nakano Broadway", dir: "Nakano Broadway 2F-4F, Nakano 5-52-15, Nakano-ku, Tokio", est: "JR Nakano, 5 min", hor: "12:00–20:00, todos los días", precio: "Figuras 500–50.000¥ · vintage 1.000–300.000¥", que: "Más de 30 tiendas especializadas dentro de Broadway: manga vintage, cel art, figuras, doujinshi y cartas. El paraíso de las rarezas.", web: "https://www.mandarake.co.jp/dir/nkn/index-en.html", tipos: ["friki", "retro"], c: [35.709923, 139.665665], maps: "https://www.google.com/maps/search/?api=1&query=Mandarake%20Nakano%20Nakano%20Broadway%20Tokio%20Japan" },
  { n: "Akihabara Gachapon Kaikan", jp: "秋葉原ガチャポン会館", ciudad: "Tokio", zona: "Akihabara", dir: "Sotokanda 3-15-5, Chiyoda-ku, Tokio", est: "Suehirocho, 2 min", hor: "11:00–20:00 (domingo hasta 19:00)", precio: "100–500¥ por tirada", que: "Más de 500 máquinas de gachapon: anime, videojuegos, miniaturas y comida falsa. Cambian stock a menudo.", web: "https://www.akibagacha.com/", tipos: ["friki"], c: [35.701893, 139.771317], maps: "https://www.google.com/maps/search/?api=1&query=Akihabara%20Gachapon%20Kaikan%20Akihabara%20Tokio%20Japan" },
];

// Sitios que petaron en los directos de IlloJuan (Japón, oct-2024) y Grenheir ('Cruzando Japón con 100$')
export const DIRECTOS = [
  { n: "Dotonbori (primer IRL)", ciudad: "Osaka", que: "Paseo nocturno: carteles, comida callejera y gachapones.", por: "Su 'esto es Torremolinos pero sin guiris' es el clip más compartido del viaje.", vid: "https://www.youtube.com/watch?v=VVZVUyAPQbo", q: "IlloJuan", c: [34.66870, 135.50130] },
  { n: "Don Quijote Dotonbori", ciudad: "Osaka", que: "El súper de varias plantas donde compraron gachapones y regalos.", por: "El 'Corte Inglés de Japón' y el chat pidiendo subir a la azotea.", vid: "https://www.youtube.com/watch?v=VVZVUyAPQbo", q: "IlloJuan", c: [34.66950, 135.50100] },
  { n: "Universal Studios Japan", ciudad: "Osaka", que: "Día de parque con Super Nintendo World.", por: "Fast Pass agotado y acceso a Mario World por sorteo; el drama quedó en clip.", vid: "https://www.youtube.com/watch?v=KpcdX4DSPeY", q: "IlloJuan", c: [34.66540, 135.43220] },
  { n: "Nara Park", ciudad: "Nara", que: "Medio día con los ciervos.", por: "Los ciervos peleándose y comiéndoles la ropa: la 'berrea' del chat.", vid: "https://www.youtube.com/watch?v=b3nUcrlyW8M", q: "IlloJuan", c: [34.68870, 135.83980] },
  { n: "Kioto de noche", ciudad: "Kioto", que: "Calle principal + gachapones + discoteca.", por: "Acabaron en una disco rarísima y el DJ puso '2PA2'.", vid: "https://www.youtube.com/watch?v=b3nUcrlyW8M", q: "IlloJuan", c: [35.00370, 135.77880] },
  { n: "Shibuya Crossing + Shibuya Sky", ciudad: "Tokio", que: "El cruce más transitado del mundo y el mirador.", por: "Grabar el scramble desde arriba: 'de las mejores vistas del viaje'.", vid: "https://www.youtube.com/watch?v=MAYKTuFJpr0", q: "IlloJuan", c: [35.65800, 139.70160] },
  { n: "Hotel Gracery / Kabukicho", ciudad: "Tokio", que: "El hotel con la cabeza de Godzilla en la fachada, en plena Kabukicho.", por: "Abrió la ventana y tenía a Godzilla delante: el chat explotó.", vid: "https://www.youtube.com/watch?v=MAYKTuFJpr0", q: "IlloJuan", c: [35.69550, 139.70050] },
  { n: "Daikoku Parking Area", ciudad: "Tokio (Futo)", que: "Quedada de coches tuneados y drift en el aparcamiento del puerto.", por: "'Esto es el GTA': derrapes y la policía desalojando. Solo con coche o tour.", vid: "https://www.youtube.com/watch?v=MAYKTuFJpr0", q: "IlloJuan", c: [35.62050, 139.76630] },
  { n: "Maid café", ciudad: "Tokio", que: "Experiencia rara que querían probar sí o sí.", por: "La cuenta subió de 3.000 a 11.000 yenes por cargos de tiempo.", vid: "https://www.youtube.com/watch?v=f-q2n6DB_EQ", q: "IlloJuan", c: [35.70050, 139.77000] },
  { n: "Kōyasan (templo budista)", ciudad: "Wakayama", que: "24 h como monje: dormir en un templo, meditar y onsen.", por: "El capítulo más distinto de Grenheir: silencio, comida de monje y baño japonés.", vid: "https://www.youtube.com/watch?v=xKPIt3RmBEU", q: "Grenheir", c: [34.21290, 135.58330] },
  { n: "Kobe Sannomiya", ciudad: "Kobe", que: "Noche en Sannomiya y hotel cápsula.", por: "El capítulo más 'de fiesta' de la serie, a 30 min de Osaka.", vid: "https://www.youtube.com/watch?v=lFOHABxmQbI", q: "Grenheir", c: [34.69500, 135.19700] },
  { n: "Hiroshima Peace Memorial", ciudad: "Hiroshima", que: "Parque, Cúpula Genbaku y museo.", por: "El capítulo serio: se reunieron con un hibakusha.", vid: "https://www.youtube.com/watch?v=a1oHIAM2f4g", q: "Grenheir", c: [34.39550, 132.45360] },
  { n: "Hard Off (segunda mano)", ciudad: "Japón", que: "La tienda de segunda mano más grande: electrónica, juegos y rarezas.", por: "Joyas a precio de saldo; contenido favorito de sus seguidores.", vid: "https://www.youtube.com/watch?v=7zNOYWUA4Kg", q: "Grenheir" },
];

export const STREAMERS = DIRECTOS.filter((d) => d.c);

// Foto por barrio (Wikimedia Commons, CC) para las fichas de tiendas
export const ZONA_IMG = {
 "Shimokitazawa": "shimokitazawa",
 "Harajuku": "harajuku",
 "Aoyama / Omotesando": "harajuku",
 "Ebisu": "shibuya",
 "Nakameguro": "shibuya",
 "Daikanyama": "shibuya",
 "Shinjuku": "shinjuku",
 "Ginza": "ginza",
 "Koenji": "koenji",
 "Shibuya": "shibuya",
 "Nakano Broadway": "nakano",
 "Akihabara": "akihabara",
 "Nipponbashi (Den Den Town)": "nipponbashi",
 "Nipponbashi (Ota Road)": "nipponbashi",
 "Namba": "nipponbashi",
 "Amerikamura": "amerikamura",
 "Shinsaibashi": "amerikamura",
 "Horie": "amerikamura"
};

export const CREDITOS_ZONAS = {
 "zonas/shimokitazawa.jpg": {
  "autor": "Stephen Kelly from San Francisco, CA, USA",
  "licencia": "CC BY 2.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Dense_Street_in_Shimokitazawa_(11919213554).jpg"
 },
 "zonas/harajuku.jpg": {
  "autor": "Daderot",
  "licencia": "CC0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Cr%C3%AApes_-_Takeshita_street_-_Tokyo_-_DSC07885.JPG"
 },
 "zonas/koenji.jpg": {
  "autor": "ajari from Japan",
  "licencia": "CC BY 2.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Awa-odori_K%C5%8Denji_01.jpg"
 },
 "zonas/ginza.jpg": {
  "autor": "Gary\n\n This photo was taken with Sony DSC-RX100",
  "licencia": "CC BY-SA 2.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Chuo-dori_Ginza.jpg"
 },
 "zonas/akihabara.jpg": {
  "autor": "Vasconium",
  "licencia": "CC BY-SA 2.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Akihabara,_Tokyo,_Japan_002.jpg"
 },
 "zonas/nakano.jpg": {
  "autor": "番記者",
  "licencia": "CC BY-SA 4.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Nakano_Broadway_2021130_%E2%91%A2.jpg"
 },
 "zonas/amerikamura.jpg": {
  "autor": "BradBeattie at English Wikipedia",
  "licencia": "CC BY-SA 3.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Amerikamura.jpg"
 },
 "zonas/nipponbashi.jpg": {
  "autor": "Clemens Vasters",
  "licencia": "CC BY 2.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Den-Den_Town,_Nipponbashi,_Osaka_-_Jul_12,_2023.jpg"
 },
 "zonas/shibuya.jpg": {
  "autor": "David Kernan",
  "licencia": "CC BY 4.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Shibuya_Crossing,_Aerial.jpg"
 },
 "zonas/shinjuku.jpg": {
  "autor": "Basile Morin",
  "licencia": "CC BY-SA 4.0",
  "fuente": "https://commons.wikimedia.org/wiki/File:Colorful_illuminated_facades_of_buildings_at_night,_with_green,_blue_and_pink_lights,_Kabukicho,_Shinjuku,_Tokyo.jpg"
 }
};

// Avisos prácticos verificados en diciembre 2026 (van arriba de la checklist)
export const AVISOS = [
 {
  "t": "Tax-free nuevo (desde 1-nov-2026)",
  "d": "Ya no te descuentan el 10% en caja: pagas con IVA, registras la compra con el pasaporte original y pides el reembolso en el aeropuerto antes de facturar. Mínimo 5.000¥ sin impuestos por tienda y día, plazo 90 días. Guarda todas las facturas."
 },
 {
  "t": "Pokémon Center Osaka se ha mudado",
  "d": "Ya no está en Daimaru Umeda: el edificio sur se llama LUCUA South desde abril 2026 y el centro está en la 13F (Umeda 3-1-1). El DX de Shinsaibashi sigue en Daimaru 9F, con Pokémon Cafe y reserva online."
 },
 {
  "t": "Nintendo Museum (Uji, Kioto) es por sorteo",
  "d": "No se puede comprar en taquilla: hay que entrar en el sorteo online con semanas de antelación. Si no hay plaza, no hay visita."
 },
 {
  "t": "Maid café: cobran por tiempo",
  "d": "A IlloJuan le subió la cuenta de 3.000 a 11.000 yenes por los cargos de tiempo. Preguntad el precio por hora antes de sentaros."
 },
 {
  "t": "Daikoku PA no se hace en tren",
  "d": "El aparcamiento de coches tuneados de Futo solo tiene sentido con coche de alquiler o tour; en taxi la vuelta es carísima y la policía desaloja a menudo."
 },
 {
  "t": "WiFi: recoger en KIX antes de salir",
  "d": "Mostrador «Global WiFi x NINJA WiFi», Terminal 1 planta 1 (llegadas internacionales), 6:00-23:00. Pasaporte + pedido 1259284. Son 2 routers; devolverlos en el mostrador de Narita T1 (o buzón) antes de pasar el control."
 }
];

// Nombre legible de cada ancla (para los tramos del día)
export const ANCLA_NOMBRE = {
 "nipponbashi": "Nipponbashi",
 "koenji": "Koenji",
 "horie": "Horie",
 "amerikamura": "Ame-mura",
 "kix": "Aeropuerto KIX",
 "namba": "Namba",
 "shinosaka": "Shin-Osaka",
 "tokyoSt": "Tokyo Station",
 "narita": "Narita T1",
 "usj": "Universal Studios",
 "kaiyukan": "Kaiyukan",
 "kuromon": "Kuromon Ichiba",
 "umedaSky": "Umeda Sky",
 "hozenji": "Hozenji Yokocho",
 "karaokeKan": "Karaoke Kan",
 "dotonbori": "Dotonbori",
 "castillo": "Castillo de Osaka",
 "shinsekai": "Shinsekai",
 "midosuji": "Midosuji",
 "fushimi": "Fushimi Inari",
 "gion": "Gion",
 "arashiyama": "Arashiyama",
 "kinkakuji": "Kinkakuji",
 "nara": "Nara Park",
 "shibuya": "Shibuya",
 "shibuyaSky": "Shibuya Sky",
 "shinjuku": "Shinjuku",
 "akihabara": "Akihabara",
 "asakusa": "Senso-ji",
 "teamlab": "teamLab Borderless",
 "odaiba": "Odaiba",
 "shimokita": "Shimokitazawa",
 "harajuku": "Harajuku",
 "tsukiji": "Tsukiji",
 "ginza": "Ginza",
 "donki": "Don Quijote",
 "base": "Casa Osaka",
 "baseTokio": "Casa Tokio"
};

// Planes especiales (cena del 11 y cumple del 28)
export const ESPECIALES = {
 "2": {
  "titulo": "Cena especial del cumple (viernes 11)",
  "sub": "ELEGIDA: Chibo Sennichimae, 19:00 del viernes 11. 3.000-4.000¥/pax. Reserva en Tabelog.",
  "opciones": [
   {
    "n": "Chibo Sennichimae (teppan)",
    "p": "3.000-4.000¥/pax",
    "r": "Sí, Tabelog u 050-1808-2098",
    "w": "Casa matriz de 1973, cocinero delante, aceptan celebración. Recomendada.",
    "u": "https://s.tabelog.com/en/osaka/A2701/A270202/27002621",
    "c": [
     34.6653,
     135.5023
    ],
    "rec": true,
    "sel": true
   },
   {
    "n": "Yakiniku Rikimaru (buffet 120 min)",
    "p": "4.928¥/pax con nomihodai",
    "r": "Sí, Tabelog/Hot Pepper",
    "w": "Parrilla propia en mesa box para 2-4. Festivo y privado.",
    "u": "https://tabelog.com/osaka/A2701/A270202/27129032/dtlmenu",
    "c": [
     34.6687,
     135.5026
    ]
   },
   {
    "n": "Aloha Table (Abeno Harukas 14F)",
    "p": "3.500-4.500¥/pax",
    "r": "Sí, Hot Pepper",
    "w": "Vistas nocturnas de Tennoji y plato de aniversario (encargar 1 día antes).",
    "u": "https://www.hotpepper.jp/strJ001039954",
    "c": [
     34.6456,
     135.5136
    ]
   }
  ]
 },
 "19": {
  "titulo": "Cumple de Adrià y Erik (lunes 28)",
  "sub": "Plan para 6: mirador gratis, tarta, cena y karaoke. El karaoke YA está comprado por Erik. Falta la tarta (antes del 23) y la cena.",
  "opciones": [
   {
    "n": "Tarta: Shinjuku Takano",
    "p": "3.672¥ la de 15 cm (4-6 pax)",
    "r": "Por teléfono 03-5363-1451 antes del 23 dic",
    "w": "Lumine Est B1. Pedir plato con «Adrià & Erik».",
    "u": "https://okashi-daisuki.com/cake-shinjuku",
    "c": [
     35.692,
     139.701
    ]
   },
   {
    "n": "Cena: Torikizoku Shinjuku Este",
    "p": "4.100¥/pax (2 h + nomihodai)",
    "r": "Obligatoria, mín. 4 personas",
    "w": "Todo a 410¥, sin otoshi. El más predecible para 6.",
    "u": "https://www.hontojapan.com/torikizoku",
    "c": [
     35.6938,
     139.704
    ]
   },
   {
    "n": "Karaoke: Big Echo Shibuya",
    "p": "3.580¥ + 1 bebida",
    "r": "Recomendable en diciembre",
    "w": "24 h, dejan entrar la tarta. COMPRADO por Erik: aquí se soplan las velas.",
    "u": "https://big-echo.jp",
    "c": [
     35.6604,
     139.6993
    ],
    "sel": true
   }
  ],
  "ojo": "La Blue Cave de Shibuya termina el 27 dic: el 28 ya no está. Las luces que siguen son Shinjuku Minamirumi (hasta las 24:00)."
 }
};

// Paso a paso por día: «somos tontos, solo seguir»
export const PASOS = {
 "1": [
  {
   "i": "🛬",
   "t": "Al salir de la aduana sigue las flechas de «Train» (Nankai). Planta 2 del edificio de llegadas."
  },
  {
   "i": "📶",
   "t": "ANTES DE SALIR: recoge el WiFi en el mostrador «Global WiFi x NINJA WiFi» (planta 1, llegadas internacionales). Abierto 6:00-23:00. Lleva el pasaporte y di el pedido 1259284. Son 2 routers."
  },
  {
   "i": "🎫",
   "t": "Máquina de Nankai: English → billete a Namba 970¥. Con ICOCA solo tocas al entrar."
  },
  {
   "i": "🚆",
   "t": "Tren Nankai dirección Namba, ~45 min. Bájate en la última parada."
  },
  {
   "i": "🚶",
   "t": "Salida norte y 12 min andando a Kōzu 3-12-30 (abre Maps con la ruta del día)."
  },
  {
   "i": "🧳",
   "t": "Con maleta grande: taxi desde Namba ~1.200¥ o consigna en la estación."
  }
 ],
 "2": [
  {
   "i": "🥐",
   "t": "8:30 — 10 min andando a Kuromon Ichiba. Desayuno: uni, wagyu a la plancha, fresas."
  },
  {
   "i": "🥞",
   "t": "11:00 — Okonomiyaki Mizuno (Dotonbori). No acepta reserva: llega a las 11:00."
  },
  {
   "i": "🚇",
   "t": "Metro Midosuji Namba → Umeda (240¥). Umeda Sky a las 16:00, atardecer 16:50."
  },
  {
   "i": "🍽️",
   "t": "19:00 — Cena de cumple en Chibo Sennichimae (reservada). Teppan delante de vosotros."
  },
  {
   "i": "🏮",
   "t": "Después: paseo por Hozenji Yokocho y vuelta andando (15 min)."
  }
 ],
 "3": [
  {
   "i": "✈️",
   "t": "Los 4 aterrizan en KIX a las 12:00. Quedamos en Namba, salida norte, 14:30."
  },
  {
   "i": "🚆",
   "t": "Simon y Marc: Nankai desde Namba 11:30 a KIX para recibirles (45 min)."
  },
  {
   "i": "🏠",
   "t": "Maletas en casa y a comer por Namba."
  },
  {
   "i": "🎤",
   "t": "22:00 — Karaoke Kan Namba, sala de 6: 1.500¥/2h por persona."
  }
 ],
 "4": [
  {
   "i": "🚶",
   "t": "8:00 — sal de casa y camina 10 min a Namba (o 8 a Nipponbashi)."
  },
  {
   "i": "🎫",
   "t": "Compra en la máquina: JR a Kioto 580¥ por persona. Para 6: elige 6 pasajeros y paga 3.480¥ de una vez."
  },
  {
   "i": "🚆",
   "t": "Tren JR Special Rapid dirección Kyoto (andenes 5-6). 29 min. Bájate en Kyoto Station."
  },
  {
   "i": "🚇",
   "t": "Dentro de la estación, JR Nara Line 2 paradas hasta Inari (150¥) — o metro Karasuma a Fushimi Inari."
  },
  {
   "i": "⛩️",
   "t": "Fushimi Inari gratis y abierto 24 h. Sube hasta Yotsutsuji (30 min) y vuelve por el mismo camino."
  },
  {
   "i": "⛩️",
   "t": "Vuelve a Kioto y coge Keihan hasta Gion-Shijo (210¥). Kiyomizu-dera y Hanamikoji a pie."
  },
  {
   "i": "🍜",
   "t": "Cena en Gion y vuelta a Osaka: último tren ~23:30 (JR 580¥)."
  }
 ],
 "5": [
  {
   "i": "🚇",
   "t": "8:00 — metro Midosuji de Namba a Umeda (240¥, 8 min)."
  },
  {
   "i": "🚆",
   "t": "Hankyu a Katsura y cambio a la línea Arashiyama: 410¥, 45 min en total."
  },
  {
   "i": "🎋",
   "t": "Bosque de bambú (gratis) → puente Togetsukyo → parque de los monos (600¥)."
  },
  {
   "i": "🚂",
   "t": "Si quedan plazas, tren turístico Sagano (880¥) de vuelta a Kameoka."
  },
  {
   "i": "🍜",
   "t": "Vuelta a Umeda y cena por la zona (okonomiyaki o ramen)."
  }
 ],
 "6": [
  {
   "i": "🚶",
   "t": "8:30 — camina 10 min a Osaka-Namba."
  },
  {
   "i": "🎫",
   "t": "Kintetsu a Kintetsu-Nara: 680¥ por persona. En la máquina: English → 6 pasajeros → Nara."
  },
  {
   "i": "🚆",
   "t": "Tren express 40 min. Bájate en Kintetsu-Nara (última parada)."
  },
  {
   "i": "🦌",
   "t": "Salida norte, 5 min andando al parque. Galletas de ciervo 200¥."
  },
  {
   "i": "⛩️",
   "t": "Todai-ji: 800¥ la sala del Gran Buda. Vuelve a Osaka sobre las 17:00."
  }
 ],
 "7": [
  {
   "i": "🚇",
   "t": "Metro a Tanimachi 4-chome y andar 10 min al castillo (600¥ la torre)."
  },
  {
   "i": "🏯",
   "t": "Castillo + parque, 2-3 h tranquilas."
  },
  {
   "i": "🚇",
   "t": "Metro a Dobutsuen-mae para Shinsekai."
  },
  {
   "i": "🍢",
   "t": "Kushikatsu en Daruma y paseo por Tsutenkaku."
  }
 ],
 "8": [
  {
   "i": "⏰",
   "t": "6:45 — sal de casa. El parque abre a las 8:00 y hay cola."
  },
  {
   "i": "🚆",
   "t": "JR Loop a Universal City (180¥, 20 min) o metro + ferry."
  },
  {
   "i": "🎢",
   "t": "Entra con el QR de USJ ya comprado. Ve directo a Super Nintendo World (timed entry)."
  },
  {
   "i": "🍔",
   "t": "Come dentro del parque y quédate hasta el cierre."
  }
 ],
 "9": [
  {
   "i": "🚇",
   "t": "Metro Chuo de Namba a Osakako (280¥, 20 min)."
  },
  {
   "i": "🐋",
   "t": "Kaiyukan: 2.700¥. 2-3 h. Tiburón ballena y nutrias."
  },
  {
   "i": "🎡",
   "t": "Tempozan: noria (800¥) y museo si apetece."
  },
  {
   "i": "🐡",
   "t": "Cena de fugu en Namba (2.000-4.000¥)."
  }
 ],
 "10": [
  {
   "i": "🚶",
   "t": "10 min andando desde casa a Nipponbashi (Den Den Town)."
  },
  {
   "i": "🃏",
   "t": "Mandarake Grand Chaos, Surugaya y Super Potato (retro)."
  },
  {
   "i": "🍢",
   "t": "Comer en Kuromon (a 5 min) y volver andando."
  }
 ],
 "11": [
  {
   "i": "🚇",
   "t": "Metro Midosuji de Namba a Shinsaibashi (240¥)."
  },
  {
   "i": "🛍️",
   "t": "Ame-mura: JAM (barato, empieza aquí), Flamingo y Triangle Park."
  },
  {
   "i": "🛍️",
   "t": "Horie: Hedy y ACORN. Shinsaibashi: United Arrows en PARCO."
  },
  {
   "i": "🎤",
   "t": "22:00 — Karaoke Kan Namba (1.500¥/2h) o izakaya en Ura-Namba."
  }
 ],
 "12": [
  {
   "i": "🧳",
   "t": "Mañana: compras de última hora y lavadora si hace falta."
  },
  {
   "i": "♨️",
   "t": "Spa World (1.500¥) o Solaniwa Onsen por la tarde."
  },
  {
   "i": "🍜",
   "t": "Cena de despedida en Dotonbori y maletas hechas antes de dormir."
  }
 ],
 "13": [
  {
   "i": "⏰",
   "t": "9:30 — todo empaquetado. 10:00 salimos: el check-out es a las 11:00 y ya no volvemos."
  },
  {
   "i": "🚇",
   "t": "Metro Midosuji a Shin-Osaka (280¥, 15 min)."
  },
  {
   "i": "🎫",
   "t": "Nozomi reservado en SmartEX: 2 grupos (3+3) con 10 min de diferencia. Pasa el QR por el torno de Shinkansen."
  },
  {
   "i": "🚄",
   "t": "2 h 30 hasta Tokyo Station. Asiento E = lado del Monte Fuji."
  },
  {
   "i": "🧳",
   "t": "Consigna en Tokyo Station (~700¥) hasta el check-in. Come en Ramen Street."
  },
  {
   "i": "🏠",
   "t": "16:00 — check-in en Nishi-Shinjuku (no antes). JR Chuo a Shinjuku (210¥)."
  },
  {
   "i": "🏮",
   "t": "Noche: Kabukicho, Golden Gai y Omoide Yokocho."
  }
 ],
 "14": [
  {
   "i": "🚆",
   "t": "JR Yamanote a Harajuku (210¥, 10 min)."
  },
  {
   "i": "🛍️",
   "t": "Takeshita, Laforet, BerBerJin y Cat Street."
  },
  {
   "i": "🎫",
   "t": "15:30 — Shibuya Sky (reservar online, ~2.500¥). Atardecer 16:30."
  },
  {
   "i": "💙",
   "t": "18:00 — Blue Cave de Shibuya (a 5 min del cruce, junto al río): 600.000 LEDs, gratis, hasta las 22:00. Se apaga el 27 dic, así que hoy es EL día."
  },
  {
   "i": "🌃",
   "t": "Cruce de Shibuya, Center Gai y karaoke. Luces de Roppongi en metro."
  }
 ],
 "15": [
  {
   "i": "🚇",
   "t": "Metro a Asakusa (260¥). Senso-ji a las 8:00, vacío."
  },
  {
   "i": "🏮",
   "t": "Nakamise y paseo por el río Sumida."
  },
  {
   "i": "🚆",
   "t": "JR Sobu a Akihabara (170¥). Mandarake, Super Potato, Card Rush y gachapon."
  },
  {
   "i": "🎄",
   "t": "Nochebuena: izakaya y luces de Tokyo Midtown."
  }
 ],
 "16": [
  {
   "i": "🎫",
   "t": "teamLab Borderless (Azabudai Hills) con entrada reservada para las 10:00."
  },
  {
   "i": "🚇",
   "t": "Metro a Roppongi/Kamiyacho (210¥). 2-3 h dentro."
  },
  {
   "i": "🚝",
   "t": "Yurikamome a Odaiba (390¥): Rainbow Bridge, Gundam y playa."
  },
  {
   "i": "🍽️",
   "t": "Cena de Navidad en Odaiba."
  }
 ],
 "17": [
  {
   "i": "🚆",
   "t": "Keio Inokashira desde Shibuya a Shimokitazawa (430¥, 10 min)."
  },
  {
   "i": "🛍️",
   "t": "Flamingo y New York Joe. Entre semana hay menos gente."
  },
  {
   "i": "🚆",
   "t": "JR Chuo a Koenji (170¥): Whistler y Super Old."
  },
  {
   "i": "🍜",
   "t": "Cena en Koenji (ramen o izakaya de barrio)."
  }
 ],
 "18": [
  {
   "i": "⏰",
   "t": "5:30 — metro a Tsukiji (210¥). A las 6:00 está vivo."
  },
  {
   "i": "🍣",
   "t": "Desayuno de sushi en el mercado exterior y tamagoyaki."
  },
  {
   "i": "🚶",
   "t": "Andando a Ginza (15 min): Issey Miyake, Dover Street Market, Uniqlo."
  },
  {
   "i": "🌶️",
   "t": "Noche: Mouko Tanmen Nakamoto nivel 10 en Shinjuku (960¥)."
  }
 ],
 "19": [
  {
   "i": "🎂",
   "t": "15:45 — mirador gratis del Ayuntamiento de Tokio (202 m, última entrada 21:30). Atardecer 16:40."
  },
  {
   "i": "🍰",
   "t": "17:00 — recoger la tarta en Shinjuku Takano (Lumine Est B1, 3.672¥). Reservada por teléfono antes del 23."
  },
  {
   "i": "🍢",
   "t": "17:45 — Torikizoku Shinjuku Este: 4.100¥ por 2 h de comida y bebida ilimitadas (mín. 4 personas, con reserva)."
  },
  {
   "i": "🎤",
   "t": "20:30 — karaoke Big Echo Shibuya (ya comprado por Erik) (3.580¥ free time + 1 bebida). Dejan entrar la tarta."
  },
  {
   "i": "🌃",
   "t": "23:00 — cruce de Shibuya, foto de grupo y konbini. Luces de Shinjuku Minamirumi hasta las 24:00."
  }
 ],
 "20": [
  {
   "i": "🛍️",
   "t": "Don Quijote y Bic Camera: regalos y lo que falte."
  },
  {
   "i": "🧾",
   "t": "Guarda TODAS las facturas del tax-free: se reclama en el aeropuerto antes de facturar."
  },
  {
   "i": "🧳",
   "t": "Maletas y, si pesan, Takkyubin al aeropuerto (2.000-3.000¥)."
  }
 ],
 "21": [
  {
   "i": "🕒",
   "t": "14:30 — sal de casa con todo. N'EX desde Shinjuku a las 15:30 (3.330¥, 75 min)."
  },
  {
   "i": "🧾",
   "t": "En Narita: reclama el tax-free ANTES de facturar la maleta, con el pasaporte."
  },
  {
   "i": "✈️",
   "t": "Vuelo 19:00. Escala de 26 h en Shenzhen con hotel gratis (reservado en la web de ZH)."
  }
 ]
};

// Discotecas con barra libre para extranjeros (verificado dic-2026; confirmar precio en puerta)
export const DISCOS = [
 {
  "n": "WARP SHINJUKU",
  "ciudad": "Tokio",
  "zona": "Kabukicho (Shinjuku)",
  "rating": 9,
  "musica": "Hip-hop + EDM + shows cada hora",
  "precio": "2.000¥ con barra libre (online) · puerta 2.000¥ antes de 24:00 / 4.000¥ después",
  "aycd": true,
  "hor": "21:00-5:00",
  "web": "https://www.getyourguide.com/tokyo-l193/tokyo-shinjuku-warp-nightclub-ticket-vip-for-foreign-t974606",
  "c": [
   35.695,
   139.701
  ],
  "nota": "Sábado es su día grande. Abre todos los días, pero el finde es cuando petardean. El más fácil para extranjeros: entrada + todo lo que bebas por ~12 €. A 12 min andando de la casa de Tokio.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb · 21:00-05:00 (pico 23:00-01:00)"
 },
 {
  "n": "YONAGUNI FIESTA (ZEROTOKYO)",
  "ciudad": "Tokio",
  "zona": "Kabukicho (Shinjuku)",
  "rating": 10,
  "musica": "Reggaetón, dembow, bachata y latino (Anuel/Bad Bunny vibes)",
  "precio": "Según evento · 2.500-3.500¥",
  "aycd": false,
  "hor": "23:00-4:30",
  "web": "https://ra.co/events/2367698",
  "c": [
   35.6955,
   139.7005
  ],
  "nota": "Solo pinchan según fecha: comprobar el calendario del evento antes de ir. LA fiesta latina de Tokio, dentro de ZEROTOKYO. Mírala porque solo pinchan según fecha: si coincide con vuestros días, es la número 1.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb (según cartel)"
 },
 {
  "n": "ZEROTOKYO",
  "ciudad": "Tokio",
  "zona": "Kabukicho (Shinjuku)",
  "rating": 9,
  "musica": "Techno/house/hard · 5 salas, 1.500 personas",
  "precio": "Puerta 3.500¥ · Fastpass 3.000¥ · U-23 2.800¥",
  "aycd": false,
  "hor": "23:00-4:30",
  "web": "https://zerotokyo.jp/en/",
  "c": [
   35.6953,
   139.7003
  ],
  "nota": "Sábado NEON STARS. Ojo: domingo 27 THE TEAM (hip-hop) es la mejor del viaje. El club más grande y espectacular, pero SIN barra libre y es cashless. Tatuajes visibles pueden vetar.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb · 23:00-04:30"
 },
 {
  "n": "ATOM TOKYO",
  "ciudad": "Tokio",
  "zona": "Shibuya",
  "rating": 8,
  "musica": "EDM + hip-hop comercial",
  "precio": "1.000-2.000¥ con descuento online",
  "aycd": false,
  "hor": "22:00-4:30",
  "web": "https://www.atom-tokyo.com/",
  "c": [
   35.662,
   139.698
  ],
  "nota": "Grande (2.700 personas, 5 plantas). Sábado es la noche fuerte; entre semana flojo. Clásico de Shibuya, 3 plantas. Suele haber cupón de entrada barata.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb · 22:00-04:30"
 },
 {
  "n": "BAIA SHIBUYA",
  "ciudad": "Tokio",
  "zona": "Shibuya",
  "rating": 7,
  "musica": "Comercial + fiestas temáticas",
  "precio": "2.000-3.000¥",
  "aycd": false,
  "hor": "22:00-4:00",
  "web": "https://baia-shibuya.com/",
  "c": [
   35.659,
   139.697
  ],
  "nota": "Sábado es la noche fuerte. 4 plantas y fiestas temáticas; ambiente joven.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb"
 },
 {
  "n": "HARLEM SHINJUKU",
  "ciudad": "Tokio",
  "zona": "Shinjuku",
  "rating": 7,
  "musica": "Hip-hop y R&B",
  "precio": "2.000-3.500¥ según evento",
  "aycd": false,
  "hor": "22:00-4:00",
  "web": "https://harlem-tokyo.com/",
  "c": [
   35.694,
   139.703
  ],
  "nota": "Sábado MONSTER hip-hop/R&B. Jueves ECLECTIQUE. Entrada 1.000¥ si entras antes de las 24:00. Referencia de hip-hop en Tokio; buen plan si WARP está hasta arriba.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb MONSTER · 22:00-05:00"
 },
 {
  "n": "1 OAK TOKYO",
  "ciudad": "Tokio",
  "zona": "Azabu-Juban",
  "rating": 6,
  "musica": "Hip-hop/R&B + reggaetón los sábados",
  "precio": "~4.000¥ + botella",
  "aycd": false,
  "hor": "22:00-4:00",
  "web": "https://1oak-tokyo.com/",
  "c": [
   35.656,
   139.738
  ],
  "nota": "Solo abre finde: viernes y sábado. Caro y con mesa mínima. Solo si queréis noche 'fancy'.",
  "fuerte": "Viernes y sábado",
  "fuerteHor": "Vie-Sáb"
 },
 {
  "n": "CHEVAL OSAKA (Crazy Land)",
  "ciudad": "Osaka",
  "zona": "Shinsaibashi",
  "rating": 9,
  "musica": "EDM mainstream y Top 40",
  "precio": "1.000¥ con barra libre hasta 22:59 · 2.000¥ después",
  "aycd": true,
  "hor": "20:00-5:00",
  "web": "https://www.touristtube.com/osaka-cheval-all-you-can-drink-ticket-vipfor-foreign",
  "c": [
   34.6745,
   135.501
  ],
  "nota": "Finde es su noche. Extranjeros: 1.000¥ todo incluido antes de las 23:00. Hombres 22+. Barra libre por 1.000-2.000¥, muchísimos extranjeros, a 1 min del metro. El mejor relación precio/fiesta de Osaka.",
  "fuerte": "Viernes y sábado",
  "fuerteHor": "Vie-Sáb · 21:00-04:00"
 },
 {
  "n": "PURE OSAKA",
  "ciudad": "Osaka",
  "zona": "Shinsaibashi",
  "rating": 8,
  "musica": "Hip-hop",
  "precio": "3.000¥ con barra libre incluida",
  "aycd": true,
  "hor": "22:00-5:00",
  "web": "https://pure-osaka.com/",
  "c": [
   34.6725,
   135.5015
  ],
  "nota": "Sábado BLAST (hip-hop), barra libre en finde. Entrada + barra libre por 3.000¥. Hip-hop puro; a veces está hasta arriba y a veces muerto.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb BLAST · 22:00-05:00"
 },
 {
  "n": "VOYAGER STAND OSAKA",
  "ciudad": "Osaka",
  "zona": "Dotonbori",
  "rating": 7,
  "musica": "Comercial + internacional",
  "precio": "~1.100-2.000¥ con barra libre con ticket (normal 3.300¥)",
  "aycd": true,
  "hor": "21:30-2:00",
  "web": "https://www.meetup.com/ja-jp/welcomejapan/events/lpcrxtyjcjbdc",
  "c": [
   34.6685,
   135.5015
  ],
  "nota": "Noche fuerte el finde. Fiestas de intercambio con extranjeros; barra libre barata si pillas el ticket online.",
  "fuerte": "Viernes y sábado",
  "fuerteHor": "Vie-Sáb"
 },
 {
  "n": "OWL OSAKA",
  "ciudad": "Osaka",
  "zona": "Umeda",
  "rating": 7,
  "musica": "EDM, house y hip-hop",
  "precio": "2.000-3.500¥ (sin barra libre)",
  "aycd": false,
  "hor": "22:00-4:00",
  "web": "https://owl-osaka.com/",
  "c": [
   34.7,
   135.496
  ],
  "nota": "Sábado es su noche. Ojo: 21+ estricto. El más grande de Osaka, pero sin barra libre. Principales DJs.",
  "fuerte": "Sábado",
  "fuerteHor": "Sáb · 20:00-05:00"
 },
 {
  "n": "KITSUNE KYOTO",
  "ciudad": "Kioto",
  "zona": "Kiyamachi",
  "rating": 8,
  "musica": "Comercial/EDM",
  "precio": "Entrada + 2 bebidas: 1.000¥ entre semana · 1.500¥ fin de semana",
  "aycd": true,
  "hor": "22:00-5:00",
  "web": "https://www.getyourguide.com/kyoto-l96826/kyoto-kitsune-nightclub-admission-ticket-with-2-drinks-t974724",
  "c": [
   35.005,
   135.771
  ],
  "nota": "Kioto: finde es cuando hay gente. Entre semana, muerto. Lo más barato y comercial de Kioto; 2 bebidas incluidas.",
  "fuerte": "Viernes y sábado",
  "fuerteHor": "Vie-Sáb"
 },
 {
  "n": "WORLD KYOTO",
  "ciudad": "Kioto",
  "zona": "Kawaramachi",
  "rating": 7,
  "musica": "House/techno + comercial por plantas",
  "precio": "1.000-1.500¥ con 1 bebida (hombres)",
  "aycd": false,
  "hor": "22:00-5:00",
  "web": "https://www.world-kyoto.com/",
  "c": [
   35.0035,
   135.769
  ],
  "nota": "Kioto: finde. Entre semana, muerto. El clásico de Kioto, 1 min de Hankyu Kawaramachi.",
  "fuerte": "Viernes y sábado",
  "fuerteHor": "Vie-Sáb"
 },
 {
  "n": "CLUB METRO",
  "ciudad": "Kioto",
  "zona": "Kawabata",
  "rating": 5,
  "musica": "Techno/underground (no comercial)",
  "precio": "2.100-2.600¥ con 1 bebida",
  "aycd": false,
  "hor": "22:00-5:00",
  "web": "https://www.metro-kyoto.jp/",
  "c": [
   35.013,
   135.772
  ],
  "nota": "Underground: solo finde tiene ambiente. Histórico (1990), pero underground: aquí no suenan Anuel ni Bizarrap.",
  "fuerte": "Viernes y sábado",
  "fuerteHor": "Vie-Sáb"
 }
];;

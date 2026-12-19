/* Bí Trận Kỳ — bộ chủ đề trang trí. Chỉ là dữ liệu màu/chất liệu: 2D (SVG) và 3D (three.js) cùng đọc,
 * nên một món nhìn giống nhau ở cả hai chế độ. Không ảnh hưởng luật chơi.
 * tier: 0 mặc định (miễn phí) · 1 Thường · 2 Quý · 3 Hiếm · 4 Huyền thoại */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BTK_THEMES = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var TIER = [{ name: 'Mặc định', col: '#9c9a93' }, { name: 'Thường', col: '#b9c2c9' }, { name: 'Quý', col: '#6fc3a8' },
    { name: 'Hiếm', col: '#8fb0ff' }, { name: 'Huyền thoại', col: '#f0c75e' }];
  var PRICE = [0, 300, 800, 1800, 4000];

  // Mặt bàn. vein.kind: marble (vân đá) | paper (sợi giấy) | wood (thớ gỗ) | none (mặt trơn)
  var board = [
    { id: 'hacthach', name: 'Hắc Thạch', tier: 0, desc: 'Cẩm thạch đen đánh bóng, lưới dát vàng.',
      base: ['#232327', '#121214', '#1d1d21'], vein: { kind: 'marble', col: '#ebecf0', a: 0.28 },
      ink: '#c9a24f', vig: 0.55, gloss: true, rough: 0.14, frame: '#0d0d0f', trim: '#d4ad55', fog: ['#0c0c0e', '#2a2b2f'] },
    { id: 'bachngoc', name: 'Bạch Ngọc', tier: 2, desc: 'Cẩm thạch trắng vân xám, nét mực đen.',
      base: ['#f6f6f3', '#e4e4df', '#efefea'], vein: { kind: 'marble', col: '#7d8087', a: 0.4 },
      ink: '#26262a', vig: 0.2, gloss: true, rough: 0.16, frame: '#e9e9e4', trim: '#b8962e', fog: ['#c9cbcf', '#f2f2f0'] },
    { id: 'giaydo', name: 'Giấy Dó cổ', tier: 2, desc: 'Giấy dó ngả vàng, nét bút lông nâu.',
      base: ['#f3e8cd', '#e9d8ae', '#dcc592'], vein: { kind: 'paper', col: '#5a3d12', a: 0.5 },
      ink: '#4a3a22', vig: 0.28, gloss: false, rough: 0.92, frame: '#4a2c16', trim: '#8a6424', fog: ['#dfe8e2', '#b7c7be'] },
    { id: 'hoangdan', name: 'Gỗ Hoàng Đàn', tier: 2, desc: 'Mặt gỗ thớ dài, khắc chìm.',
      base: ['#c99a55', '#b07e3a', '#bf8b46'], vein: { kind: 'wood', col: '#5a3510', a: 0.55 },
      ink: '#3a220a', vig: 0.35, gloss: false, rough: 0.5, frame: '#4e2f14', trim: '#d4ad55', fog: ['#3a2a1a', '#6a5034'] },
    { id: 'ngocbich', name: 'Ngọc Bích', tier: 3, desc: 'Phiến ngọc xanh sâu, vân sương.',
      base: ['#21604d', '#103429', '#1a4b3c'], vein: { kind: 'marble', col: '#c9f0de', a: 0.3 },
      ink: '#e8cd85', vig: 0.5, gloss: true, rough: 0.12, frame: '#0b1f19', trim: '#d4ad55', fog: ['#0b1f19', '#24453a'] },
    { id: 'sonmai', name: 'Sơn Mài Son', tier: 3, desc: 'Sơn mài đỏ son nhiều lớp, chỉ vàng lá.',
      base: ['#86231a', '#560e09', '#741a12'], vein: { kind: 'none', col: '#000', a: 0 },
      ink: '#ecc56a', vig: 0.5, gloss: true, rough: 0.18, frame: '#1a0705', trim: '#ecc56a', fog: ['#1a0705', '#3f120d'] },
    { id: 'dongthau', name: 'Đồng Thau chạm', tier: 4, desc: 'Mặt đồng thau xước mịn, khắc lưới sâu.',
      base: ['#c9a65a', '#8a6a2c', '#b08a42'], vein: { kind: 'wood', col: '#fff2c8', a: 0.35 },
      ink: '#2a1c06', vig: 0.45, gloss: true, rough: 0.32, metal: 0.85, frame: '#2a1c06', trim: '#f6e3a6', fog: ['#2a1c06', '#5a4220'] }
  ];

  // Bộ quân: g = [sáng, giữa, tối] của mặt quân; text = màu chữ; ring = vòng trong
  var pieces = [
    { id: 'ngoc', name: 'Ngọc Trắng · Hắc Thạch', tier: 0, desc: 'Ngọc trắng chữ son, đá đen chữ vàng.',
      red: { g: ['#ffffff', '#eceee9', '#b4b9b1'], text: '#b3261e', hl: 0.7 }, black: { g: ['#55555c', '#1b1b1f', '#050506'], text: '#e6c77a', hl: 0.3 },
      rim: '#e8cd85', rimD: '#8a6a2a', rough: [0.22, 0.16], metal: [0, 0] },
    { id: 'gokhac', name: 'Gỗ khắc cổ', tier: 2, desc: 'Gỗ ngà khắc chữ, viền son và mực.',
      red: { g: ['#fdf6e1', '#ecd8a8', '#c9a96d'], text: '#b3261e', hl: 0.55 }, black: { g: ['#fdf6e1', '#ecd8a8', '#c9a96d'], text: '#1d2b2a', hl: 0.55 },
      rim: '#6b5233', rimD: '#3e2c18', rough: [0.5, 0.5], metal: [0, 0] },
    { id: 'thanhhoa', name: 'Sứ Thanh Hoa', tier: 3, desc: 'Sứ trắng men bóng, chữ son và lam cobalt.',
      red: { g: ['#ffffff', '#f2f5fa', '#c3cedd'], text: '#b3261e', hl: 0.8 }, black: { g: ['#ffffff', '#eef2f9', '#b9c6da'], text: '#1f428f', hl: 0.8 },
      rim: '#2c4f9e', rimD: '#14295a', rough: [0.12, 0.12], metal: [0, 0] },
    { id: 'phithuy', name: 'Mã Não · Phỉ Thúy', tier: 3, desc: 'Mã não đỏ trong, phỉ thúy xanh lục.',
      red: { g: ['#ffb9a8', '#c43f2c', '#6a140e'], text: '#fff1df', hl: 0.55 }, black: { g: ['#b9f2d2', '#3d9d6e', '#0d452c'], text: '#f7f3e4', hl: 0.55 },
      rim: '#e8cd85', rimD: '#8a6a2a', rough: [0.15, 0.15], metal: [0, 0] },
    { id: 'dong', name: 'Đồng Đỏ · Đồng Đen', tier: 3, desc: 'Đồng đúc, chữ nổi, ánh kim.',
      red: { g: ['#f6b28a', '#b8643a', '#6a3016'], text: '#fff0d8', hl: 0.5 }, black: { g: ['#77725f', '#3a382e', '#13120e'], text: '#ecc56a', hl: 0.35 },
      rim: '#ecc56a', rimD: '#6b4a17', rough: [0.35, 0.35], metal: [0.75, 0.75] },
    { id: 'vangbac', name: 'Vàng Ròng · Bạc', tier: 4, desc: 'Vàng ròng chữ son, bạc chữ mực.',
      red: { g: ['#fff4cc', '#deb24e', '#8a6424'], text: '#8e1c13', hl: 0.75 }, black: { g: ['#ffffff', '#babec6', '#5a5e66'], text: '#16161a', hl: 0.75 },
      rim: '#fff3c8', rimD: '#8a6424', rough: [0.24, 0.22], metal: [0.9, 0.9] }
  ];

  // Nền màn chính: sky = [trên, dưới]; mt = 3 lớp núi [đỉnh, chân]; sun = [lõi, rìa]
  var bg = [
    { id: 'thuymac', name: 'Thủy mặc', tier: 0, art: 'img/bg-thuymac.webp', desc: 'Núi mực đen trắng, một mặt trời son.',
      sky: ['#1c1c1f', '#09090a'], mt: [['#6d7074', '#2e3034'], ['#3d3f43', '#17181a'], ['#141416', '#050506']], sun: ['#d9493a', '#8e1c13'], mist: '#ffffff', tree: '#060403' },
    { id: 'binhminh', name: 'Sơn thủy bình minh', tier: 1, art: 'img/bg-binhminh.webp', desc: 'Trời hừng đông, núi tím than.',
      sky: ['#2a1a26', '#b9653f'], mt: [['#6e4a55', '#3a2430'], ['#40252e', '#1b0e14'], ['#160a0e', '#060304']], sun: ['#ffe0a0', '#f08a3c'], mist: '#ffd9b8', tree: '#0a0406' },
    { id: 'trangthu', name: 'Trăng thu', tier: 1, art: 'img/bg-trangthu.webp', desc: 'Đêm xanh, trăng tròn vàng nhạt.',
      sky: ['#0b1424', '#1d2c46'], mt: [['#3c4c66', '#1c2638'], ['#24304a', '#0f1624'], ['#0c111a', '#04060a']], sun: ['#fffbe6', '#d7cfa6'], mist: '#cfe0ff', tree: '#03050a' },
    { id: 'tuyet', name: 'Tuyết Hoàng Sơn', tier: 2, art: 'img/bg-tuyet.webp', desc: 'Đỉnh phủ tuyết, sương bạc.',
      sky: ['#4c5562', '#1e232a'], mt: [['#e4e9ee', '#6c7682'], ['#a3adb8', '#3a424c'], ['#2a3038', '#0b0d10']], sun: ['#f6f8fa', '#c8ced6'], mist: '#ffffff', tree: '#0a0c0f' },
    { id: 'cungdien', name: 'Cung điện đêm', tier: 3, art: 'img/bg-cungdien.webp', desc: 'Mái cung đình và đèn lồng son trong sương.',
      sky: ['#272436', '#0b0b10'], mt: [['#554c63', '#272436'], ['#332a3c', '#16131c'], ['#191622', '#08070d']], sun: ['#e6d7bb', '#91877d'], mist: '#b1a7c6', tree: '#09080c' }
  ];

  // Hiệu ứng ăn quân
  var fx = [
    { id: 'bui', name: 'Bụi đá', tier: 0, desc: 'Bụi đá văng nhẹ.', kind: 'dust', cols: ['#d8d5cc', '#8f8c84'], n: 12 },
    { id: 'muc', name: 'Mực loang', tier: 1, desc: 'Giọt mực tàu bắn tung.', kind: 'ink', cols: ['#050505', '#2a2a2a'], n: 10 },
    { id: 'hoadao', name: 'Hoa đào rơi', tier: 2, desc: 'Cánh đào bay lả tả.', kind: 'petal', cols: ['#ffc6d6', '#f58fb0', '#fff0f4'], n: 14 },
    { id: 'lua', name: 'Lửa son', tier: 3, desc: 'Tàn lửa đỏ vàng bùng lên.', kind: 'spark', cols: ['#fff0a0', '#ffb43a', '#ff5a1f'], n: 18 }
  ];

  var SLOTS = [{ id: 'board', name: 'Mặt bàn', list: board }, { id: 'pieces', name: 'Bộ quân', list: pieces },
    { id: 'bg', name: 'Nền', list: bg }, { id: 'fx', name: 'Hiệu ứng', list: fx }];
  var DEFAULT = { board: 'hacthach', pieces: 'ngoc', bg: 'thuymac', fx: 'bui' };
  SLOTS.forEach(function (s) { s.list.forEach(function (it) { it.slot = s.id; it.price = PRICE[it.tier]; }); });
  function get(slot, id) {
    var s = SLOTS.filter(function (x) { return x.id === slot; })[0]; if (!s) return null;
    return s.list.filter(function (x) { return x.id === id; })[0] || s.list.filter(function (x) { return x.id === DEFAULT[slot]; })[0];
  }
  function item(id) { for (var i = 0; i < SLOTS.length; i++) for (var j = 0; j < SLOTS[i].list.length; j++) if (SLOTS[i].list[j].id === id) return SLOTS[i].list[j]; return null; }
  return { TIER: TIER, PRICE: PRICE, SLOTS: SLOTS, DEFAULT: DEFAULT, get: get, item: item, board: board, pieces: pieces, bg: bg, fx: fx };
});

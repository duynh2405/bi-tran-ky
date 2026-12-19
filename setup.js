/* Bí Trận Kỳ — Bản đồ địa hình (M3) + Mua quân / bày binh (M2). Logic thuần, không đụng DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else root.BTKSetup = factory(root.BTK);
})(typeof self !== 'undefined' ? self : this, function (E) {
  'use strict';

  // ---------- Cấu hình (chỉnh cân bằng tại đây) ----------
  var BUDGET = 100;
  var CFG = { blackBonus: 8 }; // điểm bù cho Đen (đi sau). 19/12: mô phỏng 400 ván/mức: 0→Đỏ 57,5% · 4→56,1% · 8→52,1%
  var PRICE = { K: 0, R: 30, C: 16, H: 13, E: 4, A: 4, P: 3 };

  // ---------- Tướng: nội tại (đổi giá/ngân sách) + chiêu 1 lần (luật chiêu ở engine.js) ----------
  // price: giá riêng khi chọn Tướng này. budget: cộng thêm ngân sách. Chỉnh cân bằng tại đây.
  var GENERALS = [
    { id: 'muusi', name: 'Mưu Sĩ', han: '謀', passive: '+8 quân lương', skill: 'Hoán Vị',
      skillText: 'Đổi chỗ 2 quân nhà khác loại (Xe, Pháo, Mã).', budget: 8 },
    { id: 'manh', name: 'Mãnh Tướng', han: '猛', passive: 'Xe chỉ 28 quân lương', skill: 'Xung Phong',
      skillText: 'Đi 1 nước không ăn quân, rồi đi thêm 1 nước nữa (không ăn Tướng).', price: { R: 28 } },
    { id: 'diasu', name: 'Địa Sư', han: '地', passive: 'Linh Tuyền chỉ cần giữ 2 lượt', skill: 'Dời Núi',
      skillText: 'Đặt 1 Khối Đá vào ô trống ở 4 hàng giữa.' },
    { id: 'thanxa', name: 'Thần Xạ', han: '射', passive: 'Pháo chỉ 13 quân lương', skill: 'Xuyên Sơn',
      skillText: '1 Pháo bắn qua 2 ngòi để ăn quân.', price: { C: 13 } },
    { id: 'ky', name: 'Kỵ Tướng', han: '騎', passive: 'Mã chỉ 11 quân lương', skill: 'Phi Mã',
      skillText: '1 Mã đi một nước không bị cản chân.', price: { H: 11 } },
    { id: 'thietbich', name: 'Thiết Bích', han: '盾', passive: 'Sĩ, Tượng chỉ 2 quân lương', skill: 'Kim Thiền',
      skillText: 'Tướng đổi chỗ với 1 Sĩ nhà để thoát hiểm.', price: { A: 2, E: 2 } }
  ];
  function general(id) { for (var i = 0; i < GENERALS.length; i++) if (GENERALS[i].id === id) return GENERALS[i]; return null; }
  function budgetFor(side, gen) { var g = general(gen); return BUDGET + (side === 1 ? CFG.blackBonus : 0) + (g && g.budget || 0); }
  function priceOf(type, gen) { var g = general(gen); return g && g.price && g.price[type] !== undefined ? g.price[type] : PRICE[type]; }
  var LIMIT = { K: 1, R: 2, C: 4, H: 3, E: 2, A: 2, P: 5 };
  var NAME = { K: 'Tướng', R: 'Xe', C: 'Pháo', H: 'Mã', E: 'Tượng', A: 'Sĩ', P: 'Tốt' };
  var BUYABLE = ['R', 'C', 'H', 'E', 'A', 'P'];

  // ---------- RNG có seed ----------
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = (rand() * (i + 1)) | 0; var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function mirror(i) { return 89 - i; } // xoay 180° (r,c) → (9-r, 8-c)

  // ---------- M3: Bản đồ địa hình ----------
  // 4 ô = 2 cặp đối xứng tâm; mỗi cặp một loại.
  // Tọa độ chọn ở nửa Đen rồi lật sang nửa Đỏ. Phục Địa (bẫy) có ở mọi ván, mỗi bên tự giấu.
  var CLASSIC_TYPES = ['spring', 'fort', 'gate'];
  var MAP_TYPES = CLASSIC_TYPES.concat('marsh');
  function terrainCandidates(type) {
    var out = [], r, c;
    if (type === 'marsh') {
      for (c = 0; c < 9; c++) out.push(E.idx(4, c));
    } else if (type === 'fort') {
      for (r = 3; r <= 4; r++) for (c = 0; c < 9; c++) out.push(E.idx(r, c));
    } else if (type === 'gate') {
      for (r = 2; r <= 3; r++) for (c = 0; c < 9; c++) if (!(r === 2 && c >= 3 && c <= 5)) out.push(E.idx(r, c));
    }
    if (type === 'mountain') {
      for (r = 2; r <= 3; r++) for (c = 0; c < 9; c++) if (!(r === 2 && c >= 3 && c <= 5)) out.push(E.idx(r, c));
    } else if (type === 'bridge') {
      for (c = 1; c <= 7; c++) out.push(E.idx(4, c));
    } else if (type === 'tomb') {
      for (r = 3; r <= 4; r++) for (c = 0; c < 9; c++) out.push(E.idx(r, c));
    } else if (type === 'spring') {
      for (r = 3; r <= 4; r++) for (c = 2; c <= 6; c++) out.push(E.idx(r, c));
    }
    return out;
  }
  function generateTerrain(seed, pool) {
    var rand = rng(seed), types = shuffle(pool, rand).slice(0, 2);
    var used = {}, out = [];
    types.forEach(function (type) {
      var cands = terrainCandidates(type).filter(function (i) { return !used[i] && !used[mirror(i)] && i !== mirror(i); });
      var i = cands[(rand() * cands.length) | 0];
      used[i] = used[mirror(i)] = true;
      [i, mirror(i)].forEach(function (k) { out.push({ r: (k / 9) | 0, c: k % 9, type: type }); });
    });
    return out;
  }
  function generateMap(seed) { return generateTerrain(seed, MAP_TYPES); }
  function generateClassicMap(seed) { return generateTerrain(seed, CLASSIC_TYPES); }
  // Chỉ dùng trong phép đo: thay một cặp, giữ nguyên cả bốn tọa độ của bản đối chứng.
  function generateMarshTrial(seed) {
    var out = generateClassicMap(seed), rand = rng(seed ^ 0x50a1e);
    var replaced = out[rand() < 0.5 ? 0 : 2].type;
    out.forEach(function (tile) { if (tile.type === replaced) tile.type = 'marsh'; });
    return out;
  }
  function randomSeed() { return (Math.random() * 4294967296) >>> 0; }

  // ---------- M2: Vùng đặt & hợp lệ ----------
  function inZone(side, r) { return side === 0 ? (r >= 6 && r <= 9) : (r >= 0 && r <= 3); }
  var E_CELLS = [E.idx(9, 2), E.idx(9, 6), E.idx(7, 0), E.idx(7, 4), E.idx(7, 8)]; // Tượng Đỏ
  function validCell(side, type, i) {
    var r = (i / 9) | 0, c = i % 9;
    if (!inZone(side, r)) return false;
    if (type === 'K' || type === 'A') return E.inPalaceCell(side, r, c);
    if (type === 'E') return E_CELLS.map(function (x) { return side === 0 ? x : mirror(x); }).indexOf(i) >= 0;
    if (type === 'P') return r === (side === 0 ? 6 : 3);
    return true;
  }
  function counts(items) {
    var n = { K: 0, R: 0, C: 0, H: 0, E: 0, A: 0, P: 0 };
    Object.keys(items).forEach(function (k) { n[items[k]]++; });
    return n;
  }
  function cost(items, gen) {
    var s = 0; Object.keys(items).forEach(function (k) { s += priceOf(items[k], gen); }); return s;
  }
  function remaining(items, side, gen) { return budgetFor(side || 0, gen) - cost(items, gen); }
  function defaultItems(side) { var o = {}; o[side === 0 ? E.idx(9, 4) : E.idx(0, 4)] = 'K'; return o; }

  // Lý do không đặt được (null nếu được). `ignore` = ô đang cầm lên để dời.
  function whyNot(side, items, type, i, ignore, gen) {
    var it = items;
    if (ignore !== undefined && ignore !== null) { it = Object.assign({}, items); delete it[ignore]; }
    if (it[i]) return 'Ô đã có quân';
    if (!validCell(side, type, i)) return 'Không đặt được ' + NAME[type] + ' ở ô này';
    if (ignore === undefined || ignore === null || items[ignore] !== type) {
      if (counts(it)[type] >= LIMIT[type]) return 'Tối đa ' + LIMIT[type] + ' ' + NAME[type];
      if (remaining(it, side, gen) < priceOf(type, gen)) return 'Không đủ quân lương';
    }
    return null;
  }
  function validate(side, items, gen) {
    var errs = [], n = counts(items), c;
    if (n.K !== 1) errs.push('Cần đúng 1 Tướng trong Cửu cung');
    if (cost(items, gen) > budgetFor(side, gen)) errs.push('Vượt ngân sách ' + budgetFor(side, gen) + ' quân lương');
    Object.keys(LIMIT).forEach(function (t) { if (n[t] > LIMIT[t]) errs.push('Quá số lượng ' + NAME[t]); });
    Object.keys(items).forEach(function (k) { if (!validCell(side, items[k], +k)) errs.push('Quân ' + NAME[items[k]] + ' đặt sai ô'); });
    if (n.A + n.E < 1) errs.push('Cần mua ít nhất 1 Sĩ hoặc 1 Tượng');
    var kIdx = -1;
    Object.keys(items).forEach(function (k) { if (items[k] === 'K') kIdx = +k; });
    if (kIdx >= 0) {
      var blocked = Object.keys(items).some(function (k) { return items[k] !== 'K' && (+k) % 9 === kIdx % 9; });
      if (!blocked) errs.push('Cột của Tướng cần ít nhất 1 quân nhà đứng chắn (tránh lộ mặt Tướng ngay đầu ván)');
    }
    return { ok: errs.length === 0, errors: errs, cost: cost(items, gen), left: remaining(items, side, gen) };
  }
  function allCells(side, type) {
    var out = [];
    for (var i = 0; i < 90; i++) if (validCell(side, type, i)) out.push(i);
    return out;
  }

  // ---------- Đội hình mẫu (viết cho Đỏ, Đen lật đối xứng) ----------
  function P(list) { var o = {}; list.forEach(function (x) { o[E.idx(x[1], x[2])] = x[0]; }); return o; }
  var PRESETS = [
    { id: 'balanced', name: 'Cân bằng', note: 'Xe, Pháo, hai Mã, đủ Sĩ Tượng', items: P([
        ['K', 9, 4], ['A', 9, 3], ['A', 9, 5], ['E', 9, 2], ['E', 9, 6], ['R', 9, 0], ['H', 9, 1], ['H', 9, 7], ['C', 7, 1], ['P', 6, 4], ['P', 6, 2], ['P', 6, 6]]) },
    { id: 'cannons', name: 'Liên hoàn Pháo', note: '4 Pháo + 1 Xe, phòng thủ mỏng', items: P([
        ['K', 9, 4], ['A', 8, 4], ['R', 9, 0], ['C', 7, 1], ['C', 7, 7], ['C', 8, 2], ['C', 8, 6]]) },
    { id: 'beasts', name: 'Mãnh thú vượt sông', note: '3 Mã + Xe + Pháo xông lên', items: P([
        ['K', 9, 4], ['A', 8, 4], ['E', 9, 2], ['R', 9, 0], ['C', 7, 7], ['H', 6, 2], ['H', 6, 6], ['H', 7, 4], ['P', 6, 0], ['P', 6, 8]]) }
  ];
  function mirrorItems(items) { var o = {}; Object.keys(items).forEach(function (k) { o[mirror(+k)] = items[k]; }); return o; }
  function presetItems(side, id) {
    var p = PRESETS.filter(function (x) { return x.id === id; })[0];
    return side === 0 ? Object.assign({}, p.items) : mirrorItems(p.items);
  }

  // ---------- Ngẫu nhiên ----------
  function randomSetup(side, rand, gen) {
    rand = rand || Math.random;
    for (var attempt = 0; attempt < 200; attempt++) {
      var items = defaultItems(side), W = { R: 3, C: 3, H: 3, E: 1.2, A: 1.2, P: 2 };
      var first = rand() < .5 ? 'A' : 'E', ok = true;
      var order = [first];
      // chọn danh sách mua
      var n = { K: 1, R: 0, C: 0, H: 0, E: 0, A: 0, P: 0 }, left = budgetFor(side, gen);
      n[first]++; left -= priceOf(first, gen);
      for (;;) {
        var opts = BUYABLE.filter(function (t) { return n[t] < LIMIT[t] && priceOf(t, gen) <= left; });
        if (!opts.length) break;
        var tot = 0; opts.forEach(function (t) { tot += W[t]; });
        var x = rand() * tot, pick = opts[0];
        for (var q = 0; q < opts.length; q++) { x -= W[opts[q]]; if (x <= 0) { pick = opts[q]; break; } }
        n[pick]++; left -= priceOf(pick, gen);
        if (left < 6 && rand() < .5) break;
      }
      // đặt: quân hạn chế vị trí trước
      var seq = [];
      ['A', 'E', 'P', 'R', 'C', 'H'].forEach(function (t) { for (var k = 0; k < n[t]; k++) seq.push(t); });
      for (var s = 0; s < seq.length && ok; s++) {
        var cells = shuffle(allCells(side, seq[s]), rand).filter(function (i) { return !items[i]; });
        if (!cells.length) { ok = false; break; }
        items[cells[0]] = seq[s];
      }
      if (ok && validate(side, items, gen).ok) return items;
    }
    return presetItems(side, 'balanced');
  }

  // ---------- Phục Địa: mỗi bên giấu 1 bẫy ngay bờ sông phía địch ----------
  // Đỏ đặt ở hàng 4 (sân Đen), Đen đặt ở hàng 5 (sân Đỏ). Hai hàng này không ai xếp quân được.
  function trapRow(side) { return side === 0 ? 4 : 5; }
  // terrain (tùy chọn): bỏ các ô có địa hình
  function onTerrain(terrain, i) { return !!terrain && terrain.some(function (t) { return E.idx(t.r, t.c) === i; }); }
  function validTrap(side, i, terrain) { return ((i / 9) | 0) === trapRow(side) && !onTerrain(terrain, i); }
  function trapCells(side, terrain) { var o = []; for (var c = 0; c < 9; c++) { var i = E.idx(trapRow(side), c); if (!onTerrain(terrain, i)) o.push(i); } return o; }
  function randomTrap(side, rand, terrain) { rand = rand || Math.random; var cs = trapCells(side, terrain); return cs[(rand() * cs.length) | 0]; }

  // ---------- Dựng trạng thái ván ----------
  // gens: [idĐỏ, idĐen] (tùy chọn) — bật chiêu Tướng trong ván
  // traps: [ô bẫy của Đỏ, ô bẫy của Đen] (tùy chọn)
  function buildState(redItems, blackItems, terrain, gens, traps) {
    var g = [];
    for (var r = 0; r < 10; r++) g.push('.........'.split(''));
    Object.keys(redItems).forEach(function (k) { g[(k / 9) | 0][k % 9] = redItems[k]; });
    Object.keys(blackItems).forEach(function (k) { g[(k / 9) | 0][k % 9] = blackItems[k].toLowerCase(); });
    var st = E.fromRows(g.map(function (x) { return x.join(''); }), 0, terrain);
    if (gens && (gens[0] || gens[1])) st.gen = [gens[0] || null, gens[1] || null];
    if (traps) st.traps = [traps[0] === undefined || traps[0] === null ? -1 : traps[0], traps[1] === undefined || traps[1] === null ? -1 : traps[1]];
    return st;
  }

  return {
    BUDGET: BUDGET, CFG: CFG, budgetFor: budgetFor, GENERALS: GENERALS, general: general, priceOf: priceOf, PRICE: PRICE, LIMIT: LIMIT, NAME: NAME, BUYABLE: BUYABLE, PRESETS: PRESETS,
    MAP_TYPES: MAP_TYPES, trapRow: trapRow, validTrap: validTrap, trapCells: trapCells, randomTrap: randomTrap,
    rng: rng, mirror: mirror, mirrorItems: mirrorItems, generateMap: generateMap, generateClassicMap: generateClassicMap,
    generateMarshTrial: generateMarshTrial, randomSeed: randomSeed,
    inZone: inZone, validCell: validCell, counts: counts, cost: cost, remaining: remaining,
    defaultItems: defaultItems, whyNot: whyNot, validate: validate, allCells: allCells,
    presetItems: presetItems, randomSetup: randomSetup, buildState: buildState
  };
});

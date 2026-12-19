/* Bí Trận Kỳ — Bản đồ địa hình (M3) + Mua quân / bày binh (M2). Logic thuần, không đụng DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else root.BTKSetup = factory(root.BTK);
})(typeof self !== 'undefined' ? self : this, function (E) {
  'use strict';

  // ---------- Cấu hình (chỉnh cân bằng tại đây) ----------
  var BUDGET = 100;
  var CFG = { blackBonus: 8 }; // điểm bù cho Đen (đi sau). 19/12: mô phỏng 400 ván/mức: 0→Đỏ 57,5% · 4→56,1% · 8→52,1%
  function budgetFor(side) { return BUDGET + (side === 1 ? CFG.blackBonus : 0); }
  var PRICE = { K: 0, R: 30, C: 16, H: 13, E: 4, A: 4, P: 3 };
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
  // 4 ô = 2 cặp đối xứng tâm; mỗi cặp một loại. Tọa độ chọn ở nửa Đen rồi lật sang nửa Đỏ.
  function terrainCandidates(type) {
    var out = [], r, c;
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
  function generateMap(seed) {
    var rand = rng(seed), types = shuffle(['mountain', 'bridge', 'tomb', 'spring'], rand).slice(0, 2);
    var used = {}, out = [];
    types.forEach(function (type) {
      var cands = terrainCandidates(type).filter(function (i) { return !used[i] && !used[mirror(i)] && i !== mirror(i); });
      var i = cands[(rand() * cands.length) | 0];
      used[i] = used[mirror(i)] = true;
      [i, mirror(i)].forEach(function (k) { out.push({ r: (k / 9) | 0, c: k % 9, type: type }); });
    });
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
  function cost(items) {
    var s = 0; Object.keys(items).forEach(function (k) { s += PRICE[items[k]]; }); return s;
  }
  function remaining(items, side) { return budgetFor(side || 0) - cost(items); }
  function defaultItems(side) { var o = {}; o[side === 0 ? E.idx(9, 4) : E.idx(0, 4)] = 'K'; return o; }

  // Lý do không đặt được (null nếu được). `ignore` = ô đang cầm lên để dời.
  function whyNot(side, items, type, i, ignore) {
    var it = items;
    if (ignore !== undefined && ignore !== null) { it = Object.assign({}, items); delete it[ignore]; }
    if (it[i]) return 'Ô đã có quân';
    if (!validCell(side, type, i)) return 'Không đặt được ' + NAME[type] + ' ở ô này';
    if (ignore === undefined || ignore === null || items[ignore] !== type) {
      if (counts(it)[type] >= LIMIT[type]) return 'Tối đa ' + LIMIT[type] + ' ' + NAME[type];
      if (remaining(it, side) < PRICE[type]) return 'Không đủ điểm';
    }
    return null;
  }
  function validate(side, items) {
    var errs = [], n = counts(items), c;
    if (n.K !== 1) errs.push('Cần đúng 1 Tướng trong Cửu cung');
    if (cost(items) > budgetFor(side)) errs.push('Vượt ngân sách ' + budgetFor(side) + ' điểm');
    Object.keys(LIMIT).forEach(function (t) { if (n[t] > LIMIT[t]) errs.push('Quá số lượng ' + NAME[t]); });
    Object.keys(items).forEach(function (k) { if (!validCell(side, items[k], +k)) errs.push('Quân ' + NAME[items[k]] + ' đặt sai ô'); });
    if (n.A + n.E < 1) errs.push('Cần mua ít nhất 1 Sĩ hoặc 1 Tượng');
    var kIdx = -1;
    Object.keys(items).forEach(function (k) { if (items[k] === 'K') kIdx = +k; });
    if (kIdx >= 0) {
      var blocked = Object.keys(items).some(function (k) { return items[k] !== 'K' && (+k) % 9 === kIdx % 9; });
      if (!blocked) errs.push('Cột của Tướng cần ít nhất 1 quân nhà đứng chắn (tránh lộ mặt Tướng ngay đầu ván)');
    }
    return { ok: errs.length === 0, errors: errs, cost: cost(items), left: remaining(items, side) };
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
  function randomSetup(side, rand) {
    rand = rand || Math.random;
    for (var attempt = 0; attempt < 200; attempt++) {
      var items = defaultItems(side), W = { R: 3, C: 3, H: 3, E: 1.2, A: 1.2, P: 2 };
      var first = rand() < .5 ? 'A' : 'E', ok = true;
      var order = [first];
      // chọn danh sách mua
      var n = { K: 1, R: 0, C: 0, H: 0, E: 0, A: 0, P: 0 }, left = budgetFor(side);
      n[first]++; left -= PRICE[first];
      for (;;) {
        var opts = BUYABLE.filter(function (t) { return n[t] < LIMIT[t] && PRICE[t] <= left; });
        if (!opts.length) break;
        var tot = 0; opts.forEach(function (t) { tot += W[t]; });
        var x = rand() * tot, pick = opts[0];
        for (var q = 0; q < opts.length; q++) { x -= W[opts[q]]; if (x <= 0) { pick = opts[q]; break; } }
        n[pick]++; left -= PRICE[pick];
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
      if (ok && validate(side, items).ok) return items;
    }
    return presetItems(side, 'balanced');
  }

  // ---------- Dựng trạng thái ván ----------
  function buildState(redItems, blackItems, terrain) {
    var g = [];
    for (var r = 0; r < 10; r++) g.push('.........'.split(''));
    Object.keys(redItems).forEach(function (k) { g[(k / 9) | 0][k % 9] = redItems[k]; });
    Object.keys(blackItems).forEach(function (k) { g[(k / 9) | 0][k % 9] = blackItems[k].toLowerCase(); });
    return E.fromRows(g.map(function (x) { return x.join(''); }), 0, terrain);
  }

  return {
    BUDGET: BUDGET, CFG: CFG, budgetFor: budgetFor, PRICE: PRICE, LIMIT: LIMIT, NAME: NAME, BUYABLE: BUYABLE, PRESETS: PRESETS,
    rng: rng, mirror: mirror, mirrorItems: mirrorItems, generateMap: generateMap, randomSeed: randomSeed,
    inZone: inZone, validCell: validCell, counts: counts, cost: cost, remaining: remaining,
    defaultItems: defaultItems, whyNot: whyNot, validate: validate, allCells: allCells,
    presetItems: presetItems, randomSetup: randomSetup, buildState: buildState
  };
});

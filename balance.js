/* Mô phỏng cân bằng: AI đánh AI. Dùng: node balance.js <chế độ> <số ván> <seed đầu> [độ sâu] [giới hạn nước]
 *   arch : giải đấu vòng tròn giữa các đội hình mẫu (mỗi cặp đổi màu)
 *   rand : đội hình ngẫu nhiên hợp lệ hai bên (để hồi quy giá quân)
 *   gen  : mỗi bên một Tướng (xoay vòng 36 cặp), đội hình ngẫu nhiên theo giá của Tướng đó
 * In mỗi ván một dòng JSON. */
'use strict';
const E = require('./engine.js'), SU = require('./setup.js'), AI = require('./ai.js');
const mode = process.argv[2] || 'arch', games = +process.argv[3] || 10, seed0 = +process.argv[4] || 1;
const depth = +process.argv[5] || 2, maxPlies = +process.argv[6] || 160;

function P(list) { const o = {}; list.forEach(x => { o[E.idx(x[1], x[2])] = x[0]; }); return o; }
// Bảng giá thử: BTK_PRICE='{"R":32,...}' ghi đè giá khi mô phỏng (không đổi setup.js)
if (process.env.BTK_PRICE) Object.assign(SU.PRICE, JSON.parse(process.env.BTK_PRICE));
if (process.env.BTK_BONUS) SU.CFG.blackBonus = +process.env.BTK_BONUS;
if (process.env.BTK_LIMIT) Object.assign(SU.LIMIT, JSON.parse(process.env.BTK_LIMIT));

// Đội hình giải đấu: danh sách theo thứ tự ưu tiên (viết cho Đỏ, Đen lật đối xứng).
// fit() lấy lần lượt từng quân nếu còn đủ điểm, nên chạy được với mọi bảng giá.
const LISTS = {
  'Cân bằng': [['K', 9, 4], ['A', 9, 3], ['P', 6, 4], ['R', 9, 0], ['C', 7, 1], ['H', 9, 1], ['H', 9, 7], ['E', 9, 2], ['E', 9, 6], ['A', 9, 5]],
  'Liên hoàn Pháo': [['K', 9, 4], ['A', 8, 4], ['R', 9, 0], ['C', 7, 1], ['C', 7, 7], ['C', 8, 2], ['C', 8, 6]],
  'Mãnh thú': [['K', 9, 4], ['A', 8, 4], ['R', 9, 0], ['C', 7, 7], ['H', 6, 2], ['H', 6, 6], ['H', 7, 4], ['E', 9, 2]],
  '2Xe+2Pháo': [['K', 9, 4], ['A', 8, 4], ['R', 9, 0], ['R', 9, 8], ['C', 7, 1], ['C', 7, 7], ['P', 6, 2], ['P', 6, 6]],
  'Rùa (Sĩ Tượng+Tốt)': [['K', 9, 4], ['A', 9, 3], ['P', 6, 4], ['A', 9, 5], ['E', 9, 2], ['E', 9, 6], ['R', 9, 0], ['H', 9, 1], ['C', 7, 1], ['P', 6, 0], ['P', 6, 2], ['P', 6, 6], ['P', 6, 8]],
  '3Mã+Pháo': [['K', 9, 4], ['A', 8, 4], ['H', 9, 1], ['H', 9, 7], ['H', 7, 4], ['C', 7, 1], ['C', 7, 7], ['C', 8, 6], ['P', 6, 2]]
};
function fit(list) {
  const items = {}; let left = SU.BUDGET;
  list.forEach(x => { const pr = SU.PRICE[x[0]]; if (pr <= left) { items[E.idx(x[1], x[2])] = x[0]; left -= pr; } });
  return items;
}
const ARCH = {};
Object.keys(LISTS).forEach(k => { ARCH[k] = fit(LISTS[k]); const v = SU.validate(0, ARCH[k]); if (!v.ok) throw new Error(k + ': ' + v.errors.join(';')); });

function playGame(redItems, blackItems, mapSeed, rnd, gens) {
  const g = new E.Game(SU.buildState(redItems, blackItems, SU.generateMap(mapSeed), gens, [SU.randomTrap(0, rnd, SU.generateMap(mapSeed)), SU.randomTrap(1, rnd, SU.generateMap(mapSeed))]));
  let res = null, n = 0;
  while (!res && n < maxPlies) {
    const m = AI.chooseMove(g.state, 'medium', rnd, { depth: depth, ms: 4000, seen: g.keys });
    if (!m) break;
    res = g.play(m); n++;
  }
  if (!res) { // hết giới hạn: xét vật chất
    const ev = AI.evaluate(g.state, 0);
    res = { winner: Math.abs(ev) < 60 ? null : (ev > 0 ? 0 : 1), reason: 'cap' };
  }
  return { winner: res.winner, reason: res.reason, plies: n, used: g.state.used };
}
function summary(items) { return SU.counts(items); }

const names = Object.keys(ARCH);
for (let i = 0; i < games; i++) {
  const seed = seed0 + i, rnd = SU.rng(seed * 31 + 7);
  let red, black, tag = {}, gens = null;
  if (mode === 'arch') {
    const k = i % (names.length * names.length), A = names[k % names.length], B = names[(k / names.length) | 0];
    red = ARCH[A]; black = SU.mirrorItems(ARCH[B]); tag = { red: A, black: B };
  } else if (mode === 'gen') {
    const ids = SU.GENERALS.map(x => x.id), k = (seed - 1) % 36;
    gens = [ids[k % 6], ids[(k / 6) | 0]];
    red = SU.randomSetup(0, rnd, gens[0]); black = SU.randomSetup(1, rnd, gens[1]);
    tag = { rg: gens[0], bg: gens[1] };
  } else {
    red = SU.randomSetup(0, rnd); black = SU.randomSetup(1, rnd);
    tag = { rc: summary(red), bc: summary(black), rcost: SU.cost(red), bcost: SU.cost(black) };
  }
  const t0 = Date.now(), r = playGame(red, black, seed, rnd, gens);
  if (gens) tag.used = r.used;
  console.log(JSON.stringify(Object.assign({ seed: seed, w: r.winner, why: r.reason, plies: r.plies, ms: Date.now() - t0 }, tag)));
}

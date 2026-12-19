/* So mức AI: node tools/levelsim.js <số ván> <mức A> <mức B> [seed]
 * Mỗi ván bản đồ, Tướng, đội hình, bẫy ngẫu nhiên; A và B đổi màu luân phiên. Kết quả tính theo A. */
'use strict';
const E = require('../engine.js'), SU = require('../setup.js'), AI = require('../ai.js');
function rngOf(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const N = +process.argv[2] || 10, A = process.argv[3] || 'hard', B = process.argv[4] || 'medium', seed0 = +process.argv[5] || 7;
const MS = +process.env.MS || 1; // hệ số thời gian (1 = như trong game: Vừa 1,5 s, Khó 2,8 s)
const OPT = { easy: {}, medium: { ms: 1500 * MS }, hard: { ms: 2800 * MS } };
let w = 0, d = 0, l = 0, plies = 0;
for (let g = 0; g < N; g++) {
  const rnd = rngOf(seed0 + g * 101), aRed = g % 2 === 0, lv = aRed ? [A, B] : [B, A];
  const map = SU.generateMap((rnd() * 1e9) | 0), gens = [AI.chooseGeneral(rnd), AI.chooseGeneral(rnd)];
  const items = [AI.chooseSetup(0, lv[0], rnd, gens[0]), AI.chooseSetup(1, lv[1], rnd, gens[1])];
  const game = new E.Game(SU.buildState(items[0], items[1], map, gens, [SU.randomTrap(0, rnd, map), SU.randomTrap(1, rnd, map)]));
  let res = null, n = 0;
  while (!res && n < 200) {
    const st = game.state, L = lv[st.turn];
    const mv = AI.chooseMove(st, L, rnd, Object.assign({ seen: game.keys }, OPT[L]));
    if (!mv) break; res = game.play(mv); n++;
  }
  if (!res) { const ev = AI.evaluate(game.state, 0); res = { winner: Math.abs(ev) < 60 ? null : ev > 0 ? 0 : 1 }; }
  plies += n; const aSide = aRed ? 0 : 1;
  if (res.winner === null) d++; else if (res.winner === aSide) w++; else l++;
  console.log(`ván ${g + 1}: ${A} cầm ${aRed ? 'Đỏ' : 'Đen'} → ${res.winner === null ? 'hòa' : res.winner === aSide ? A + ' thắng' : B + ' thắng'} (${n} nước)`);
}
console.log(`== ${A} vs ${B}: thắng ${w} · hòa ${d} · thua ${l} / ${N} · điểm ${((w + d / 2) / N * 100).toFixed(0)}% · TB ${Math.round(plies / N)} nước`);

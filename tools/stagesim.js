/* Đo độ khó trận dàn sẵn Viễn Chinh: Đỏ (AI Vừa, đại diện người chơi khá) đấu Đen ở cấp của ải.
 *  node tools/stagesim.js <số ván mỗi ải> [id ải,...]
 */
'use strict';
const E = require('../engine.js'), AI = require('../ai.js'), AD = require('../adventure.js');
function rngOf(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const games = +process.argv[2] || 6, only = process.argv[3] ? process.argv[3].split(',') : null;
for (const s of AD.STAGES.filter(s => s.kind === 'battle' && (!only || only.includes(s.id)))) {
  let w = 0, d = 0, l = 0, plies = 0;
  for (let g = 0; g < games; g++) {
    const rnd = rngOf(1000 + g * 77), game = new E.Game(AD.stageBoard(s)), seen = {};
    let over = null, n = 0;
    while (!over && n < 240) {
      const st = game.state, red = st.turn === 0;
      const mv = red ? AI.chooseMove(st, 'medium', rnd, { depth: 2, ms: 400, seen })
                     : AI.chooseMove(st, s.level, rnd, { depth: 2, ms: 400, seen });
      if (!mv) break;
      over = game.play(mv); n++;
      const k = E.positionKey(game.state); seen[k] = (seen[k] || 0) + 1;
    }
    plies += n;
    if (over && over.winner === 0) w++; else if (over && over.winner === 1) l++; else d++;
  }
  console.log(`${s.id} ${s.name.padEnd(10)} [${s.level}] Đỏ thắng ${w}/${games} · hòa ${d} · thua ${l} · TB ${Math.round(plies / games / 2)} nước`);
}

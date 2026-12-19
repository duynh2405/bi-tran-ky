/* Phòng thí nghiệm ải Viễn Chinh.
 *  node tools/stagelab.js gen <số thế cần> <N nước> <seed> [terrain]   — sinh thế "chiếu hết trong N nước", đáp án nước đầu duy nhất
 *  node tools/stagelab.js check                                        — kiểm mọi ải phá thế trong adventure.js
 * Giải: Đỏ (0) tấn công, Đen phòng thủ mọi cách. Tính cả nước thưởng (lượt không đổi), chiêu, địa hình.
 */
'use strict';
const E = require('../engine.js');

let nodes = 0;
// Đỏ thắng trong n nước của Đỏ (tính từ thế st)?
function mateIn(st, n, memo) {
  nodes++;
  const s = E.status(st);
  if (s.over) return s.winner === 0;
  if (st.turn === 0 && n === 0) return false;
  const key = E.positionKey(st) + '#' + n;
  if (memo.has(key)) return memo.get(key);
  const ms = E.legalMoves(st);
  let res;
  if (st.turn === 0) {
    res = false;
    for (const m of ms) { if (mateIn(E.applyMove(st, m), n - 1, memo)) { res = true; break; } }
  } else {
    res = true;
    for (const m of ms) { if (!mateIn(E.applyMove(st, m), n, memo)) { res = false; break; } }
  }
  memo.set(key, res);
  return res;
}
// các nước đầu của Đỏ dẫn tới chiếu hết trong n
function solutions(st, n) {
  const memo = new Map(), out = [];
  for (const m of E.legalMoves(st)) if (mateIn(E.applyMove(st, m), n - 1, memo)) out.push(m);
  return out;
}
function exactMate(st, n) { // có hết trong n, không hết trong n-1
  return solutions(st, n).length > 0 && (n === 1 || solutions(st, n - 1).length === 0);
}

function rngOf(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

// ---------- sinh thế ----------
const PAL_B = [[0, 3], [0, 4], [0, 5], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5]];
const PAL_R = [[9, 3], [9, 4], [9, 5], [8, 3], [8, 4], [8, 5], [7, 3], [7, 4], [7, 5]];
function randomPos(rnd, terrKind) {
  for (let tries = 0; tries < 200; tries++) {
    const g = Array.from({ length: 10 }, () => Array(9).fill('.'));
    const free = (r, c) => g[r][c] === '.';
    const put = (ch, r, c) => { if (r < 0 || r > 9 || c < 0 || c > 8 || !free(r, c)) return false; g[r][c] = ch; return true; };
    const pick = a => a[(rnd() * a.length) | 0];
    let [kr, kc] = pick(PAL_B.filter(p => p[0] <= 1)); put('k', kr, kc);
    let [Kr, Kc] = pick(PAL_R.filter(p => p[0] >= 8)); put('K', Kr, Kc);
    // phòng thủ đen: 1-3 quân trong cung / gần cung
    const defs = 1 + ((rnd() * 3) | 0);
    for (let i = 0; i < defs; i++) {
      const t = pick(['a', 'a', 'e', 'p', 'h', 'r', 'c']);
      if (t === 'a') { const p = pick([[0, 3], [0, 5], [1, 4], [2, 3], [2, 5]]); put('a', p[0], p[1]); }
      else if (t === 'e') { const p = pick([[0, 2], [0, 6], [2, 0], [2, 4], [2, 8], [4, 2], [4, 6]]); put('e', p[0], p[1]); }
      else if (t === 'p') put('p', 5 + ((rnd() * 4) | 0), (rnd() * 9) | 0);
      else put(t, (rnd() * 5) | 0, (rnd() * 9) | 0);
    }
    // tấn công đỏ: 2-3 quân
    const atk = 2 + ((rnd() * 2) | 0);
    for (let i = 0; i < atk; i++) {
      const t = pick(['R', 'R', 'C', 'C', 'H', 'H', 'P']);
      if (t === 'P') put('P', (rnd() * 4) | 0, (rnd() * 9) | 0);
      else put(t, (rnd() * 8) | 0, (rnd() * 9) | 0);
    }
    const terr = [];
    if (terrKind) {
      for (const k of terrKind.split(',')) {
        if (k === 'gate') { // cổng A sát cung đen, cổng B dưới một quân đỏ (hàng 6-7)
          const A = pick([[2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [3, 5]].filter(p => free(p[0], p[1])));
          const B = pick([6, 7].flatMap(r => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(c => [r, c])).filter(p => free(p[0], p[1])));
          if (!A || !B) continue;
          g[B[0]][B[1]] = pick(['H', 'R', 'C', 'H']);
          terr.push({ r: A[0], c: A[1], type: 'gate' }, { r: B[0], c: B[1], type: 'gate' });
        } else if (k === 'fort') { // thành dưới một quân đen hàng 3-6, hoặc trên đường tới cung
          const cand = [];
          for (let r = 3; r <= 6; r++) for (let c = 0; c < 9; c++) if (g[r][c] !== '.' && g[r][c] === g[r][c].toLowerCase()) cand.push([r, c]);
          const P = cand.length ? pick(cand) : [3 + ((rnd() * 4) | 0), (rnd() * 9) | 0];
          terr.push({ r: P[0], c: P[1], type: 'fort' });
          if (!cand.length && free(P[0], P[1])) g[P[0]][P[1]] = pick(['r', 'c', 'h', 'a']) === 'a' ? 'p' : pick(['r', 'c', 'h']);
        } else if (k === 'marsh') {
          terr.push({ r: pick([4, 5]), c: (rnd() * 9) | 0, type: 'marsh' }, { r: pick([4, 5]), c: (rnd() * 9) | 0, type: 'marsh' });
        }
      }
    }
    const rows = g.map(r => r.join(''));
    const st = E.fromRows(rows, 0, terr, { n: 20 });
    if (E.status(st).over) continue;
    if (E.inCheck(st, 0) || E.inCheck(st, 1)) continue;
    return { rows, terr, st };
  }
  return null;
}
function mvTxt(m) { const a = E.rc(m.from), b = E.rc(m.to); return `${a[0]},${a[1]}->${b[0]},${b[1]}${m.skill ? '(' + m.skill + ')' : ''}`; }

function gen(want, n, seed, terrKind) {
  const rnd = rngOf(seed); const found = []; let tried = 0;
  const t0 = Date.now();
  while (found.length < want && Date.now() - t0 < 20 * 60e3) {
    const p = randomPos(rnd, terrKind); if (!p) continue; tried++;
    nodes = 0;
    const sol = solutions(p.st, n);
    if (sol.length !== 1) continue;
    if (n > 1 && solutions(p.st, n - 1).length) continue;
    // đáp án không phải "ăn quân miễn phí" vô vị: nước đầu không ăn Xe
    let usesTerrain = false;
    if (p.terr.length) { const bare = E.fromRows(p.rows, 0, [], { n: 20 }); usesTerrain = !(E.status(bare).over) && solutions(bare, n).length === 0; }
    if (terrKind && !usesTerrain) continue;
    const pieces = p.rows.join('').replace(/\./g, '').length;
    found.push({ rows: p.rows, terrain: p.terr, n, first: mvTxt(sol[0]), usesTerrain, pieces });
    console.log(JSON.stringify(found[found.length - 1]));
  }
  console.error(`thử ${tried} thế, được ${found.length}`);
}

function check() {
  const AD = require('../adventure.js');
  let bad = 0;
  for (const s of AD.STAGES.filter(s => s.kind === 'puzzle')) {
    const st = AD.stageBoard(s);
    const sol = solutions(st, s.moves), shorter = s.moves > 1 ? solutions(st, s.moves - 1).length : 0;
    const ok = sol.length >= 1 && !shorter;
    if (!ok) bad++;
    console.log(`${ok ? 'ok ' : 'LỖI'} ${s.id}: chiếu hết trong ${s.moves}, ${sol.length} nước đầu thắng (${sol.map(mvTxt).join(' ')})`);
  }
  process.exit(bad ? 1 : 0);
}

module.exports = { mateIn, solutions, exactMate };
if (require.main === module) {
  const [cmd, a, b, c, d] = process.argv.slice(2);
  if (cmd === 'gen') gen(+a || 3, +b || 2, +c || 1, d);
  else if (cmd === 'check') check();
}

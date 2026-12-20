/* Bộ kiểm tra engine Bí Trận Kỳ. Chạy: node selftest.js   (thêm --deep để chạy perft độ sâu 4) */
'use strict';
const E = require('./engine.js');
const at = E.idx;
let pass = 0, fail = 0;
const failures = [];

function ok(cond, name, detail) {
  if (cond) { pass++; console.log('  ok   ' + name); }
  else { fail++; failures.push(name); console.log('  LỖI  ' + name + (detail ? '  → ' + detail : '')); }
}
function eq(a, b, name) {
  const sa = JSON.stringify(a), sb = JSON.stringify(b);
  ok(sa === sb, name, 'được ' + sa + ', cần ' + sb);
}
function group(t) { console.log('\n' + t); }

// Dựng thế cờ: list = [[ch,r,c],...]. Tự thêm 2 Tướng nếu không nêu (Đỏ K ở 9,4 — Đen k ở 0,3).
function pos(list, terrain, turn, opts) {
  const g = [];
  for (let r = 0; r < 10; r++) g.push('.'.repeat(9).split(''));
  const has = ch => list.some(x => x[0] === ch);
  const all = list.slice();
  if (!has('K')) all.push(['K', 9, 4]);
  if (!has('k')) all.push(['k', 0, 3]);
  all.forEach(([ch, r, c]) => { g[r][c] = ch; });
  return E.fromRows(g.map(x => x.join('')), turn || 0, terrain || [], opts);
}
function targets(st, r, c) { return E.movesFrom(st, at(r, c)).map(m => m.to).sort((a, b) => a - b); }
function ids(...rcs) { return rcs.map(([r, c]) => at(r, c)).sort((a, b) => a - b); }
function mv(r1, c1, r2, c2) { return { from: at(r1, c1), to: at(r2, c2) }; }

// ---------------------------------------------------------------
group('1. Cờ Tướng gốc (không địa hình) — perft chuẩn');
{
  const st = E.newGame();
  eq(E.perft(st, 1), 44, 'perft(1) = 44');
  eq(E.perft(st, 2), 1920, 'perft(2) = 1920');
  eq(E.perft(st, 3), 79666, 'perft(3) = 79666');
  if (process.argv.includes('--deep')) eq(E.perft(st, 4), 3290240, 'perft(4) = 3290240');
  eq(E.status(st), { over: false }, 'ván mới chưa kết thúc');
}

group('2. Quân cơ bản');
{
  // Tượng: không qua sông, bị cản mắt
  let st = pos([['E', 7, 2]]);
  eq(targets(st, 7, 2), ids([5, 0], [5, 4], [9, 0]), 'Tượng đi chéo 2 ô (ô (9,4) có Tướng nhà nên loại)');
  st = pos([['E', 5, 2]]);
  ok(!targets(st, 5, 2).some(t => (t / 9 | 0) < 5), 'Tượng không qua sông');
  st = pos([['E', 7, 2], ['P', 6, 3]]);
  ok(!targets(st, 7, 2).includes(at(5, 4)), 'Tượng bị cản mắt');
  // Sĩ / Tướng trong cung
  st = pos([['A', 8, 4]]);
  eq(targets(st, 8, 4), ids([7, 3], [7, 5], [9, 3], [9, 5]), 'Sĩ ở giữa cung đi 4 góc');
  st = pos([['K', 9, 4]]);
  ok(targets(st, 9, 4).every(t => (t / 9 | 0) >= 7 && t % 9 >= 3 && t % 9 <= 5), 'Tướng không ra khỏi cung');
  // Tốt: chưa qua sông chỉ tiến; qua sông thì đi ngang
  st = pos([['P', 6, 4]]);
  eq(targets(st, 6, 4), ids([5, 4]), 'Tốt chưa qua sông chỉ tiến');
  st = pos([['P', 4, 4]]);
  eq(targets(st, 4, 4), ids([3, 4], [4, 3], [4, 5]), 'Tốt qua sông đi tiến + ngang');
  st = pos([['P', 0, 6]]);
  eq(targets(st, 0, 6), ids([0, 5], [0, 7]), 'Tốt ở đáy không đi ra ngoài bàn');
  // Mã cản chân
  st = pos([['H', 6, 2], ['p', 5, 2]]);
  ok(!targets(st, 6, 2).includes(at(4, 1)) && !targets(st, 6, 2).includes(at(4, 3)), 'Mã bị cản chân (không có Cầu)');
  // Pháo thường: cần đúng 1 ngòi
  st = pos([['C', 9, 0], ['P', 6, 0], ['r', 3, 0], ['h', 1, 0]]);
  ok(targets(st, 9, 0).includes(at(3, 0)) && !targets(st, 9, 0).includes(at(1, 0)), 'Pháo thường: ăn qua 1 ngòi, không ăn qua 2 ngòi');
  st = pos([['C', 9, 0], ['r', 3, 0]]);
  ok(!targets(st, 9, 0).includes(at(3, 0)), 'Pháo thường: không ngòi thì không ăn');
}

group('3. Cao Sơn — Pháo bắn 1 hoặc 2 ngòi');
{
  const base = [['C', 9, 0], ['P', 6, 0], ['r', 3, 0], ['r', 2, 0], ['h', 1, 0]];
  let st = pos(base, [{ r: 9, c: 0, type: 'mountain' }]);
  let t = targets(st, 9, 0);
  ok(t.includes(at(3, 0)), 'Cao Sơn: ăn được sau ngòi thứ 1');
  ok(t.includes(at(2, 0)), 'Cao Sơn: ăn được sau ngòi thứ 2');
  ok(!t.includes(at(1, 0)), 'Cao Sơn: KHÔNG ăn qua 3 ngòi');
  ok(t.includes(at(8, 0)) && t.includes(at(7, 0)), 'Cao Sơn: vẫn đi thường trước ngòi');
  st = pos(base, []);
  t = targets(st, 9, 0);
  ok(t.includes(at(3, 0)) && !t.includes(at(2, 0)), 'Không có Cao Sơn: chỉ 1 ngòi');
  // Pháo không đứng trên Cao Sơn thì không hưởng luật
  st = pos(base, [{ r: 8, c: 0, type: 'mountain' }]);
  ok(!targets(st, 9, 0).includes(at(2, 0)), 'Cao Sơn chỉ có tác dụng khi Pháo đứng ngay trên ô');
  // Chiếu bằng 2 ngòi
  st = pos([['C', 7, 3], ['P', 4, 3], ['a', 2, 3], ['k', 0, 3]], [{ r: 7, c: 3, type: 'mountain' }], 1);
  ok(E.inCheck(st, 1), 'Pháo Cao Sơn chiếu Tướng qua 2 ngòi');
  st = pos([['C', 7, 3], ['P', 4, 3], ['a', 2, 3], ['k', 0, 3]], [], 1);
  ok(!E.inCheck(st, 1), 'Cùng thế nhưng không có Cao Sơn: không chiếu');
}

group('4. Cầu — Mã không bị cản chân');
{
  // Mã ở góc dưới: chỉ có 3 đích trong bàn, mọi chân đều bị chặn
  const legs = [['H', 9, 1], ['P', 8, 1], ['E', 9, 2]];
  let st = pos(legs, [{ r: 9, c: 1, type: 'bridge' }]);
  eq(targets(st, 9, 1), ids([7, 0], [7, 2], [8, 3]), 'Mã trên Cầu: nhảy được dù chân bị cản, không ra ngoài bàn');
  st = pos(legs, []);
  eq(targets(st, 9, 1), [], 'Cùng thế không có Cầu: Mã bị cản hết');
  st = pos([['H', 6, 2], ['p', 5, 2], ['p', 6, 1]], [{ r: 6, c: 2, type: 'bridge' }]);
  ok(targets(st, 6, 2).includes(at(4, 1)) && targets(st, 6, 2).includes(at(4, 3)) && targets(st, 6, 2).includes(at(5, 0)) , 'Mã trên Cầu: cản chân cả hai hướng đều vô hiệu');
  // Mã đứng ngoài Cầu, nhảy vào Cầu: vẫn bị cản như thường
  st = pos([['H', 6, 2], ['p', 5, 2]], [{ r: 4, c: 1, type: 'bridge' }]);
  ok(!targets(st, 6, 2).includes(at(4, 1)), 'Ô đích là Cầu: Mã vẫn bị cản chân');
  // Cầu không cho Mã ăn/đi vào đá
  st = pos([['H', 6, 2]], [{ r: 6, c: 2, type: 'bridge' }]);
  st.b[at(4, 1)] = 'X';
  ok(!targets(st, 6, 2).includes(at(4, 1)), 'Mã không nhảy vào Khối Đá');
}

group('5. Khối Đá');
{
  let st = pos([['R', 5, 0], ['r', 2, 0]]);
  st.b[at(3, 0)] = 'X';
  let t = targets(st, 5, 0);
  ok(t.includes(at(4, 0)) && !t.includes(at(3, 0)) && !t.includes(at(2, 0)), 'Xe: đá chặn đường, không ăn được đá, không ăn quân sau đá');
  st = pos([['P', 4, 2]]); st.b[at(3, 2)] = 'X';
  eq(targets(st, 4, 2), ids([4, 1], [4, 3]), 'Tốt: đá chặn phía trước, vẫn đi ngang');
  st = pos([['H', 6, 2]]); st.b[at(5, 2)] = 'X';
  ok(!targets(st, 6, 2).includes(at(4, 1)) && !targets(st, 6, 2).includes(at(4, 3)), 'Đá cản chân Mã');
  st = pos([['E', 7, 2]]); st.b[at(6, 3)] = 'X';
  ok(!targets(st, 7, 2).includes(at(5, 4)), 'Đá chặn mắt Tượng');
  // Pháo
  st = pos([['C', 9, 0], ['r', 3, 0]]); st.b[at(6, 0)] = 'X';
  ok(targets(st, 9, 0).includes(at(3, 0)), 'Đá làm ngòi cho Pháo');
  ok(!targets(st, 9, 0).includes(at(6, 0)), 'Pháo không ăn đá');
  st = pos([['C', 7, 0], ['P', 6, 0]]); st.b[at(5, 0)] = 'X';
  ok(!targets(st, 7, 0).includes(at(5, 0)), 'Pháo không ăn đá dù có ngòi');
  // Cao Sơn: đá là ngòi thứ 2
  st = pos([['C', 9, 0], ['P', 7, 0], ['r', 3, 0]], [{ r: 9, c: 0, type: 'mountain' }]); st.b[at(6, 0)] = 'X';
  ok(targets(st, 9, 0).includes(at(3, 0)), 'Cao Sơn: ngòi 1 là quân, ngòi 2 là đá → ăn được quân sau đá');
}

group('6. Lộ mặt Tướng');
{
  // K đỏ (9,4), k đen (0,4), Xe chắn ở (5,4)
  let st = pos([['K', 9, 4], ['k', 0, 4], ['R', 5, 4]]);
  ok(!E.kingsFacing(st.b), 'Có quân chắn giữa hai Tướng: không lộ mặt');
  ok(!E.isLegal(st, mv(5, 4, 5, 3)) , 'Xe chắn rời cột → lộ mặt → bất hợp lệ');
  ok(E.isLegal(st, mv(5, 4, 4, 4)), 'Xe chắn đi dọc cột vẫn chắn → hợp lệ');
  st = pos([['K', 9, 4], ['k', 0, 4], ['R', 8, 0]]);
  ok(E.kingsFacing(st.b), 'Không có gì chắn: lộ mặt');
  // Đá chắn
  st = pos([['K', 9, 4], ['k', 0, 4], ['R', 8, 0]]); st.b[at(5, 4)] = 'X';
  ok(!E.kingsFacing(st.b), 'Khối Đá chắn giữa hai Tướng: không lộ mặt');
  ok(E.isLegal(st, mv(8, 0, 8, 1)), 'Có đá chắn: quân khác tự do đi');
  // Tướng bước sang cột đối diện
  st = pos([['K', 9, 3], ['k', 0, 4]]);
  ok(!E.isLegal(st, mv(9, 3, 9, 4)), 'Tướng không được bước vào cột đối diện Tướng địch khi trống');
}

group('7. Cổ Mộ — Khối Đá xuất hiện khi quân ăn rời ô');
{
  let st = pos([['R', 5, 0], ['h', 5, 2]], [{ r: 5, c: 2, type: 'tomb' }]);
  let s1 = E.play(st, mv(5, 0, 5, 2));
  eq(s1.b[at(5, 2)], 'R', 'Quân ăn đứng lên ô Cổ Mộ (chưa có đá)');
  eq(s1.terr[at(5, 2)], 'tombArmed', 'Cổ Mộ chuyển sang trạng thái đã kích hoạt');
  let s2 = E.play(s1, mv(0, 3, 1, 3));
  let s3 = E.play(s2, mv(5, 2, 5, 3));
  eq(s3.b[at(5, 2)], 'X', 'Quân rời ô → ô thành Khối Đá');
  eq(s3.terr[at(5, 2)], null, 'Ô Cổ Mộ đã dùng xong');
  ok(!E.movesFrom(s3, at(5, 3)).some(m => m.to === at(5, 2)), 'Không đi/ăn được vào đá');
  // Di chuyển thường lên Cổ Mộ rồi rời: không đá
  st = pos([['R', 5, 0]], [{ r: 5, c: 2, type: 'tomb' }]);
  let a = E.play(st, mv(5, 0, 5, 2));
  eq(a.terr[at(5, 2)], 'tomb', 'Đi thường lên Cổ Mộ: chưa kích hoạt');
  a = E.play(a, mv(0, 3, 1, 3)); a = E.play(a, mv(5, 2, 5, 3));
  eq(a.b[at(5, 2)], '.', 'Rời Cổ Mộ chưa kích hoạt: không đá');
  // Đá sinh ra lúc rời ô phải được tính khi xét hợp lệ: Xe đứng trên mộ đã kích hoạt, rời ngang cột
  // → đá mọc ngay trên cột giữa hai Tướng → vẫn chắn, nên nước đi hợp lệ
  st = pos([['K', 9, 4], ['k', 0, 4], ['R', 5, 4]], [{ r: 5, c: 4, type: 'tombArmed' }]);
  ok(E.isLegal(st, mv(5, 4, 5, 3)), 'Rời mộ đã kích hoạt: đá mới mọc ra chắn cột, nước đi hợp lệ');
}

group('8. Linh Tuyền — nước đi thưởng');
{
  let st = pos([['R', 5, 4], ['R', 9, 0]], [{ r: 5, c: 4, type: 'spring' }]);
  st = E.play(st, mv(9, 0, 8, 0));
  eq(st.sp[at(5, 4)], 1, 'Đỏ đi lượt 1: bộ đếm 1/3');
  st = E.play(st, mv(0, 3, 1, 3));
  eq(st.sp[at(5, 4)], 1, 'Lượt Đen không làm tăng bộ đếm của Đỏ');
  st = E.play(st, mv(8, 0, 7, 0));
  eq(st.sp[at(5, 4)], 2, 'Đỏ lượt 2: 2/3');
  st = E.play(st, mv(1, 3, 0, 3));
  st = E.play(st, mv(7, 0, 6, 0));
  ok(st.bonus === true && st.turn === 0, 'Đủ 3 lượt: Đỏ nhận nước thưởng, vẫn tới lượt Đỏ');
  eq(st.sp[at(5, 4)], 0, 'Bộ đếm reset sau khi thưởng');
  st = E.play(st, mv(6, 0, 7, 0));
  ok(st.bonus === false && st.turn === 1, 'Đi xong nước thưởng: sang lượt Đen');
  // Rời ô thì reset
  let s = pos([['R', 5, 4], ['R', 9, 0]], [{ r: 5, c: 4, type: 'spring' }]);
  s = E.play(s, mv(9, 0, 8, 0)); s = E.play(s, mv(0, 3, 1, 3));
  s = E.play(s, mv(5, 4, 5, 5));
  eq(s.sp[at(5, 4)], 0, 'Quân rời Linh Tuyền: bộ đếm về 0');
  // Quân địch đứng trên ô không tính cho mình
  s = pos([['r', 5, 5], ['R', 9, 0]], [{ r: 5, c: 5, type: 'spring' }]);
  s = E.play(s, mv(9, 0, 8, 0));
  eq(s.sp[at(5, 5)], 0, 'Quân địch trên ô: lượt của mình không tăng đếm');
  // Nước thưởng không ăn Tướng
  const bst = pos([['R', 5, 3], ['k', 0, 3]], [], 0, { bonus: true });
  ok(!E.legalMoves(bst).some(m => m.to === at(0, 3)), 'Nước thưởng không được ăn Tướng');
  const nst = pos([['R', 5, 3], ['k', 0, 3]], [], 0, { n: 5 });
  ok(E.legalMoves(nst).some(m => m.to === at(0, 3)), 'Nước thường vẫn ăn được Tướng');
}

group('9. Chiếu bí / bí / hòa');
{
  let st = pos([['K', 9, 3], ['k', 0, 4], ['R', 0, 0], ['R', 1, 1]], [], 1);
  eq(E.status(st), { over: true, winner: 0, reason: 'checkmate' }, 'Chiếu bí: Đỏ thắng');
  st = pos([['K', 9, 5], ['k', 0, 3], ['R', 1, 4]], [], 1);
  eq(E.status(st), { over: true, winner: 0, reason: 'stalemate' }, 'Hết nước đi (bí): bên bị bí thua');
  st = pos([['R', 9, 0], ['r', 0, 8]]); st.half = 120;
  eq(E.status(st), { over: true, winner: null, reason: 'no-capture' }, '60 nước không ăn quân: hòa');
  // Lặp thế 3 lần
  const g = new E.Game(pos([['R', 9, 0], ['r', 0, 8]]));
  const seq = [mv(9, 0, 8, 0), mv(0, 8, 1, 8), mv(8, 0, 9, 0), mv(1, 8, 0, 8)];
  let res = null;
  for (let i = 0; i < 8 && !res; i++) res = g.play(seq[i % 4]);
  eq(res && res.reason, 'repetition', 'Lặp thế 3 lần: hòa');
  eq(res && res.winner, null, 'Lặp thế: không có người thắng');
}

group('10. Serialize / bất biến');
{
  const st = pos([['R', 5, 4]], [{ r: 5, c: 4, type: 'spring' }]);
  eq(E.deserialize(E.serialize(st)), st, 'serialize → deserialize giữ nguyên trạng thái');
  const before = E.serialize(st);
  E.legalMoves(st); E.applyMove(st, mv(5, 4, 5, 5));
  eq(E.serialize(st), before, 'applyMove / legalMoves không sửa trạng thái gốc');
}


// ===============================================================
const SU = require('./setup.js');
const AI = require('./ai.js');

group('11. M3 — Bản đồ địa hình');
{
  let allOk = true, symOk = true, zoneOk = true, cntOk = true, detOk = true, typesSeen = {};
  const pairs = new Set();
  for (let seed = 1; seed <= 500; seed++) {
    const m = SU.generateMap(seed), m2 = SU.generateMap(seed);
    if (JSON.stringify(m) !== JSON.stringify(m2)) detOk = false;
    if (m.length !== 4) cntOk = false;
    const pair = [...new Set(m.map(t => t.type))].sort();
    if (pair.length !== 2) cntOk = false;
    pairs.add(pair.join('+'));
    const cells = new Set(m.map(t => t.r * 9 + t.c));
    if (cells.size !== 4) allOk = false;
    m.forEach(t => {
      const i = t.r * 9 + t.c, mt = m.find(x => x.r * 9 + x.c === 89 - i);
      if (!mt || mt.type !== t.type) symOk = false;
      if (t.r < 2 || t.r > 7) zoneOk = false;                       // không ở hàng đáy
      if (E.inPalaceCell(0, t.r, t.c) || E.inPalaceCell(1, t.r, t.c)) zoneOk = false; // không trong Cửu cung
      if (t.type === 'fort' && (t.r < 3 || t.r > 6)) zoneOk = false;
      if (t.type === 'gate' && t.r !== 2 && t.r !== 3 && t.r !== 6 && t.r !== 7) zoneOk = false;
      if (t.type === 'spring' && (t.c < 2 || t.c > 6)) zoneOk = false;
      if (t.type === 'marsh' && t.r !== 4 && t.r !== 5) zoneOk = false;
      typesSeen[t.type] = true;
    });
  }
  ok(detOk, 'Cùng seed → cùng bản đồ');
  ok(cntOk, 'Luôn đúng 4 ô');
  ok(allOk, 'Các ô không trùng nhau');
  ok(symOk, 'Đối xứng tâm: mỗi ô có ô cùng loại ở vị trí lật 180°');
  ok(zoneOk, 'Ô nằm đúng vùng, Bãi Lầy ở hai bờ sông');
  eq(Object.keys(typesSeen).sort(), ['fort', 'gate', 'marsh', 'spring'], 'Cả 4 loại địa hình đều xuất hiện qua 500 seed');
  eq(pairs.size, 6, 'Bản mặc định sinh đủ 6 tổ hợp, mỗi bản đồ chỉ có 2 loại');
  ok(JSON.stringify(SU.generateMap(1)) !== JSON.stringify(SU.generateMap(2)), 'Seed khác nhau cho bản đồ khác nhau');
}

group('12. M2 — Mua quân & bày binh');
{
  eq(SU.PRICE, { K: 0, R: 30, C: 16, H: 13, E: 4, A: 4, P: 3 }, 'Bảng giá đúng bản đã cân bằng 19/12');
  eq(SU.LIMIT, { K: 1, R: 2, C: 4, H: 3, E: 2, A: 2, P: 5 }, 'Giới hạn số lượng đúng đặc tả');
  [0, 1].forEach(side => {
    SU.PRESETS.forEach(p => {
      const items = SU.presetItems(side, p.id), v = SU.validate(side, items);
      ok(v.ok && v.cost <= 100, 'Mẫu "' + p.name + '" hợp lệ cho ' + (side ? 'Đen' : 'Đỏ') + ' (' + v.cost + ' điểm)', v.errors.join('; '));
    });
  });
  let bad = 0;
  for (let i = 0; i < 300; i++) { [0, 1].forEach(side => { const it = SU.randomSetup(side, SU.rng(i * 7 + side)); if (!SU.validate(side, it).ok) bad++; }); }
  eq(bad, 0, 'Ngẫu nhiên: 600 đội hình đều hợp lệ');
  // Luật từng ô
  const d = SU.defaultItems(0);
  ok(SU.whyNot(0, d, 'R', E.idx(5, 0)) !== null, 'Không đặt quân ngoài 4 hàng nhà (hàng 5)');
  ok(SU.whyNot(0, d, 'R', E.idx(6, 0)) === null, 'Đặt Xe ở hàng 6 được');
  ok(SU.whyNot(0, d, 'P', E.idx(7, 0)) !== null, 'Tốt chỉ ở hàng 6');
  ok(SU.whyNot(0, d, 'P', E.idx(6, 0)) === null, 'Tốt đặt hàng 6 được');
  ok(SU.whyNot(0, d, 'A', E.idx(9, 0)) !== null, 'Sĩ chỉ trong Cửu cung');
  ok(SU.whyNot(0, d, 'E', E.idx(9, 3)) !== null && SU.whyNot(0, d, 'E', E.idx(9, 2)) === null, 'Tượng chỉ ở vị trí Tượng hợp lệ');
  ok(SU.whyNot(1, SU.defaultItems(1), 'R', E.idx(5, 0)) !== null && SU.whyNot(1, SU.defaultItems(1), 'R', E.idx(3, 0)) === null, 'Đen: vùng hàng 0-3');
  ok(SU.whyNot(0, d, 'R', E.idx(9, 4)) !== null, 'Không đặt chồng lên Tướng');
  // Giới hạn & ngân sách
  let it = SU.defaultItems(0);
  it[E.idx(9, 0)] = 'R'; it[E.idx(9, 8)] = 'R';
  ok(SU.whyNot(0, it, 'R', E.idx(8, 0)) !== null, 'Tối đa 2 Xe');
  it = SU.defaultItems(0); [[9, 0], [9, 8]].forEach(a => { it[E.idx(...a)] = 'R'; }); [[8, 0], [8, 1], [8, 2]].forEach(a => { it[E.idx(...a)] = 'C'; });
  eq(SU.remaining(it), 100 - 60 - 48, 'Tính điểm: 2 Xe + 3 Pháo = 108 → còn -8');
  ok(SU.validate(0, it).errors.some(e => /ngân sách/i.test(e)), 'Validate báo vượt ngân sách');
  it = SU.defaultItems(0); it[E.idx(9, 0)] = 'R'; it[E.idx(9, 8)] = 'R'; it[E.idx(8, 0)] = 'C'; it[E.idx(8, 1)] = 'C';
  ok(SU.whyNot(0, it, 'H', E.idx(8, 2)) !== null, 'Hết điểm: không mua thêm (60+32=92, Mã 13 > 8)');
  ok(SU.whyNot(0, it, 'A', E.idx(8, 4)) === null, 'Còn 8 điểm: vẫn mua được Sĩ (4)');
  // Ràng buộc tối thiểu
  it = SU.defaultItems(0); it[E.idx(6, 4)] = 'P';
  ok(SU.validate(0, it).errors.some(e => /Sĩ hoặc 1 Tượng/.test(e)), 'Bắt buộc có ít nhất 1 Sĩ hoặc Tượng');
  it = SU.defaultItems(0); it[E.idx(9, 3)] = 'A';
  ok(SU.validate(0, it).errors.some(e => /chắn/.test(e)), 'Cột Tướng không có quân chắn → báo lỗi (tránh lộ mặt đầu ván)');
  it[E.idx(6, 4)] = 'P';
  ok(SU.validate(0, it).ok, 'Thêm Tốt chắn cột Tướng → hợp lệ');
  // Dựng ván: hai bên khớp, Đỏ đi trước
  const gs = SU.buildState(SU.presetItems(0, 'balanced'), SU.presetItems(1, 'cannons'), SU.generateMap(3));
  eq([gs.turn, E.findKing(gs.b, 0) >= 0, E.findKing(gs.b, 1) >= 0, E.kingsFacing(gs.b)], [0, true, true, false], 'Dựng ván từ hai đội hình: đủ Tướng, không lộ mặt, Đỏ đi trước');
  ok(E.legalMoves(gs).length > 0, 'Thế khai cuộc có nước đi');
  // Không có quân Đen ở nửa Đỏ và ngược lại
  ok(gs.b.every((ch, i) => ch === '.' || ch === 'X' || (E.sideOf(ch) === 0 ? ((i / 9) | 0) >= 6 : ((i / 9) | 0) <= 3)), 'Quân mỗi bên nằm đúng nửa sân sau khi dựng');
}

group('13. M4 — AI');
{
  // Ăn quân miễn phí
  let st = pos([['R', 5, 0], ['r', 5, 6]], [], 0);
  let m = AI.chooseMove(st, 'medium', SU.rng(1));
  eq([m.from, m.to], [at(5, 0), at(5, 6)], 'Vừa: ăn Xe địch đứng không (không bị bảo vệ)');
  // Chiếu hết 1 nước
  st = pos([['K', 9, 3], ['k', 0, 4], ['R', 5, 0], ['R', 1, 1]], [], 0);
  m = AI.chooseMove(st, 'medium', SU.rng(2));
  eq(E.status(E.applyMove(st, m)), { over: true, winner: 0, reason: E.status(E.applyMove(st, m)).reason }, 'Vừa: tìm ra nước thắng ngay (chiếu hết hoặc bí) trong 1 nước');
  // Không để mất Xe: Xe bị Pháo địch nhìn — AI nên không đi nước làm mất quân vô ích
  st = pos([['R', 5, 0], ['c', 5, 8], ['p', 5, 6]], [], 0);
  m = AI.chooseMove(st, 'medium', SU.rng(3));
  const after = E.applyMove(st, m);
  ok(after.b.includes('R'), 'Vừa: không đi nước làm mất Xe ngay');
  // Dễ trả về nước hợp lệ
  st = E.newGame(SU.generateMap(5));
  let legalAll = true;
  for (let i = 0; i < 40; i++) { const mm = AI.chooseMove(st, 'easy', SU.rng(i)); if (!E.isLegal(st, mm)) legalAll = false; }
  ok(legalAll, 'Dễ: luôn trả nước hợp lệ');
  // Thời gian
  st = SU.buildState(SU.presetItems(0, 'balanced'), SU.presetItems(1, 'beasts'), SU.generateMap(9));
  { const mh = AI.chooseMove(st, 'hard', SU.rng(5), { ms: 600 }); ok(!!mh && E.legalMoves(st).some(x => x.from === mh.from && x.to === mh.to), 'AI Khó trả nước hợp lệ'); }
  let t0 = Date.now(); m = AI.chooseMove(st, 'medium', SU.rng(4)); const dt = Date.now() - t0;
  ok(E.isLegal(st, m) && dt < 2500, 'Vừa: nghĩ xong dưới 2.5s ở thế khai cuộc (' + dt + 'ms)');
  // Tự chơi trọn ván: Vừa (Đỏ) vs Dễ (Đen), có địa hình, đến khi kết thúc hoặc 200 nước
  const rnd = SU.rng(42);
  let game = new E.Game(SU.buildState(AI.chooseSetup(0, 'medium', rnd), AI.chooseSetup(1, 'easy', rnd), SU.generateMap(77)));
  let plies = 0, res = null, illegal = 0;
  while (!res && plies < 200) {
    const s = game.state, level = s.turn === 0 ? 'medium' : 'easy';
    const mm = AI.chooseMove(s, level, rnd, { ms: 300, depth: 2 });
    if (!mm || !E.isLegal(s, mm)) { illegal++; break; }
    res = game.play(mm); plies++;
  }
  ok(illegal === 0, 'Tự chơi: AI luôn đi nước hợp lệ (' + plies + ' nước, kết quả: ' + (res ? res.reason + ' ' + res.winner : 'chưa xong') + ')');
  // Nhiều ván ngắn với địa hình ngẫu nhiên để dò lỗi engine (Linh Tuyền, Cổ Mộ...)
  let crash = 0, springs = 0, stones = 0;
  for (let g = 0; g < 12; g++) {
    const r2 = SU.rng(1000 + g);
    const gm = new E.Game(SU.buildState(SU.randomSetup(0, r2), SU.randomSetup(1, r2), SU.generateMap(2000 + g)));
    let rs = null, n = 0;
    try {
      while (!rs && n < 160) {
        const ms = E.legalMoves(gm.state);
        const pickm = AI.chooseMove(gm.state, 'easy', r2);
        if (gm.state.bonus) springs++;
        rs = gm.play(pickm); n++;
      }
      stones += gm.state.b.filter(x => x === 'X').length;
    } catch (e) { crash++; console.log(e.stack); }
  }
  eq(crash, 0, '12 ván ngẫu nhiên có địa hình chạy không lỗi (nước thưởng: ' + springs + ', đá: ' + stones + ')');
}


group('14. Cân bằng đã chốt (bảng giá 19/12, Đen +8 điểm)');
{
  eq([SU.budgetFor(0), SU.budgetFor(1)], [100, 108], 'Ngân sách: Đỏ 100, Đen 108 (bù đi sau)');
  let it = SU.defaultItems(1); it[E.idx(1, 4)] = 'A';
  ok(SU.remaining(it, 1) === 104 && SU.remaining(SU.defaultItems(0), 0) === 100, 'Điểm còn lại tính theo ngân sách từng phe');
  ok(SU.validate(1, SU.presetItems(1, 'cannons')).left >= 0, 'Mẫu của Đen không vượt 108');
  let over = 0;
  for (let i = 0; i < 200; i++) { const x = SU.randomSetup(1, SU.rng(i)); if (SU.cost(x) > 108 || !SU.validate(1, x).ok) over++; }
  eq(over, 0, 'Ngẫu nhiên cho Đen: 200 đội hình hợp lệ, không quá 108');
  const rs = []; for (let i = 0; i < 200; i++) rs.push(SU.cost(SU.randomSetup(1, SU.rng(i))));
  ok(rs.some(c => c > 100), 'Đen thật sự tận dụng phần điểm bù');
}

group('15. Chọn Tướng: nội tại + chiêu 1 lần');
{
  const G = (list, gens, terrain, turn) => { const st = pos(list, terrain, turn); st.gen = gens; return st; };
  const sk = st => E.skillMoves(st);
  // không chọn Tướng → không có chiêu
  eq(sk(pos([['R', 9, 0], ['C', 7, 1]])).length, 0, 'Ván không chọn Tướng: không có chiêu');
  // Mưu Sĩ: Hoán Vị
  let st = G([['R', 9, 0], ['C', 7, 1], ['P', 6, 4]], ['muusi', null]);
  let m = sk(st);
  eq(m.map(x => x.skill), ['swap'], 'Mưu Sĩ: chỉ 1 cặp hoán vị (Xe–Pháo, Tốt không tính)');
  let ns = E.play(st, m[0]);
  ok(ns.b[at(9, 0)] === 'C' && ns.b[at(7, 1)] === 'R' && ns.used[0] && ns.turn === 1, 'Hoán Vị đổi chỗ, đánh dấu đã dùng, hết lượt');
  ns.turn = 0; eq(sk(ns).length, 0, 'Chiêu chỉ dùng 1 lần mỗi ván');
  ok(!E.isLegal(st, { from: at(9, 0), to: at(7, 1) }), 'Nước thường không được trùng với chiêu (phải có cờ skill)');
  // Mãnh Tướng: Xung Phong
  st = G([['R', 5, 0], ['p', 4, 0], ['P', 6, 8]], ['manh', null]);
  m = sk(st);
  ok(m.length > 0 && m.every(x => st.b[x.to] === '.'), 'Xung Phong: nước đầu không ăn quân');
  ns = E.play(st, m.find(x => x.from === at(6, 8)));
  ok(ns.turn === 0 && ns.bonus, 'Xung Phong: được đi tiếp ngay');
  ok(E.legalMoves(ns).some(x => x.to === at(4, 0)) && !E.legalMoves(ns).some(x => x.skill), 'Nước thứ 2 ăn được quân thường, không dùng chiêu');
  st = G([['R', 5, 3], ['P', 6, 8]], ['manh', null]); st.b[at(0, 3)] = 'k';
  ns = E.applyMove(st, { from: at(6, 8), to: at(5, 8), skill: 'rush' });
  ok(ns.bonus && !E.legalMoves(ns).some(x => x.to === at(0, 3)), 'Nước thứ 2 không ăn Tướng');
  // Địa Sư: Dời Núi + Linh Tuyền 2 lượt
  st = G([['R', 9, 0]], ['diasu', null], [{ r: 4, c: 4, type: 'mountain' }]);
  m = sk(st);
  ok(m.length > 0 && m.every(x => { const r = x.to / 9 | 0; return r >= 3 && r <= 6 && st.b[x.to] === '.' && !st.terr[x.to]; }), 'Dời Núi: chỉ ô trống không địa hình ở hàng 3–6');
  ns = E.play(st, { from: at(5, 2), to: at(5, 2), skill: 'stone' });
  ok(ns.b[at(5, 2)] === 'X', 'Dời Núi đặt Khối Đá');
  st = G([['H', 5, 4], ['R', 9, 0]], ['diasu', null], [{ r: 5, c: 4, type: 'spring' }]);
  ns = E.play(st, mv(9, 0, 9, 1)); ns = E.play(ns, mv(0, 3, 0, 4)); ns = E.play(ns, mv(9, 1, 9, 0));
  ok(ns.bonus && ns.turn === 0, 'Địa Sư: Linh Tuyền cho nước thưởng sau 2 lượt');
  // Thần Xạ: Xuyên Sơn
  st = G([['C', 5, 0], ['p', 4, 0], ['p', 3, 0], ['r', 1, 0]], ['thanxa', null]);
  m = sk(st);
  eq(m.map(x => x.to), [at(1, 0)], 'Xuyên Sơn: Pháo ăn qua 2 ngòi');
  st = G([['C', 5, 3], ['p', 4, 3], ['p', 2, 3]], ['thanxa', null]);
  eq(sk(st).filter(x => x.to === at(0, 3)).length, 0, 'Xuyên Sơn không ăn Tướng');
  // Kỵ Tướng: Phi Mã
  st = G([['H', 7, 2], ['P', 6, 2]], ['ky', null]);
  eq(sk(st).map(x => x.to).sort((a, b) => a - b), ids([5, 1], [5, 3]), 'Phi Mã: Mã nhảy qua chân bị cản');
  // Thiết Bích: Kim Thiền
  st = G([['A', 8, 4], ['K', 9, 4]], ['thietbich', null]);
  m = sk(st);
  ns = E.play(st, m[0]);
  ok(ns.b[at(8, 4)] === 'K' && ns.b[at(9, 4)] === 'A', 'Kim Thiền: Tướng đổi chỗ với Sĩ');
  st = G([['A', 9, 3], ['K', 9, 4], ['r', 0, 3]], ['thietbich', null]); st.b[at(0, 3)] = 'r'; st.b[at(0, 5)] = 'k';
  eq(sk(st).length, 0, 'Kim Thiền không được đổi vào ô đang bị chiếu');
  // chiêu không dùng trong nước thưởng; trạng thái lặp thế tính cả chiêu đã dùng
  st = G([['R', 9, 0], ['C', 7, 1]], ['muusi', null]); st.bonus = true;
  eq(sk(st).length, 0, 'Không dùng chiêu trong nước thưởng');
  st = G([['R', 9, 0], ['C', 7, 1]], ['muusi', 'muusi']); ns = E.clone(st); ns.used[0] = true;
  ok(E.positionKey(st) !== E.positionKey(ns), 'Khóa lặp thế phân biệt chiêu đã dùng');
  // giá / ngân sách theo Tướng
  eq([SU.priceOf('R', 'manh'), SU.priceOf('C', 'thanxa'), SU.priceOf('H', 'ky'), SU.priceOf('A', 'thietbich'), SU.priceOf('R', null)], [28, 13, 11, 2, 30], 'Giá quân đổi theo Tướng');
  eq([SU.budgetFor(0, 'muusi'), SU.budgetFor(1, 'muusi'), SU.budgetFor(0, 'manh')], [108, 116, 100], 'Mưu Sĩ +8 ngân sách');
  let bad = 0;
  SU.GENERALS.forEach(g => { for (let i = 0; i < 30; i++) { const s2 = i % 2; const x = SU.randomSetup(s2, SU.rng(i), g.id); if (!SU.validate(s2, x, g.id).ok) bad++; } });
  eq(bad, 0, 'Ngẫu nhiên theo từng Tướng: 180 đội hình hợp lệ');
  const sx = SU.buildState(SU.defaultItems(0), SU.defaultItems(1), [], ['ky', 'manh']);
  eq(sx.gen, ['ky', 'manh'], 'buildState gắn Tướng hai bên');
  // AI tự chơi có Tướng: không lỗi, có dùng chiêu
  let crash = 0, used = 0;
  for (let gm = 0; gm < 6; gm++) {
    try {
      const r = SU.rng(500 + gm), gs = [SU.GENERALS[gm].id, SU.GENERALS[(gm + 3) % 6].id];
      const g = new E.Game(SU.buildState(SU.randomSetup(0, r, gs[0]), SU.randomSetup(1, r, gs[1]), SU.generateMap(gm + 9), gs));
      for (let n = 0; n < 60 && !g.over; n++) { const m2 = AI.chooseMove(g.state, n % 2 ? 'easy' : 'medium', r, { depth: 2, ms: 300 }); if (!m2) break; g.play(m2); }
      used += g.state.used.filter(Boolean).length;
    } catch (e) { crash++; console.log(e); }
  }
  ok(crash === 0 && used > 0, '6 ván AI có Tướng chạy không lỗi, có dùng chiêu (' + used + ' lần)');
}

group('16. Địa hình mới (19/12): Linh Tuyền cạn · Thành Lũy · Truyền Tống · Phục Địa · nước đầu');
{
  const P5 = { n: 5 };
  // Linh Tuyền cạn sau 1 lần thưởng
  let st = pos([['H', 5, 4], ['R', 9, 0]], [{ r: 5, c: 4, type: 'spring' }], 0, P5);
  let ns = st;
  for (let k = 0; k < 3; k++) { ns = E.play(ns, mv(9, k % 2, 9, (k + 1) % 2)); if (!ns.bonus) ns = E.play(ns, E.legalMoves(ns).find(m => E.typeOf(ns.b[m.from]) === 'K')); }
  ok(ns.terr[at(5, 4)] === 'springDry', 'Linh Tuyền cạn ngay khi cho nước thưởng');
  ok(E.positionKey(st) !== E.positionKey(Object.assign(E.clone(st), { terr: st.terr.map((t, i) => i === at(5, 4) ? 'springDry' : t) })), 'Khóa lặp thế phân biệt suối còn/cạn');
  // Thành Lũy: Xe, Pháo không ăn được; Mã, Tốt ăn được
  st = pos([['R', 9, 0], ['p', 4, 0]], [{ r: 4, c: 0, type: 'fort' }], 0, P5);
  ok(!targets(st, 9, 0).includes(at(4, 0)) && !targets(st, 9, 0).includes(at(3, 0)), 'Thành Lũy: Xe không ăn được, cũng không đi xuyên qua');
  st = pos([['C', 9, 0], ['P', 6, 0], ['p', 4, 0]], [{ r: 4, c: 0, type: 'fort' }], 0, P5);
  ok(!targets(st, 9, 0).includes(at(4, 0)), 'Thành Lũy: Pháo không ăn được');
  st = pos([['H', 6, 1], ['p', 4, 0]], [{ r: 4, c: 0, type: 'fort' }], 0, P5);
  ok(targets(st, 6, 1).includes(at(4, 0)), 'Thành Lũy: Mã vẫn ăn được');
  st = pos([['R', 9, 0], ['k', 0, 3]], [{ r: 4, c: 0, type: 'fort' }], 0, P5); st.b[at(4, 0)] = 'p';
  st = pos([['C', 4, 3], ['p', 2, 3], ['r', 1, 3]], [{ r: 1, c: 3, type: 'fort' }], 0, P5);
  ok(!targets(st, 4, 3).includes(at(1, 3)), 'Thành Lũy: Pháo qua ngòi cũng không ăn được');
  // Truyền Tống
  const gates = [{ r: 2, c: 1, type: 'gate' }, { r: 7, c: 7, type: 'gate' }];
  st = pos([['H', 7, 7]], gates, 0, P5);
  ok(targets(st, 7, 7).includes(at(2, 1)), 'Truyền Tống: Mã nhảy sang cổng bên kia');
  st = pos([['R', 7, 7], ['r', 2, 1]], gates, 0, P5);
  ok(targets(st, 7, 7).includes(at(2, 1)), 'Truyền Tống: ăn được quân địch đứng ở cổng kia');
  st = pos([['R', 7, 7], ['P', 2, 1]], gates, 0, P5);
  ok(!targets(st, 7, 7).includes(at(2, 1)), 'Truyền Tống: cổng kia có quân nhà thì không nhảy');
  st = pos([['P', 2, 1]], gates, 0, P5);
  ok(!targets(st, 2, 1).includes(at(7, 7)), 'Truyền Tống: Tốt không dùng cổng để lùi');
  st = pos([['P', 7, 7]], gates, 0, P5);
  ok(targets(st, 7, 7).includes(at(2, 1)), 'Truyền Tống: Tốt dùng cổng để tiến');
  st = pos([['A', 7, 7]], gates, 0, P5);
  st = pos([['K', 9, 4], ['R', 7, 7], ['k', 2, 1]], gates, 0, P5); st.b[at(0, 3)] = '.';
  ok(!targets(st, 7, 7).includes(at(2, 1)), 'Truyền Tống không ăn Tướng');
  // Phục Địa
  st = pos([['P', 6, 4], ['R', 9, 0]], [], 0, { n: 5, traps: [-1, at(5, 4)] });
  ns = E.play(st, mv(6, 4, 5, 4));
  ok(ns.traps[1] === -2 && ns.stuck[at(5, 4)] > 0 && ns.sprung === at(5, 4), 'Phục Địa: bước vào bẫy → bẫy lộ, quân bị giữ');
  ns = E.play(ns, E.legalMoves(ns)[0]);
  ok(!E.legalMoves(ns).some(m => m.from === at(5, 4)), 'Bị giữ: lượt sau không đi được');
  ns = E.play(ns, mv(9, 0, 9, 1)); ns = E.play(ns, E.legalMoves(ns)[0]);
  ok(!E.legalMoves(ns).some(m => m.from === at(5, 4)), 'Bị giữ: lượt thứ 2 vẫn không đi được');
  ns = E.play(ns, mv(9, 1, 9, 0)); ns = E.play(ns, E.legalMoves(ns)[0]);
  ok(E.legalMoves(ns).some(m => m.from === at(5, 4)), 'Hết 2 lượt: đi lại được');
  st = pos([['R', 5, 3], ['p', 3, 3]], [], 0, { n: 5, traps: [-1, at(5, 4)] });
  ok(E.inCheck(pos([['r', 5, 4], ['K', 9, 4]], [], 0, P5), 0) && !E.inCheck(Object.assign(pos([['r', 5, 4], ['K', 9, 4]], [], 0, P5), { stuck: (() => { const a = new Array(90).fill(0); a[at(5, 4)] = 2; return a; })() }), 0), 'Quân đang bị giữ không chiếu được Tướng');
  st = pos([['K', 9, 4]], [], 0, { n: 5, traps: [-1, at(8, 4)] });
  ns = E.play(st, mv(9, 4, 8, 4));
  ok(ns.traps[1] === at(8, 4) && !ns.stuck[at(8, 4)], 'Tướng không dính bẫy');
  st = pos([['P', 6, 4]], [], 0, { n: 5, traps: [at(5, 4), -1] });
  ns = E.play(st, mv(6, 4, 5, 4));
  ok(ns.traps[0] === at(5, 4) && !ns.stuck[at(5, 4)], 'Bẫy nhà không bắt quân nhà');
  eq([SU.validTrap(0, at(4, 2)), SU.validTrap(0, at(5, 2)), SU.validTrap(1, at(5, 2))], [true, false, true], 'Bẫy Đỏ ở hàng 4, bẫy Đen ở hàng 5');
  ok(!SU.validTrap(0, at(4, 2), [{ r: 4, c: 2, type: 'fort' }]) && SU.trapCells(0, [{ r: 4, c: 2, type: 'fort' }]).length === 8, 'Không giấu bẫy trên ô địa hình');
  eq(SU.buildState(SU.defaultItems(0), SU.defaultItems(1), [], null, [at(4, 1), at(5, 7)]).traps, [at(4, 1), at(5, 7)], 'buildState gắn bẫy');
  // Nước đầu ván không ăn Tướng
  st = pos([['C', 6, 4], ['p', 2, 4]], [], 0); st.b[at(0, 3)] = '.'; st.b[at(0, 4)] = 'k';
  ok(!E.legalMoves(st).some(m => m.to === at(0, 4)), 'Nước đầu tiên của ván không được ăn Tướng');
  ns = E.play(st, mv(9, 4, 9, 3));
  ok(E.inCheck(ns, 1) && E.legalMoves(ns).length > 0, 'Đen thấy mình bị chiếu và được gỡ');
}

// ---------- Ví Ngân Lượng + chủ đề (đồ trang trí) ----------
{
  const W = require('./wallet.js'), TH = require('./themes.js');
  let s = W.fresh();
  ok(s.coins === 0 && s.eq.board === 'hacthach' && W.owns(s, 'ngoc') && !W.owns(s, 'sonmai'), 'Ví mới: 0 lượng, đồ mặc định có sẵn');
  ok(W.buy(s, 'sonmai') !== null && !W.owns(s, 'sonmai') && s.coins === 0, 'Thiếu tiền thì không mua được');
  ok(W.equip(s, 'sonmai') !== null && s.eq.board === 'hacthach', 'Chưa có thì không dùng được');
  eq([W.login(s, '2026-12-19'), W.login(s, '2026-12-19'), W.login(s, '2026-12-20'), W.login(s, '2026-12-22')], [20, 0, 25, 20], 'Quà đăng nhập: 1 lần/ngày, liên tục tăng, đứt chuỗi thì lại từ đầu');
  let r = W.reward(s, { mode: 'ai', level: 'medium', result: 'w', plies: 40, mate: true, skill: true, day: 'x' });
  eq(r.total, 75, 'Thắng máy Vừa bằng chiếu bí, có dùng chiêu = 60+10+5');
  eq([W.reward(s, { mode: 'ai', level: 'easy', result: 'w', plies: 10 }).total, W.reward(s, { mode: 'ai', result: 'd' }).total,
      W.reward(s, { mode: 'ai', result: 'l', plies: 19 }).total, W.reward(s, { mode: 'ai', result: 'l', plies: 20 }).total], [30, 15, 0, 10], 'Thưởng Dễ/hòa/thua sớm/thua có đánh');
  eq(W.reward(s, { mode: 'ai', level: 'hard', result: 'w', plies: 40 }).total, 100, 'Thắng máy Khó được 100');
  for (let k = 0; k < 7; k++) { const info = { mode: 'local', plies: 30, day: '2026-12-22' }; W.applyReward(s, info, W.reward(s, info)); }
  eq(s.pp.n, 5, 'Ván 2 người chỉ thưởng 5 ván/ngày');
  s.coins = 2000; ok(W.buy(s, 'sonmai') === null && s.coins === 200 && W.equip(s, 'sonmai') === null && s.eq.board === 'sonmai', 'Mua Hiếm 1800 rồi dùng được');
  const back = W.unpack(W.pack(s)); ok(back.coins === 200 && back.eq.board === 'sonmai', 'Lưu rồi đọc lại đúng');
  const bad = JSON.parse(W.pack(s)); bad.d = bad.d.replace('"coins":200', '"coins":99999');
  ok(W.unpack(JSON.stringify(bad)).coins === 0, 'Sửa tay số lượng thì ví bị đặt lại');
  ok(TH.SLOTS.every(sl => sl.list.filter(i => i.tier === 0).length === 1 && new Set(sl.list.map(i => i.id)).size === sl.list.length), 'Mỗi ô có đúng 1 món mặc định, id không trùng');

  const day = '2026-12-19', tomorrow = '2026-12-20';
  s = W.fresh();
  const daily = W.daily(s, day), goal = daily[1];
  ok(daily.length === 3 && daily.every(q => !q.count && !q.claimed) && !W.claim(s, day, goal.id), 'Nhiệm vụ ngày có ba mục và không thưởng trước khi đạt');
  W.recordDaily(s, day, { [goal.id]: goal.target - 1 });
  s = W.unpack(W.pack(s));
  eq(W.daily(s, day)[1].count, goal.target - 1, 'Nhiệm vụ chưa xong giữ tiến độ sau lưu/đọc');
  W.recordDaily(s, day, { [goal.id]: 9 });
  ok(W.daily(s, day)[1].count === goal.target && W.claim(s, day, goal.id) && !W.claim(s, day, goal.id) && s.coins === 40, 'Đủ mục tiêu chỉ nhận đúng 40 lượng một lần');
  ok(W.daily(s, tomorrow).every(q => q.count === 0 && !q.claimed), 'Qua ngày mới, tiến độ và trạng thái nhận được đặt lại');

  s = W.fresh(); delete s.quests; delete s.chest; delete s.settled; s.coins = 777; s.owned.sonmai = 1;
  s = W.unpack(W.pack(s));
  ok(s.coins === 777 && W.owns(s,'sonmai') && s.chest.free === 0 && W.daily(s,day).length === 3, 'Ví bản trước giữ số dư và đồ sở hữu khi thêm nhiệm vụ, rương');
  s = W.fresh();
  for(let n = 13; n <= 19; n++) W.login(s, '2026-12-' + n);
  ok(s.chest.free === 1 && !W.login(s, day), 'Ngày đăng nhập thứ 7 nhận một rương miễn phí');
  const coins = s.coins, first = W.openChest(s, () => 0);
  ok(s.coins === coins && s.chest.free === 0 && W.owns(s, first.item.id), 'Mở rương quà không trừ tiền và trao món chưa có');
  ok(W.openChest(s, () => 0) === null, 'Không đủ 500 lượng thì không mở rương mua');
  s.coins = 5000;
  for(let n=0;n<8;n++) W.openChest(s, () => 0);
  eq(s.chest.dry, 9, 'Chín rương chưa có đồ Hiếm tăng bảo hiểm đến chín');
  const pity = W.openChest(s, () => 0);
  ok(pity.item.tier >= 3 && s.chest.dry === 0 && pity.item.id !== first.item.id, 'Rương thứ mười bảo đảm Hiếm trở lên và không lặp món đã có');
  TH.SLOTS.forEach(sl => sl.list.forEach(it => s.owned[it.id] = 1));
  s.coins = 500;
  ok(W.openChest(s, () => 0).refund === 300 && s.coins === 300, 'Đủ bộ thì rương trả lại 300 trên 500 lượng');
}

group('Bãi Lầy thử nghiệm và nội dung Viễn Chinh');
{
  const SU = require('./setup.js'), AD = require('./adventure.js');
  const mud = [{ r: 5, c: 3, type: 'marsh' }];
  let st = pos([['R', 5, 0]], mud, 0, { n: 1 });
  ok(targets(st, 5, 0).includes(at(5, 3)) && !targets(st, 5, 0).includes(at(5, 4)), 'Xe đến Bãi Lầy rồi dừng');
  st = pos([['R', 5, 3]], mud, 0, { n: 1 });
  ok(targets(st, 5, 3).includes(at(5, 8)), 'Xe rời Bãi Lầy bình thường');
  st = pos([['C', 5, 0], ['p', 5, 6]], mud, 0, { n: 1 });
  ok(targets(st, 5, 0).includes(at(5, 3)) && !targets(st, 5, 0).includes(at(5, 4)), 'Pháo đi thường đến Bãi Lầy rồi dừng');
  st = pos([['C', 5, 0], ['P', 5, 1], ['p', 5, 6]], mud, 0, { n: 1 });
  ok(!targets(st, 5, 0).includes(at(5, 6)), 'Pháo không bắn qua Bãi Lầy sau ngòi');
  st = pos([['C', 5, 0], ['P', 5, 1], ['p', 5, 3]], mud, 0, { n: 1 });
  ok(targets(st, 5, 0).includes(at(5, 3)), 'Pháo có đúng ngòi vẫn ăn được quân trên Bãi Lầy');
  st = pos([['C', 5, 0], ['P', 5, 3], ['p', 5, 6]], mud, 0, { n: 1 });
  ok(!targets(st, 5, 0).includes(at(5, 6)), 'Quân đứng trên Bãi Lầy không làm ngòi để bắn xuyên qua');
  st = pos([['C', 5, 0], ['P', 5, 1], ['p', 5, 2], ['p', 5, 6]], mud, 0, { n: 1 });
  st.gen = ['thanxa', null];
  ok(!E.skillMoves(st).some(m => m.to === at(5, 6)), 'Xuyên Sơn không xuyên qua Bãi Lầy');
  st = pos([['H', 6, 1], ['R', 5, 0]], mud, 0, { n: 1 });
  st.gen = ['manh', null];
  ok(targets(st, 6, 1).includes(at(5, 3)) && !E.skillMoves(st).some(m => m.from === at(5, 0) && m.to === at(5, 4)), 'Mã đi như thường và Xung Phong vẫn phải dừng ở Bãi Lầy');
  st = pos([['K', 9, 4], ['r', 3, 4]], [{r:5,c:4,type:'marsh'}], 0, { n:1 });
  ok(!E.inCheck(st,0) && E.inCheck(E.fromRows(E.toRows(st),0),0), 'Bãi Lầy chắn cả đường Xe chiếu Tướng');
  ok(E.positionKey(st)!==E.positionKey(E.fromRows(E.toRows(st),0,[{r:5,c:4,type:'gate'}])), 'Khóa lặp thế phân biệt Bãi Lầy');
  ok(Array.from({length:100},(_,seed)=>{
    const base=SU.generateClassicMap(seed), trial=SU.generateMarshTrial(seed), cells=m=>m.map(t=>E.idx(t.r,t.c));
    const pair=trial.filter(t=>t.type==='marsh');
    return base.every(t=>t.type!=='marsh') && base.length===4 && trial.length===4 &&
      cells(base).join()===cells(trial).join() && pair.length===2 && cells(pair).reduce((a,b)=>a+b)===89;
  }).every(Boolean), '100 seed thử luôn có 4 tọa độ đối chứng, đúng một cặp Bãi Lầy đối xứng');
  const LAB = require('./tools/stagelab.js');
  eq([AD.CHAPTERS.length, AD.STAGES.length, AD.STAGES.filter(s=>s.kind==='puzzle').length], [3, 15, 6], 'Viễn Chinh có 3 chương, 15 ải, 6 ải phá thế');
  ok(AD.STAGES.every(s=>{ const st=AD.stageBoard(s); return s.rows.length===10 && s.rows.every(r=>r.length===9) &&
    !E.status(st).over && !E.inCheck(st,0) && !E.inCheck(st,1) && E.findKing(st.b,0)>=0 && E.findKing(st.b,1)>=0; }), 'Mọi ải dàn sẵn hợp lệ: đủ hai Tướng, không ai bị chiếu, chưa kết thúc');
  ok(AD.STAGES.filter(s=>s.kind==='puzzle').every(s=>{ const st=AD.stageBoard(s);
    return LAB.solutions(st,s.moves).length>=1 && (s.moves===1 || LAB.solutions(st,s.moves-1).length===0); }), 'Mọi ải phá thế chiếu hết được đúng trong số nước đã ghi (Đen phòng thủ tốt nhất)');
  ok(AD.stageUnlocked({},'1-1') && !AD.stageUnlocked({},'1-2') && AD.stageUnlocked({'1-1':1},'1-2') && !AD.stageUnlocked({'1-1':1},'1-3'), 'Chỉ mở ải sau khi ải liền trước có sao');
  const bt=AD.stage('1-1'), pz=AD.stage('1-2');
  eq([AD.starsFor(bt,{won:false}), AD.starsFor(bt,{won:true,moves:99}), AD.starsFor(bt,{won:true,moves:10,undo:true}), AD.starsFor(bt,{won:true,moves:10}),
      AD.starsFor(pz,{won:true,undo:true}), AD.starsFor(pz,{won:true})], [0,1,2,3,2,3], 'Tính sao: thắng, đúng hạn nước, không Đi lại');
  eq([AD.stageReward(0,1), AD.stageReward(1,3), AD.stageReward(3,3), AD.stageReward(2,1)], [60,40,0,0], 'Thưởng Ngân Lượng chỉ cho lần đầu và sao mới');
  // ---- Nhập Môn ----
  eq(AD.INTRO.map(m=>m.id+':'+m.kind), ['m1:battle','m2:setup','m3:full'], 'Nhập Môn chỉ dạy phần riêng: địa hình, bày binh mù, chọn Tướng');
  eq(AD.INTRO.reduce((a,m)=>a+m.reward,0), 100, 'Học xong Nhập Môn được đúng 100 Ngân Lượng');
  { const m=AD.INTRO[0], st=AD.introBoard(m);
    ok(!E.status(st).over && !E.inCheck(st,0) && !E.inCheck(st,1) && m.terrain.every(t=>st.terr[at(t.r,t.c)]===t.type), 'Bài Địa hình: bàn dàn sẵn hợp lệ, đủ địa hình');
    ok(E.legalMoves(st).some(mv=>mv.from===m.hand&&st.terr[mv.to]==='gate'), 'Bài Địa hình: quân tay chỉ đi được vào Cổng Truyền Tống ngay nước đầu');
    let s2=E.clone(st); s2.turn=1; let n=0; for(let k=0;k<20;k++){ if(AI.chooseMove(s2,'intro')) n++; } ok(n===20, 'Máy mức Nhập Môn luôn trả về nước đi'); }
}

{ // ---- gộp tiến trình máy ↔ tài khoản Google ----
  const SY = require('./sync.js'), WL = require('./wallet.js');
  const w = (coins, earned, owned) => { const s = WL.fresh(); s.coins = coins; s.earned = earned; s.owned = owned; return WL.pack(s); };
  const local = { v:1, k:{ btkWallet:w(50,300,{a:1}), btkVC:'{"1-1":3,"1-2":1}', btkNM:'{"m1":1}', btkRec:'{"easy":{"w":2,"l":1,"d":0}}', btkPrefs:'{"sfx":false}' } };
  const cloud = { v:1, k:{ btkWallet:w(900,1200,{b:1}), btkVC:'{"1-2":3,"1-3":2}', btkNM:'{"m2":1}', btkRec:'{"easy":{"w":1,"l":4,"d":1},"hard":{"w":1,"l":0,"d":0}}', btkPrefs:'{"sfx":true}' } };
  const m = SY.merge(local, cloud), mw = WL.unpack(m.k.btkWallet);
  eq([mw.coins, mw.earned, Object.keys(mw.owned).sort().join()], [900, 1200, 'a,b'], 'Gộp ví: lấy bên kiếm nhiều hơn (không cộng tiền 2 lần), gộp đồ đã mua');
  eq(JSON.parse(m.k.btkVC), {'1-1':3,'1-2':3,'1-3':2}, 'Gộp Viễn Chinh: mỗi ải lấy số sao cao nhất');
  eq(JSON.parse(m.k.btkNM), {m1:1,m2:1}, 'Gộp Nhập Môn: bài đã xong ở máy nào cũng tính');
  eq(JSON.parse(m.k.btkRec), {easy:{w:2,l:4,d:1},hard:{w:1,l:0,d:0}}, 'Gộp thành tích: lấy số lớn từng ô');
  eq(m.k.btkPrefs, '{"sfx":false}', 'Cài đặt giữ theo máy đang dùng');
  ok(SY.same(SY.merge(m, cloud), m) && SY.same(SY.merge(null, cloud), cloud), 'Gộp lặp lại không đổi kết quả; máy mới nhận nguyên bản tài khoản');
  const got = {}; SY.apply({ v:1, k:{ btkNM:'{}', btkSave:'x', evil:'y' } }, (k, v) => got[k] = v);
  eq(Object.keys(got), ['btkNM'], 'Chỉ ghi các khóa tiến trình được phép (không ghi ván dở, khóa lạ)');
}

console.log('\n==== ' + pass + ' đạt, ' + fail + ' lỗi ====');
if (fail) { console.log('Lỗi: ' + failures.join(' | ')); process.exit(1); }

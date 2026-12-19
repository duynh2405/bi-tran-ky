/* Bí Trận Kỳ — Engine thuần (không đụng DOM). Chạy được ở Node và trình duyệt.
 *
 * Bàn cờ: 9 cột x 10 hàng, ô = r*9 + c. Hàng 0 là đáy của Đen, hàng 9 là đáy của Đỏ.
 * Ký tự quân: Đỏ = CHỮ HOA, Đen = chữ thường.
 *   K Tướng · A Sĩ · E Tượng · R Xe · C Pháo · H Mã · P Tốt.   '.' = ô trống, 'X' = Khối Đá.
 * Bên 0 = Đỏ (đi trước, nằm dưới), bên 1 = Đen (nằm trên).
 *
 * Địa hình (terr[i]) — bộ mới 19/12 (đo: bộ cũ gần như không dùng tới, xem BALANCE.md):
 *   'spring' Linh Tuyền: giữ yên 1 quân 3 lượt → +1 nước, rồi ô CẠN ('springDry', hết tác dụng).
 *   'fort'   Thành Lũy : quân đứng trên ô không bị Xe, Pháo ăn.
 *   'gate'   Truyền Tống: 2 ô đối xứng là cặp cổng; Xe/Pháo/Mã/Tốt đứng trên cổng được nhảy sang cổng kia
 *            (ô trống hoặc có địch ≠ Tướng; Tốt chỉ nhảy để tiến sang sân địch).
 *   Phục Địa (st.traps[s] = ô bẫy bí mật của bên s, -1 = không có, -2 = đã sập): quân địch (≠ Tướng) đi vào
 *            bị giữ chân 2 lượt của nó (st.stuck[i]), bẫy lộ ra rồi mất.
 * Bộ cũ vẫn chạy được nếu truyền vào (không còn sinh trên bản đồ): 'mountain' Cao Sơn · 'bridge' Cầu ·
 *   'tomb' / 'tombArmed' Cổ Mộ.
 * Nước đầu tiên của ván (st.n === 0) không được ăn Tướng (bày binh mù có thể để Pháo ngắm Tướng từ đầu).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BTK = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var W = 9, H = 10, N = 90;
  var SPRING_TURNS = 3;
  var DRAW_HALFMOVES = 120; // 60 nước mỗi bên không ăn quân

  // Tướng (chọn trước ván). st.gen = [idĐỏ, idĐen] hoặc null (ván thường). Mỗi Tướng có 1 chiêu dùng 1 lần/ván.
  //   swap  Hoán Vị   : đổi chỗ 2 quân nhà khác loại trong nhóm Xe/Pháo/Mã.
  //   rush  Xung Phong: đi 1 nước không ăn quân rồi được đi thêm 1 nước (nước thêm không ăn Tướng).
  //   stone Dời Núi   : đặt 1 Khối Đá vào ô trống không địa hình ở 4 hàng giữa (3–6).
  //   pierce Xuyên Sơn: 1 Pháo ăn quân như đứng trên Cao Sơn (qua 2 ngòi).
  //   leap  Phi Mã    : 1 Mã ăn/đi như đứng trên Cầu (không bị cản chân).
  //   castle Kim Thiền: Tướng đổi chỗ với 1 Sĩ nhà.
  // Chiêu không bao giờ ăn Tướng, không dùng trong nước thưởng.
  var GEN_SKILL = { muusi: 'swap', manh: 'rush', diasu: 'stone', thanxa: 'pierce', ky: 'leap', thietbich: 'castle' };
  function springTurns(st, side) { return st.gen && st.gen[side] === 'diasu' ? 2 : SPRING_TURNS; }

  // ---------- tiện ích ----------
  function rc(i) { return [(i / W) | 0, i % W]; }
  function idx(r, c) { return r * W + c; }
  function inb(r, c) { return r >= 0 && r < H && c >= 0 && c < W; }
  function sideOf(p) { if (p === '.' || p === 'X') return -1; return p === p.toUpperCase() ? 0 : 1; }
  function typeOf(p) { return p.toUpperCase(); }
  function isPiece(p) { return p !== '.' && p !== 'X'; }
  function isEnemy(p, side) { return isPiece(p) && sideOf(p) !== side; }
  function inPalace(side, r, c) {
    if (c < 3 || c > 5) return false;
    return side === 0 ? (r >= 7 && r <= 9) : (r >= 0 && r <= 2);
  }
  function ownHalf(side, r) { return side === 0 ? r >= 5 : r <= 4; }

  var START_ROWS = [
    'rheakaehr',
    '.........',
    '.c.....c.',
    'p.p.p.p.p',
    '.........',
    '.........',
    'P.P.P.P.P',
    '.C.....C.',
    '.........',
    'RHEAKAEHR'
  ];

  // ---------- trạng thái ----------
  // rows: 10 chuỗi dài 9. terrain: mảng [{r,c,type}] hoặc {idx:type}.
  function fromRows(rows, turn, terrain, opts) {
    var b = [], terr = [], sp = [];
    for (var i = 0; i < N; i++) { terr.push(null); sp.push(0); }
    for (var r = 0; r < H; r++) for (var c = 0; c < W; c++) b.push(rows[r][c]);
    if (Array.isArray(terrain)) terrain.forEach(function (t) { terr[idx(t.r, t.c)] = t.type; });
    else if (terrain) Object.keys(terrain).forEach(function (k) { terr[+k] = terrain[k]; });
    var stuck = []; for (i = 0; i < N; i++) stuck.push(0);
    var st = { b: b, terr: terr, sp: sp, turn: turn || 0, bonus: false, half: 0, gen: null, used: [false, false],
      traps: [-1, -1], stuck: stuck, n: 0, sprung: -1 };
    if (opts) for (var k in opts) st[k] = opts[k];
    return st;
  }
  function newGame(terrain) { return fromRows(START_ROWS, 0, terrain); }
  function clone(st) {
    return { b: st.b.slice(), terr: st.terr.slice(), sp: st.sp.slice(), turn: st.turn, bonus: st.bonus, half: st.half,
      gen: st.gen || null, used: st.used ? st.used.slice() : [false, false],
      traps: st.traps ? st.traps.slice() : [-1, -1], stuck: st.stuck ? st.stuck.slice() : new Array(N).fill(0),
      n: st.n || 0, sprung: -1 };
  }
  function findKing(b, side) {
    var ch = side === 0 ? 'K' : 'k';
    for (var i = 0; i < N; i++) if (b[i] === ch) return i;
    return -1;
  }

  // ---------- sinh nước đi giả (chưa lọc tự chiếu) ----------
  var ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  var DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  var HORSE = [[-2, -1, -1, 0], [-2, 1, -1, 0], [2, -1, 1, 0], [2, 1, 1, 0],
               [-1, -2, 0, -1], [1, -2, 0, -1], [-1, 2, 0, 1], [1, 2, 0, 1]];

  function pseudoFrom(st, from, out, mode) {
    var b = st.b, p = b[from], side = sideOf(p), t = typeOf(p);
    var r0 = (from / W) | 0, c0 = from % W, r, c, k, d;
    function add(to) { out.push({ from: from, to: to }); }
    if (t === 'R') {
      for (k = 0; k < 4; k++) {
        d = ORTH[k]; r = r0 + d[0]; c = c0 + d[1];
        while (inb(r, c)) {
          var square = idx(r, c), q = b[square], terrain = st.terr[square];
          if (q === '.') add(square);
          else { if (isEnemy(q, side) && terrain !== 'fort') add(square); break; }
          if (terrain === 'marsh') break;
          r += d[0]; c += d[1];
        }
      }
    } else if (t === 'C') {
      var onMountain = st.terr[from] === 'mountain' || mode === 'mountain';
      cannonRay: for (k = 0; k < 4; k++) {
        d = ORTH[k]; r = r0 + d[0]; c = c0 + d[1];
        while (inb(r, c) && b[idx(r, c)] === '.') {
          add(idx(r, c));
          if (st.terr[idx(r, c)] === 'marsh') continue cannonRay;
          r += d[0]; c += d[1];
        }
        if (!inb(r, c) || st.terr[idx(r, c)] === 'marsh') continue;
        // (r,c) là ngòi thứ 1 (quân bất kỳ hoặc đá)
        r += d[0]; c += d[1];
        while (inb(r, c) && b[idx(r, c)] === '.') {
          if (st.terr[idx(r, c)] === 'marsh') continue cannonRay;
          r += d[0]; c += d[1];
        }
        if (!inb(r, c)) continue;
        // quân đầu tiên sau ngòi 1: ăn được nếu là địch (đá thì không)
        if (isEnemy(b[idx(r, c)], side) && st.terr[idx(r, c)] !== 'fort') add(idx(r, c));
        if (onMountain && st.terr[idx(r, c)] !== 'marsh') {
          // quân đó (kể cả đá) làm ngòi thứ 2
          r += d[0]; c += d[1];
          while (inb(r, c) && b[idx(r, c)] === '.') {
            if (st.terr[idx(r, c)] === 'marsh') continue cannonRay;
            r += d[0]; c += d[1];
          }
          if (inb(r, c) && isEnemy(b[idx(r, c)], side) && st.terr[idx(r, c)] !== 'fort') add(idx(r, c));
        }
      }
    } else if (t === 'H') {
      var onBridge = st.terr[from] === 'bridge' || mode === 'bridge';
      for (k = 0; k < 8; k++) {
        d = HORSE[k]; r = r0 + d[0]; c = c0 + d[1];
        if (!inb(r, c)) continue;
        if (!onBridge && b[idx(r0 + d[2], c0 + d[3])] !== '.') continue; // cản chân (kể cả đá)
        var q2 = b[idx(r, c)];
        if (q2 === '.' || isEnemy(q2, side)) add(idx(r, c));
      }
    } else if (t === 'E') {
      for (k = 0; k < 4; k++) {
        d = DIAG[k]; r = r0 + 2 * d[0]; c = c0 + 2 * d[1];
        if (!inb(r, c) || !ownHalf(side, r)) continue;
        if (b[idx(r0 + d[0], c0 + d[1])] !== '.') continue; // mắt tượng
        var q3 = b[idx(r, c)];
        if (q3 === '.' || isEnemy(q3, side)) add(idx(r, c));
      }
    } else if (t === 'A') {
      for (k = 0; k < 4; k++) {
        d = DIAG[k]; r = r0 + d[0]; c = c0 + d[1];
        if (!inPalace(side, r, c)) continue;
        var q4 = b[idx(r, c)];
        if (q4 === '.' || isEnemy(q4, side)) add(idx(r, c));
      }
    } else if (t === 'K') {
      for (k = 0; k < 4; k++) {
        d = ORTH[k]; r = r0 + d[0]; c = c0 + d[1];
        if (!inPalace(side, r, c)) continue;
        var q5 = b[idx(r, c)];
        if (q5 === '.' || isEnemy(q5, side)) add(idx(r, c));
      }
    } else if (t === 'P') {
      var fwd = side === 0 ? -1 : 1;
      var crossed = side === 0 ? r0 <= 4 : r0 >= 5;
      var steps = crossed ? [[fwd, 0], [0, -1], [0, 1]] : [[fwd, 0]];
      for (k = 0; k < steps.length; k++) {
        r = r0 + steps[k][0]; c = c0 + steps[k][1];
        if (!inb(r, c)) continue;
        var q6 = b[idx(r, c)];
        if (q6 === '.' || isEnemy(q6, side)) add(idx(r, c));
      }
    }
    // Truyền Tống: nhảy sang cổng đối xứng
    if (st.terr[from] === 'gate' && 'RCHP'.indexOf(t) >= 0) {
      var o = N - 1 - from, qo = b[o], or = (o / W) | 0;
      if (st.terr[o] === 'gate' && (qo === '.' || (isEnemy(qo, side) && typeOf(qo) !== 'K')) &&
          (t !== 'P' || (side === 0 ? or < r0 : or > r0))) add(o);
    }
  }

  function pseudoMoves(st, side) {
    var out = [];
    for (var i = 0; i < N; i++) if (sideOf(st.b[i]) === side && !(st.stuck && st.stuck[i] > 0)) pseudoFrom(st, i, out);
    return out;
  }

  // ---------- chiêu của Tướng (giả, chưa lọc tự chiếu) ----------
  function skillOf(st, side) { return st.gen && st.gen[side] ? GEN_SKILL[st.gen[side]] || null : null; }
  function skillReady(st, side) { return !!skillOf(st, side) && !(st.used && st.used[side]) && !st.bonus; }
  function skillPseudo(st, side) {
    var out = [];
    if (!skillReady(st, side)) return out;
    var kind = skillOf(st, side), b = st.b, i, j;
    function key(m) { return m.from * 100 + m.to; }
    if (kind === 'swap') {
      var own = [];
      for (i = 0; i < N; i++) if (sideOf(b[i]) === side && 'RCH'.indexOf(typeOf(b[i])) >= 0) own.push(i);
      own = own.filter(function (x) { return !(st.stuck && st.stuck[x] > 0); });
      for (i = 0; i < own.length; i++) for (j = i + 1; j < own.length; j++)
        if (typeOf(b[own[i]]) !== typeOf(b[own[j]])) out.push({ from: own[i], to: own[j], skill: kind });
    } else if (kind === 'rush') {
      pseudoMoves(st, side).forEach(function (m) { if (b[m.to] === '.') out.push({ from: m.from, to: m.to, skill: kind }); });
    } else if (kind === 'stone') {
      for (i = 3 * W; i < 7 * W; i++) if (b[i] === '.' && !st.terr[i]) out.push({ from: i, to: i, skill: kind });
    } else if (kind === 'pierce' || kind === 'leap') {
      var t = kind === 'pierce' ? 'C' : 'H', mode = kind === 'pierce' ? 'mountain' : 'bridge';
      for (i = 0; i < N; i++) {
        if (sideOf(b[i]) !== side || typeOf(b[i]) !== t || (st.stuck && st.stuck[i] > 0)) continue;
        var plain = [], ext = [], seen = {};
        pseudoFrom(st, i, plain); pseudoFrom(st, i, ext, mode);
        plain.forEach(function (m) { seen[key(m)] = 1; });
        ext.forEach(function (m) {
          if (seen[key(m)] || typeOf(b[m.to]) === 'K') return;
          if (kind === 'pierce' && !isPiece(b[m.to])) return;
          out.push({ from: m.from, to: m.to, skill: kind });
        });
      }
    } else if (kind === 'castle') {
      var k = findKing(b, side);
      for (i = 0; i < N; i++) if (sideOf(b[i]) === side && typeOf(b[i]) === 'A') out.push({ from: k, to: i, skill: kind });
    }
    return out;
  }

  // ---------- chiếu / lộ mặt ----------
  function kingsFacing(b) {
    var a = findKing(b, 0), d = findKing(b, 1);
    if (a < 0 || d < 0 || a % W !== d % W) return false;
    for (var i = d + W; i < a; i += W) if (b[i] !== '.') return false;
    return true;
  }
  // `side` đang bị chiếu (hoặc đã mất Tướng, hoặc hai Tướng lộ mặt)
  function inCheck(st, side) {
    var k = findKing(st.b, side);
    if (k < 0) return true;
    if (kingsFacing(st.b)) return true;
    var ms = pseudoMoves(st, 1 - side);
    for (var i = 0; i < ms.length; i++) if (ms[i].to === k) return true;
    return false;
  }

  // ---------- đi quân ----------
  // Linh Tuyền: đếm lượt giữ yên; trả về true nếu được nước thưởng
  function springTick(st, ns, side, from, to) {
    var got = false;
    for (var i = 0; i < N; i++) {
      if (ns.terr[i] !== 'spring') continue;
      if (to === i || from === i) { ns.sp[i] = 0; continue; }
      if (!st.bonus && sideOf(ns.b[i]) === side && typeOf(ns.b[i]) !== 'K') {
        ns.sp[i]++;
        if (ns.sp[i] >= springTurns(st, side)) { ns.sp[i] = 0; got = true; ns.terr[i] = 'springDry'; }
      }
    }
    return got;
  }
  function finishTurn(ns, side, gotBonus) {
    ns.bonus = false; ns.n = (ns.n || 0) + 1;
    if (gotBonus && findKing(ns.b, 1 - side) >= 0) {
      ns.bonus = true; ns.turn = side;
      if (legalMoves(ns).length === 0) { ns.bonus = false; ns.turn = 1 - side; }
    } else ns.turn = 1 - side;
    // hết lượt của `side`: quân bị bẫy của nó bớt 1 lượt giữ chân
    if (ns.turn !== side && ns.stuck) for (var i = 0; i < N; i++) if (ns.stuck[i] > 0 && sideOf(ns.b[i]) === side) ns.stuck[i]--;
    return ns;
  }

  function applyMove(st, mv) {
    var sk = mv.skill, ns, side;
    if (sk === 'swap' || sk === 'stone' || sk === 'castle') {
      ns = clone(st); side = st.turn;
      if (sk === 'stone') ns.b[mv.from] = 'X';
      else { var tmp = ns.b[mv.from]; ns.b[mv.from] = ns.b[mv.to]; ns.b[mv.to] = tmp; }
      ns.used[side] = true; ns.half = st.half + 1;
      return finishTurn(ns, side, springTick(st, ns, side, mv.from, mv.to));
    }
    ns = clone(st);
    var from = mv.from, to = mv.to, piece = ns.b[from], captured = ns.b[to];
    side = sideOf(piece);
    ns.b[to] = piece; ns.b[from] = '.';
    // Cổ Mộ: quân ăn rời ô → thành Khối Đá
    if (st.terr[from] === 'tombArmed') { ns.b[from] = 'X'; ns.terr[from] = null; }
    // Cổ Mộ: có quân (không phải Tướng) bị ăn tại ô
    if (isPiece(captured) && typeOf(captured) !== 'K' && ns.terr[to] === 'tomb') ns.terr[to] = 'tombArmed';
    ns.half = isPiece(captured) ? 0 : st.half + 1;
    if (sk) ns.used[side] = true;
    // Phục Địa: quân địch bước vào bẫy → giữ chân (3 = đếm cả lượt đang đi, còn 2 lượt sau)
    ns.stuck[to] = 0; ns.stuck[from] = 0;
    var o = 1 - side;
    if (ns.traps[o] === to && typeOf(piece) !== 'K') { ns.traps[o] = -2; ns.stuck[to] = 3; ns.sprung = to; }
    var got = springTick(st, ns, side, from, to);
    return finishTurn(ns, side, got || sk === 'rush');
  }

  // noSkill = true: bỏ qua chiêu (AI dùng ở nút sâu cho nhanh)
  function legalMoves(st, noSkill) {
    var side = st.turn, ms = pseudoMoves(st, side), out = [];
    if (!noSkill) ms = ms.concat(skillPseudo(st, side));
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if ((st.bonus || !st.n) && typeOf(st.b[m.to]) === 'K' && isPiece(st.b[m.to])) continue; // nước thưởng / nước đầu ván không ăn Tướng
      var ns = applyMove(st, m);
      if (!inCheck(ns, side)) out.push(m);
    }
    return out;
  }
  function isLegal(st, mv) {
    var ms = legalMoves(st);
    for (var i = 0; i < ms.length; i++)
      if (ms[i].from === mv.from && ms[i].to === mv.to && (ms[i].skill || null) === (mv.skill || null)) return true;
    return false;
  }
  function play(st, mv) {
    if (!isLegal(st, mv)) throw new Error('Nước đi không hợp lệ: ' + mv.from + '->' + mv.to);
    return applyMove(st, mv);
  }

  // ---------- kết quả ----------
  // {over:false} hoặc {over:true, winner:0|1|null, reason}
  function status(st) {
    if (findKing(st.b, 0) < 0) return { over: true, winner: 1, reason: 'king-captured' };
    if (findKing(st.b, 1) < 0) return { over: true, winner: 0, reason: 'king-captured' };
    if (legalMoves(st).length === 0)
      return { over: true, winner: 1 - st.turn, reason: inCheck(st, st.turn) ? 'checkmate' : 'stalemate' };
    if (st.half >= DRAW_HALFMOVES) return { over: true, winner: null, reason: 'no-capture' };
    return { over: false };
  }
  var TCODE = { mountain: 'm', bridge: 'b', tomb: 't', tombArmed: 'T', spring: 's', springDry: 'd', fort: 'f', gate: 'g', marsh: 'w' };
  function positionKey(st) {
    return st.b.join('') + '|' + st.terr.map(function (t) { return t ? TCODE[t] || '?' : '-'; }).join('') + '|' +
      (st.stuck ? st.stuck.join('') : '') + '|' + (st.traps ? st.traps.join(',') : '') + '|' +
      st.sp.join('') + '|' + st.turn + (st.bonus ? 'b' : '') + (st.used ? (st.used[0] ? 'u' : '-') + (st.used[1] ? 'u' : '-') : '');
  }

  // Game: bọc state + lịch sử để bắt lặp thế (3 lần = hòa)
  function Game(state) {
    this.state = state || newGame();
    this.keys = {}; this.keys[positionKey(this.state)] = 1;
    this.over = null;
  }
  Game.prototype.play = function (mv) {
    this.state = play(this.state, mv);
    var k = positionKey(this.state);
    this.keys[k] = (this.keys[k] || 0) + 1;
    var s = status(this.state);
    if (!s.over && this.keys[k] >= 3) s = { over: true, winner: null, reason: 'repetition' };
    this.over = s.over ? s : null;
    return this.over;
  };

  // ---------- tiện ích hiển thị / serialize ----------
  function serialize(st) { return JSON.stringify(st); }
  function deserialize(s) { return JSON.parse(s); }
  function toRows(st) {
    var rows = [];
    for (var r = 0; r < H; r++) rows.push(st.b.slice(r * W, r * W + W).join(''));
    return rows;
  }
  // Nước đi từ một ô, kèm loại: 'move' | 'capture'
  function movesFrom(st, from) {
    return legalMoves(st, true).filter(function (m) { return m.from === from; }).map(function (m) {
      return { from: m.from, to: m.to, capture: isPiece(st.b[m.to]) };
    });
  }
  // Các nước chiêu hợp lệ hiện có (rỗng nếu không có Tướng/đã dùng)
  function skillMoves(st) {
    if (!skillReady(st, st.turn)) return [];
    return legalMoves(st).filter(function (m) { return !!m.skill; });
  }
  function perft(st, depth) {
    if (depth === 0) return 1;
    var ms = legalMoves(st), n = 0;
    for (var i = 0; i < ms.length; i++) n += depth === 1 ? 1 : perft(applyMove(st, ms[i]), depth - 1);
    return n;
  }

  return {
    W: W, H: H, N: N, START_ROWS: START_ROWS, SPRING_TURNS: SPRING_TURNS,
    rc: rc, idx: idx, inPalaceCell: inPalace, sideOf: sideOf, typeOf: typeOf, isPiece: isPiece,
    fromRows: fromRows, newGame: newGame, clone: clone, findKing: findKing,
    pseudoMoves: pseudoMoves, legalMoves: legalMoves, isLegal: isLegal, movesFrom: movesFrom,
    applyMove: applyMove, play: play, inCheck: inCheck, kingsFacing: kingsFacing,
    status: status, positionKey: positionKey, Game: Game,
    serialize: serialize, deserialize: deserialize, toRows: toRows, perft: perft,
    GEN_SKILL: GEN_SKILL, skillOf: skillOf, skillReady: skillReady, skillMoves: skillMoves, springTurns: springTurns
  };
});

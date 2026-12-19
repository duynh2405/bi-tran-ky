/* Bí Trận Kỳ — AI cơ bản (M4). Đánh giá điểm quân + ưu tiên ô địa hình + tránh mất Tướng.
 * Dễ  : tham lam 1 nước + nhiễu, thỉnh thoảng đi bừa.
 * Vừa : alpha-beta, đào sâu dần tới độ sâu 3 (giới hạn thời gian).
 * AI không bao giờ đọc đội hình đối thủ lúc bày binh: chỉ nhận trạng thái ván đã lộ. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'), require('./setup.js'));
  else root.BTKAI = factory(root.BTK, root.BTKSetup);
})(typeof self !== 'undefined' ? self : this, function (E, SU) {
  'use strict';
  var VAL = { K: 0, R: 90, C: 46, H: 42, E: 18, A: 18, P: 10 };
  var WIN = 100000, SKILL_VAL = 14;

  function evaluate(st, ai) {
    var score = 0, b = st.b;
    for (var i = 0; i < 90; i++) {
      var p = b[i];
      if (p === '.' || p === 'X') continue;
      var side = E.sideOf(p), t = p.toUpperCase(), r = (i / 9) | 0, c = i % 9, v = VAL[t];
      if (t === 'P') {
        var adv = side === 0 ? 6 - r : r - 3;
        if (adv > 0) v += 6 + adv * 2;
        if (side === 0 ? r <= 4 : r >= 5) v += 8;
      } else if (t === 'R' || t === 'H' || t === 'C') {
        v += 3 - Math.abs(c - 4) * 0.6;
      }
      var tr = st.terr[i];
      if (tr === 'spring' && t !== 'K') v += 9 + st.sp[i] * 5;
      else if (tr === 'mountain' && t === 'C') v += 9;
      else if (tr === 'bridge' && t === 'H') v += 7;
      else if (tr === 'fort' && t !== 'K') v += 6;
      else if (tr === 'gate' && t !== 'K') v += 4;
      if (st.stuck && st.stuck[i] > 0) v -= 4 * st.stuck[i];
      score += side === ai ? v : -v;
    }
    // chiêu Tướng chưa dùng là một lá bài tẩy: giữ lại trừ khi dùng có lợi rõ
    if (st.gen) for (var s2 = 0; s2 < 2; s2++) if (st.gen[s2] && !st.used[s2]) score += s2 === ai ? SKILL_VAL : -SKILL_VAL;
    return score;
  }

  function orderMoves(st, ms) {
    return ms.map(function (m) {
      var tv = E.isPiece(st.b[m.to]) ? (st.b[m.to].toUpperCase() === 'K' ? 5000 : VAL[st.b[m.to].toUpperCase()] * 10 - VAL[st.b[m.from].toUpperCase()]) : 0;
      if (st.terr[m.to] === 'spring') tv += 4;
      return { m: m, k: tv };
    }).sort(function (a, b) { return b.k - a.k; }).map(function (x) { return x.m; });
  }

  function Timeout() {}
  function search(st, depth, alpha, beta, ai, ctx) {
    if (ctx.deadline && ((++ctx.nodes & 255) === 0) && Date.now() > ctx.deadline) throw new Timeout();
    var ms = E.legalMoves(st, true); // nút sâu: bỏ chiêu cho nhanh (chiêu chỉ xét ở gốc)
    if (!ms.length && E.skillReady(st, st.turn)) ms = E.legalMoves(st);
    if (!ms.length) return st.turn === ai ? -WIN - depth : WIN + depth;
    if (depth === 0) return evaluate(st, ai);
    ms = orderMoves(st, ms);
    var max = st.turn === ai, best = max ? -Infinity : Infinity;
    for (var i = 0; i < ms.length; i++) {
      var ns = E.applyMove(st, ms[i]), v;
      if (E.findKing(ns.b, 1 - st.turn) < 0) v = st.turn === ai ? WIN + depth : -WIN - depth;
      else v = search(ns, depth - 1, alpha, beta, ai, ctx);
      if (max) { if (v > best) best = v; if (best > alpha) alpha = best; }
      else { if (v < best) best = v; if (best < beta) beta = best; }
      if (alpha >= beta) break;
    }
    return best;
  }

  function easyMove(st, rand) {
    var ai = st.turn, ms = E.legalMoves(st);
    if (!ms.length) return null;
    if (rand() < 0.15) return ms[(rand() * ms.length) | 0];
    var best = null, bs = -Infinity;
    ms.forEach(function (m) {
      var ns = E.applyMove(st, m), s;
      if (E.findKing(ns.b, 1 - ai) < 0) s = WIN;
      else s = evaluate(ns, ai) + rand() * 25;
      if (s > bs) { bs = s; best = m; }
    });
    return best;
  }

  function mediumMove(st, rand, opts) {
    opts = opts || {};
    var ai = st.turn, ms = E.legalMoves(st);
    if (!ms.length) return null;
    var maxDepth = opts.depth || 3, ctx = { nodes: 0, deadline: Date.now() + (opts.ms || 1500) };
    var best = ms[0], order = orderMoves(st, ms);
    for (var d = 1; d <= maxDepth; d++) {
      var iterBest = null, iterScore = -Infinity, alpha = -Infinity, scored = [];
      try {
        for (var i = 0; i < order.length; i++) {
          var ns = E.applyMove(st, order[i]), v;
          if (E.findKing(ns.b, 1 - ai) < 0) v = WIN + d;
          else v = search(ns, d - 1, alpha, Infinity, ai, ctx);
          // tránh lặp thế khi đang hơn (opts.seen = {positionKey: số lần đã gặp}); đang thua thì lặp để cầu hòa là được
          if (opts.seen && v > -60 && v < WIN - 100) { var rep = opts.seen[E.positionKey(ns)] || 0; if (rep) v -= 35 * rep; }
          // nước đi thưởng: lượt vẫn của AI → search đã xử lý bằng st.turn
          scored.push({ m: order[i], v: v });
          if (v > iterScore) { iterScore = v; iterBest = order[i]; }
          if (v - 4 > alpha) alpha = v - 4; // cửa sổ rộng 4 điểm để các nước gần bằng nhau có điểm chính xác
        }
      } catch (e) { if (e instanceof Timeout) break; throw e; }
      best = iterBest;
      // chọn ngẫu nhiên trong các nước gần bằng nhau (chỉ khi không có chiếu hết)
      if (iterScore < WIN - 100 && d === maxDepth) {
        var near = scored.filter(function (x) { return x.v >= iterScore - 3; });
        if (near.length > 1) best = near[(rand() * near.length) | 0].m;
      }
      order = [best].concat(order.filter(function (m) { return m !== best; }));
      if (iterScore >= WIN - 100) break;
    }
    return best;
  }

  function chooseMove(st, level, rand, opts) {
    rand = rand || Math.random;
    // AI không được biết bẫy bí mật của đối thủ: tìm nước trên bản sao đã xóa bẫy đó
    var foe = 1 - st.turn;
    if (st.traps && st.traps[foe] >= 0) { st = E.clone(st); st.traps[foe] = -1; }
    return level === 'easy' ? easyMove(st, rand) : mediumMove(st, rand, opts);
  }

  // AI bày binh: chọn mẫu hoặc ngẫu nhiên, không biết gì về đối thủ.
  function chooseSetup(side, level, rand, gen) {
    rand = rand || Math.random;
    if (level !== 'easy' && rand() < 0.5) {
      var p = SU.PRESETS[(rand() * SU.PRESETS.length) | 0], it = SU.presetItems(side, p.id);
      if (SU.validate(side, it, gen).ok) return it;
    }
    return SU.randomSetup(side, rand, gen);
  }
  // AI chọn Tướng ngẫu nhiên (không biết Tướng của người chơi)
  function chooseTrap(side, rand, terrain) { return SU.randomTrap(side, rand, terrain); }
  function chooseGeneral(rand) { rand = rand || Math.random; return SU.GENERALS[(rand() * SU.GENERALS.length) | 0].id; }

  return { evaluate: evaluate, chooseMove: chooseMove, chooseSetup: chooseSetup, chooseGeneral: chooseGeneral, chooseTrap: chooseTrap, easyMove: easyMove, mediumMove: mediumMove };
});

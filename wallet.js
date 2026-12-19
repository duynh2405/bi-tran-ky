/* Bí Trận Kỳ — ví Ngân Lượng (thuần logic, chạy được trong Node để test).
 * Chỉ đồ trang trí, không ảnh hưởng thắng thua. Lưu trong máy; kiểm tổng đơn giản để phát hiện sửa tay. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./themes.js'));
  else root.BTK_WALLET = factory(root.BTK_THEMES);
})(typeof self !== 'undefined' ? self : this, function (T) {
  var LOGIN = [20, 25, 30, 35, 40, 50, 100];   // quà ngày 1→7 liên tục, sau đó lặp lại
  var PP_PER_DAY = 5;                          // số ván 2 người được thưởng mỗi ngày
  var MIN_PLIES = 20;                          // thua/ván 2 người phải đánh ≥ 10 nước mỗi bên

  function fresh() {
    return { v: 1, coins: 0, owned: {}, eq: Object.assign({}, T.DEFAULT), login: { day: '', streak: 0 }, pp: { day: '', n: 0 }, earned: 0 };
  }
  function dayNum(d) { var p = String(d).split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); }
  function owns(s, id) { var it = T.item(id); return !!it && (it.price === 0 || !!s.owned[id]); }

  // Thưởng cuối ván. info: {mode:'ai'|'local', level:'easy'|'medium', result:'w'|'l'|'d' (với chế độ máy: góc nhìn người chơi),
  //   plies, mate (thắng bằng chiếu bí), skill (người thắng có dùng chiêu), day}
  function reward(s, info) {
    var lines = [], plies = info.plies || 0;
    if (info.mode === 'ai') {
      if (info.result === 'w') {
        lines.push(['Thắng máy ' + (info.level === 'easy' ? 'Dễ' : 'Vừa'), info.level === 'easy' ? 30 : 60]);
        if (info.mate) lines.push(['Chiếu bí', 10]);
        if (info.skill) lines.push(['Dùng chiêu Tướng', 5]);
      } else if (info.result === 'd') lines.push(['Hòa', 15]);
      else if (plies >= MIN_PLIES) lines.push(['Đánh hết mình', 10]);
    } else if (plies >= MIN_PLIES) {
      var n = s.pp.day === info.day ? s.pp.n : 0;
      if (n < PP_PER_DAY) lines.push(['Ván 2 người', 15]);
    }
    var total = lines.reduce(function (a, l) { return a + l[1]; }, 0);
    return { total: total, lines: lines };
  }
  function applyReward(s, info, rew) {
    if (info.mode !== 'ai' && rew.total > 0) { if (s.pp.day !== info.day) s.pp = { day: info.day, n: 0 }; s.pp.n++; }
    s.coins += rew.total; s.earned += rew.total; return s;
  }
  // Quà đăng nhập: trả về số lượng được nhận hôm nay (0 nếu đã nhận)
  function login(s, today) {
    if (s.login.day === today) return 0;
    var cont = s.login.day && dayNum(today) - dayNum(s.login.day) === 1;
    var streak = cont ? s.login.streak + 1 : 1, amt = LOGIN[(streak - 1) % LOGIN.length];
    s.login = { day: today, streak: streak }; s.coins += amt; s.earned += amt; return amt;
  }
  function buy(s, id) {
    var it = T.item(id); if (!it) return 'Không có món này';
    if (owns(s, id)) return 'Đã có';
    if (s.coins < it.price) return 'Thiếu ' + (it.price - s.coins) + ' Ngân Lượng';
    s.coins -= it.price; s.owned[id] = 1; return null;
  }
  function equip(s, id) {
    var it = T.item(id); if (!it) return 'Không có món này';
    if (!owns(s, id)) return 'Chưa sở hữu';
    s.eq[it.slot] = id; return null;
  }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function pack(s) { var d = JSON.stringify(s); return JSON.stringify({ d: d, h: hash('btk:' + d + ':銀') }); }
  function unpack(str) {
    try {
      var o = JSON.parse(str); if (!o || typeof o.d !== 'string' || o.h !== hash('btk:' + o.d + ':銀')) return fresh();
      var s = Object.assign(fresh(), JSON.parse(o.d)); s.eq = Object.assign({}, T.DEFAULT, s.eq);
      Object.keys(s.eq).forEach(function (k) { if (!owns(s, s.eq[k])) s.eq[k] = T.DEFAULT[k]; });
      return s;
    } catch (e) { return fresh(); }
  }
  return { fresh: fresh, reward: reward, applyReward: applyReward, login: login, buy: buy, equip: equip, owns: owns, pack: pack, unpack: unpack, LOGIN: LOGIN, PP_PER_DAY: PP_PER_DAY };
});

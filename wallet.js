/* Bí Trận Kỳ — ví Ngân Lượng (thuần logic, chạy được trong Node để test).
 * Chỉ đồ trang trí, không ảnh hưởng thắng thua. Lưu trong máy; kiểm tổng đơn giản để phát hiện sửa tay. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./themes.js'));
  else root.BTK_WALLET = factory(root.BTK_THEMES);
})(typeof self !== 'undefined' ? self : this, function (T) {
  var LOGIN = [20, 25, 30, 35, 40, 50, 100];   // quà ngày 1→7 liên tục, sau đó lặp lại
  var PP_PER_DAY = 5;                          // số ván 2 người được thưởng mỗi ngày
  var MIN_PLIES = 20;                          // thua/ván 2 người phải đánh ≥ 10 nước mỗi bên
  var CHEST_PRICE = 500, CHEST_REFUND = 300, CHEST_PITY = 10, QUEST_REWARD = 40;
  var CHEST_ODDS = [70, 22, 7, 1];

  function fresh() {
    return { v: 1, coins: 0, owned: {}, eq: Object.assign({}, T.DEFAULT), login: { day: '', streak: 0 }, pp: { day: '', n: 0 }, earned: 0,
      quests: { day: '', counts: {}, claimed: {} }, chest: { free: 0, dry: 0 }, settled: [] };
  }
  function dayNum(d) { var p = String(d).split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); }
  function owns(s, id) { var it = T.item(id); return !!it && (it.price === 0 || !!s.owned[id]); }

  // Thưởng cuối ván. info: {mode:'ai'|'local', level:'easy'|'medium'|'hard', result:'w'|'l'|'d' (với chế độ máy: góc nhìn người chơi),
  //   plies, mate (thắng bằng chiếu bí), skill (người thắng có dùng chiêu), day}
  function reward(s, info) {
    var lines = [], plies = info.plies || 0;
    if (info.mode === 'ai') {
      if (info.result === 'w') {
        lines.push(['Thắng máy ' + ({ easy: 'Dễ', hard: 'Khó' }[info.level] || 'Vừa'), { easy: 30, hard: 100 }[info.level] || 60]);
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
    if (streak % LOGIN.length === 0) s.chest.free++;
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
  var QUEST_GENERALS = [
    ['manh', 'Mãnh Tướng'], ['muusi', 'Mưu Sĩ'], ['thanxa', 'Thần Xạ'],
    ['ky', 'Kỵ Tướng'], ['thietbich', 'Thiết Bích'], ['diasu', 'Địa Sư']
  ];
  var QUEST_CAPTURES = [['C', 'Pháo', 5], ['R', 'Xe', 4], ['H', 'Mã', 3]];
  var QUEST_TERRAIN = [['spring', 'Kích hoạt Linh Tuyền'], ['gate', 'Đi qua Truyền Tống'], ['trap', 'Giữ chân đối thủ bằng Phục Địa']];
  function daily(s, today) {
    var d = dayNum(today), pick = (list, offset) => list[((d + offset) % list.length + list.length) % list.length];
    var g = pick(QUEST_GENERALS, 0), c = pick(QUEST_CAPTURES, 1), t = pick(QUEST_TERRAIN, Math.floor(d / 3));
    var state = s.quests.day === today ? s.quests : { counts: {}, claimed: {} };
    return [
      { id: 'win-' + g[0], label: 'Thắng máy với ' + g[1], target: 1 },
      { id: 'cap-' + c[0], label: 'Ăn ' + c[2] + ' quân bằng ' + c[1], target: c[2] },
      { id: t[0], label: t[1], target: 1 }
    ].map(q => Object.assign(q, { count: Math.min(q.target, state.counts[q.id] || 0), claimed: !!state.claimed[q.id] }));
  }
  function questDay(s, today) {
    if (s.quests.day !== today) s.quests = { day: today, counts: {}, claimed: {} };
    return s.quests;
  }
  function recordDaily(s, today, counts) {
    var state = questDay(s, today);
    daily(s, today).forEach(q => { state.counts[q.id] = Math.min(q.target, q.count + (counts[q.id] || 0)); });
  }
  function claim(s, today, id) {
    var q = daily(s, today).find(q => q.id === id);
    if (!q || q.claimed || q.count < q.target) return false;
    questDay(s, today).claimed[id] = true;
    s.coins += QUEST_REWARD; s.earned += QUEST_REWARD;
    return true;
  }
  function openChest(s, random) {
    random = random || Math.random;
    var free = s.chest.free > 0;
    if (!free && s.coins < CHEST_PRICE) return null;
    var pools = CHEST_ODDS.map(() => []);
    T.SLOTS.forEach(slot => slot.list.forEach(it => { if (!owns(s, it.id)) pools[it.tier - 1].push(it); }));
    if (free) s.chest.free--; else s.coins -= CHEST_PRICE;
    var available = pools.map((pool, index) => pool.length ? index : -1).filter(index => index >= 0);
    if (!available.length) {
      s.coins += CHEST_REFUND;
      return { refund: CHEST_REFUND };
    }
    var rare = available.filter(i => i >= 2);
    if (s.chest.dry >= CHEST_PITY - 1 && rare.length) available = rare;
    var roll = random() * available.reduce((sum, i) => sum + CHEST_ODDS[i], 0);
    var tier = available.find(i => (roll -= CHEST_ODDS[i]) < 0);
    var pool = pools[tier], item = pool[Math.floor(random() * pool.length)];
    s.owned[item.id] = 1;
    s.chest.dry = tier >= 2 ? 0 : Math.min(CHEST_PITY - 1, s.chest.dry + 1);
    return { item: item };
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
  return { fresh: fresh, reward: reward, applyReward: applyReward, login: login, buy: buy, equip: equip, owns: owns,
    daily: daily, recordDaily: recordDaily, claim: claim, openChest: openChest, pack: pack, unpack: unpack,
    LOGIN: LOGIN, PP_PER_DAY: PP_PER_DAY, QUEST_REWARD: QUEST_REWARD, CHEST_PRICE: CHEST_PRICE };
});

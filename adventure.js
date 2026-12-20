/* Dữ liệu Viễn Chinh và luyện tập. Dùng lại luật và cách bày quân của game. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'), require('./setup.js'));
  else root.BTK_ADVENTURE = factory(root.BTK, root.BTKSetup);
})(typeof self !== 'undefined' ? self : this, function (E, SU) {
  'use strict';

  // ---------- Viễn Chinh: 3 chương × 5 ải, thế trận dàn sẵn ----------
  // kind 'battle': hai bên xếp sẵn, đánh thắng máy. kind 'puzzle': chiếu hết trong `moves` nước (Đen phòng thủ tốt nhất).
  // Sao: battle ★ thắng · ★★ thắng trong `par` nước · ★★★ thêm không dùng Đi lại. puzzle ★★★ không Đi lại, ★★ có Đi lại.
  const CHAPTERS = [
    { id: 'c1', name: 'Bến Sương', sub: 'Chương I', art: 'thuymac', text: 'Toán quân tiền trạm đóng ở bến sông mù sương.' },
    { id: 'c2', name: 'Hai Cổng', sub: 'Chương II', art: 'trangthu', text: 'Cổng đá cổ nối hai bờ, kỵ binh địch phi như gió.' },
    { id: 'c3', name: 'Ải Hắc Thạch', sub: 'Chương III', art: 'cungdien', text: 'Thành đá đen của Mưu Sĩ, nơi mọi nước đi đều có bẫy.' }
  ];
  const T = (r, c, type) => ({ r, c, type });
  const STAGES = [
    // ── Chương I ──
    { id: '1-1', ch: 0, kind: 'battle', name: 'Tiền Đồn', level: 'easy', par: 30, gen: ['manh', null],
      text: 'Ta hơn một Xe. Dồn quân qua sông, đừng để Mã địch quấy rối.',
      rows: ['..eakae..', '.........', '.h.....c.', 'p...p...p', '.........', '.........', 'P.P...P.P', '.C.......', '.........', 'RHEAKAE..'],
      terrain: [T(5, 2, 'spring'), T(4, 6, 'spring')] },
    { id: '1-2', ch: 0, kind: 'puzzle', name: 'Mật Lệnh', moves: 2, gen: [null, null],
      text: 'Hai Xe phối hợp.',
      rows: ['.....k...', '.........', '.....c...', '.R.......', '.........', '.........', '.........', '.....R...', '...K.....', '.........'],
      terrain: [] },
    { id: '1-3', ch: 0, kind: 'battle', name: 'Vượt Sông', level: 'easy', par: 34, gen: ['thanxa', null],
      text: 'Hai Xe mở đường. Thành Lũy che quân khỏi Xe, Pháo địch.',
      rows: ['r.eakaeh.', '.........', '....c....', 'p.p...p.p', '.........', '.........', '..P.P.P..', '....C....', '.........', 'RH.AKAEHR'],
      terrain: [T(4, 1, 'fort'), T(5, 7, 'fort')] },
    { id: '1-4', ch: 0, kind: 'puzzle', name: 'Đánh Úp', moves: 2, gen: [null, null],
      text: 'Bãi Lầy bắt Xe, Pháo dừng lại. Tính cả nó khi chiếu.',
      rows: ['.P...k...', '.........', '.......c.', '.........', '.r.......', '.........', '.........', 'R........', '.........', '....K....'],
      terrain: [{ r: 4, c: 3, type: 'marsh' }] },
    { id: '1-5', ch: 0, kind: 'battle', name: 'Thủy Trại', level: 'easy', par: 45, boss: true, gen: ['diasu', 'thietbich'],
      text: 'Thiết Bích giữ trại bằng Sĩ, Tượng dày. Trận đầy đủ đầu tiên.',
      rows: ['rheakaehr', '.........', '.c.....c.', 'p.p.p.p.p', '.........', '.........', 'P.P.P.P.P', '.C.....C.', '.........', 'RHEAKAEHR'],
      terrain: [T(5, 0, 'spring'), T(4, 8, 'spring'), T(4, 2, 'marsh'), T(5, 6, 'marsh')] },
    // ── Chương II ──
    { id: '2-1', ch: 1, kind: 'battle', name: 'Cổng Đá', level: 'medium', par: 50, gen: ['ky', null],
      text: 'Mã đứng trên cổng có thể nhảy thẳng sang cổng bên kia.',
      rows: ['r.eakae..', '.........', '.h.......', 'p.p.p...p', '.........', '.........', 'P...P.P.P', '.C.....H.', '.........', 'RHEAKAE..'],
      terrain: [T(3, 1, 'gate'), T(6, 7, 'gate')] },
    { id: '2-2', ch: 1, kind: 'puzzle', name: 'Xuyên Cổng', moves: 2, gen: [null, null],
      text: 'Mã đứng trên cổng nhảy được sang cổng bên kia.',
      rows: ['.....k...', '.........', 'e..a.....', '..R......', '.........', '........R', '.........', '..H......', '...K.....', '.........'],
      terrain: [{ r: 2, c: 6, type: 'gate' },{ r: 7, c: 2, type: 'gate' }] },
    { id: '2-3', ch: 1, kind: 'battle', name: 'Đầm Lầy', level: 'medium', par: 42, gen: ['manh', null],
      text: 'Bãi Lầy chặn đường Xe, Pháo. Tìm lối đi vòng.',
      rows: ['..eakae.r', '.........', '.c.....c.', 'p.p.p.p.p', '.........', '.........', 'P.P.P.P.P', '.C.......', '.........', 'R.EAKAE.R'],
      terrain: [T(4, 3, 'marsh'), T(5, 5, 'marsh')] },
    { id: '2-4', ch: 1, kind: 'puzzle', name: 'Ba Nước', moves: 3, gen: [null, null],
      text: 'Xe và Pháo ép Tướng ra góc.',
      rows: ['.........', '.....k...', '..c......', '........R', 'C........', '.........', '.........', '.........', '.........', '....K....'],
      terrain: [] },
    { id: '2-5', ch: 1, kind: 'battle', name: 'Kỵ Tướng', level: 'medium', par: 55, boss: true, gen: ['muusi', 'ky'],
      text: 'Kỵ Tướng phi Mã qua cổng rất nhanh. Giữ chặt cổng phía ta.',
      rows: ['rheakaehr', '.........', '.c.....c.', 'p.p.p.p.p', '.........', '.........', 'P.P.P.P.P', '.C.....C.', '.........', 'RHEAKAEHR'],
      terrain: [T(3, 1, 'gate'), T(6, 7, 'gate')] },
    // ── Chương III ──
    { id: '3-1', ch: 2, kind: 'battle', name: 'Thạch Lâm', level: 'medium', par: 55, gen: ['diasu', 'thanxa'],
      text: 'Rừng đá chắn lối. Pháo địch lấy đá làm ngòi.',
      rows: ['rheakae.r', '.........', '.c.....c.', 'p.p.p.p.p', '.X.....X.', '.X.....X.', 'P.P.P.P.P', '.C.....C.', '.........', 'RHEAKAEHR'],
      terrain: [T(3, 4, 'fort'), T(6, 4, 'fort')] },
    { id: '3-2', ch: 2, kind: 'puzzle', name: 'Sa Lầy', moves: 2, gen: [null, null],
      text: 'Một nước lặng lẽ trước khi ra đòn.',
      rows: ['......H..', '.....k...', '...C.....', '.h.......', '...r.....', '......R..', '.........', '.........', '...K.....', '.........'],
      terrain: [{ r: 4, c: 0, type: 'marsh' },{ r: 5, c: 3, type: 'marsh' }] },
    { id: '3-3', ch: 2, kind: 'battle', name: 'Suối Ngầm', level: 'medium', par: 55, gen: ['manh', 'diasu'],
      text: 'Hai bên bằng quân. Ai giữ được suối sẽ có nước đi thêm.',
      rows: ['rheakaeh.', '.........', '.c.....c.', 'p.p.p...p', '.........', '.........', 'P.P.P.P.P', '.C.....C.', '.........', 'RHEAKAEH.'],
      terrain: [T(5, 4, 'spring'), T(4, 4, 'spring'), T(3, 7, 'gate'), T(6, 1, 'gate')] },
    { id: '3-4', ch: 2, kind: 'puzzle', name: 'Tuyệt Sát', moves: 3, gen: [null, null],
      text: 'Địch còn hai Xe một Mã.',
      rows: ['.H..rk...', '.........', '......r..', '.........', '.......h.', '.........', '.........', '.......R.', '...K.....', '.........'],
      terrain: [] },
    { id: '3-5', ch: 2, kind: 'battle', name: 'Mưu Sĩ', level: 'medium', par: 65, boss: true, gen: ['thietbich', 'muusi'],
      text: 'Trận cuối. Mưu Sĩ đã đưa một Tốt qua sông và sẽ đổi chỗ quân bất ngờ.',
      rows: ['rheakaehr', '.........', '.c.....c.', 'p.p.p.p.p', '....p....', '.........', 'P.P.P.P.P', '.C.....C.', '.........', 'RHEAKAEHR'],
      terrain: [T(3, 4, 'fort'), T(6, 4, 'fort'), T(4, 1, 'marsh'), T(5, 7, 'marsh')] }
  ];
  function stage(id) { return STAGES.find(s => s.id === id); }
  function stageIndex(id) { return STAGES.findIndex(s => s.id === id); }
  // tiến độ: { id: số sao 1..3 }. Mở ải khi ải liền trước có ≥1 sao.
  function stageUnlocked(stars, id) {
    const i = stageIndex(id);
    return i === 0 || (i > 0 && (stars[STAGES[i - 1].id] || 0) > 0);
  }
  function stageBoard(s) {
    const st = E.fromRows(s.rows, 0, s.terrain || [], { n: s.kind === 'puzzle' ? 20 : 0 });
    if (s.gen && (s.gen[0] || s.gen[1])) st.gen = [s.gen[0] || null, s.gen[1] || null];
    return st;
  }
  function starsFor(s, info) { // info: {won, moves (nước của người chơi), undo}
    if (!info.won) return 0;
    if (s.kind === 'puzzle') return info.undo ? 2 : 3;
    let n = 1;
    if (info.moves <= s.par) { n++; if (!info.undo) n++; }
    return n;
  }
  const FIRST_CLEAR = 40, PER_STAR = 20;
  function stageReward(prevStars, stars) { // thưởng Ngân Lượng: lần đầu vượt + sao mới
    if (stars <= prevStars) return 0;
    return (prevStars ? 0 : FIRST_CLEAR) + (stars - prevStars) * PER_STAR;
  }

  const I = E.idx;
  // ---------- Nhập Môn: 5 màn cho người mới, làm trước hiểu sau ----------
  // kind 'guide': đi đúng từng nước theo tay chỉ, Đen đứng yên. 'mate': tìm nước chiếu hết (nước nào chiếu hết cũng được).
  // 'battle': bàn dàn sẵn, đánh máy mức 'intro'. 'setup': ván thường không Tướng, đội hình mẫu xếp sẵn. 'full': ván thường đầy đủ.
  const INTRO = [
    { id: 'm1', kind: 'guide', name: 'Ra quân', goal: 'Đi quân theo tay chỉ',
      rows: ['...k.....', '.........', '..e......', 'p........', '.....pP..', '..P......', '.........', '..C...p..', '.........', 'R...K..H.'],
      steps: [
        { from: I(9, 0), to: I(3, 0), t: 'Xe', say: 'Xe đi thẳng, bao xa cũng được. Ăn Tốt kia!' },
        { from: I(9, 7), to: I(7, 6), t: 'Mã', say: 'Mã đi hình chữ L: 2 ô thẳng rồi 1 ô ngang.' },
        { from: I(7, 2), to: I(2, 2), t: 'Pháo', say: 'Pháo muốn ăn phải nhảy qua đúng 1 quân làm ngòi.' },
        { from: I(4, 6), to: I(4, 5), t: 'Tốt', say: 'Tốt đi thẳng 1 ô. Qua sông rồi thì được đi ngang.' }
      ] },
    { id: 'm2', kind: 'mate', name: 'Bắt Tướng', goal: 'Chiếu hết Tướng Đen',
      rows: ['...k.....', '........R', '.........', '.........', '.........', 'R........', '........p', '.........', '.........', '.....K...'],
      hand: I(5, 0), say: 'Tướng Đen hết đường chạy là bạn thắng. Đưa Xe lên chiếu!' },
    { id: 'm3', kind: 'battle', name: 'Địa hình', goal: 'Ăn hết 4 quân Đen', clear: true,
      rows: ['....k....', '.........', '.h.....c.', '..p...p..', '.........', '.........', '..P.P.P..', '.C.......', '.........', 'R..AKA.H.'],
      terrain: [T(7, 6, 'gate'), T(2, 2, 'gate'), T(5, 0, 'marsh'), T(7, 3, 'spring'), T(4, 4, 'fort')],
      say: 'Mỗi ô có biểu tượng là một địa hình. Cứ đi, game sẽ giải thích khi cần.' },
    { id: 'm4', kind: 'setup', name: 'Bày binh mù', goal: 'Tự bày quân, đặt bẫy, rồi thắng máy' },
    { id: 'm5', kind: 'full', name: 'Chọn Tướng', goal: 'Ván đầy đủ: chọn Tướng, dùng chiêu' }
  ];
  const INTRO_REWARD = 20;
  function introBoard(m) { return E.fromRows(m.rows, 0, m.terrain || []); }



  return { INTRO, INTRO_REWARD, introBoard, CHAPTERS, STAGES, stage, stageIndex, stageUnlocked, stageBoard, starsFor, stageReward };
});

/* Dữ liệu Viễn Chinh và luyện tập. Dùng lại luật và cách bày quân của game. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'), require('./setup.js'));
  else root.BTK_ADVENTURE = factory(root.BTK, root.BTKSetup);
})(typeof self !== 'undefined' ? self : this, function (E, SU) {
  'use strict';

  const CHAPTERS = [
    { id: 'ben-suong', name: 'Bến Sương', text: 'Thử đội hình Cân bằng trước một toán quân nhẹ.', seed: 2, level: 'easy', foe: 'thietbich', art: 'thuymac' },
    { id: 'linh-tuyen', name: 'Bờ Linh Tuyền', text: 'Giữ quân trên suối để giành nước đi thưởng.', seed: 5, level: 'easy', foe: 'diasu', preset: 'balanced', art: 'binhminh' },
    { id: 'hai-cong', name: 'Hai Cổng', text: 'Canh cổng đối diện khi Kỵ Tướng áp sát.', seed: 7, level: 'medium', foe: 'ky', preset: 'beasts', art: 'trangthu' },
    { id: 'thanh-tuyet', name: 'Thành Trong Tuyết', text: 'Tìm góc tấn công qua tuyến Pháo của địch.', seed: 8, level: 'medium', foe: 'thanxa', preset: 'cannons', art: 'tuyet' },
    { id: 'hac-thach', name: 'Ải Hắc Thạch', text: 'Đọc cả hai cặp địa hình trước khi bày quân cho trận cuối.', seed: 1, level: 'medium', foe: 'muusi', art: 'cungdien' }
  ];
  function chapter(id) { return CHAPTERS.find(c => c.id === id); }
  function unlocked(wins, id) {
    const index = CHAPTERS.findIndex(c => c.id === id);
    return index >= 0 && (index === 0 || wins.includes(CHAPTERS[index - 1].id));
  }
  function enemy(c, terrain) {
    const rng = SU.rng(c.seed ^ 0xbd239);
    const items = c.preset ? SU.presetItems(1, c.preset) : c.id === 'ben-suong'
      ? SU.mirrorItems({ [E.idx(9, 4)]: 'K', [E.idx(9, 3)]: 'A', [E.idx(9, 1)]: 'H', [E.idx(6, 2)]: 'P', [E.idx(6, 4)]: 'P', [E.idx(6, 6)]: 'P' })
      : SU.randomSetup(1, rng, c.foe);
    return { items, trap: SU.randomTrap(1, rng, terrain) };
  }
  const I = E.idx;
  const LESSONS = [
    { id: 'setup', name: 'Bày binh', instruction: 'Chạm ô sáng cạnh Tướng để đặt một Sĩ, đủ điều kiện xuất trận.',
      hint: 'Mỗi ván có ngân sách mua quân. Đội hình cần ít nhất một Sĩ hoặc Tượng.',
      target: I(9, 3), pieces: [['P', 6, 4]] },
    { id: 'capture', name: 'Đi và ăn quân', instruction: 'Chạm Xe Đỏ rồi chạm Tốt Đen có vòng vàng.',
      hint: 'Xe đi ngang hoặc dọc. Vòng vàng trong bài chỉ mục tiêu cần thực hiện.',
      from: I(6, 1), target: I(3, 1), pieces: [['R', 6, 1], ['p', 3, 1]] },
    { id: 'cannon', name: 'Tìm ngòi Pháo', instruction: 'Dùng Pháo Đỏ ăn Tốt Đen qua đúng một quân làm ngòi.',
      hint: 'Sĩ, Tốt hay quân của đối thủ đều có thể làm ngòi. Pháo đi thường khi đường trống.',
      from: I(7, 1), target: I(3, 1), pieces: [['C', 7, 1], ['P', 6, 1], ['p', 3, 1]] },
    { id: 'gate', name: 'Tận dụng địa hình', instruction: 'Chạm Mã ở cổng gần bạn rồi chọn cổng phía bên kia.',
      hint: 'Truyền Tống nối hai cổng. Linh Tuyền cho thêm nước, Thành Lũy bảo vệ quân, Bãi Lầy chặn đường Xe/Pháo, Phục Địa giữ chân địch.',
      from: I(7, 7), target: I(2, 1), pieces: [['H', 7, 7]],
      terrain: [{ r: 2, c: 1, type: 'gate' }, { r: 7, c: 7, type: 'gate' }] },
    { id: 'skill', name: 'Dùng chiêu Tướng', instruction: 'Bấm Dùng chiêu Tướng rồi chạm ô vàng để đặt Khối Đá.',
      hint: 'Địa Sư có chiêu Dời Núi. Mỗi Tướng chỉ dùng chiêu một lần mỗi ván.',
      target: I(4, 4), pieces: [['R', 8, 1]], gen: 'diasu' }
  ];
  function lessonBoard(lesson) {
    const rows = Array.from({ length: E.H }, () => Array(E.W).fill('.'));
    rows[9][4] = 'K';
    if (lesson.id !== 'setup') rows[0][3] = 'k';
    for (const [piece, row, col] of lesson.pieces || []) rows[row][col] = piece;
    const board = E.fromRows(rows.map(row => row.join('')), 0, lesson.terrain || []);
    if (lesson.gen) board.gen = [lesson.gen, null];
    return board;
  }

  return { CHAPTERS, chapter, unlocked, enemy, LESSONS, lessonBoard };
});

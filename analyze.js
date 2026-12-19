/* Phân tích kết quả mô phỏng trong sim/*.jsonl. Dùng: node analyze.js */
'use strict';
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'sim');
const PREFIX = process.argv[2] || '';
const rows = [];
fs.readdirSync(dir).filter(f => f.endsWith('.jsonl') && f.startsWith(PREFIX)).forEach(f => {
  fs.readFileSync(path.join(dir, f), 'utf8').split('\n').filter(Boolean).forEach(l => { try { rows.push(JSON.parse(l)); } catch (e) {} });
});
const arch = rows.filter(r => r.red), rand = rows.filter(r => r.rc);
const score = r => r.w === 0 ? 1 : r.w === 1 ? 0 : .5; // điểm của Đỏ

if (arch.length) {
  console.log('\n=== GIẢI ĐỘI HÌNH MẪU (' + arch.length + ' ván) ===');
  const names = [...new Set(arch.map(r => r.red))];
  const tot = {}; names.forEach(n => tot[n] = { pts: 0, g: 0, w: 0, d: 0, l: 0 });
  arch.forEach(r => {
    const s = score(r);
    tot[r.red].pts += s; tot[r.red].g++; tot[r.black].pts += 1 - s; tot[r.black].g++;
    if (s === 1) { tot[r.red].w++; tot[r.black].l++; } else if (s === 0) { tot[r.red].l++; tot[r.black].w++; } else { tot[r.red].d++; tot[r.black].d++; }
  });
  names.sort((a, b) => tot[b].pts / tot[b].g - tot[a].pts / tot[a].g).forEach(n => {
    const t = tot[n]; console.log(n.padEnd(22), ((t.pts / t.g) * 100).toFixed(1).padStart(5) + '%', ' thắng ' + t.w + ' · hòa ' + t.d + ' · thua ' + t.l + '  (' + t.g + ' ván)');
  });
  console.log('\nMa trận (hàng = Đỏ, cột = Đen, điểm của Đỏ %):');
  console.log(''.padEnd(22) + names.map(n => n.slice(0, 9).padStart(10)).join(''));
  names.forEach(a => console.log(a.padEnd(22) + names.map(b => {
    const g = arch.filter(r => r.red === a && r.black === b); return (g.length ? (g.reduce((s, r) => s + score(r), 0) / g.length * 100).toFixed(0) : '-').padStart(10);
  }).join('')));
  const red = arch.reduce((s, r) => s + score(r), 0) / arch.length;
  const mirror = arch.filter(r => r.red === r.black);
  console.log('\nĐiểm trung bình của Đỏ (đi trước): ' + (red * 100).toFixed(1) + '%   | đội hình giống hệt nhau: ' + (mirror.length ? (mirror.reduce((s, r) => s + score(r), 0) / mirror.length * 100).toFixed(1) + '% (' + mirror.length + ' ván)' : '-'));
  console.log('Kết thúc: ' + JSON.stringify(arch.reduce((o, r) => (o[r.why] = (o[r.why] || 0) + 1, o), {})) + '  · số nước TB: ' + (arch.reduce((s, r) => s + r.plies, 0) / arch.length).toFixed(0));
}

if (rand.length) {
  console.log('\n=== NGẪU NHIÊN (' + rand.length + ' ván) — hồi quy logistic: thắng ~ chênh số quân ===');
  const T = ['R', 'C', 'H', 'E', 'A', 'P'], price = { R: 28, C: 16, H: 14, E: 6, A: 6, P: 3 };
  const data = rand.filter(r => r.w !== null).map(r => ({ x: [1].concat(T.map(t => r.rc[t] - r.bc[t])), y: r.w === 0 ? 1 : 0 }));
  const w = new Array(T.length + 1).fill(0);
  for (let it = 0; it < 4000; it++) {
    const g = new Array(w.length).fill(0);
    data.forEach(d => { let z = 0; d.x.forEach((v, i) => z += v * w[i]); const p = 1 / (1 + Math.exp(-z)); d.x.forEach((v, i) => g[i] += (d.y - p) * v); });
    for (let i = 0; i < w.length; i++) w[i] += 0.02 * (g[i] / data.length - 0.01 * w[i]);
  }
  console.log('(' + data.length + ' ván có thắng thua, ' + (rand.length - data.length) + ' hòa)  Lợi thế đi trước (hệ số chặn): ' + w[0].toFixed(2));
  console.log('Quân'.padEnd(8) + 'giá'.padStart(5) + 'hệ số/quân'.padStart(13) + 'hệ số/điểm×28'.padStart(16) + '   (so sánh: quân tốt giá = cùng số ở mọi dòng)');
  T.forEach((t, i) => console.log(t.padEnd(8) + String(price[t]).padStart(5) + w[i + 1].toFixed(3).padStart(13) + (w[i + 1] / price[t] * 28).toFixed(3).padStart(16)));
  const r2 = rand.filter(r => r.rcost !== undefined);
  console.log('Điểm TB đã dùng: Đỏ ' + (r2.reduce((s, r) => s + r.rcost, 0) / r2.length).toFixed(1) + ', Đen ' + (r2.reduce((s, r) => s + r.bcost, 0) / r2.length).toFixed(1));
}

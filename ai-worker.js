/* Bí Trận Kỳ — AI chạy ngầm (Web Worker) để giao diện không đứng hình khi máy nghĩ.
 * Bản dev: new Worker('ai-worker.js'). Bản gộp một tệp: index.html dựng worker từ mã nhúng (xem makeAIWorker). */
if (typeof BTKAI === 'undefined') importScripts('engine.js', 'setup.js', 'ai.js');
self.onmessage = function (e) {
  var d = e.data, mv = null, err = null;
  try { mv = BTKAI.chooseMove(d.st, d.level, null, d.opts || {}); } catch (x) { err = String(x && x.message || x); }
  self.postMessage({ id: d.id, mv: mv, err: err });
};

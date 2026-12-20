/* Bí Trận Kỳ — gộp tiến trình giữa máy và tài khoản (thuần logic, chạy được trong Node để test).
 * Bản lưu = { v:1, t: thời điểm, k: { khóa localStorage: chuỗi } }. Không lưu ván dở, mã ghế online.
 * Gộp không làm mất tiến trình: sao Viễn Chinh lấy cao nhất, bài/mẹo đã xong lấy hợp, thành tích lấy số lớn,
 * ví lấy bên đã kiếm nhiều Ngân Lượng hơn (tránh cộng dồn tiền hai lần) rồi gộp thêm đồ đã có. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./wallet.js'));
  else root.BTK_SYNC = factory(root.BTK_WALLET);
})(typeof self !== 'undefined' ? self : this, function (WL) {
  'use strict';
  var KEYS = ['btkWallet', 'btkRec', 'btkVC', 'btkNM', 'btkTut2', 'btkPrefs', 'btkLevel'];
  // khóa thuộc thiết bị: máy đang dùng giữ cài đặt của nó, chỉ nhận từ tài khoản khi máy chưa có
  var LOCAL_FIRST = { btkPrefs: 1, btkLevel: 1 };

  // xếp khóa cố định để gộp lặp lại cho cùng chuỗi (so sánh/tải lên ổn định)
  function S(o) { var r = {}; Object.keys(o).sort().forEach(function (k) { r[k] = o[k]; }); return r; }
  function J(s, d) { try { var o = JSON.parse(s); return o == null ? d : o; } catch (e) { return d; } }
  function collect(get) {
    var k = {};
    KEYS.forEach(function (key) { var v = get(key); if (v != null && v !== '') k[key] = String(v); });
    return { v: 1, t: Date.now(), k: k };
  }
  function union(a, b) { var o = Object.assign({}, J(b, {})); var x = J(a, {}); Object.keys(x).forEach(function (k) { if (x[k]) o[k] = x[k]; }); return JSON.stringify(S(o)); }
  function maxMap(a, b) { var x = J(a, {}), y = J(b, {}), o = Object.assign({}, y);
    Object.keys(x).forEach(function (k) { o[k] = Math.max(+x[k] || 0, +y[k] || 0); }); return JSON.stringify(S(o)); }
  function rec(a, b) { var x = J(a, {}), y = J(b, {}), o = {};
    Object.keys(Object.assign({}, x, y)).forEach(function (lv) { var p = x[lv] || {}, q = y[lv] || {};
      o[lv] = { w: Math.max(p.w || 0, q.w || 0), l: Math.max(p.l || 0, q.l || 0), d: Math.max(p.d || 0, q.d || 0) }; });
    return JSON.stringify(S(o)); }
  function wallet(a, b) {
    var x = WL.unpack(a || 'null'), y = WL.unpack(b || 'null');
    var base = (x.earned || 0) >= (y.earned || 0) ? x : y, other = base === x ? y : x;
    base.owned = S(Object.assign({}, other.owned, base.owned));
    return WL.pack(base);
  }
  var MERGE = { btkWallet: wallet, btkRec: rec, btkVC: maxMap, btkNM: union, btkTut2: union };

  // local, cloud: bản lưu (có thể null). Trả về bản lưu đã gộp.
  function merge(local, cloud) {
    var L = (local && local.k) || {}, C = (cloud && cloud.k) || {}, k = {};
    KEYS.forEach(function (key) {
      var a = L[key], b = C[key];
      if (a == null && b == null) return;
      if (a == null) k[key] = b;
      else if (b == null) k[key] = a;
      else if (LOCAL_FIRST[key]) k[key] = a;
      else k[key] = MERGE[key](a, b);
    });
    return { v: 1, t: Date.now(), k: k };
  }
  function apply(blob, set) { Object.keys((blob && blob.k) || {}).forEach(function (key) { if (KEYS.indexOf(key) >= 0) set(key, blob.k[key]); }); }
  // so nội dung (bỏ thời điểm) để biết có cần tải lên không
  function same(a, b) { var x = (a && a.k) || {}, y = (b && b.k) || {}; return KEYS.every(function (key) { return (x[key] == null ? null : x[key]) === (y[key] == null ? null : y[key]); }); }
  return { KEYS: KEYS, collect: collect, merge: merge, apply: apply, same: same };
});

import { Vault, handleVault } from './vault.js';
import { Inbox, handleFeedback } from './inbox.js';
export { Vault, Inbox };
/* Phòng chơi online Bí Trận Kỳ.
 * Máy chủ KHÔNG chứa luật cờ: chỉ giữ 2 chỗ ngồi, chuyển tin giữa hai máy và lưu nhật ký để vào lại.
 * Hai máy đều tự kiểm nước đi bằng engine.js.
 *  GET /room/<mã 4 số>?t=<khóa ghế>[&create=1]  → WebSocket
 */
const KEEP_MS = 3 * 60 * 60 * 1000; // phòng tự xóa sau 3 giờ không hoạt động
const KINDS = new Set(['init', 'ready', 'move', 'resign', 'rematch', 'draw']);

export class Room {
  constructor(ctx) { this.ctx = ctx; }
  async load() { return (await this.ctx.storage.get('s')) || { seats: {}, log: [], game: 0 }; }
  async save(s) { await this.ctx.storage.put('s', s); await this.ctx.storage.setAlarm(Date.now() + KEEP_MS); }
  others(ws) { return this.ctx.getWebSockets().filter(w => w !== ws); }
  async fetch(req) {
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Cần WebSocket', { status: 426 });
    const url = new URL(req.url), token = (url.searchParams.get('t') || '').slice(0, 40), create = url.searchParams.get('create') === '1';
    if (!/^[\w-]{8,40}$/.test(token)) return new Response('Khóa ghế sai', { status: 400 });
    const s = await this.load();
    let seat = s.seats[token];
    const used = Object.keys(s.seats).length;
    const pair = new WebSocketPair(), [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    const fail = msg => { server.send(JSON.stringify({ t: 'error', msg })); server.close(4000, msg); return new Response(null, { status: 101, webSocket: client }); };
    if (seat === undefined) {
      if (create && used > 0) return fail('taken');
      if (!create && used === 0) return fail('nope');
      if (used >= 2) return fail('full');
      seat = used; s.seats[token] = seat; await this.save(s);
    }
    // đóng kết nối cũ của cùng ghế (vào lại từ tab khác)
    for (const w of this.ctx.getWebSockets()) { const a = w.deserializeAttachment(); if (a && a.seat === seat && w !== server) try { w.close(4001, 'replaced'); } catch (e) {} }
    server.serializeAttachment({ seat });
    const online = this.ctx.getWebSockets().map(w => w.deserializeAttachment()).filter(a => a && a.seat !== seat).length;
    server.send(JSON.stringify({ t: 'hello', seat, g: s.game || 0, seated: Object.keys(s.seats).length, peer: online > 0, log: s.log }));
    for (const w of this.others(server)) try { w.send(JSON.stringify({ t: 'peer', on: true, seated: Object.keys(s.seats).length })); } catch (e) {}
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 8000) return;
    let d; try { d = JSON.parse(raw); } catch (e) { return; }
    if (d.t === 'ping') return ws.send('{"t":"pong"}');
    if (!KINDS.has(d.t)) return;
    const a = ws.deserializeAttachment(); if (!a) return;
    const s = await this.load();
    if (d.t === 'init' && a.seat !== 0) return;
    if (d.t === 'init' || d.t === 'rematch') { s.log = []; s.game = (s.game || 0) + 1; }
    const msg = Object.assign({}, d, { seat: a.seat, i: s.log.length, g: s.game || 0 });
    s.log.push(msg); if (s.log.length > 1200) s.log = s.log.slice(-1200);
    await this.save(s);
    const out = JSON.stringify(msg);
    for (const w of this.ctx.getWebSockets()) try { w.send(out); } catch (e) {}
  }
  async webSocketClose(ws) {
    const a = ws.deserializeAttachment();
    if (!a) return; // kết nối bị từ chối (đầy, sai mã)
    for (const w of this.others(ws)) try { w.send(JSON.stringify({ t: 'peer', on: false, seat: a && a.seat })); } catch (e) {}
  }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), m = url.pathname.match(/^\/room\/(\d{4})$/);
    if (m) return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
    if (url.pathname === '/auth' || url.pathname === '/save') return handleVault(req, env, url.pathname);
    if (url.pathname === '/feedback') return handleFeedback(req, env, url);
    if (url.pathname === '/') return new Response('Bí Trận Kỳ · máy chủ phòng chơi', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    return new Response('Không có', { status: 404 });
  }
};

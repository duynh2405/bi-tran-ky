/* Bí Trận Kỳ — lớp vẽ 3D (Giai đoạn 1: làm thử hướng 2.5D).
 * Chỉ VẼ: không chứa luật. index.html gọi view.update(snapshot) mỗi lần vẽ lại; chạm bàn → opts.onCell(i).
 * Đóng gói: `npm run build3d` (esbuild) → render3d.js (IIFE, gắn window.BTK3D).
 * Tọa độ: 1 ô = 1 đơn vị. Cột c → x = c-4. Hàng r → z = r-4.5 (Đỏ ở hàng 9, gần camera).
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const HAN = { K: ['帥', '將'], A: ['仕', '士'], E: ['相', '象'], R: ['俥', '車'], C: ['炮', '砲'], H: ['傌', '馬'], P: ['兵', '卒'] };
const FONT = '"BTK Han", KaiTi, STKaiti, serif';
const TCOL = { spring: 0x38d6c8, fort: 0xd9a05a, gate: 0xb48ef0, marsh: 0x86b26d, mountain: 0x5fb89a, bridge: 0xd9a05a, tomb: 0xa79bd0, tombArmed: 0xa79bd0 };
const PR = 0.43, PH = 0.17; // bán kính, độ dày quân

const pos = i => new THREE.Vector3((i % 9) - 4, 0, ((i / 9) | 0) - 4.5);
const sideOf = ch => (ch === ch.toUpperCase() ? 0 : 1);
const ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// ---------- kết cấu vẽ bằng canvas ----------
function boardTexture(maxAniso, B, flip) {
  const W = 1024, H = Math.round(W * 10.1 / 9.1), cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), s = W / 9.1, ox = s * 0.55, oy = s * 0.55;
  const grd = g.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, B.base[0]); grd.addColorStop(0.5, B.base[1]); grd.addColorStop(1, B.base[2]);
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  const v = B.vein, rgb = hexRgb(v.col);
  if (v.kind === 'marble') {          // vân đá: đường cong mảnh, mờ
    for (let k = 0; k < 26; k++) {
      let x = Math.random() * W, y = Math.random() * H, a = Math.random() * Math.PI * 2;
      g.strokeStyle = `rgba(${rgb},${(0.05 + Math.random() * 0.16) * v.a / 0.28})`; g.lineWidth = 0.6 + Math.random() * 1.8; g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 60; j++) { a += (Math.random() - 0.5) * 0.5; x += Math.cos(a) * 14; y += Math.sin(a) * 14; g.lineTo(x, y); }
      g.stroke();
    }
  } else if (v.kind === 'paper') {    // sợi giấy
    for (let k = 0; k < 2600; k++) { g.fillStyle = `rgba(${rgb},${Math.random() * 0.1 * v.a})`; g.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 2, 1 + Math.random() * 2); }
  } else if (v.kind === 'wood') {     // thớ gỗ dọc
    for (let k = 0; k < 140; k++) {
      const x0 = Math.random() * W, amp = 2 + Math.random() * 8, f = 0.003 + Math.random() * 0.008, ph = Math.random() * 6;
      g.strokeStyle = `rgba(${rgb},${(0.04 + Math.random() * 0.12) * v.a})`; g.lineWidth = 0.6 + Math.random() * 2.4; g.beginPath();
      for (let y = 0; y <= H; y += 8) { const xx = x0 + Math.sin(y * f + ph) * amp; y ? g.lineTo(xx, y) : g.moveTo(xx, y); }
      g.stroke();
    }
  }
  const X = c => ox + c * s, Y = r => oy + r * s;
  g.strokeStyle = B.ink; g.lineCap = 'round';
  // nét bút: dày mỏng nhẹ
  const line = (x1, y1, x2, y2, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  for (let r = 0; r < 10; r++) line(X(0), Y(r), X(8), Y(r), r === 0 || r === 9 ? 5 : 2.6);
  for (let c = 0; c < 9; c++) {
    const w = c === 0 || c === 8 ? 5 : 2.6;
    if (c === 0 || c === 8) line(X(c), Y(0), X(c), Y(9), w);
    else { line(X(c), Y(0), X(c), Y(4), w); line(X(c), Y(5), X(c), Y(9), w); }
  }
  [[0, 2], [7, 9]].forEach(([a, b]) => { line(X(3), Y(a), X(5), Y(b), 2.2); line(X(5), Y(a), X(3), Y(b), 2.2); });
  // dấu góc vị trí Pháo/Tốt, cùng kích thước tỉ lệ với bàn 2D (d=5, a=6 trên ô 62)
  const dd = s * 5 / 62, aa = s * 6 / 62; g.lineWidth = 2.2;
  [[2, 1], [2, 7], [7, 1], [7, 7], [3, 0], [3, 2], [3, 4], [3, 6], [3, 8], [6, 0], [6, 2], [6, 4], [6, 6], [6, 8]].forEach(([r, c]) => {
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      if (c === 0 && sx < 0 || c === 8 && sx > 0) continue;
      const x = X(c), y = Y(r); g.beginPath(); g.moveTo(x + sx * dd, y + sy * (dd + aa)); g.lineTo(x + sx * dd, y + sy * dd); g.lineTo(x + sx * (dd + aa), y + sy * dd); g.stroke();
    }
  });
  g.lineWidth = 7; g.strokeRect(X(0) - s * 0.2, Y(0) - s * 0.2, s * 8.4, s * 9.4);
  g.fillStyle = `rgba(${hexRgb(B.ink)},.55)`; g.font = `700 ${s * 0.24}px "Be Vietnam Pro", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (flip) { g.save(); g.translate(X(4), Y(4.5)); g.rotate(Math.PI); g.fillText('SÔNG', 0, 0); g.restore(); } // người cầm Đen nhìn ngược bàn
  else g.fillText('SÔNG', X(4), Y(4.5));
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  return tex;
}
function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); }
function faceTexture(ch, maxAniso, PC) {
  const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d'), side = sideOf(ch), F = side === 0 ? PC.red : PC.black, col = F.text;
  const rg = g.createRadialGradient(S * 0.36, S * 0.3, S * 0.05, S / 2, S / 2, S * 0.55);
  rg.addColorStop(0, F.g[0]); rg.addColorStop(0.58, F.g[1]); rg.addColorStop(1, F.g[2]);
  const light = F.hl >= 0.5;
  g.fillStyle = rg; g.fillRect(0, 0, S, S);
  g.strokeStyle = col; g.lineWidth = 7; g.beginPath(); g.arc(S / 2, S / 2, S * 0.4, 0, Math.PI * 2); g.stroke();
  g.font = `700 ${S * 0.52}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const t = HAN[ch.toUpperCase()][side], ty = S / 2 + S * 0.02;
  g.fillStyle = light ? 'rgba(255,255,255,.9)' : 'rgba(0,0,0,.8)'; g.fillText(t, S / 2 + 2.5, ty + 2.5);   // mép sáng (rãnh khắc hứng sáng)
  g.fillStyle = light ? 'rgba(40,40,40,.45)' : 'rgba(255,240,200,.25)'; g.fillText(t, S / 2 - 1.5, ty - 1.5);      // bóng trong rãnh
  g.fillStyle = col; g.fillText(t, S / 2, ty);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  return tex;
}

function woodTexture(w, h, base, dark, lines, aniso) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let k = 0; k < lines; k++) {
    const y = Math.random() * h, a = 0.05 + Math.random() * 0.12, amp = 2 + Math.random() * 6, f = 0.004 + Math.random() * 0.01, ph = Math.random() * 6;
    g.strokeStyle = dark.replace('A', a.toFixed(3)); g.lineWidth = 0.6 + Math.random() * 2.2; g.beginPath();
    for (let x = 0; x <= w; x += 8) { const yy = y + Math.sin(x * f + ph) * amp; x ? g.lineTo(x, yy) : g.moveTo(x, yy); }
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = aniso;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; return tex;
}
function puffTexture() {
  const S = 128, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d'), rg = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.45, 'rgba(240,246,242,.65)'); rg.addColorStop(1, 'rgba(230,240,235,0)');
  g.fillStyle = rg; g.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

export function create(container, opts) {
  const THM = opts.theme || {}, LIB = (typeof window !== 'undefined' && window.BTK_THEMES) || null;
  const TB = THM.board || (LIB && LIB.get('board', 'hacthach')), TP = THM.pieces || (LIB && LIB.get('pieces', 'ngoc')), TF = THM.fx || (LIB && LIB.get('fx', 'bui'));
  const col3 = h => new THREE.Color(h);
  opts = opts || {};
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const dprCap = opts.lowPower ? 1.25 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const cv = renderer.domElement; cv.className = 'btk3d';
  container.appendChild(cv);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new THREE.Scene();
  try { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.6; pm.dispose(); } catch (e) { /* máy yếu: bỏ qua */ }
  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 200); // góc hẹp: phối cảnh nhẹ, hàng xa không bé đi nhiều
  scene.add(new THREE.HemisphereLight(0xfff4dc, 0x3a2a14, 1.15));
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.1);
  sun.position.set(-4, 12, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6.5, bottom: -6.5, near: 1, far: 30 });
  sun.shadow.bias = -0.0008; sun.shadow.radius = 3;
  scene.add(sun);

  // ---------- bàn ----------
  const BW = 9.1, BD = 10.1; // giấy sát lưới hơn để quân to hơn trên điện thoại
  const tableTex = woodTexture(1024, 1024, '#121214', 'rgba(255,255,255,A)', 60, aniso); tableTex.repeat.set(2, 2);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: tableTex, roughness: 0.35, color: 0x777777 }));
  table.rotation.x = -Math.PI / 2; table.position.y = -0.52; table.receiveShadow = true; scene.add(table);
  const frameTex = woodTexture(512, 512, '#7a4b26', 'rgba(40,18,4,A)', 140, aniso);
  const wood = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.3, 0.5, BD + 0.3),
    new THREE.MeshStandardMaterial({ color: col3(TB.frame), roughness: 0.22 }));
  wood.castShadow = true;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.36, 0.04, BD + 0.36), new THREE.MeshStandardMaterial({ color: col3(TB.trim), metalness: 1, roughness: 0.3 }));
  trim.position.y = -0.03; scene.add(trim);
  wood.position.y = -0.27; wood.receiveShadow = true; scene.add(wood);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(BW, BD),
    new THREE.MeshStandardMaterial({ map: boardTexture(aniso, TB), roughness: TB.rough, metalness: TB.metal || 0, envMapIntensity: TB.gloss ? 1.4 : 0.6 }));
  paper.rotation.x = -Math.PI / 2; paper.position.y = 0.001; paper.receiveShadow = true; scene.add(paper);

  // ---------- vật liệu & hình dùng chung ----------
  const sideGeo = new THREE.CylinderGeometry(PR, PR * 1.04, PH, 40, 1, true);
  const capGeo = new THREE.CircleGeometry(PR * 0.985, 40);
  const bevelGeo = new THREE.TorusGeometry(PR * 0.985, 0.022, 8, 40);
  const pieceWood = woodTexture(256, 64, '#d6b07a', 'rgba(110,70,30,A)', 40, aniso); pieceWood.repeat.set(2, 1);
  const sideMat = [TP.red, TP.black].map((F, k) => new THREE.MeshStandardMaterial({ color: col3(F.g[1]), roughness: TP.rough[k], metalness: TP.metal[k] }));
  const gold = new THREE.MeshStandardMaterial({ color: col3(TP.rim), metalness: 1, roughness: 0.28 });
  const rimMat = [gold, gold];
  const faceMats = {};
  const faceMat = ch => faceMats[ch] || (faceMats[ch] = new THREE.MeshStandardMaterial({ map: faceTexture(ch, aniso, TP), roughness: TP.rough[sideOf(ch)] + 0.03, metalness: TP.metal[sideOf(ch)] * 0.6 }));
  const stoneGeo = new THREE.DodecahedronGeometry(0.4, 0);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8a8e94, roughness: 0.95, flatShading: true });

  function makePiece(ch) {
    const g = new THREE.Group();
    if (ch === 'X') {
      const art = artMesh('stone', 1.06);
      if (art) { art.position.y = 0.025; g.add(art); return g; }
      const m = new THREE.Mesh(stoneGeo, stoneMat); m.scale.set(1.1, 0.75, 1); m.position.y = 0.26; m.rotation.y = Math.random() * 6;
      m.castShadow = true; g.add(m); return g;
    }
    const sd = sideOf(ch);
    const body = new THREE.Mesh(sideGeo, sideMat[sd]); body.position.y = PH / 2; body.castShadow = true; g.add(body);
    const top = new THREE.Mesh(capGeo, faceMat(ch)); top.rotation.x = -Math.PI / 2; top.position.y = PH + 0.001; g.add(top);
    const rim = new THREE.Mesh(bevelGeo, rimMat[sd]); rim.rotation.x = Math.PI / 2; rim.position.y = PH; g.add(rim);
    const band = new THREE.Mesh(new THREE.TorusGeometry(PR * 1.02, 0.018, 6, 40), rimMat[sd]); band.rotation.x = Math.PI / 2; band.position.y = PH * 0.35; g.add(band);
    return g;
  }

  // ---------- lớp đánh dấu, địa hình ----------
  const terrGroup = new THREE.Group(), markGroup = new THREE.Group(), pieceGroup = new THREE.Group(), fxGroup = new THREE.Group();
  scene.add(terrGroup, markGroup, pieceGroup, fxGroup);
  const anim = []; // vật có chuyển động liên tục (suối, cổng)
  // Ảnh địa hình mới dùng chung 2D/3D. Bản đồ cũ dùng huy hiệu SVG.
  const medalCache = {};
  function medalTex(k) {
    if (medalCache[k]) return medalCache[k];
    const url = window.BTK_BOARD_ART?.[k];
    const svg = !url && window.BTK_MEDAL?.(k);
    if (!url && !svg) return null;
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const img = new Image();
    img.onload = () => {
      const g = cv.getContext('2d');
      g.clearRect(0, 0, 256, 256);
      g.drawImage(img, 0, 0, 256, 256);
      if (disposed) return;
      tex.needsUpdate = true; dirty = true; kick();
    };
    img.src = url || 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return (medalCache[k] = tex);
  }
  const spriteMaterials = {}, spritePlane = new THREE.PlaneGeometry(1, 1);
  // Huy hiệu địa hình y hệt 2D (hàm medal trong index.html): khung -34..34, đĩa đen r31, viền màu 2.2, chỉ vàng r27.2, ảnh 54
  const medalPlane = new THREE.PlaneGeometry(68 / 62, 68 / 62);
  function medalFullTex(k) {
    const key = 'm:' + k; if (medalCache[key]) return medalCache[key];
    const url = window.BTK_BOARD_ART?.[k]; if (!url) return null;
    const N = 512, u = N / 68, cv = document.createElement('canvas'); cv.width = cv.height = N;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const g = cv.getContext('2d'), C = N / 2, col = window.BTK_TCOL ? window.BTK_TCOL(k) : '#999';
    const ring = (r, w, c, a) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w * u; g.beginPath(); g.arc(C, C, r * u, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; };
    const draw = img => {
      g.clearRect(0, 0, N, N);
      g.fillStyle = '#0f1112'; g.beginPath(); g.arc(C, C, 31 * u, 0, Math.PI * 2); g.fill();
      ring(31, 2.2, col, .85); ring(27.2, .9, '#e6c375', .75);
      g.globalAlpha = .12; g.strokeStyle = '#fff'; g.lineWidth = 1.4 * u; g.lineCap = 'round';
      g.beginPath(); g.arc(C, C, 28 * u, Math.atan2(-19, -21), Math.atan2(-21, 19)); g.stroke(); g.globalAlpha = 1;
      if (img) g.drawImage(img, C - 27 * u, C - 27 * u, 54 * u, 54 * u);
      tex.needsUpdate = true; dirty = true; if (!disposed) kick();
    };
    draw(null);
    const img = new Image(); img.onload = () => draw(img); img.src = url;
    return (medalCache[key] = tex);
  }
  function medalMesh(k) {
    const tex = medalFullTex(k); if (!tex) return null;
    const material = spriteMaterials['m:' + k] || (spriteMaterials['m:' + k] = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.03, depthWrite: false, toneMapped: false }));
    const mesh = new THREE.Mesh(medalPlane, material); mesh.rotation.x = -Math.PI / 2; return mesh;
  }
  function artMesh(k, size) {
    if (!window.BTK_BOARD_ART?.[k]) return null;
    const material = spriteMaterials[k] || (spriteMaterials[k] = new THREE.MeshBasicMaterial({
      map: medalTex(k), transparent: true, alphaTest: 0.03, depthWrite: false, toneMapped: false
    }));
    const mesh = new THREE.Mesh(spritePlane, material);
    mesh.rotation.x = -Math.PI / 2; mesh.scale.setScalar(size);
    return mesh;
  }
  function buildTerrain(terr, sp) {
    terrGroup.clear(); anim.length = 0;
    terr.forEach((t, i) => {
      if (!t) return;
      const p = pos(i), col = TCOL[t] || 0x999999;
      if (t === 'springDry') {
        const m = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 32), new THREE.MeshBasicMaterial({ color: 0x7c8a80, transparent: true, opacity: 0.45 }));
        m.rotation.x = -Math.PI / 2; m.position.set(p.x, 0.004, p.z); terrGroup.add(m); return;
      }
      const art = medalMesh(t);
      if (art) { art.position.set(p.x, 0.012, p.z); terrGroup.add(art); }
      const mt = art ? null : medalTex(t === 'tombArmed' ? 'tomb' : t);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.47, 48), mt
        ? new THREE.MeshStandardMaterial({ map: mt, transparent: true, roughness: 0.35, metalness: 0.15 })
        : new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: art ? 0.14 : 0.32, roughness: 0.4 }));
      disc.rotation.x = -Math.PI / 2; disc.position.set(p.x, 0.003, p.z); disc.receiveShadow = true; if (!art) terrGroup.add(disc);
      const old = !art && !mt;
      if (t === 'spring') {
        if (old) {
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.25, 40), new THREE.MeshBasicMaterial({ color: 0x9ff7ee, transparent: true, opacity: 0.8 }));
        ring.rotation.x = -Math.PI / 2; ring.position.set(p.x, 0.006, p.z); terrGroup.add(ring);
        anim.push(tm => { const k = (tm * 0.0006) % 1; ring.scale.setScalar(0.6 + k * 1.3); ring.material.opacity = 0.85 * (1 - k); });
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x4f9a5a, roughness: 0.6, side: THREE.DoubleSide });
        [[0.26, -0.2, 0.15, 0.6], [-0.27, 0.18, 0.11, 2.4]].forEach(([dx, dz, r, rot]) => {
          const leaf = new THREE.Mesh(new THREE.CircleGeometry(r, 20, 0.35, Math.PI * 2 - 0.35), leafMat);
          leaf.rotation.x = -Math.PI / 2; leaf.rotation.z = rot; leaf.position.set(p.x + dx, 0.008, p.z + dz); terrGroup.add(leaf);
          anim.push(tm => { leaf.rotation.z = rot + Math.sin(tm * 0.0009 + rot) * 0.12; });
        });
        }
        const n = (sp && sp[i]) || 0; // vạch đếm lượt
        for (let k = 0; k < 3; k++) {
          const a = new THREE.Mesh(new THREE.RingGeometry(34 / 62, 38 / 62, 24, 1, Math.PI / 2 + k * 2.094 + 0.18, 2.094 - 0.36),
            new THREE.MeshBasicMaterial({ color: k < n ? 0x38d6c8 : 0x55604f, transparent: true, opacity: k < n ? 1 : 0.35 }));
          a.rotation.x = -Math.PI / 2; a.position.set(p.x, 0.007, p.z); terrGroup.add(a);
        }
      } else if (t === 'fort' && old) {
        const wallMat = new THREE.MeshStandardMaterial({ color: 0xc9a26a, roughness: 0.85 });
        for (let k = 0; k < 8; k++) {
          const a = k / 8 * Math.PI * 2, b = new THREE.Mesh(new THREE.BoxGeometry(0.17, k % 2 ? 0.13 : 0.19, 0.08), wallMat);
          b.position.set(p.x + Math.cos(a) * 0.47, (k % 2 ? 0.13 : 0.19) / 2, p.z + Math.sin(a) * 0.47); b.rotation.y = -a + Math.PI / 2;
          b.castShadow = true; b.receiveShadow = true; terrGroup.add(b);
        }
      } else if (t === 'gate' && old) {
        const tor = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.045, 10, 48), new THREE.MeshStandardMaterial({ color: 0xb48ef0, emissive: 0x6a3fc0, emissiveIntensity: 0.9, roughness: 0.3 }));
        tor.rotation.x = -Math.PI / 2; tor.position.set(p.x, 0.05, p.z); terrGroup.add(tor);
        const sw = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.36, 40, 1, 0, 4.2), new THREE.MeshBasicMaterial({ color: 0xe7d8ff, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
        sw.rotation.x = -Math.PI / 2; sw.position.set(p.x, 0.012, p.z); terrGroup.add(sw);
        anim.push(tm => { sw.rotation.z = tm * 0.002; tor.position.y = 0.05 + Math.sin(tm * 0.003) * 0.015; });
      }
    });
  }
  const markMat = {
    dot: new THREE.MeshBasicMaterial({ color: 0xf3dd9b }),
    cap: new THREE.MeshBasicMaterial({ color: 0xd64a3a, transparent: true, opacity: 0.9 }),
    gold: new THREE.MeshBasicMaterial({ color: 0xf0c24a }),
    sel: new THREE.MeshBasicMaterial({ color: 0x2eb086 }),
    zone: new THREE.MeshBasicMaterial({ color: 0x2eb086, transparent: true, opacity: 0.18 }),
    trap: new THREE.MeshBasicMaterial({ color: 0xe0644f, transparent: true, opacity: 0.35 }),
    last: new THREE.MeshBasicMaterial({ color: 0xc79a2b, transparent: true, opacity: 0.8 }),
    chk: new THREE.MeshBasicMaterial({ color: 0xff3b2e }),
    stuck: new THREE.MeshBasicMaterial({ color: 0xe0644f })
  };
  const dotGeo = new THREE.CircleGeometry(0.12, 20), ringGeo = new THREE.RingGeometry(0.44, 0.5, 40), sqGeo = new THREE.PlaneGeometry(0.86, 0.86);
  function buildMarks(marks) {
    markGroup.clear();
    marks.forEach(m => {
      const p = pos(m.i), y = m.k === 'dot' || m.k === 'skdot' ? PH * 0 + 0.02 : 0.015;
      if (m.k === 'marsh-badge') {
        const badge = artMesh('marsh', 0.34);
        if (badge) { badge.position.set(p.x + 0.34, PH + 0.03, p.z - 0.34); markGroup.add(badge); }
        return;
      }
      if (m.k === 'mytrap') {
        const trap = artMesh('trap', 0.80);
        if (trap) { trap.position.set(p.x, 0.021, p.z); markGroup.add(trap); }
      }
      let mesh;
      if (m.k === 'dot') mesh = new THREE.Mesh(dotGeo, markMat.dot);
      else if (m.k === 'skdot') mesh = new THREE.Mesh(dotGeo, markMat.gold);
      else if (m.k === 'zone') mesh = new THREE.Mesh(sqGeo, markMat.zone);
      else if (m.k === 'trapzone') mesh = new THREE.Mesh(sqGeo, markMat.trap);
      else mesh = new THREE.Mesh(ringGeo, markMat[{ cap: 'cap', capgold: 'gold', sel: 'sel', skring: 'gold', last: 'last', chk: 'chk', stuck: 'stuck', mytrap: 'trap' }[m.k] || 'sel']);
      mesh.rotation.x = -Math.PI / 2; mesh.position.set(p.x, y, p.z);
      // vòng chọn / ăn nằm trên mặt quân nếu có quân
      if (['cap', 'capgold', 'sel', 'skring', 'chk', 'stuck'].includes(m.k)) { mesh.position.y = PH + 0.012; mesh.scale.setScalar(m.k === 'sel' || m.k === 'skring' ? 1.08 : 1); }
      markGroup.add(mesh);
    });
  }

  // ---------- sương mù bày binh ----------
  const fog = new THREE.Group(); fog.visible = false; scene.add(fog);
  const puffMat = new THREE.SpriteMaterial({ map: puffTexture(), transparent: true, depthWrite: false, opacity: 0.9, color: 0xf2f6f3 });
  const puffs = [];
  for (let k = 0; k < 64; k++) {
    const sp = new THREE.Sprite(puffMat); const sz = 2.2 + Math.random() * 2.8;
    sp.scale.set(sz, sz * 0.75, 1); sp.userData = { x: (Math.random() - 0.5) * (BW + 1), z: (Math.random() - 0.5) * (BD / 2), y: 0.3 + Math.random() * 1.3, ph: Math.random() * 6, sp: 0.2 + Math.random() * 0.4 };
    fog.add(sp); puffs.push(sp);
  }
  const base = new THREE.Mesh(new THREE.PlaneGeometry(BW + 3, BD / 2 + 2.5), new THREE.MeshBasicMaterial({ map: puffMat.map, color: 0xe4ece7, transparent: true, opacity: 0.7, depthWrite: false }));
  base.rotation.x = -Math.PI / 2; base.position.y = 0.3; fog.add(base);
  anim.fog = tm => puffs.forEach(p => { const u = p.userData; p.position.set(u.x + Math.sin(tm * 0.0003 * u.sp + u.ph) * 0.5, u.y, u.z + Math.cos(tm * 0.00025 * u.sp + u.ph) * 0.25); });
  let fogSide = null, fogT = 0;

  // ---------- quân & hoạt cảnh ----------
  const pieces = new Map(); // id → {g, ch, i}
  const tweens = [];
  let shake = 0;
  function tween(dur, fn, done) { tweens.push({ t0: performance.now(), dur, fn, done }); kick(); }
  function burst(p, col) {
    const n = 26, geo = new THREE.BufferGeometry(), arr = new Float32Array(n * 3), vel = [];
    for (let k = 0; k < n; k++) { arr.set([p.x, 0.2, p.z], k * 3); vel.push(new THREE.Vector3((Math.random() - 0.5) * 3, 1.5 + Math.random() * 2.5, (Math.random() - 0.5) * 3)); }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const cols = col === 'fx' ? TF.cols : [col], ca = new Float32Array(n * 3);
    for (let k = 0; k < n; k++) { const c = col3(typeof cols[k % cols.length] === 'number' ? '#' + cols[k % cols.length].toString(16).padStart(6, '0') : cols[k % cols.length]); ca.set([c.r, c.g, c.b], k * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(ca, 3));
    const big = col === 'fx' && (TF.kind === 'petal' || TF.kind === 'ink') ? 0.16 : 0.09;
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ vertexColors: true, size: big, transparent: true, blending: col === 'fx' && TF.kind === 'spark' ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: false }));
    fxGroup.add(pts);
    tween(700, k => {
      const a = geo.attributes.position.array;
      for (let j = 0; j < n; j++) { a[j * 3] += vel[j].x * 0.016; a[j * 3 + 1] = Math.max(0.02, a[j * 3 + 1] + (vel[j].y - 9 * k) * 0.016); a[j * 3 + 2] += vel[j].z * 0.016; }
      geo.attributes.position.needsUpdate = true; pts.material.opacity = 1 - k;
    }, () => { fxGroup.remove(pts); geo.dispose(); pts.material.dispose(); });
  }
  function syncPieces(snap, instant) {
    const seen = new Set();
    snap.ids.forEach((id, i) => {
      if (!id) return; seen.add(id);
      let p = pieces.get(id);
      const ch = snap.chars(id);
      if (!p) {
        const g = makePiece(ch), to = pos(i);
        g.position.copy(to); g.rotation.y = flipRot; pieceGroup.add(g);
        p = { g, ch, i }; pieces.set(id, p);
        if (!instant) { g.position.y = 2.2; const d = Math.random() * 180; tween(420 + d, k => { const e = Math.max(0, (k * (420 + d) - d) / 420); g.position.y = 2.2 * (1 - ease(e)); }); }
        return;
      }
      if (p.i !== i) {
        const from = p.g.position.clone(), to = pos(i), dist = from.distanceTo(to), lift = Math.min(1.1, 0.25 + dist * 0.14);
        const jump = !(from.x === to.x || from.z === to.z) && dist > 3.5; // nhảy cổng: bay cao
        p.i = i;
        tween(instant ? 1 : 260 + dist * 28, k => {
          const e = ease(k);
          p.g.position.set(from.x + (to.x - from.x) * e, Math.sin(Math.PI * k) * (jump ? 2.2 : lift), from.z + (to.z - from.z) * e);
          p.g.rotation.y = (jump ? k * Math.PI * 2 : 0) + flipRot;
        }, () => { p.g.position.copy(to); p.g.rotation.y = flipRot; });
      }
    });
    pieces.forEach((p, id) => {
      if (seen.has(id)) return;
      pieces.delete(id);
      const g = p.g, start = g.position.clone(), dir = new THREE.Vector3((Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 2);
      burst(start, 'fx'); if (!(opts.calm && opts.calm())) shake = 1;
      if (opts.onImpact) opts.onImpact('capture');
      tween(520, k => {
        g.position.set(start.x + dir.x * k, start.y + Math.sin(Math.PI * k) * 1.4, start.z + dir.z * k);
        g.rotation.x = k * 5; g.rotation.z = k * 3; g.scale.setScalar(1 - k * 0.85);
      }, () => { pieceGroup.remove(g); });
    });
  }

  // ---------- camera: nhìn gần như từ trên, nghiêng nhẹ ----------
  let W = 1, H = 1, tilt = opts.tilt == null ? 16 : opts.tilt;
  let flip = false, flipRot = 0; // người cầm Đen online: nhìn từ phía Đen, chữ quân xoay theo
  let paperFlipTex = null;
  function setFlip(on) { flip = !!on; flipRot = flip ? Math.PI : 0;
    if (flip && !paperFlipTex) { paperFlipTex = boardTexture(aniso, TB, true); paper.userData.tex0 = paper.material.map; }
    if (paperFlipTex) { paper.material.map = flip ? paperFlipTex : paper.userData.tex0; paper.material.needsUpdate = true; } pieceGroup.children.forEach(g => { g.rotation.y = flipRot; }); fitCamera(); }
  function fitCamera() {
    const r = container.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    camera.aspect = W / H;
    const vfov = camera.fov * Math.PI / 180, hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const needW = (BW + 0.36) / 2 / Math.tan(hfov / 2), needH = (BD + 0.5) / 2 / Math.tan(vfov / 2) * Math.cos(tilt * Math.PI / 180);
    const dist = Math.max(needW, needH) * 1.01, a = tilt * Math.PI / 180;
    const fz = flip ? -1 : 1;
    camera.position.set(0, dist * Math.cos(a), fz * dist * Math.sin(a));
    camera.lookAt(0, 0, fz * 0.12);
    camera.updateProjectionMatrix(); dirty = true; kick();
  }
  const ro = new ResizeObserver(fitCamera); ro.observe(container);

  // ---------- chạm ----------
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -PH / 2), hitP = new THREE.Vector3();
  function cellAt(clientX, clientY) {
    const r = cv.getBoundingClientRect();
    ndc.set((clientX - r.left) / r.width * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(plane, hitP)) return -1;
    const c = Math.round(hitP.x + 4), rr = Math.round(hitP.z + 4.5);
    if (c < 0 || c > 8 || rr < 0 || rr > 9) return -1;
    if (Math.abs(hitP.x + 4 - c) > 0.55 || Math.abs(hitP.z + 4.5 - rr) > 0.55) return -1;
    return rr * 9 + c;
  }
  cv.addEventListener('pointerup', e => { const i = cellAt(e.clientX, e.clientY); if (i >= 0 && opts.onCell) opts.onCell(i); });

  // ---------- vòng vẽ: chỉ vẽ khi cần (tiết kiệm pin) ----------
  let dirty = true, raf = 0, lastFrame = 0, frames = 0, fpsT = performance.now(), fps = 0, lastTerrKey = '', disposed = false;
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop(tm) {
    raf = 0;
    const idleAnim = anim.length > 0 || fog.visible;
    // tween
    for (let k = tweens.length - 1; k >= 0; k--) {
      const tw = tweens[k], t = Math.min(1, (tm - tw.t0) / tw.dur);
      tw.fn(t); if (t >= 1) { tweens.splice(k, 1); if (tw.done) tw.done(); }
    }
    // sương
    if (fogSide !== null || fogT > 0) {
      fogT = fogSide !== null ? 1 : Math.max(0, fogT - 0.03);
      fog.visible = fogT > 0; puffMat.opacity = 0.9 * fogT; base.material.opacity = 0.7 * fogT; fog.position.y = (1 - fogT) * 2.5;
    }
    // rung
    if (shake > 0) { camera.position.x = (Math.random() - 0.5) * 0.06 * shake; shake = Math.max(0, shake - 0.08); if (!shake) camera.position.x = 0; }
    const busy = tweens.length > 0 || shake > 0 || (fogSide === null && fogT > 0);
    // cảnh tĩnh có suối/cổng: 30 hình/giây; đang hoạt cảnh: tối đa
    if (busy || dirty || (idleAnim && tm - lastFrame > 33)) {
      anim.forEach(f => f(tm)); if (fog.visible) anim.fog(tm);
      renderer.render(scene, camera); dirty = false; lastFrame = tm; frames++;
    }
    if (tm - fpsT > 1000) { fps = Math.round(frames * 1000 / (tm - fpsT)); frames = 0; fpsT = tm; if (opts.onFps) opts.onFps(fps, busy); }
    if (busy || idleAnim || dirty) kick();
  }

  let lastSnap = null;
  function update(snap, instant) {
    lastSnap = snap;
    const tk = snap.terr.join(',') + '|' + (snap.sp || []).join('');
    if (tk !== lastTerrKey) { buildTerrain(snap.terr, snap.sp); lastTerrKey = tk; }
    syncPieces(snap, instant);
    buildMarks(snap.marks || []);
    if (snap.fogSide !== fogSide) {
      fogSide = snap.fogSide;
      if (fogSide !== null) { fog.position.z = fogSide === 0 ? -BD / 4 : BD / 4; fogT = 1; }
    }
    overFog();
    dirty = true; kick();
  }
  // Địa hình là công khai, bẫy là của mình: khi sương che nửa sân địch thì vẫn vẽ chúng nổi trên sương (giống bàn 2D).
  // Sương tan thì trả về vẽ thường để quân đứng trên ô che được biểu tượng.
  function overFog() {
    const lift = o => fogSide !== null && (fogSide === 0 ? o.position.z < 0 : o.position.z > 0);
    [terrGroup, markGroup].forEach(g => g.children.forEach(top => {
      const on = lift(top);
      top.traverse(o => {
        if (!o.isMesh && !o.isSprite) return;
        if (on && !o.userData.mat0) {
          o.userData.mat0 = o.material; o.material = o.material.clone();
          o.material.depthTest = false; o.material.transparent = true; o.renderOrder = 5;
        } else if (!on && o.userData.mat0) {
          o.material.dispose(); o.material = o.userData.mat0; o.userData.mat0 = null; o.renderOrder = 0;
        }
      });
    }));
  }
  function setTilt(t) { tilt = t; fitCamera(); }
  function dispose() {
    disposed = true;
    cancelAnimationFrame(raf); ro.disconnect();
    spritePlane.dispose(); Object.values(spriteMaterials).forEach(material=>material.dispose());
    Object.values(medalCache).forEach(texture=>texture.dispose());
    renderer.dispose(); cv.remove();
  }
  fitCamera();
  // tọa độ màn hình của giao điểm ô i (mặt quân) — dùng để kiểm chạm và đo cỡ ô
  function project(i) {
    const p = pos(i); p.y = PH; p.project(camera);
    const r = cv.getBoundingClientRect();
    return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height };
  }
  return { update, dispose, setTilt, setFlip, cellAt, project, get fps() { return fps; }, renderer };
}

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { makeTextures, rnd } from './textures';
import { isComplete } from './achievements';
type Mat = THREE.Material | THREE.Material[];
export function startWorld(el: HTMLElement, onSelect: (k: string) => void, labels: Record<string, string> = {}, isPaused: () => boolean = () => false, onEgg: (id: string) => void = () => {}, news: { title: string; date: string } | null = null) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let r: THREE.WebGLRenderer;
  try { r = new THREE.WebGLRenderer({ antialias: false }); } catch { return null; }
  r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); el.appendChild(r.domElement);
  r.domElement.setAttribute('role', 'img'); r.domElement.setAttribute('aria-label', '3Dのブロックワールド');
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x9fd3f5); sc.fog = new THREE.Fog(0x9fd3f5, 45, 95);
  const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 200), home = new THREE.Vector3(22, 17, 22);
  cam.position.copy(home);
  const ctl = new OrbitControls(cam, r.domElement);
  Object.assign(ctl, { enableDamping: true, dampingFactor: 0.08, enablePan: false, minDistance: 14, maxDistance: 45, minPolarAngle: 0.35, maxPolarAngle: 1.3, autoRotate: !reduce, autoRotateSpeed: 0.4 });
  ctl.target.set(0, 2, 0);
  // 操作を止めて5秒たったら自動回転を再開（情報パネルを開いている間は待つ）
  let resume = 0;
  const arm = () => { clearTimeout(resume); if (reduce) return; resume = window.setTimeout(function tick5() { if (isPaused()) { resume = window.setTimeout(tick5, 1000); return; } ctl.autoRotate = true; }, 5000); };
  ctl.addEventListener('start', () => { clearTimeout(resume); ctl.autoRotate = false; }); ctl.addEventListener('end', arm);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x557744, 1.7); sc.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(10, 20, 6); sc.add(sun);

  const T = makeTextures(), q = 1 / 16, tick: ((t: number, d: number) => void)[] = [];
  let chestPivot: THREE.Group | null = null, chestOpen = 0, chestUntil = 0, hovKey = '';
  const nightLights: THREE.PointLight[] = [];
  const qs = new URLSearchParams(location.search), month = qs.has('m') ? Number(qs.get('m')) - 1 : new Date().getMonth(); // 例 ?m=12
  const weather = qs.get('w') ?? (month === 11 || month <= 1 ? 'snow' : month >= 2 && month <= 4 ? 'sakura' : 'none'); // ?w=snow|sakura|none
  const L = (t: THREE.Texture, o: object = {}) => new THREE.MeshLambertMaterial({ map: t, ...o } as any);
  const C = (c: number) => new THREE.MeshLambertMaterial({ color: c });
  const Bs = (c: number) => new THREE.MeshBasicMaterial({ color: c });
  const six = (a: THREE.Material, top = a, bot = a, front = a): THREE.Material[] => [a, a, top, bot, front, a]; // +x -x +y -y +z -z
  const bx = (g: THREE.Object3D, w: number, h: number, d: number, m: Mat | number, x: number, y: number, z: number) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'number' ? C(m) : m); b.position.set(x, y, z); g.add(b); return b;
  };
  const tiled = (t: THREE.Texture, rx: number, ry: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return L(c); };

  // ---- 配置 ----
  const spots: Record<string, [number, number, number]> = {
    profile: [0, 0, 0.785], development: [-4.5, -2, 1.2], server: [4, -5, 0.5], projects: [4.5, 3.5, 0.2], news: [-3, 5, 0.785], blog: [-1, -6, 0.785],
  };
  const path = new Set<string>();
  for (const [k, [sx, sz]] of Object.entries(spots)) { if (k === 'profile') continue; const n = Math.max(Math.abs(sx), Math.abs(sz)) | 0; for (let i = 0; i <= n; i++) path.add(`${Math.round(sx * i / n)},${Math.round(sz * i / n)}`); }

  // ---- ボクセル地形（テクスチャ付き） ----
  const H = (x: number, z: number) => { const d = Math.hypot(x, z); return d < 8 ? 2 : Math.max(0, Math.round(1 + Math.sin(x * 0.5) * 1.4 + Math.cos(z * 0.45) * 1.4 + (d - 8) * 0.2)); };
  const nearWater = (x: number, z: number) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => H(x + a, z + b) === 0);
  const tops: any[][] = []; const B: Record<string, number[][]> = { grass: [], dirt: [], stone: [], sand: [], path: [], water: [] };
  for (let x = -14; x <= 14; x++) for (let z = -14; z <= 14; z++) {
    const h = H(x, z); if (h === 0) { B.water.push([x, 0, z]); B.dirt.push([x, -1, z]); continue; }
    for (let y = 0; y < h; y++) {
      const top = y === h - 1;
      const key = top ? (h >= 4 ? 'stone' : h === 2 && path.has(`${x},${z}`) ? 'path' : h <= 1 && nearWater(x, z) ? 'sand' : 'grass') : (y >= h - 3 && h < 4 ? 'dirt' : 'stone'); if (top) tops.push([x, h, z, key]); B[key].push([x, y, z]);
    }
  }
  const inst = (pos: number[][], mat: Mat, dy = 0.5, tint = true) => {
    if (!pos.length) return; const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, pos.length), m = new THREE.Matrix4(), c = new THREE.Color();
    pos.forEach(([x, y, z], i) => { m.setPosition(x, y + dy, z); im.setMatrixAt(i, m); if (tint) im.setColorAt(i, c.setScalar(0.88 + rnd() * 0.12)); }); sc.add(im); return im;
  };
  const snowy = weather === 'snow', gs = L(snowy ? T.grassSideSnow : T.grassSide), dt = L(T.dirt), gtop = L(snowy ? T.snow : T.grassTop); // 雪の日はマイクラ通りの「雪が積もった草ブロック」
  inst(B.grass, [gs, gs, gtop, dt, gs, gs]); inst(B.path, [dt, dt, snowy ? gtop : L(T.pathTop), dt, dt, dt]);
  inst(B.dirt, dt); inst(B.stone, L(T.stone)); inst(B.sand, L(T.sand));
  inst(B.water, L(T.water, { transparent: true, opacity: 0.75, depthWrite: false }), 0.35, false);
  const iceMat = L(T.ice, { transparent: true, opacity: 0, depthWrite: false }), iceMesh = inst(B.water, iceMat, 0.36, false); let ice = 0; if (iceMesh) iceMesh.visible = false; // 雪の夜は水面が凍る

  // ---- 木（オーク風）と花 ----
  const logs: number[][] = [], leaves: number[][] = [];
  for (let i = 0, n = 0; i < 60 && n < 13; i++) {
    const a = rnd() * 6.283, d = 9.5 + rnd() * 4.5, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d), h = H(x, z);
    if (h < 2 || h > 3 || nearWater(x, z)) continue; n++;
    const tl = 4 + ((rnd() * 2) | 0); for (let k = 0; k < tl; k++) logs.push([x, h + k, z]);
    for (let l = 0; l < 4; l++) { const rr = l < 2 ? 2 : 1;
      for (let dx = -rr; dx <= rr; dx++) for (let dz = -rr; dz <= rr; dz++) { const corner = Math.abs(dx) === rr && Math.abs(dz) === rr; if ((corner && (l >= 2 || rnd() > 0.5)) || (!dx && !dz && l < 2)) continue; leaves.push([x + dx, h + tl - 2 + l, z + dz]); } }
  }
  const lg = L(T.logSide); inst(logs, [lg, lg, L(T.logTop), L(T.logTop), lg, lg], 0.5, false); inst(leaves, L(T.leaves, { alphaTest: 0.5 }));
  const fm = [L(T.poppy, { alphaTest: 0.5, side: THREE.DoubleSide }), L(T.dandelion, { alphaTest: 0.5, side: THREE.DoubleSide })];
  for (let i = 0, n = 0; i < 80 && n < 16; i++) {
    const a = rnd() * 6.283, d = 3 + rnd() * 4.5, x = Math.round(Math.cos(a) * d), z = Math.round(Math.sin(a) * d);
    if (path.has(`${x},${z}`) || Object.values(spots).some(([sx, sz]) => Math.hypot(sx - x, sz - z) < 2)) continue; n++;
    const g = new THREE.Group(); for (const ry of [0.785, -0.785]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), fm[n % 2]); p.rotation.y = ry; p.position.y = 0.4; g.add(p); }
    g.position.set(x, 2, z); sc.add(g);
  }

  // ---- クリックできるオブジェクト（1px = 1/16ブロック、MCの縮尺） ----
  const groups: THREE.Group[] = [];
  const obj = (key: string, build: (g: THREE.Group) => void) => {
    const [x, z, ry] = spots[key], g = new THREE.Group(); g.userData.key = key; g.position.set(x, 2, z); g.rotation.y = ry; build(g);
    g.updateMatrixWorld(true); g.userData.box = new THREE.Box3().setFromObject(g); sc.add(g); groups.push(g);
  };
  obj('profile', g => { // スキン画像(64x64)をUV展開して貼ったプレイヤー。寸法はMC準拠
    const sk = new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'skin.png'); sk.magFilter = sk.minFilter = THREE.NearestFilter; sk.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshLambertMaterial({ map: sk, transparent: true, alphaTest: 0.1 });
    const part = (w: number, h: number, d: number, u: number, v: number, grow: number, parent: THREE.Object3D, x: number, y: number, z: number) => {
      const geo = new THREE.BoxGeometry((w + grow) * q, (h + grow) * q, (d + grow) * q), uv = geo.attributes.uv as THREE.BufferAttribute;
      const R = [[u + d + w, v + d, d, h], [u, v + d, d, h], [u + d, v, w, d], [u + d + w, v, w, d], [u + d, v + d, w, h], [u + d + w + d, v + d, w, h]]; // +x -x +y -y +z -z
      R.forEach(([x0, y0, rw, rh], i) => { const a = x0 / 64, b = (x0 + rw) / 64, t = 1 - y0 / 64, bt = 1 - (y0 + rh) / 64; [[a, t], [b, t], [a, bt], [b, bt]].forEach(([s, tt], k) => uv.setXY(i * 4 + k, s, tt)); });
      const m = new THREE.Mesh(geo, mat); m.position.set(x * q, y * q, z * q); parent.add(m);
    };
    for (const [s, u, v, uo, vo] of [[-1, 0, 16, 0, 32], [1, 16, 48, 0, 48]]) { part(4, 12, 4, u, v, 0, g, s * 2, 6, 0); part(4, 12, 4, uo, vo, 1, g, s * 2, 6, 0); }
    part(8, 12, 4, 16, 16, 0, g, 0, 18, 0); part(8, 12, 4, 16, 32, 1, g, 0, 18, 0); part(8, 8, 8, 0, 0, 0, g, 0, 28, 0); part(8, 8, 8, 32, 0, 1, g, 0, 28, 0);
    const arm = (sx: number, u: number, v: number, uo: number, vo: number) => { const pv = new THREE.Group(); pv.position.set(sx * 6 * q, 24 * q, 0); part(4, 12, 4, u, v, 0, pv, 0, -6, 0); part(4, 12, 4, uo, vo, 1, pv, 0, -6, 0); g.add(pv); return pv; };
    const a1 = arm(-1, 40, 16, 40, 32), a2 = arm(1, 32, 48, 48, 48); tick.push(t => { a1.rotation.x = Math.sin(t * 1.5) * 0.15; a2.rotation.x = -a1.rotation.x; });
  });
  obj('development', g => { // 作業机+PC+椅子
    const pl = L(T.planks), dark = C(0x1b1d22);
    bx(g, 2.6, 0.12, 1.1, tiled(T.planks, 2.6, 1.1), 0, 0.86, 0); for (const sx of [-1.2, 1.2]) for (const sz of [-0.45, 0.45]) bx(g, 0.12, 0.8, 0.12, pl, sx, 0.4, sz);
    bx(g, 1.2, 0.75, 0.1, dark, 0, 1.38, -0.3); bx(g, 1.04, 0.6, 0.02, six(dark, dark, dark, new THREE.MeshBasicMaterial({ map: T.screen })), 0, 1.38, -0.24);
    bx(g, 0.4, 0.04, 0.25, dark, 0, 0.94, -0.3); bx(g, 0.7, 0.04, 0.25, six(C(0xece8e0), L(T.keys)), 0, 0.94, 0.15); bx(g, 0.08, 0.04, 0.12, dark, 0.55, 0.94, 0.15);
    bx(g, 0.25, 0.25, 0.25, new THREE.MeshBasicMaterial({ map: T.glow }), -1.0, 1.05, -0.3);
    for (const [col, mx, px, py, pz] of [[0x7fe6c4, 6, 0, 1.5, 0.5], [0xffd27a, 5, -1, 1.3, 0]]) { const l = new THREE.PointLight(col, 0, 7, 2); l.position.set(px, py, pz); l.userData.max = mx; g.add(l); nightLights.push(l); } // 画面とランプの光
    bx(g, 0.7, 0.1, 0.7, pl, 0, 0.5, 1.1); bx(g, 0.7, 0.6, 0.1, pl, 0, 0.85, 1.45); for (const sx of [-0.28, 0.28]) for (const sz of [0.82, 1.38]) bx(g, 0.1, 0.45, 0.1, pl, sx, 0.22, sz);
  });
  obj('server', g => { // 鉄ブロックのラック+レッドストーン
    const iron = L(T.iron), rack = L(T.rack, { emissive: 0xffffff, emissiveMap: T.rackLed });
    for (const x of [-0.5, 0.5]) for (const y of [0.5, 1.5]) bx(g, 1, 1, 1, six(iron, iron, iron, rack), x, y, 0);
    bx(g, 0.9, 0.4, 0.9, new THREE.MeshBasicMaterial({ map: T.glow }), -0.5, 2.2, 0);
    { const l = new THREE.PointLight(0x8dffb0, 0, 8, 2); l.position.set(0, 1.8, 1.4); l.userData.max = 8; g.add(l); nightLights.push(l); } // ラックのLEDとレッドストーンランプの光 bx(g, 0.1, 1.6, 0.1, 0xb86e46, 0.5, 2.8, 0);
    const torch = Bs(0xff3b2a); bx(g, 0.18, 0.18, 0.18, torch, 0.5, 3.7, 0); tick.push(t => torch.color.set(Math.sin(t * 4) > 0 ? 0xff3b2a : 0x6a1a14));
    const dust = Bs(0xc01810); bx(g, 0.1, 0.02, 1.6, dust, -0.5, 0.02, 1.3); bx(g, 1.4, 0.02, 0.1, dust, 0.2, 0.02, 2.1); bx(g, 0.1, 0.02, 1.2, dust, 0.9, 0.02, 2.7);
  });
  obj('projects', g => { // チェスト：蓋が回転して開き、中身(金・ダイヤ・レッドストーン)が見える
    const b = L(T.chestBase), lid = L(T.chestLid), top = L(T.chestLidTop), gray = C(0x9a9aa2);
    bx(g, 14 * q, 10 * q, 14 * q, six(b, b, b, b), 0, 5 * q, 0);
    for (const [x, z, col] of [[-3, -2, 0xffd54a], [1, 1, 0x5cdbd5], [3, -3, 0xd23b2f], [-2, 3, 0xffd54a]]) bx(g, 3 * q, 2 * q, 3 * q, Bs(col), x * q, 11 * q, z * q);
    const pv = new THREE.Group(); pv.position.set(0, 10 * q, -7 * q); g.add(pv); chestPivot = pv;
    bx(pv, 14 * q, 5 * q, 14 * q, six(lid, top, lid, lid), 0, 2.5 * q, 7 * q); bx(pv, 2 * q, 4 * q, 1 * q, six(gray, gray, gray, L(T.latch)), 0, 0, 14.5 * q);
    g.scale.setScalar(1.5);
  });
  tick.push((t, d) => { const want = hovKey === 'projects' || performance.now() < chestUntil ? -1.15 : 0; chestOpen += (want - chestOpen) * Math.min(1, d * 7); if (chestPivot) chestPivot.rotation.x = chestOpen; });
  const signCv = document.createElement('canvas'); signCv.width = 512; signCv.height = 256;
  const signTex = new THREE.CanvasTexture(signCv); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = 8; signTex.magFilter = THREE.LinearFilter; signTex.minFilter = THREE.LinearMipmapLinearFilter;
  const drawSign = () => { // 看板の面：板材の枠＋クリーム色の紙に、濃い文字で最新のお知らせ（大きく・コントラスト高め）
    const c = signCv.getContext('2d')!, pl = T.planks.image as CanvasImageSource; c.imageSmoothingEnabled = false;
    for (let x = 0; x < 512; x += 128) for (let y = 0; y < 256; y += 128) c.drawImage(pl, x, y, 128, 128);
    c.strokeStyle = 'rgb(84,56,22)'; c.lineWidth = 12; c.strokeRect(6, 6, 500, 244);
    c.fillStyle = '#f6ecd0'; c.fillRect(22, 22, 468, 212); c.strokeStyle = 'rgb(122,84,34)'; c.lineWidth = 4; c.strokeRect(22, 22, 468, 212);
    c.fillStyle = '#7a1f1f'; c.textBaseline = 'middle'; c.font = 'bold 44px "DotGothic16", monospace'; c.fillText('NEWS', 40, 62);
    c.fillStyle = '#333'; c.textAlign = 'right'; c.font = '30px "DotGothic16", monospace'; c.fillText(news ? news.date : '', 472, 64); c.textAlign = 'left';
    c.fillStyle = '#111'; c.fillRect(40, 96, 432, 4);
    if (news) { const t = news.title; c.font = 'bold 50px "DotGothic16", monospace'; c.fillText(t.slice(0, 8), 40, 142); c.fillText(t.slice(8, 15) + (t.length > 15 ? '…' : ''), 40, 200); }
    signTex.needsUpdate = true;
  };
  drawSign();
  obj('news', g => { // 立て看板(32x16の板 + 支柱)。大きめにして、カメラの方を向ける
    const pl = L(T.planks); bx(g, 2 * q, 18 * q, 2 * q, pl, 0, 9 * q, -2 * q);
    bx(g, 32 * q, 16 * q, 2 * q, six(pl, pl, pl, new THREE.MeshLambertMaterial({ map: signTex })), 0, 17 * q, 0); g.scale.setScalar(1.9);
  });
  obj('blog', g => { // 本棚ブロック2x2
    const b = L(T.books), p = L(T.planks); for (const x of [-0.5, 0.5]) for (const y of [0.5, 1.5]) bx(g, 1, 1, 1, six(b, p, p, b), x, y, 0);
  });
  // ネームタグ(MCの名札風・常に表示してクリック対象を識別)
  const addLabels = () => groups.forEach(g => {
    const text = labels[g.userData.key] ?? g.userData.key, cv = document.createElement('canvas'), c = cv.getContext('2d')!, font = 'bold 22px "DotGothic16", monospace';
    c.font = font; const w = Math.ceil(c.measureText(text).width) + 16; cv.width = w; cv.height = 32; c.font = font;
    c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, w, 32); c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(text, 8, 17);
    const t = new THREE.CanvasTexture(cv); t.magFilter = t.minFilter = THREE.NearestFilter;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.renderOrder = 10; sp.scale.set(0.5 * w / 32, 0.5, 1);
    const top = (g.userData.box as THREE.Box3).max.y; sp.position.set(0, (top - g.position.y) / g.scale.y + 0.5, 0); g.add(sp);
  });
  (document.fonts?.load('22px "DotGothic16"') ?? Promise.resolve()).catch(() => 0).then(() => { drawSign(); addLabels(); });

  // ---- 空：太陽と雲 ----
  const sunM = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ color: 0xfff3a0, fog: false })); sunM.position.set(-34, 10, -34); sc.add(sunM);
  const clouds = Array.from({ length: 6 }, () => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, fog: false });
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(2 + rnd() * 3, 0.7, 1.5 + rnd() * 2), m); b.position.set(i * 2.2 - 3, rnd() * 0.3, rnd() * 1.5); g.add(b); }
    g.position.set(-30 + rnd() * 60, 13 + rnd() * 3, -25 + rnd() * 50); sc.add(g); return g; });

  // ---- イースターエッグ：山肌のダイヤ鉱石 / 太陽で夜（花びらが舞う） ----
  const eggs: THREE.Object3D[] = []; sunM.userData.key = 'sun'; eggs.push(sunM);
  { const dx = -11, dz = 1; // 西側の山の上（あらゆる角度からの見え方を検算済み）
    const g = new THREE.Group(); g.userData.key = 'secret'; g.position.set(dx, H(dx, dz) - 0.5, dz);
    g.add(new THREE.Mesh(new THREE.BoxGeometry(1.04, 1.04, 1.04), L(T.diamond, { color: 0xf0f0f0, emissive: 0xffffff, emissiveMap: T.diamondGlow, emissiveIntensity: 0.5 })));
    g.updateMatrixWorld(true); g.userData.box = new THREE.Box3().setFromObject(g); sc.add(g); eggs.push(g);
    const spg = new THREE.BufferGeometry(), spa = new Float32Array(8 * 3); for (let i = 0; i < 8; i++) { spa[i * 3] = dx + (rnd() - 0.5) * 1.8; spa[i * 3 + 1] = g.position.y + 0.3 + rnd() * 1.1; spa[i * 3 + 2] = dz + (rnd() - 0.5) * 1.8; }
    spg.setAttribute('position', new THREE.BufferAttribute(spa, 3)); const spm = new THREE.PointsMaterial({ color: 0x9ffcf6, size: 0.22, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); sc.add(new THREE.Points(spg, spm));
    tick.push(t => { spm.opacity = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3)); }); } // きらめき（遠くからでも気づける）
  // ---- 昼夜サイクル（訪問者の現地時刻から開始・約8分で1日）と天気（冬=雪 / 春=桜） ----
  const CYCLE = 8 * 60 * 1000;
  let t0 = Date.now(), base = (() => { const dd = new Date(); return (dd.getHours() + dd.getMinutes() / 60) / 24; })();
  try { const s0 = sessionStorage.getItem('koipi.clock'); if (s0) { const o = JSON.parse(s0); t0 = o.t0; base = o.base; } else sessionStorage.setItem('koipi.clock', JSON.stringify({ t0, base })); } catch {}
  if (qs.has('tod')) base = Number(qs.get('tod')) % 1; // 例 ?tod=0.9 で夜を確認
  let shift = 0, shiftTarget = 0, curTod = 0;
  const moonM = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ color: 0xe6ecff, fog: false })); moonM.userData.key = 'sun'; sc.add(moonM); eggs.push(moonM);
  const sg = new THREE.BufferGeometry(), sa = new Float32Array(140 * 3);
  for (let i = 0; i < 140; i++) { const u = rnd() * 6.283, v = 0.15 + rnd() * 0.85, w = Math.sqrt(1 - v * v); sa[i * 3] = Math.cos(u) * w * 90; sa[i * 3 + 1] = v * 90; sa[i * 3 + 2] = Math.sin(u) * w * 90; }
  sg.setAttribute('position', new THREE.BufferAttribute(sa, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, fog: false })); sc.add(stars);
  const cDay = new THREE.Color(0x9fd3f5), cNight = new THREE.Color(0x0b1230), cDusk = new THREE.Color(0xf09a6a), cWhite = new THREE.Color(0xffffff), tmp = new THREE.Color(), tmp2 = new THREE.Color();
  const { lerp, clamp } = THREE.MathUtils;
  const fired: Record<string, boolean> = {};
  const updateSky = (dt: number) => {
    shift += (shiftTarget - shift) * Math.min(1, dt * 2);
    curTod = (((reduce ? base : base + (Date.now() - t0) / CYCLE) + shift) % 1 + 1) % 1;
    const a = (curTod - 0.25) * Math.PI * 2, elev = Math.sin(a), dayK = clamp((elev + 0.12) / 0.45, 0, 1), dusk = clamp(1 - Math.abs(elev) / 0.3, 0, 1) * 0.5;
    tmp.copy(cNight).lerp(cDay, dayK).lerp(cDusk, dusk); (sc.background as THREE.Color).copy(tmp); (sc.fog as THREE.Fog).color.copy(tmp);
    hemi.intensity = lerp(0.8, 1.7, dayK); hemi.color.setHex(0x6b7fc0).lerp(cWhite, dayK); sun.intensity = lerp(0.35, 1.5, dayK); sun.color.setHex(0x8fa4ff).lerp(cWhite, dayK);
    sunM.position.set(Math.cos(a) * 45, Math.sin(a) * 30 - 4, -34); moonM.position.set(-Math.cos(a) * 45, -Math.sin(a) * 30 - 4, -34);
    sunM.visible = sunM.position.y > -2; moonM.visible = moonM.position.y > -2; (sunM.material as THREE.MeshBasicMaterial).color.setHex(0xfff3a0).lerp(cDusk, dusk);
    const sm = stars.material as THREE.PointsMaterial; sm.opacity = clamp(1 - dayK * 1.6, 0, 1); stars.visible = sm.opacity > 0.02;
    folk.day.visible = dayK > 0.55 && !winter; folk.night.visible = dayK < 0.4; // 昼は蝶、夜は蛍とコウモリ
    nightLights.forEach(l => (l.intensity = l.userData.max * (1 - dayK)));
    ice += ((weather === 'snow' && dayK < 0.5 ? 1 : 0) - ice) * Math.min(1, dt * 0.7); iceMat.opacity = 0.93 * ice; if (iceMesh) iceMesh.visible = ice > 0.02; // 夜に凍り、昼に溶ける
    if (!fired.ice && ice > 0.95) { fired.ice = true; onEgg('ice'); } if (!fired.sakura && weather === 'sakura' && dayK < 0.25) { fired.sakura = true; onEgg('sakura'); } // 季節限定の実績
    tmp2.setHex(0x5d6a9a).lerp(cWhite, dayK); clouds.forEach(c => c.children.forEach(b => ((b as THREE.Mesh).material as THREE.MeshBasicMaterial).color.copy(tmp2)));
  };
  const skipTime = () => { // 太陽(月)をクリック：昼なら真夜中へ、夜なら正午へ早送り
    const toNight = Math.sin((curTod - 0.25) * Math.PI * 2) > 0; shiftTarget += ((toNight ? 0 : 0.5) - curTod + 1) % 1; if (toNight) onEgg('night');
  };
  if (weather === 'snow') { // 雪化粧（スノーレイヤー）
    const st = tops.filter(t => t[3] === 'stone' || t[3] === 'sand'), im = new THREE.InstancedMesh(new THREE.BoxGeometry(1.01, 0.12, 1.01), new THREE.MeshLambertMaterial({ color: 0xf4f8ff }), st.length), mm = new THREE.Matrix4();
    st.forEach(([x, h, z], i) => { mm.setPosition(x, h + 0.06, z); im.setMatrixAt(i, mm); }); sc.add(im);
  }
  if (weather === 'snow' || weather === 'sakura') {
    const N = 130, fg = new THREE.BufferGeometry(), fa = new Float32Array(N * 3), snow = weather === 'snow';
    for (let i = 0; i < N; i++) { fa[i * 3] = (rnd() - 0.5) * 30; fa[i * 3 + 1] = 0.5 + rnd() * 14; fa[i * 3 + 2] = (rnd() - 0.5) * 30; }
    fg.setAttribute('position', new THREE.BufferAttribute(fa, 3));
    sc.add(new THREE.Points(fg, new THREE.PointsMaterial({ color: snow ? 0xffffff : 0xffb7d5, size: snow ? 0.22 : 0.32, transparent: true, opacity: 0.92, depthWrite: false })));
    tick.push((t, d) => { const a = fg.attributes.position as THREE.BufferAttribute; for (let i = 0; i < N; i++) { let y = a.getY(i) - d * (snow ? 1.1 : 0.8), x = a.getX(i) + Math.sin(t * 1.3 + i) * d * (snow ? 0.25 : 0.7) + (snow ? 0 : d * 0.4); if (y < 0.5) { y = 14; x = (rnd() - 0.5) * 30; } if (x > 15) x = -15; a.setXYZ(i, x, y, a.getZ(i)); } a.needsUpdate = true; });
  }
  // ---- 動物（ニワトリ・かめ）：島の中を歩き回る。つつくとジャンプ ----
  const animals: THREE.Group[] = [];
  const mkAnimal = (kind: 'chicken' | 'turtle', x: number, z: number) => {
    const g = new THREE.Group(), legs: THREE.Group[] = [], o = C(0xf2a93a);
    if (kind === 'chicken') {
      const w = C(0xf4f4f4);
      bx(g, 6 * q, 6 * q, 8 * q, w, 0, 7 * q, 0); bx(g, 1 * q, 4 * q, 6 * q, w, -3.5 * q, 7.5 * q, 0); bx(g, 1 * q, 4 * q, 6 * q, w, 3.5 * q, 7.5 * q, 0);
      bx(g, 4 * q, 6 * q, 3 * q, w, 0, 12 * q, 4.5 * q); bx(g, 4 * q, 2 * q, 2 * q, o, 0, 11.5 * q, 7 * q); bx(g, 2 * q, 2 * q, 1 * q, 0xd22b2b, 0, 10 * q, 6.5 * q);
      bx(g, q, q, q, 0x111111, -1.2 * q, 13 * q, 6.1 * q); bx(g, q, q, q, 0x111111, 1.2 * q, 13 * q, 6.1 * q);
      for (const sx of [-1.5, 1.5]) { const p = new THREE.Group(); p.position.set(sx * q, 4 * q, 0); bx(p, q, 4 * q, q, o, 0, -2 * q, 0); g.add(p); legs.push(p); }
      g.scale.setScalar(1.6);
    } else { // かめ：マイクラ本家と同じ寸法・UV展開。自作テクスチャ(turtle.png)をそのまま貼る
      const tex = new THREE.TextureLoader().load(import.meta.env.BASE_URL + 'turtle.png'); tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.colorSpace = THREE.SRGBColorSpace;
      const tm = new THREE.MeshLambertMaterial({ map: tex, transparent: true, alphaTest: 0.5 });
      type Rc = [number, number, number, number, number]; // [x, y, 幅, 高さ, 回転(0=なし 1=時計回り90° 2=180° 3=反時計回り90°)]
      const std = (w: number, h: number, d: number, u: number, v: number): Rc[] => [[u + d + w, v + d, d, h, 0], [u, v + d, d, h, 0], [u + d, v, w, d, 0], [u + d + w, v, w, d, 0], [u + d, v + d, w, h, 0], [u + d + w + d, v + d, w, h, 0]];
      const tilt = (w: number, h: number, d: number, u: number, v: number): Rc[] => [[u + d + w, v + d, d, h, 3], [u, v + d, d, h, 1], [u + d + w + d, v + d, w, h, 2], [u + d, v + d, w, h, 0], [u + d, v, w, d, 0], [u + d + w, v, w, d, 2]]; // 90°倒したパーツ(甲羅・腹)
      const part = (gx: number, gy: number, gz: number, rc: Rc[], parent: THREE.Object3D, x: number, y: number, z: number) => {
        const geo = new THREE.BoxGeometry(gx * q, gy * q, gz * q), uv = geo.attributes.uv as THREE.BufferAttribute;
        rc.forEach(([x0, y0, rw, rh, r], i) => {
          const a = x0 / 128, b = (x0 + rw) / 128, t = 1 - y0 / 64, bt = 1 - (y0 + rh) / 64; let c = [[a, t], [b, t], [a, bt], [b, bt]];
          if (r === 1) c = [c[2], c[0], c[3], c[1]]; else if (r === 2) c = [c[3], c[2], c[1], c[0]]; else if (r === 3) c = [c[1], c[3], c[0], c[2]];
          c.forEach(([s, tt], k) => uv.setXY(i * 4 + k, s, tt));
        });
        const m = new THREE.Mesh(geo, tm); m.position.set(x * q, y * q, z * q); parent.add(m);
      };
      part(19, 6, 20, tilt(19, 20, 6, 7, 37), g, 0, 6, -3); part(11, 3, 18, tilt(11, 18, 3, 31, 1), g, 0, 1.5, -2); part(6, 5, 6, std(6, 5, 6, 3, 0), g, 0, 3.5, 10);
      for (const [px, py, pz, ox, oz, w, d, u, v] of [[-5, 2.5, 4, -6.5, -0.5, 13, 5, 27, 30], [5, 2.5, 4, 6.5, -0.5, 13, 5, 27, 24], [-3.5, 1.5, -11, 0, -5, 4, 10, 1, 23], [3.5, 1.5, -11, 0, -5, 4, 10, 1, 12]]) {
        const pv = new THREE.Group(); pv.position.set(px * q, py * q, pz * q); g.add(pv); part(w, 1, d, std(w, 1, d, u, v), pv, ox, 0, oz); legs.push(pv); // ヒレ(前2・後ろ2)
      }
      g.scale.setScalar(0.6);
    }
    g.position.set(x, 2, z); g.userData = { key: kind, kind, dyn: true, legs, speed: kind === 'turtle' ? 0.35 : 0.9, st: { tx: x, tz: z, wait: rnd() * 2, hop: 0 } };
    g.updateMatrixWorld(true); g.userData.box = new THREE.Box3().setFromObject(g); sc.add(g); eggs.push(g); animals.push(g);
  };
  mkAnimal('chicken', -2, 3); mkAnimal('chicken', 2.5, -1.5); mkAnimal('chicken', -1, -3.5); mkAnimal('turtle', 1, 4.5);
  tick.push((t, d) => animals.forEach((g, i) => {
    const s = g.userData.st, lg = g.userData.legs as THREE.Group[], turtle = g.userData.kind === 'turtle', dx = s.tx - g.position.x, dz = s.tz - g.position.z, dist = Math.hypot(dx, dz);
    if (s.hop > 0) { s.hop -= d * 2.5; g.position.y = s.hop <= 0 ? 2 : 2 + Math.sin(s.hop * Math.PI) * 0.6; }
    if (dist < 0.1) { lg.forEach(p => { p.rotation.x = p.rotation.y = 0; }); s.wait -= d;
      if (s.wait <= 0) { for (let k = 0; k < 12; k++) { const a = rnd() * 6.283, rr = 2 + rnd() * 4.5, x = Math.cos(a) * rr, z = Math.sin(a) * rr; if (Object.values(spots).every(([sx, sz]) => Math.hypot(sx - x, sz - z) > 2)) { s.tx = x; s.tz = z; break; } } s.wait = 1 + rnd() * 3; } }
    else { const step = Math.min(dist, g.userData.speed * d); g.position.x += dx / dist * step; g.position.z += dz / dist * step; g.rotation.y = Math.atan2(dx, dz);
      const sw = Math.sin(t * (turtle ? 4 : 9) + i) * (turtle ? 0.5 : 0.7); lg.forEach((p, k) => { if (turtle) p.rotation.y = (k % 2 ? 1 : -1) * sw; else p.rotation.x = (k % 2 ? -1 : 1) * sw; }); }
    for (const [sx, sz] of Object.values(spots)) { const ox = g.position.x - sx, oz = g.position.z - sz, od = Math.hypot(ox, oz); if (od < 1.3 && od > 0.001) { g.position.x += ox / od * (1.3 - od); g.position.z += oz / od * (1.3 - od); } } // 建物にめり込まない
    const rr = Math.hypot(g.position.x, g.position.z); if (rr > 7.2) { g.position.x *= 7.2 / rr; g.position.z *= 7.2 / rr; } // ワールドの外に出ない
  }));
  const pokeAnimal = (g: THREE.Group) => { g.userData.st.hop = 1; onEgg(g.userData.kind); };
  // ---- 時間帯ごとの住人：昼は蝶、夜は蛍とコウモリ（冬は雪の日なので蝶・蛍は出ない） ----
  const folk = { day: new THREE.Group(), night: new THREE.Group() }; sc.add(folk.day, folk.night);
  const winter = weather === 'snow', flap = (t: number, ph: number, k: number) => Math.sin(t * k + ph);
  const butterflies = [0xff9a3d, 0xffffff, 0xff8fc0, 0x7fd0ff, 0xffe14d].map((col, i) => {
    const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }), pl = new THREE.Group(), pr = new THREE.Group();
    const wl = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.2), m), wr = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.2), m); wl.position.x = -0.13; wr.position.x = 0.13; pl.add(wl); pr.add(wr);
    bx(g, 0.04, 0.04, 0.16, 0x222222, 0, 0, 0); g.add(pl, pr); folk.day.add(g); return { g, pl, pr, ph: i * 1.7, r: 2.2 + i * 1.2 };
  });
  tick.push((t) => butterflies.forEach(b => { const a = t * 0.3 + b.ph; b.g.position.set(Math.cos(a) * b.r + Math.sin(t * 0.7 + b.ph) * 0.6, 2.7 + Math.sin(t * 0.9 + b.ph) * 0.45, Math.sin(a) * b.r); b.g.rotation.y = -a; const f = flap(t, b.ph, 16) * 0.9; b.pl.rotation.z = f; b.pr.rotation.z = -f; }));
  const FF = 30, ffg = new THREE.BufferGeometry(), ffa = new Float32Array(FF * 3), ffb = new Float32Array(FF * 3);
  for (let i = 0; i < FF; i++) { const a = rnd() * 6.283, r = 1.5 + rnd() * 9; ffb.set([Math.cos(a) * r, 2.5 + rnd() * 2.2, Math.sin(a) * r], i * 3); }
  ffa.set(ffb); ffg.setAttribute('position', new THREE.BufferAttribute(ffa, 3));
  const ffm = new THREE.PointsMaterial({ color: 0xd6ff7a, size: 0.22, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), fireflies = new THREE.Points(ffg, ffm); fireflies.visible = !winter; folk.night.add(fireflies);
  tick.push((t) => { if (winter) return; const a = ffg.attributes.position as THREE.BufferAttribute; for (let i = 0; i < FF; i++) a.setXYZ(i, ffb[i * 3] + Math.sin(t * 0.6 + i) * 0.7, ffb[i * 3 + 1] + Math.sin(t * 0.9 + i * 1.3) * 0.4, ffb[i * 3 + 2] + Math.cos(t * 0.5 + i) * 0.7); a.needsUpdate = true; ffm.opacity = 0.55 + 0.45 * Math.sin(t * 2.2); });
  const bats = [0, 1, 2].map(i => {
    const g = new THREE.Group(), pl = new THREE.Group(), pr = new THREE.Group(), dark = 0x25222e;
    bx(g, 0.14, 0.14, 0.2, dark, 0, 0, 0); bx(g, 0.1, 0.1, 0.1, dark, 0, 0.04, 0.12); bx(pl, 0.32, 0.02, 0.2, dark, -0.16, 0, 0); bx(pr, 0.32, 0.02, 0.2, dark, 0.16, 0, 0); g.add(pl, pr); folk.night.add(g); return { g, pl, pr, ph: i * 2.1, r: 5 + i * 1.8 };
  });
  tick.push((t) => bats.forEach((b, i) => { const a = t * (0.45 - i * 0.06) + b.ph; b.g.position.set(Math.cos(a) * b.r, 6.5 + Math.sin(t * 0.8 + b.ph) * 1.2, Math.sin(a) * b.r); b.g.rotation.y = -a + Math.PI; const f = flap(t, b.ph, 18) * 0.8; b.pl.rotation.z = f; b.pr.rotation.z = -f; }));
  // ---- 実績コンプリート報酬：限定の花火 ----
  const allDone = isComplete();
  { const FN = 360, fpos = new Float32Array(FN * 3), fcol = new Float32Array(FN * 3), fbase = new Float32Array(FN * 3), fvel = new Float32Array(FN * 3), flife = new Float32Array(FN);
    const fgeo = new THREE.BufferGeometry(); fgeo.setAttribute('position', new THREE.BufferAttribute(fpos, 3)); fgeo.setAttribute('color', new THREE.BufferAttribute(fcol, 3));
    const fw = new THREE.Points(fgeo, new THREE.PointsMaterial({ size: 0.35, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); fw.visible = allDone && !reduce; fw.frustumCulled = false; sc.add(fw);
    let next = 1, fi = 0; const pal = [[1, 0.55, 0.75], [1, 0.85, 0.3], [0.4, 0.95, 0.95], [0.7, 0.6, 1]];
    tick.push((t, d) => { if (!fw.visible) return; next -= d;
      if (next <= 0) { next = 1.6 + rnd() * 2; const cx = (rnd() - 0.5) * 18, cy = 11 + rnd() * 5, cz = (rnd() - 0.5) * 18, c = pal[(rnd() * 4) | 0];
        for (let k = 0; k < 70; k++) { const i = (fi = (fi + 1) % FN), u = rnd() * 6.283, v = Math.acos(2 * rnd() - 1), sp = 3 + rnd() * 2.5; fpos.set([cx, cy, cz], i * 3); fvel.set([Math.sin(v) * Math.cos(u) * sp, Math.cos(v) * sp, Math.sin(v) * Math.sin(u) * sp], i * 3); flife[i] = 1.4; fbase.set(c, i * 3); } }
      for (let i = 0; i < FN; i++) { if (flife[i] <= 0) { fcol[i * 3] = fcol[i * 3 + 1] = fcol[i * 3 + 2] = 0; continue; } flife[i] -= d; fvel[i * 3 + 1] -= 4 * d; const f = Math.max(0, flife[i] / 1.4);
        for (let k = 0; k < 3; k++) { fpos[i * 3 + k] += fvel[i * 3 + k] * d; fcol[i * 3 + k] = fbase[i * 3 + k] * f; } }
      (fgeo.attributes.position as THREE.BufferAttribute).needsUpdate = true; (fgeo.attributes.color as THREE.BufferAttribute).needsUpdate = true; }); }

  // ---- 操作（ドラッグと選択を区別。選択対象は黒い縁取りで強調） ----
  const ray = new THREE.Raycaster(), mp = new THREE.Vector2(); let down: [number, number] | null = null;
  const outline = new THREE.Box3Helper(new THREE.Box3(), 0x000000); outline.visible = false; sc.add(outline);
  const pick = (e: PointerEvent) => { const b = r.domElement.getBoundingClientRect(); mp.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(mp, cam);
    let o: THREE.Object3D | null | undefined = ray.intersectObjects([...groups, ...eggs], true)[0]?.object; while (o && !o.userData.key) o = o.parent; return o as THREE.Group | undefined; };
  let hov: THREE.Group | undefined;
  r.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  r.domElement.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) { const g = pick(e); if (g) { const k = g.userData.key; if (k === 'secret') onEgg('diamond'); else if (k === 'sun') skipTime(); else if (k === 'chicken' || k === 'turtle') pokeAnimal(g); else { if (k === 'projects') { chestUntil = performance.now() + 2500; onEgg('chest'); } onSelect(k); } } } down = null; });
  r.domElement.addEventListener('pointermove', e => { if (e.buttons) return; const g = pick(e); if (g !== hov) { hov = g; hovKey = g?.userData.key ?? ''; outline.visible = !!g?.userData.box; if (g?.userData.box) outline.box.copy(g.userData.box).expandByScalar(0.04); r.domElement.style.cursor = g ? 'pointer' : 'grab'; } });
  const resize = () => { const w = el.clientWidth, h = el.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(resize); ro.observe(el); resize();
  const clock = new THREE.Clock();
  let raf = 0; const loop = () => { raf = requestAnimationFrame(loop); if (document.hidden) return; const d = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    if (!reduce) { tick.forEach(f => f(t, d)); clouds.forEach(c => { c.position.x += d * 0.6; if (c.position.x > 35) c.position.x = -35; }); }
    updateSky(d); if (hov?.userData.dyn) outline.box.setFromObject(hov).expandByScalar(0.04); sunM.lookAt(cam.position); moonM.lookAt(cam.position); ctl.update(); r.render(sc, cam); }; loop();
  return { reset() { cam.position.copy(home); ctl.target.set(0, 2, 0); ctl.update(); }, dispose() { clearTimeout(resume); cancelAnimationFrame(raf); ro.disconnect(); ctl.dispose(); r.dispose(); r.forceContextLoss(); r.domElement.remove(); } };
}

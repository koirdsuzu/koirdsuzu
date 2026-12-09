import * as THREE from 'three';
// すべてコード生成のピクセルテクスチャ（外部素材なし＝ライセンス問題なし）
let s = 11; export const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
type P = (x: number, y: number, c: string, w?: number, h?: number) => void;
type Rgb = [number, number, number];
const tex = (w: number, h: number, f: (p: P, c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d')!;
  const p: P = (x, y, col, ww = 1, hh = 1) => { c.fillStyle = col; c.fillRect(x, y, ww, hh); };
  f(p, c);
  const t = new THREE.CanvasTexture(cv); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
};
const rgb = (b: Rgb, d: number) => { const k = (rnd() - 0.5) * 2 * d; return `rgb(${b[0] + k | 0},${b[1] + k | 0},${b[2] + k | 0})`; };
const speck = (p: P, b: Rgb, d: number, w = 16, h = 16) => { for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) p(x, y, rgb(b, d)); };
const frame = (p: P, col: string, w: number, h: number) => { p(0, 0, col, w, 1); p(0, h - 1, col, w, 1); p(0, 0, col, 1, h); p(w - 1, 0, col, 1, h); };
const dirtP = (p: P) => { speck(p, [121, 85, 58], 14); for (let i = 0; i < 10; i++) p((rnd() * 16) | 0, (rnd() * 16) | 0, 'rgb(90,62,40)'); };
const GLYPH: Record<string, string[]> = { N: ['1001', '1101', '1011', '1001', '1001'], E: ['111', '100', '110', '100', '111'], W: ['10101', '10101', '10101', '11011', '10001'], S: ['111', '100', '111', '001', '111'] };

export function makeTextures() {
  const T: Record<string, THREE.Texture> = {};
  T.dirt = tex(16, 16, dirtP);
  T.grassTop = tex(16, 16, p => speck(p, [96, 168, 64], 16));
  T.grassSide = tex(16, 16, p => { dirtP(p); for (let x = 0; x < 16; x++) { const d = 3 + ((rnd() * 3) | 0); for (let y = 0; y < d; y++) p(x, y, rgb([96, 168, 64], 14)); } });
  T.stone = tex(16, 16, p => { speck(p, [128, 128, 128], 12); for (let i = 0; i < 8; i++) p((rnd() * 14) | 0, (rnd() * 14) | 0, 'rgb(104,104,104)', 2, 1); });
  const DIA = [[3, 3], [10, 2], [6, 8], [11, 10], [2, 11]]; // ダイヤの塊の位置
  T.diamond = tex(16, 16, (p, c) => { // 土台は周囲の石ブロックと同じ画像（石の部分が浮かないように）
    c.drawImage(T.stone.image as CanvasImageSource, 0, 0);
    for (const [x, y] of DIA) { p(x, y, 'rgb(92,219,213)', 3, 2); p(x, y, 'rgb(190,255,250)', 1, 1); p(x + 1, y + 2, 'rgb(40,160,160)', 2, 1); }
  });
  T.diamondGlow = tex(16, 16, p => { p(0, 0, '#000', 16, 16); for (const [x, y] of DIA) { p(x, y, 'rgb(92,219,213)', 3, 2); p(x, y, 'rgb(190,255,250)', 1, 1); } });
  T.snow = tex(16, 16, p => { speck(p, [244, 248, 252], 5); for (let i = 0; i < 10; i++) p((rnd() * 16) | 0, (rnd() * 16) | 0, 'rgb(214,230,246)'); });
  T.grassSideSnow = tex(16, 16, p => { dirtP(p); for (let x = 0; x < 16; x++) { const d = 4 + ((rnd() * 3) | 0); for (let y = 0; y < d; y++) p(x, y, rgb([244, 248, 252], 5)); p(x, d, 'rgb(205,222,240)'); } });
  T.ice = tex(16, 16, p => { speck(p, [165, 205, 245], 8); for (let i = 0; i < 6; i++) p((rnd() * 12) | 0, (rnd() * 16) | 0, 'rgb(225,242,255)', 2 + ((rnd() * 3) | 0), 1); });
  T.shell = tex(16, 16, p => { speck(p, [72, 150, 62], 8); for (const k of [0, 5, 10, 15]) { p(k, 0, 'rgb(36,96,40)', 1, 16); p(0, k, 'rgb(36,96,40)', 16, 1); } for (const [x, y] of [[2, 2], [7, 2], [12, 2], [2, 7], [7, 7], [12, 7], [2, 12], [7, 12], [12, 12]]) p(x, y, 'rgb(112,190,92)', 2, 2); });
  T.sand = tex(16, 16, p => speck(p, [219, 207, 142], 8));
  T.pathTop = tex(16, 16, p => speck(p, [148, 122, 65], 12));
  T.water = tex(16, 16, p => speck(p, [50, 100, 215], 10));
  T.planks = tex(16, 16, p => { // オーク板材：4枚の板・上端ハイライト・下端の影・継ぎ目・木目
    for (let b = 0; b < 4; b++) {
      const base: Rgb = [176 + ((rnd() * 10) | 0) - 5, 144 + ((rnd() * 10) | 0) - 5, 88 + ((rnd() * 8) | 0) - 4];
      for (let y = b * 4; y < b * 4 + 4; y++) for (let x = 0; x < 16; x++) p(x, y, rgb(base, 6));
      p(0, b * 4, 'rgb(196,164,106)', 16, 1); p(0, b * 4 + 3, 'rgb(122,92,50)', 16, 1); p([5, 11, 3, 9][b], b * 4, 'rgb(122,92,50)', 1, 4);
      for (let i = 0; i < 3; i++) p((rnd() * 12) | 0, b * 4 + 1 + ((rnd() * 2) | 0), 'rgb(150,118,68)', 2 + ((rnd() * 3) | 0), 1);
    }
  });
  T.logSide = tex(16, 16, p => { for (let x = 0; x < 16; x++) { const k = 0.8 + rnd() * 0.4; for (let y = 0; y < 16; y++) p(x, y, `rgb(${102 * k | 0},${82 * k | 0},${50 * k | 0})`); } });
  T.logTop = tex(16, 16, p => { speck(p, [170, 140, 90], 8); const b = 'rgb(102,82,50)'; p(0, 0, b, 16, 2); p(0, 14, b, 16, 2); p(0, 0, b, 2, 16); p(14, 0, b, 2, 16); const r = 'rgb(130,100,60)'; p(4, 4, r, 8, 1); p(4, 11, r, 8, 1); p(4, 4, r, 1, 8); p(11, 4, r, 1, 8); });
  T.leaves = tex(16, 16, (p, c) => { speck(p, [56, 128, 40], 30); for (let i = 0; i < 30; i++) c.clearRect((rnd() * 16) | 0, (rnd() * 16) | 0, 1, 1); });
  T.iron = tex(16, 16, p => { speck(p, [214, 214, 214], 8); frame(p, 'rgb(170,170,170)', 16, 16); });
  T.glow = tex(16, 16, p => speck(p, [255, 205, 100], 45));
  T.books = tex(16, 16, p => { // 本棚：板3+本4+板2+本4+板3（実際のレイアウト）
    const wood = (y0: number, h: number) => { for (let y = y0; y < y0 + h; y++) for (let x = 0; x < 16; x++) p(x, y, rgb([176, 144, 88], 8)); p(0, y0, 'rgb(196,164,106)', 16, 1); p(0, y0 + h - 1, 'rgb(122,92,50)', 16, 1); };
    wood(0, 3); wood(7, 2); wood(13, 3);
    const pal: Rgb[] = [[140, 40, 36], [108, 66, 34], [36, 72, 130], [52, 112, 48], [214, 204, 168], [104, 52, 124], [170, 120, 40]];
    const sh = (c: Rgb, k: number) => `rgb(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0})`;
    for (const y0 of [3, 9]) {
      p(0, y0, 'rgb(46,32,20)', 16, 4);
      for (let x = 0; x < 16;) {
        const w = Math.min(rnd() < 0.4 ? 1 : rnd() < 0.8 ? 2 : 3, 16 - x), h = 4 - (rnd() < 0.25 ? 1 : 0), c = pal[(rnd() * pal.length) | 0], y = y0 + 4 - h;
        p(x, y, sh(c, 1), w, h); p(x, y, sh(c, 1.25), 1, h);
        if (w > 1) p(x + w - 1, y, sh(c, 0.7), 1, h);
        if (h === 4 && w > 1 && rnd() < 0.5) p(x, y0 + 1, sh(c, 1.5), w, 1);
        x += w + (rnd() < 0.12 ? 1 : 0);
      }
    }
  });
  const chestFace = (w: number, h: number, seams: number[]) => tex(w, h, p => { // チェスト：オーク色の板・濃い外枠・上端ハイライト
    speck(p, [160, 113, 50], 7, w, h); for (const y of seams) p(1, y, 'rgb(122,84,34)', w - 2, 1);
    p(1, 1, 'rgb(186,136,68)', w - 2, 1); frame(p, 'rgb(84,56,22)', w, h);
  });
  T.chestBase = chestFace(14, 10, [3, 6]); T.chestLid = chestFace(14, 5, []); T.chestLidTop = chestFace(14, 14, [4, 7, 10]);
  T.latch = tex(2, 4, p => { p(0, 0, 'rgb(214,214,220)', 2, 4); p(0, 3, 'rgb(120,120,128)', 2, 1); p(1, 1, '#1a1a1a'); });
  T.screen = tex(32, 20, p => {
    p(0, 0, '#0d1117', 32, 20); frame(p, '#30363d', 32, 20); const cs = ['#7ee787', '#79c0ff', '#ff7eb6', '#e3b341'];
    for (let r = 0; r < 5; r++) { const x = 3 + (r % 3) * 2; p(x, 3 + r * 3, cs[r % 4], 5 + ((rnd() * 8) | 0), 1); p(x + 8 + ((rnd() * 6) | 0), 3 + r * 3, cs[(r + 1) % 4], 3 + ((rnd() * 5) | 0), 1); }
  });
  T.keys = tex(16, 16, p => { p(0, 0, 'rgb(236,232,224)', 16, 16); for (let y = 2; y < 14; y += 3) for (let x = 1; x < 15; x += 2) p(x, y, 'rgb(120,120,126)', 1, 2); });
  const rack = (led: boolean) => tex(16, 16, p => {
    p(0, 0, led ? '#000' : 'rgb(62,66,74)', 16, 16);
    [1, 5, 9, 13].forEach((y, i) => { if (!led) { p(1, y, 'rgb(26,28,34)', 14, 3); p(2, y + 1, 'rgb(90,95,105)', 6, 1); } p(12, y + 1, i % 3 === 2 ? '#ff9a2e' : '#3dff7a', 1, 1); p(10, y + 1, '#3dff7a', 1, 1); });
  });
  T.rack = rack(false); T.rackLed = rack(true);
  T.face = tex(8, 8, p => {
    p(0, 0, '#f0c8a8', 8, 8); const h = '#ec8fb0'; p(0, 0, h, 8, 2); p(0, 2, h, 1, 4); p(7, 2, h, 1, 4); p(1, 2, h, 2, 1); p(5, 2, h, 2, 1);
    p(1, 4, '#fff'); p(2, 4, '#7a4bd1', 1, 2); p(5, 4, '#7a4bd1', 1, 2); p(6, 4, '#fff'); p(1, 5, '#f5a0a8'); p(6, 5, '#f5a0a8'); p(3, 6, '#b85a6a', 2, 1);
  });
  T.signNews = tex(24, 12, p => {
    speck(p, [188, 152, 98], 8, 24, 12); frame(p, 'rgb(110,84,48)', 24, 12); let x = 3;
    for (const ch of 'NEWS') { const g = GLYPH[ch]; g.forEach((row, j) => [...row].forEach((v, i) => v === '1' && p(x + i, 3 + j, '#222'))); x += g[0].length + 1; }
  });
  const fl = (petal: string, mid: string) => tex(16, 16, p => { p(7, 7, '#3a8a2a', 2, 9); p(5, 10, '#3a8a2a', 2, 1); p(9, 12, '#3a8a2a', 2, 1); p(5, 3, petal, 6, 4); p(7, 2, petal, 2, 1); p(7, 7, petal, 2, 1); p(7, 4, mid, 2, 2); });
  T.poppy = fl('#d0302a', '#f5d742'); T.dandelion = fl('#f2d32a', '#c47a1a');
  return T;
}

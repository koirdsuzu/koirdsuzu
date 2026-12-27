// 自己紹介カードの描画（ブラウザでもNodeでも同じ関数で描ける）
export const THEMES: Record<string, { bg: string; box: string; fg: string; label: string; foot: string }> = {
  brown: { bg: '#c9a994', box: '#ffffff', fg: '#111111', label: '#111111', foot: '#7a6252' },
  pink: { bg: '#f2b8c6', box: '#ffffff', fg: '#111111', label: '#7a2a44', foot: '#a5586e' },
  sky: { bg: '#9fd3f5', box: '#ffffff', fg: '#111111', label: '#1f5a8a', foot: '#4a7ea3' },
  green: { bg: '#8fc98a', box: '#ffffff', fg: '#111111', label: '#2a6a2e', foot: '#4f8a52' },
  dark: { bg: '#2b2f33', box: '#1f252c', fg: '#eeeae0', label: '#9fd3f5', foot: '#7d8792' },
};
// 1600x1200 のレイアウト（テンプレートに合わせた配置）。multi=複数行OK
export const LAYOUT: { k: string; x: number; y: number; w: number; h: number; multi?: boolean }[] = [
  { k: 'name', x: 452, y: 44, w: 500, h: 118 }, { k: 'alias', x: 970, y: 44, w: 586, h: 118 },
  { k: 'birthday', x: 452, y: 180, w: 300, h: 118 }, { k: 'gender', x: 770, y: 180, w: 170, h: 118 }, { k: 'age', x: 958, y: 180, w: 230, h: 118 }, { k: 'mcid', x: 1206, y: 180, w: 350, h: 118 },
  { k: 'mbti', x: 452, y: 316, w: 200, h: 118 }, { k: 'color1', x: 670, y: 316, w: 260, h: 118 }, { k: 'color2', x: 948, y: 316, w: 260, h: 118 }, { k: 'food', x: 1226, y: 316, w: 330, h: 118 },
  { k: 'oshi', x: 44, y: 452, w: 390, h: 200, multi: true }, { k: 'devices', x: 452, y: 452, w: 550, h: 200, multi: true }, { k: 'yen', x: 1020, y: 452, w: 536, h: 200, multi: true },
  { k: 'artist', x: 44, y: 670, w: 390, h: 200, multi: true }, { k: 'game', x: 452, y: 670, w: 550, h: 200, multi: true }, { k: 'hobby', x: 1020, y: 670, w: 536, h: 200, multi: true },
  { k: 'message', x: 44, y: 888, w: 1512, h: 268, multi: true },
];
export type CardData = { v: Record<string, string>; labels: Record<string, string>; theme: string; avatar?: CanvasImageSource | null; avatarSize?: [number, number]; foot?: string; font?: string };
const tokens = (s: string) => s.match(/[A-Za-z0-9.+_\/'-]+|\s+|[^]/gu) ?? [];
function wrap(c: CanvasRenderingContext2D, text: string, maxW: number) {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    let cur = '';
    for (const t of tokens(para)) { if (c.measureText(cur + t).width > maxW && cur.trim()) { out.push(cur.trimEnd()); cur = t.trimStart(); } else cur += t; }
    out.push(cur.trimEnd());
  }
  return out;
}
function fit(c: CanvasRenderingContext2D, font: string, text: string, maxW: number, maxH: number, start: number, min: number) {
  for (let s = start; s >= min; s -= 2) { c.font = `${s}px ${font}`; const lines = wrap(c, text, maxW); if (lines.length * s * 1.22 <= maxH) return { s, lines }; }
  c.font = `${min}px ${font}`; return { s: min, lines: wrap(c, text, maxW) };
}
export function renderCard(c: CanvasRenderingContext2D, d: CardData) {
  const th = THEMES[d.theme] ?? THEMES.brown, font = d.font ?? 'DotGothic16, sans-serif';
  c.fillStyle = th.bg; c.fillRect(0, 0, 1600, 1200); c.textBaseline = 'top'; c.textAlign = 'left';
  c.fillStyle = th.box; c.fillRect(44, 44, 390, 390); // アイコン枠（左上・正方形）
  if (d.avatar) { const [iw, ih] = d.avatarSize ?? [1, 1], sc = Math.min(370 / iw, 370 / ih), w = iw * sc, h = ih * sc; c.drawImage(d.avatar, 44 + (390 - w) / 2, 44 + (390 - h) / 2, w, h); }
  for (const b of LAYOUT) {
    c.fillStyle = th.box; c.fillRect(b.x, b.y, b.w, b.h);
    c.font = `28px ${font}`; c.fillStyle = th.label; const lab = d.labels[b.k] ?? ''; c.fillText(lab, b.x + 10, b.y + 8); c.fillText(lab, b.x + 11, b.y + 8); // 太字ふうに2度描き
    const val = (d.v[b.k] ?? '').trim(); if (!val) continue;
    const top = b.y + 52, maxH = b.h - 52 - 10, maxW = b.w - 24, f = fit(c, font, val, maxW, maxH, b.multi ? 40 : 46, 20);
    c.fillStyle = th.fg; c.font = `${f.s}px ${font}`; f.lines.forEach((l, i) => { c.fillText(l, b.x + 12, top + i * f.s * 1.22); c.fillText(l, b.x + 12.8, top + i * f.s * 1.22); });
  }
  c.font = `20px ${font}`; c.fillStyle = th.foot; c.textAlign = 'right'; c.fillText(d.foot ?? '', 1556, 1166);
}

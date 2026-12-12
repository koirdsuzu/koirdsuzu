// 遊び機能（診断・おみくじ・神経衰弱）で使う小さな部品
export const hash = (s: string) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const pickWeighted = <T extends { w: number }>(items: T[], r: number) => { let x = r * items.reduce((a, i) => a + i.w, 0); for (const i of items) { x -= i.w; if (x < 0) return i; } return items[items.length - 1]; };
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
/** 診断：各回答の重み（{タイプ: 点}）を合計し、一番高いタイプを返す（同点は後の回答を優先） */
export const scoreQuiz = (picks: Record<string, number>[]) => { const s: Record<string, number> = {}; picks.forEach((p, i) => { for (const [k, v] of Object.entries(p)) s[k] = (s[k] ?? 0) + v + i * 0.001; }); return Object.entries(s).sort((a, b) => b[1] - a[1])[0][0]; };
export const shuffle = <T>(a: T[], r: () => number = Math.random) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

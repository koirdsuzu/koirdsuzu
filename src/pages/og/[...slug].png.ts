// 共有用の画像（OGP）をビルド時に自動生成: /og/<言語>/<種類>/<記事ID>.png など
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { entries } from '../../lib/content';
import { site } from '../../config/site';
import { getT, listSections } from '../../i18n';
type Card = { slug: string; title: string; sub: string; tag: string; lang: 'ja' | 'en'; dir?: string };
export async function getStaticPaths() {
  const cards: Card[] = [];
  for (const lang of ['ja', 'en'] as const) {
    const t = getT(lang);
    cards.push({ slug: `${lang}/profile`, title: 'PROFILE', sub: t.sections.profile.desc, tag: '', lang });
    cards.push({ slug: `${lang}/contact`, title: 'CONTACT', sub: t.contact.lead, tag: '', lang });
    cards.push({ slug: `${lang}/stamps`, title: t.stamps.title, sub: t.stamps.lead, tag: 'LINE', lang });
    cards.push({ slug: `${lang}/card`, title: t.card.title, sub: t.card.lead, tag: 'TOOL', lang });
    cards.push({ slug: `${lang}/quiz`, title: t.quiz.title, sub: t.quiz.lead, tag: 'GAME', lang });
    cards.push({ slug: `${lang}/omikuji`, title: t.omikuji.title, sub: t.omikuji.lead, tag: 'GAME', lang });
    cards.push({ slug: `${lang}/memory`, title: t.memory.title, sub: t.memory.lead, tag: 'GAME', lang });
    cards.push({ slug: `${lang}/gacha`, title: t.gacha.title, sub: t.gacha.lead, tag: 'GACHA', lang });
    for (const section of listSections) {
      cards.push({ slug: `${lang}/${section}`, title: t.sections[section].title, sub: t.sections[section].desc, tag: '', lang });
      for (const i of await entries(section, lang)) {
        const d = i.entry.data, fp: string | undefined = i.entry.filePath;
        cards.push({ slug: `${lang}/${section}/${i.entry.id}`, title: d.title, sub: d.summary || t.sections[section].desc, tag: d.category || t.sections[section].title, lang, dir: fp ? dirname(fp) : undefined });
      }
    }
  }
  return cards.map(c => ({ params: { slug: c.slug }, props: { c } }));
}
let fontOk = false;
const initFonts = () => {
  if (fontOk) return; fontOk = true;
  const dir = dirname(createRequire(import.meta.url).resolve('@expo-google-fonts/dotgothic16/package.json'));
  GlobalFonts.registerFromPath(join(dir, '400Regular', 'DotGothic16_400Regular.ttf'), 'DotGothic16');
};
const wrap = (c: any, text: string, maxW: number, maxLines: number) => {
  const lines: string[] = []; let cur = '';
  for (const ch of text.match(/[A-Za-z0-9.+_\/-]+|\s+|[^]/g) ?? []) { if (c.measureText(cur + ch).width > maxW && cur.trim()) { lines.push(cur.trim()); cur = ch.trimStart(); if (lines.length === maxLines) break; } else cur += ch; }
  if (lines.length < maxLines && cur.trim()) lines.push(cur.trim());
  if (lines.length === maxLines && text.length > lines.join('').length) lines[maxLines - 1] = lines[maxLines - 1].replace(/.$/, '…');
  return lines;
};
export async function GET({ props }: { props: { c: Card } }) {
  initFonts(); const { c } = props, W = 1200, H = 630, nm = c.lang === 'en' ? site.nameEn : site.name;
  // 背景: ドット絵の空・山・草地を低解像度で描いて拡大
  const lo = createCanvas(120, 63), g = lo.getContext('2d'); g.imageSmoothingEnabled = false;
  const sky = g.createLinearGradient(0, 0, 0, 63); sky.addColorStop(0, '#79b9ea'); sky.addColorStop(1, '#d6efff'); g.fillStyle = sky; g.fillRect(0, 0, 120, 63);
  g.fillStyle = '#8b9096'; for (let x = 0; x < 120; x++) { const h = Math.round(8 + 5 * Math.sin(x / 8) + 3 * Math.sin(x / 3.3)); g.fillRect(x, 52 - h, 1, h); }
  g.fillStyle = '#ffffff'; for (const [x, y] of [[8, 8], [70, 14], [100, 6]]) { g.fillRect(x, y, 12, 3); g.fillRect(x + 3, y - 2, 6, 2); }
  g.fillStyle = '#4f9d3f'; g.fillRect(0, 52, 120, 2); g.fillStyle = '#7a5230'; g.fillRect(0, 54, 120, 9);
  const cv = createCanvas(W, H), x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(lo, 0, 0, W, H);
  // 文字パネル
  const hasThumb = (() => { if (!c.dir) return null; try { const f = readdirSync(c.dir).find(n => /^thumb\.(png|jpe?g|webp)$/i.test(n)); return f ? join(c.dir, f) : null; } catch { return null; } })();
  const pw = hasThumb ? 700 : 1040; x.fillStyle = 'rgba(255,255,255,0.93)'; x.fillRect(60, 120, pw, 400); x.strokeStyle = '#2b2f33'; x.lineWidth = 8; x.strokeRect(60, 120, pw, 400);
  x.fillStyle = '#2f7d32'; x.fillRect(60, 120, 18, 400);
  x.textBaseline = 'top'; x.fillStyle = '#1a1a1a'; x.font = '60px DotGothic16'; const tl = wrap(x, c.title, pw - 100, 3);
  tl.forEach((l, i) => x.fillText(l, 100, 160 + i * 76));
  x.fillStyle = '#444'; x.font = '28px DotGothic16'; const sl = wrap(x, c.sub, pw - 100, 2); sl.forEach((l, i) => x.fillText(l, 100, 160 + tl.length * 76 + 16 + i * 40));
  if (c.tag) { x.font = '26px DotGothic16'; const w = x.measureText(c.tag).width + 32; x.fillStyle = '#2b2f33'; x.fillRect(100, 470, w, 44); x.fillStyle = '#fff'; x.fillText(c.tag, 116, 478); }
  if (hasThumb) { try { const im = await loadImage(hasThumb); x.fillStyle = '#2b2f33'; x.fillRect(796, 168, 344, 344); x.imageSmoothingEnabled = true; x.drawImage(im, 802, 174, 332, 332); } catch {} }
  // ロゴ・サイト名
  try { const logo = await loadImage(join(process.cwd(), 'public/logo.webp')); const lw = 300; x.imageSmoothingEnabled = true; x.drawImage(logo, 60, 24, lw, lw * logo.height / logo.width); } catch {}
  x.fillStyle = '#1a1a1a'; x.font = '28px DotGothic16'; x.textAlign = 'right'; x.fillText(`${nm}  ·  www.koisuzu.com`, W - 60, 566);
  return new Response(cv.toBuffer('image/png'), { headers: { 'Content-Type': 'image/png' } });
}

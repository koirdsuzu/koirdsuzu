import { stampGroups } from '../data/stamps';
import type { Lang } from '../config/site';
// スタンプ画像の一覧（ガチャと同じ置き場：src/assets/gacha/<セットID>/ があればその全画像、なければ src/assets/stamps/<セットID>.png）
const covers = import.meta.glob('../assets/stamps/*.png', { eager: true, import: 'default' }) as Record<string, ImageMetadata>;
const extra = import.meta.glob('../assets/gacha/**/*.{png,webp,jpg,jpeg}', { eager: true, import: 'default' }) as Record<string, ImageMetadata>;
export const coverOf = (id: string) => Object.entries(covers).find(([k]) => k.endsWith(`/${id}.png`))?.[1];
export const setTitle = (id: string, lang: Lang) => { const it = stampGroups.flatMap(g => g.items).find(i => i.id === id); return it ? (lang === 'en' ? it.titleEn : it.title) : id; };
export function poolItems(lang: Lang) {
  return stampGroups.flatMap(g => g.items).flatMap(it => {
    const files = Object.entries(extra).filter(([k]) => k.includes(`/gacha/${it.id}/`)).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
    const title = lang === 'en' ? it.titleEn : it.title, cover = coverOf(it.id);
    return files.length ? files.map(([k, img]) => ({ id: `${it.id}/${k.split('/').pop()!.replace(/\.\w+$/, '').replace(/\.rare$/i, '')}`, set: it.id, img, title })) : cover ? [{ id: it.id, set: it.id, img: cover, title }] : [];
  });
}

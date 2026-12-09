import { getCollection, getEntry } from 'astro:content';
import type { Lang } from '../config/site';
export type Item = { entry: any; fallback: boolean };
/** 一覧用：英語は英語記事＋（未翻訳の）日本語記事を日本語表記つきで出す */
export async function entries(section: string, lang: Lang): Promise<Item[]> {
  const ja = (await getCollection(section as any)) as any[];
  if (lang === 'ja') return ja.map(entry => ({ entry, fallback: false }));
  const en = (await getCollection(`${section}_en` as any)) as any[], have = new Set(en.map(e => e.id));
  return [...en.map(entry => ({ entry, fallback: false })), ...ja.filter(e => !have.has(e.id)).map(entry => ({ entry, fallback: true }))];
}
export async function findEntry(section: string, id: string, lang: Lang): Promise<Item | null> {
  try {
    if (lang === 'en') { const e = await getEntry(`${section}_en` as any, id); if (e) return { entry: e, fallback: false }; }
    const j = await getEntry(section as any, id); return j ? { entry: j, fallback: lang === 'en' } : null;
  } catch { return null; }
}

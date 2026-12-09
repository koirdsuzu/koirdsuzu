import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
// 言語別フォルダ: src/content/<言語>/<種類>/ 。記事は「フォルダ/index.md + 画像」でも「単体.md」でもOK
const make = (name: string, lang = 'ja') => defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./src/content/${lang}/${name}`, generateId: ({ entry }) => entry.replace(/(\/index)?\.md$/, '') }),
  schema: ({ image }) => z.object({
    title: z.string(), date: z.coerce.date(), summary: z.string().default(''),
    category: z.string().optional(), thumbnail: image().optional(),
    images: z.array(z.object({ src: image(), alt: z.string().default('') })).default([]),
    tech: z.array(z.string()).default([]), versions: z.string().optional(), status: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    related: z.array(z.string()).default([]), // 例: ['projects/my-mod']
    draft: z.boolean().default(false),
  }),
});
const profileSchema = z.object({
    catch: z.string().default(''),
    badges: z.array(z.string()).default([]),
    stats: z.array(z.object({ label: z.string(), value: z.string(), note: z.string().default('') })).default([]),
    activities: z.array(z.object({ title: z.string(), body: z.string(), href: z.string().optional() })).default([]),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })).default([]),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    timeline: z.array(z.object({ date: z.string(), text: z.string() })).default([]),
});
const profile = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/ja/profile' }), schema: profileSchema });
const profileEn = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/en/profile' }), schema: profileSchema });
const secs = ['news', 'blog', 'projects', 'development', 'server'];
export const collections = { profile, profile_en: profileEn, ...Object.fromEntries(secs.map(n => [`${n}_en`, make(n, 'en')])), news: make('news'), blog: make('blog'), projects: make('projects'), development: make('development'), server: make('server') };

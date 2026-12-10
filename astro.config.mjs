import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// ユーザーサイト(koirdsuzu.github.io)なら base は '/'。
// プロジェクトサイト(…github.io/リポジトリ名/)なら base: '/リポジトリ名' に変更。
export default defineConfig({ site: 'https://www.koisuzu.com', base: '/', integrations: [sitemap({ filter: p => !p.includes('/secret'), i18n: { defaultLocale: 'ja', locales: { ja: 'ja-JP', en: 'en-US' } } })] });

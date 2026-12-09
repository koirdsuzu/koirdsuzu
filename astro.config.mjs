import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://www.koisuzu.com', base: '/', integrations: [sitemap({ filter: p => !p.includes('/secret'), i18n: { defaultLocale: 'ja', locales: { ja: 'ja-JP', en: 'en-US' } } })] });

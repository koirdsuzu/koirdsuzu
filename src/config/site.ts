// ★ サイト名・表示名・リンクはこのファイルだけ編集すればOK（日本語/英語の両方をここで管理）
export const site = {
  name: 'こいぴ（仮）', nameEn: 'Koipi (working title)',
  author: '夜桜 恋鈴', authorEn: 'Yozakura Koisuzu',
  reading: 'よざくら こいすず',
  email: 'koirdsuzu@hima-server.com', // お仕事のご連絡先
  formEndpoint: '', // 将来 Formspree 等のURLを入れると CONTACT にフォームが出ます
};
// アクセス解析（Cookieなし）。Cloudflare Web Analytics のトークンを入れると有効になります（空なら何も読み込みません）
export const analytics = { cloudflareToken: '' };
export const links = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/koirdsuzu', note: { ja: 'ソースコード・制作物', en: 'Source code & projects' } },
  { id: 'twitter', label: 'Twitter', url: 'https://twitter.com/koirdsuzu', note: { ja: '日々の発信', en: 'Day-to-day posts' } },
  { id: 'discord', label: 'Discord', url: 'https://discord.com/users/1012694311130906665', note: { ja: 'Discordのプロフィール', en: 'Discord profile' } },
  { id: 'twitch', label: 'Twitch', url: 'https://twitch.tv/koirdsuzu', note: { ja: '配信', en: 'Streams' } },
];
export const credits = [
  { role: { ja: 'ロゴ', en: 'Logo' }, name: 'ゆな', url: 'https://x.com/_yunana_624' },
  { role: { ja: 'アイコン', en: 'Icon' }, name: 'りゅー', url: 'https://x.com/bluehat_R' },
];
export const services = {
  ja: ['Minecraftプラグイン・Mod・データパックの開発', '配布マップ・建築・コマンドの制作', 'Discordサーバー専用Bot（アプリ）の制作', 'Minecraftサーバーの構築・運営サポート（Paper / Velocity / BungeeCord / Pterodactyl など）', 'イベント・企画の制作（スタッフとして参加）'],
  en: ['Minecraft plugins, mods and data packs', 'Adventure maps, builds and commands', 'Custom Discord bots (apps) for servers', 'Minecraft server setup and operations support (Paper / Velocity / BungeeCord / Pterodactyl, etc.)', 'Event and project production (as a staff member)'],
};
export const servers = [
  { id: 'hima', label: '暇人鯖', labelEn: 'Himajin Server', url: 'https://dsc.gg/hima', note: { ja: '鯖主 ・ 12k+', en: 'Owner · 12k+ members' } },
  { id: 'himasite', label: '暇人鯖 公式サイト', labelEn: 'Himajin Server website', url: 'https://hima-server.com', note: { ja: '暇人鯖の公式サイト', en: 'Official website' } },
  { id: 'koilab', label: '恋鈴研究室', labelEn: 'Koisuzu Lab', url: 'https://dsc.gg/koilab', note: { ja: '鯖主 ・ 0.2k+', en: 'Owner · 0.2k+ members' } },
  { id: 'kamepower', label: 'かめぱわぁ～るど', labelEn: 'Kamepower World', url: 'https://discord.gg/kamepower', note: { ja: '執行部 ・ 4k+', en: 'Executive board · 4k+ members' } },
];
// スタンプガチャ：1日に引ける回数
export const gachaConfig = { daily: 1 };
export const u = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
export type Lang = 'ja' | 'en';
/** URLから言語を判定（/en/ 以下は英語） */
export const getLang = (pathname: string): Lang => {
  const rel = pathname.slice(import.meta.env.BASE_URL.replace(/\/$/, '').length);
  return /^\/en(\/|$)/.test(rel) ? 'en' : 'ja';
};
/** 言語つきの内部リンク */
export const lp = (lang: Lang, p: string) => u((lang === 'en' ? '/en' : '') + p);
export const names = (lang: Lang) => (lang === 'en' ? { name: site.nameEn, author: site.authorEn, reading: site.authorEn } : { name: site.name, author: site.author, reading: site.reading });

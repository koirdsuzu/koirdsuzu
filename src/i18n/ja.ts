export const listSections = ['development', 'server', 'projects', 'news', 'blog'] as const;
export const ja = {
  lang: 'ja', locale: 'ja_JP', other: 'English', otherLabel: 'Switch to English',
  tagline: 'ブロックの世界へようこそ',
  skip: '本文へ移動', reset: '視点をリセット', close: '閉じる', open: 'ページを開く',
  hint: 'ドラッグで回転・ホイール/ピンチでズーム・オブジェクトをクリック',
  menu: 'メニュー', latest: '最新情報', more: '一覧を見る', empty: 'まだ記事がありません。',
  theme: { toDark: 'ダークモードに切り替え', toLight: 'ライトモードに切り替え' },
  navLabel: 'メイン', rss: 'RSS', analytics: 'アクセス解析（Cookieなし）を使用しています。', world: '3Dワールド',
  fields: { tech: '使用技術', versions: '対応バージョン', status: '開発状況', links: '関連リンク', related: '関連コンテンツ' },
  sections: {
    profile: { title: 'PROFILE', desc: '名前・活動内容・使用技術', obj: 'プレイヤー' },
    development: { title: 'DEVELOPMENT', desc: 'プログラミング・開発実績', obj: 'PC・作業机' },
    server: { title: 'SERVER', desc: 'Minecraftサーバーの運営実績', obj: 'サーバー施設' },
    projects: { title: 'PROJECTS', desc: 'プラグイン・Mod・ツール', obj: 'チェスト' },
    news: { title: 'NEWS', desc: 'お知らせ・活動履歴', obj: '看板' },
    blog: { title: 'BLOG', desc: '技術記事・活動記録', obj: '本棚' },
  },
  homeGacha: { title: 'GACHA', desc: '1日1回のスタンプガチャ', tag: 'GAME' },
  gacha: {
    title: 'スタンプガチャ', lead: '1日1回、LINEスタンプのキャラをランダムに引けます。集めて図鑑をコンプリートしよう！', pull: 'ガチャを引く', done: '今日はもう引きました。また明日！',
    next: (h: number, m: number) => `次のガチャまで あと${h}時間${m}分`, shaking: 'ガチャガチャ…', get: 'GET!', isNew: 'NEW!', dup: 'ダブり！（もう持っているよ）', rare: '★★★ レア',
    zukan: '図鑑', progress: (a: number, b: number) => `${a} / ${b} 集めた`, total: (n: number) => `これまでに${n}回引きました`, locked: '???', toStamps: 'スタンプ一覧へ', resultLabel: '結果',
  },
  homeStamps: { title: 'STAMPS', desc: '恋鈴ちゃんのLINEスタンプ', tag: 'LINE' },
  list: { search: 'キーワード検索', all: 'すべて', count: (n: number) => `${n}件`, events: '主催イベント実績を見る', only: '日本語のみ' },
  detail: { navLabel: '前後の記事', list: '一覧', fallback: '※この記事は日本語のみ公開しています。' },
  profile: {
    activities: '活動内容', skills: '使用技術', timeline: '活動年表', links: 'リンク', toContact: 'お問い合わせへ', more: '見る →',
    events: '主催イベント', times: (n: number) => `${n}回`, total: '累計', members: 'メンバー', cardLabel: 'プロフィールカード',
    body: 'Minecraftサーバー運営・プラグイン開発・インフラ・プログラミング。Discord「暇人鯖」「恋鈴研究室」の鯖主です。',
  },
  contact: {
    lead: '連絡は以下のSNS・メールからお願いします。', work: 'お仕事のご依頼', write: 'メールを書く', copy: 'アドレスをコピー',
    copied: 'コピーしました', copyFail: 'コピーできませんでした。アドレスを選択してコピーしてください',
    workNote: 'ご依頼内容・ご希望の納期・ご予算・参考URLなどを添えていただけると、スムーズです。',
    sns: 'SNS', servers: '参加できるサーバー', services: 'お仕事の受付内容',
    servicesLead: 'ご依頼は、上のSNS・メールからご連絡ください。内容をお知らせいただければ、あらためてご相談します。',
    subject: '【お仕事のご依頼】', body: '■ご依頼内容：\n■ご希望の納期：\n■ご予算：\n■参考URL：\n■ご連絡先：\n',
    form: 'フォーム', formMail: 'メールアドレス', formMsg: '本文', formSend: '送信',
  },
  stamps: { title: 'LINEスタンプ', desc: '夜桜 恋鈴のLINEスタンプ「恋鈴ちゃん」シリーズ。LINEストアで発売中です。', lead: '「恋鈴ちゃん」シリーズのLINEスタンプです。カードの「LINEストアで見る」から、詳しい内容を見られます。', sale: '発売', store: 'LINEストアで見る ↗', gacha: 'スタンプガチャへ', imgAlt: (t: string) => `${t}の画像` },
  events: {
    title: '主催イベント実績', intro: (from: string) => `かめぱわぁ～るどで${from}から主催してきたイベントの記録です。Minecraftを中心に、いろいろなゲームを開催しています。`,
    cTotal: '累計開催', cPeople: '延べ参加者', cMax: '最大参加人数', cMc: 'Minecraft開催', cSiege: '攻城戦系',
    times: (n: number) => `${n}回`, persons: (n: number) => `${n.toLocaleString()}人`, byYear: '年ごとの開催数', history: '開催履歴',
    year: (y: string, n: number) => `${y}年（${n}回）`, colDate: '日付', colEvent: 'イベント', colPeople: '参加',
  },
  secret: {
    title: '秘密の部屋', lead: (n: number) => `ここまで見つけてくれてありがとう。このサイトには、${n}つの隠し実績があります。まだ見つけていないものは「???」のままです。`,
    progress: (a: number, b: number) => `${a} / ${b} 解除`, hint: 'ヒント：', seasonal: '（季節限定）',
    doneTitle: '全実績コンプリート！', doneText: 'すべて見つけてくれて、ありがとう！ ごほうびを2つ用意しました。（季節限定の実績は、おまけです）',
    r1: '限定演出', r1t: 'HOMEの3Dワールドで、花火が上がるようになりました。', r2: 'スキンの壁紙', r2t: '下のボタンから、PNG画像をダウンロードできます。',
    wpM: 'スマホ用（1080×1920）', wpP: 'PC用（1920×1080）', reset: '進捗をリセット', resetAgain: 'もう一度押すとリセット', making: '作成中…', saved: 'ダウンロードしました', failed: '作成できませんでした',
    toast: '実績を解除！',
  },
  e404: {
    title: '404 ページが見つかりません', lead: 'ブロックの世界で迷子になってしまったようです。ここはゲームで遊んで待つのがおすすめ。帰り道は下にあります。',
    game: 'クリーパーラン', controls: 'ジャンプ：スペース / ↑キー / 画面タップ。クリーパーとTNTを飛び越えよう。', start: 'スタート', again: 'もう一度', back: '帰り道',
    over: (s: number, h: number) => `ゲームオーバー！ スコア ${s} / ハイスコア ${h}`, canvas: 'ミニゲームの画面',
  },
};
export type Dict = typeof ja;
export const t = ja;

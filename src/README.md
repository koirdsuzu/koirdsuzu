# こいぴ（仮）サイト
- 設定・リンク: `src/config/site.ts`（ここだけ編集）
- 文言: `src/i18n/ja.ts`（英語は `en.ts` と `src/content/en/` を追加）
- 記事: `src/content/ja/<news|blog|projects|development|server>/*.md`（frontmatterは sample.md 参照、`draft: true`で非公開）
- ローカル確認: `npm install && npm run dev`
- 公開: GitHubのSettings→Pages→Source を「GitHub Actions」にして main に push

## BGM
- 音源は `public/bgm.mp3`（差し替えるだけ）。初回訪問時に「サウンドをON／OFF」を確認し、選択は端末に記憶されます（再確認したいときはブラウザのサイトデータを削除）。
- 画面左下のアイコンで停止／続きから再生、スライダーで音量。ページを移動しても曲は途切れません。

## 公開手順（GitHub Pages）
1. このフォルダをGitHubリポジトリにpush（デフォルトブランチ main）
2. リポジトリの Settings → Pages → Source を「GitHub Actions」に
3. 独自ドメイン `www.koisuzu.com` を使うため、`astro.config.mjs` は `site: 'https://www.koisuzu.com'` / `base: '/'`、`public/CNAME` に `www.koisuzu.com`（リポジトリ名は何でもOK）
4. Settings → Pages → Custom domain に `www.koisuzu.com` を入力し、DNSチェックが通ったら「Enforce HTTPS」をON
5. Cloudflare DNS（下記）を設定

### Cloudflare DNS
| 種類 | 名前 | 内容 | プロキシ |
| --- | --- | --- | --- |
| A | `@` | 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153（4つ） | 最初は「DNSのみ」 |
| CNAME | `www` | `<GitHubユーザー名>.github.io` | 最初は「DNSのみ」 |
GitHubで証明書が発行されてHTTPSが有効になった後、プロキシ（オレンジの雲）をONにする場合は、SSL/TLSの暗号化モードを「Full」にします（「Flexible」だとリダイレクトループになります）。

## 画像の追加
Googleドライブの画像などは、記事フォルダ（例: `src/content/ja/projects/my-mod/`）に入れて `thumbnail: ./xxx.png` で指定。大きなPNG（数MB）でもビルド時に自動で軽量化されます。

## 3Dワールドの昼夜・天気（確認用パラメータ）
- 訪問者の時刻から昼夜が始まり、約8分で1日が進みます。冬(12〜2月)は雪、春(3〜5月)は桜が舞います。
- URLの末尾で確認できます: `/?tod=0.9`（0=0時, 0.5=正午）、`/?w=snow` / `sakura` / `none`、`/?m=12`（月を指定）

## 英語版（/en/）
- 文言は `src/i18n/ja.ts` と `en.ts`、リンク・サーバー名・受付内容などは `src/config/site.ts`（ja/en併記）で管理。
- 記事は `src/content/en/<種類>/` に同じフォルダ名で置くと英語版に出ます。未翻訳の記事は、英語サイトにも「JA only」付きで日本語のまま表示されます。
- プロフィールは `src/content/en/profile/index.md`。ヘッダーの「English / 日本語」で切り替え、`hreflang` も自動で出力されます。

## RSS・アクセス解析
- RSS: `/rss.xml`（日本語）と `/en/rss.xml`（英語）。NEWSとBLOGの記事が入ります。
- 解析（Cookieなし）: Cloudflareの Web Analytics で発行したトークンを `src/config/site.ts` の `analytics.cloudflareToken` に入れると有効になります。ドメインがCloudflareのプロキシ（オレンジの雲）経由なら、ダッシュボードの「自動設定」でもOKです（その場合はトークン不要）。

## 隠し実績
`src/scripts/achievements.ts` に実績を追加し、条件を満たす場所で `unlock('id')` を呼ぶだけです。`seasonal: true` を付けると、コンプリート条件から外れます。

## 共有画像・PWA・テーマ
- 共有画像（OGP）は、ビルド時に記事ごとに `/og/<言語>/<種類>/<記事ID>.png` として自動生成されます（サムネイルは記事フォルダの `thumb.*` を使用）。フォントは `@expo-google-fonts/dotgothic16`（devDependency）です。
- PWA: `public/manifest.webmanifest` と `public/sw.js`。ホーム画面に追加でき、一度開いたページはオフラインでも見られます（音楽は対象外）。キャッシュを入れ替えたいときは `sw.js` の `V` を変更。独自ドメイン以外（パス付き）で公開する場合は、`sw.js` と manifest のパスを直してください。
- テーマ: ヘッダーの月/太陽ボタンでダーク/ライト切り替え（最初は端末の設定に従う）。
- ガチャ: `/gacha/`（1日1回・端末に記録）。スタンプの追加は `src/data/stamps.ts` と `src/assets/stamps/`。

## Cloudflare Pages で公開する場合（現在の構成）
Cloudflare ダッシュボード → Workers & Pages → プロジェクト → Settings → Build configuration:

| 項目 | 設定 |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `package.json` があるフォルダ（リポジトリ直下なら空欄） |
| 環境変数 | `NODE_VERSION` = `22`（`.node-version` も同梱） |

- 独自ドメイン `www.koisuzu.com` は、Pages プロジェクトの「Custom domains」から追加（同じCloudflareのDNSなら自動設定）。GitHub Pages 用のDNS設定やCNAMEは不要です。
- `public/_headers` でキャッシュ設定済み。存在しないURLは `404.html`（ミニゲーム）が表示されます。
- GitHub Pages 用のワークフローは `.github/workflows/deploy-github-pages.yml.off` に退避（使う場合は `.off` を外す）。

- 公開URLは `https://www.koisuzu.com`。apex（`koisuzu.com`）は、CloudflareのRedirect Rulesで www へ転送しておくと安心です。

## 診断・おみくじ・神経衰弱
- スタンプ診断: 質問と結果は `src/data/quiz.ts`（結果のキーはスタンプのセットID）。結果のキャラはガチャの図鑑にも追加されます。
- 日替わりおみくじ: 運勢・メッセージ・ラッキーアイテムは `src/data/omikuji.ts`。日付から決まるので、同じ日は誰でも同じ結果です。
- スタンプ神経衰弱: 画像は `src/assets/gacha/<セットID>/`（なければ `src/assets/stamps/`）を使用。画像が増えるとペア数の選択肢が増えます。

## 自己紹介カードメーカー（/card/）
- 質問・色・レイアウトは `src/lib/cardRender.ts`（`LAYOUT` の座標、`THEMES` の配色）と `src/i18n/ja.ts`・`en.ts` の `card`（質問文・サンプル）で変更できます。
- 画像はブラウザの中だけで作られ、入力内容やアップロード画像はサーバーに送られません。

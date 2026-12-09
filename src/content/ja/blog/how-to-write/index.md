---
title: 記事の追加方法（画像の入れ方つき）
date: 2026-12-05
summary: Markdown を置くだけで記事が増える仕組みと、画像・サムネイルの置き方のメモ。
category: メモ
thumbnail: ./thumb.png
tech: [Astro, Markdown]
---
## 記事を追加する
`src/content/ja/<blog|news|projects|development|server>/` の下に、記事ごとのフォルダを作って `index.md` を置きます。フォルダ名がURLになります。

```
src/content/ja/blog/my-post/
├─ index.md
├─ thumb.png   ← 一覧のサムネイル
└─ shot1.png   ← 記事内の画像
```

## 画像の入れ方
- **サムネイル**：`thumbnail: ./thumb.png`（16:9で表示。自動で軽量化されます）
- **本文内**：`![説明文](./shot1.png)`
- **ギャラリー**：`images:` に `{ src: ./shot1.png, alt: 説明 }` を並べる

## 公開・非公開
`draft: true` にすると、一覧にも詳細にも出ません。（ファイルを消すか、`draft` を外すと元に戻ります）

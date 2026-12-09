---
title: How to add posts (and images)
date: 2026-12-05
summary: Notes on how posts appear just by adding Markdown files, and where to put images and thumbnails.
category: Notes
thumbnail: ./thumb.png
tech: [Astro, Markdown]
---
## Adding a post
Create a folder per post under `src/content/ja/<blog|news|projects|development|server>/` and put an `index.md` in it. The folder name becomes the URL. For the English site, use the same folder name under `src/content/en/`.

```
src/content/ja/blog/my-post/
├─ index.md
├─ thumb.png   ← thumbnail for the list
└─ shot1.png   ← image used inside the post
```

## Adding images
- **Thumbnail**: `thumbnail: ./thumb.png` (shown at 16:9 and optimized automatically)
- **Inside the text**: `![caption](./shot1.png)`
- **Gallery**: list `{ src: ./shot1.png, alt: caption }` under `images:`

## Publishing and hiding
Set `draft: true` to hide a post from both the list and its page.

## English
Posts without an English version still appear on the English site with a “JA only” label, so you can translate them whenever you like.

---
title: リソースパック変換Mod
date: 2026-11-06
summary: 旧バージョンのリソースパックを1.21形式に変換して読み込むFabric Mod。
category: Mod
thumbnail: ./thumb.png
tech: [Java, Fabric, Minecraft 1.21]
versions: Minecraft 1.21 / Fabric
status: 開発中
images:
  - { src: ./shot1.png, alt: 変換のイメージ（仮画像） }
links:
  - { label: GitHub, url: "https://github.com/koirdsuzu" }
related: [development/boss-datapack, projects/structure-race]
---
## 概要
どのバージョンのリソースパックでも、1.21形式に変換して読み込めるようにする Fabric Mod です。

![変換のイメージ（仮画像）](./shot1.png)

## 制作目的・背景
ViaVersion などで旧バージョンのクライアントから入ってきたプレイヤーに、サーバーリソースパックが読み込まれない問題を解決するために作り始めました。

## 主な機能
- `pack.mcmeta` からリソースパックのバージョンを判別
- バージョン違いによるフォーマット・ファイル名の差を吸収して変換
- 配布マップに多い「NBTなどで同じアイテムの見た目を変えるタイプ」のリソースパックへの対応（強化中）
- より古いバージョンのリソースパックへの対応強化

## 更新履歴
| 日付 | 内容 |
| --- | --- |
| 2026-11 | 開発開始 |

---
title: Resource Pack Converter Mod
date: 2026-11-06
summary: A Fabric mod that converts resource packs from older versions into the 1.21 format and loads them.
category: Mod
thumbnail: ./thumb.png
tech: [Java, Fabric, Minecraft 1.21]
versions: Minecraft 1.21 / Fabric
status: In development
images:
  - { src: ./shot1.png, alt: Conversion concept (placeholder image) }
links:
  - { label: GitHub, url: "https://github.com/koirdsuzu" }
related: [development/boss-datapack, projects/structure-race]
---
## Overview
A Fabric mod that lets you load a resource pack from any version by converting it to the 1.21 format.

![Conversion concept (placeholder image)](./shot1.png)

## Why I made it
Players joining through ViaVersion and similar tools with an older client often could not load the server resource pack. This mod is meant to solve that.

## Features
- Detects the pack version from `pack.mcmeta`
- Absorbs the differences in format and file names between versions while converting
- Support for resource packs that change an item's look by NBT, which are common in distributed maps (being improved)
- Better support for even older resource packs

## Changelog
| Date | Change |
| --- | --- |
| 2026-11 | Development started |

---
title: Structure Hunt Plugin
date: 2026-11-15
summary: First to find the target structure wins. A Java plugin for Minecraft 1.20.1 (in planning).
category: Plugin
thumbnail: ./thumb.png
tech: [Java, Spigot/Paper]
versions: Minecraft 1.20.1
status: Planning
links:
  - { label: GitHub, url: "https://github.com/koirdsuzu" }
related: [projects/resourcepack-converter]
---
## Overview
Start it with a command: everyone is teleported to random spots and the race begins after 30 seconds. The first player to find the target structure clears the game.

## Flow
1. Start with a command; everyone receives a full set of iron armor and food
2. Teleport everyone to random coordinates (the race starts after 30 seconds)
3. Show the target structure (Japanese and English names) on the boss bar and the time on the action bar
4. Every 5 minutes, give a hint (a direction, who is closest, and so on)
5. Entering the structure clears the game. Reaching a distant structure of the same kind first also counts

## Settings
- Time limit (30 minutes by default)
- World border: fixed / shrinking toward the structure over time / none

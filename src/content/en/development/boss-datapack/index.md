---
title: Three-phase Boss Fight Data Pack
date: 2026-07-17
summary: A three-phase boss fight system for an adventure map played by 10–20 people.
category: Data pack
thumbnail: ./thumb.png
tech: [mcfunction, Data pack, Minecraft 1.21.4]
versions: Minecraft 1.21.4 (pack_format 48)
status: In development
images:
  - { src: ./shot1.png, alt: Boss arena concept (placeholder image) }
related: [projects/resourcepack-converter]
---
## Overview
The centerpiece of an adventure map for large groups: a boss fight whose mechanics change with each phase. The arena runs in Adventure mode and is sized for 10–20 players.

## Phases
1. **Phase 1**: a giant zombie attacking with meat throws, earthquakes and hip drops
2. **Phase 2**: starts at half health; husk reinforcements and new attacks join in
3. **Phase 3**: a Warden is resurrected and grows even larger, demanding different dodges each phase

## What I worked on
- Working around unstable behavior in 1.21.4 for health setup and damage handling through command design
- Keeping the Warden from burrowing on its own
- Pre-computed coordinates for large TNT barrages such as the meteor rain
- A “boss player” system so players can join the boss side

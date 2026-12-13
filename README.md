# lumenfall-neon-temple-maze

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/miuoas47-gif/lumenfall-neon-temple-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/miuoas47-gif/lumenfall-neon-temple-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

**Lumenfall — The Neon Temple Maze.** You are a lantern-bearer lost in a glowing
temple that rearranges itself every level. Steal the golden key, dodge the
wraiths that hunt you through the corridors, keep off the lava cracks, pocket
every gem you can, and escape through the sealed portal before the temple
takes your light.

## The game

- **Instantly playable** — the maze is live the moment the page opens; no menus
  between you and the first corridor.
- **Procedural, seeded temple** — every level is generated from a seed
  (recursive-backtracker maze with carved loops for escape routes), so the
  temple you fall in is the temple you can master. Levels grow larger, with
  more wraiths, more lava, richer gem hauls and faster hunters.
- **A real objective chain** — gems for score, the golden key placed to force
  a zig-zag route, then the padlocked portal that only opens for the keyholder.
- **Wraiths that hunt** — they wander until you are near, then pathfind
  (breadth-first search) straight for your lantern. Each catch costs a heart;
  three hearts per level.
- **Six temple moods** — Sunken Gate, Violet Abyss, Ember Vault, Emerald
  Deep, Crimson Choir and Gilded Dark recolor the neon walls, floor and glow.
- **Juice everywhere** — smooth gliding movement with a golden trail, torch
  flicker, particle bursts, floating score text, screen shake, a swirling
  portal, synthesized chimes (WebAudio, no audio files) and a lantern hint
  (`H`, −25 pts) that traces the path when you are truly lost.
- **Full HUD** — level, score, timer, moves, gems, key status and hearts,
  plus level banners, toasts, pause, restart and mute.
- **Every input** — arrow keys / WASD (hold to glide), on-screen pad, and
  touch swipe. One self-contained HTML file, zero external assets.

## Run it

```sh
node main.ts            # writes the game to $MAKEFUN_OUTPUT_DIR/index.html (or /output)
# or simply open game.html in any browser and play
```

`main.ts` (Node 22) reads the shipped `game.html` from its own directory and
writes it byte-for-byte as `index.html` — deterministic, offline, instant.

## Controls

| Input | Action |
| --- | --- |
| Arrow keys / WASD | Move (hold to keep gliding) |
| H | Lantern hint — shows the path (−25 pts) |
| P | Pause |
| R | Restart level |
| M | Mute |
| On-screen pad / swipe | Touch movement |

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>

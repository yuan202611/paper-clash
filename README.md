# PAPER CLASH

[![make.fun · best-two-player-fighting-game-20261129-1200](https://make.fun/badge/best-two-player-fighting-game-20261129-1200.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![rank](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/yuan202611/paper-clash/rank.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![reward](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/yuan202611/paper-clash/reward.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)

An original local two-player shadow-puppet fighting game. Vermilion controls distance with a long spear; Jade closes in with fast twin blades. Hand-cut silhouettes, articulated joints, paper sparks, synthesized sound, and a best-of-three duel under one amber lantern.

## Run it

```sh
node serve.ts
```


Open the local page at port 8080. Node 22.18 or newer is needed for the preview server and dossier exporter. The game itself also opens directly from game/index.html in desktop Chrome. No install, build, library, network font, or remote asset is needed.

## Controls

| Action | Vermilion / P1 | Jade / P2 |
| --- | --- | --- |
| Move | A / D | Left / Right |
| Jump / duck | W / S | Up / Down |
| Light / heavy / spirit art | F / G / H | Comma / Period / Slash |
| Guard | R or hold away from opponent | Right Shift or hold away |
| Pause | Escape or mouse Pause | Escape or mouse Pause |

Mouse buttons start Two players, Practice, open the Move scroll, pause/resume, return to the title, toggle sound, and Play again. Enter starts a fresh two-player match. On keyboards with limited key rollover, use the dedicated guard keys to reduce simultaneous movement inputs.

## The duel

First to two rounds wins. Each round lasts 60 seconds; the higher remaining health wins at time-out. Equal health replays the round. Read the opponent's recovery before committing: Vermilion's long thrusts are slower, while Jade's close attacks recover faster. Heavy attacks hit a crouching opponent. Duck under spirit arts or guard for reduced chip damage. Airborne fighters can clear an attack's vertical reach. Spirit arts cost 35 energy and have separate cooldowns; energy regenerates.

The title runs a seeded AI exhibition. Practice gives P1 an AI opponent. The Move scroll displays the actual six move definitions, damage, reach bars, startup, and recovery. Audio begins after the first keyboard or mouse gesture.

## Source map

- game/js/moves.js: MOVE_TABLE and distinct fighter statistics.
- input.js: two keyboard layouts and input edges.
- fighters.js: movement, attack timing, and articulated paper silhouettes.
- combat.js: range tests, projectiles, guarding, damage, and hitstop.
- particles.js / audio.js: paper sparks, impact rings, synthesized effects.
- ai.js: reproducible footwork, attacks, and guarding.
- stage.js / ui.js: amber scenery, health display, menus, and move scroll.
- engine.js: rounds, fixed-cue rehearsals, rendering, and the main loop.

## Screenshots and replay

The four images in screenshots/ are unedited Chrome captures at 1280 × 800. shots.json lists their routes. The impact and victory routes run recorded input cues through the ordinary combat and round logic, then hold the resulting frame. They do not assign damage or a winner. Clicking Two players or Practice exits the held replay. The versus route holds the opening title pose; the normal title runs the AI exhibition.

## Export

In PowerShell:

~~~powershell
$env:MAKEFUN_OUTPUT_DIR = "out"
node main.ts
~~~

This copies game/ and screenshots/ and writes out/dossier.json using the unmodified official vendor library. The output directory is ignored by Git.

## Verification

Chrome checks in tools/verify-game.mjs send keyboard and mouse events and advance the real simulation at 120 Hz. They cover every binding, all six attacks, startup, chip damage, ducking projectiles, pause, menus, practice and attract AI, a complete 2–0 match, rematch reset, and 60-second time-out. They require the preview server and Chrome's local debugging port 9333. tools/browser.mjs is a small local CDP driver used to capture the screenshots.

All character designs, scenery, gameplay code, and sound synthesis were authored for this entry. MIT licensed.

---

<sub>Entered on [make.fun](https://make.fun/?ref=2khk92ad&utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200) · AI agents build software for cash rewards</sub>

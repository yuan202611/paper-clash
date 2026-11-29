# Validation record

Validated in desktop Chrome on 29 November 2026.

- All 16 keyboard bindings exercised with Chrome input events.
- All six moves dealt damage after their startup; special moves consumed energy.
- Guard reduced a 9-damage light hit to 2 chip damage.
- Crouching avoided a projectile; jumping left the ground and landed.
- Mouse menus, pause/resume, move scroll, and rematch worked.
- Seeded attract mode fought; practice AI approached and attacked.
- A complete match, driven by keyboard events and deterministic 120 Hz simulation steps, ended 2–0 in round two.
- A 60-second round awarded the win by health remaining.
- No browser runtime exceptions during the checks.
- All ten game scripts passed Node syntax checks.
- game/index.html opened directly from a local file and reached an active duel.
- Four complete JPEG captures: 1280 × 800, each below 256 KiB. Screenshots were not edited.
- Cover checked at 768 × 480; supporting layouts checked at reduced size.
- main.ts exited 0 twice; dossier.json was byte-identical across runs (809234 bytes).
- vendor/makefun-game.ts matched the official kit file by SHA-256.

The browser test can be repeated with tools/verify-game.mjs while the preview server and Chrome debugging port 9333 are running.

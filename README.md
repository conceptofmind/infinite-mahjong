# Infinite Mahjong

A free, offline-first Mahjong Solitaire game with infinitely many guaranteed-solvable 3D boards and the full standard 144-tile set.

Zero ads, zero in-app purchases, and zero tracking.

## Features
- **Infinite Solvable Boards:** Seeded 3D procedural layout generator paired with a reverse-peel solver so every board is winnable from move one.
- **Standard 144-Tile Set:** Custom inline SVG artwork across all Dots, Bamboos, Characters, Winds, Dragons, Flowers, and Seasons—with a toggle between illustrated and classic traditional tiles.
- **5 Board Architectures + Quick Mode:** Infinite Random, Symmetrical Fortress, Twin Pagodas, Stepped Pyramid, Courtyard Bridges, and a Quick 72-tile mode.
- **Daily Challenge & Custom Seeds:** Play the daily board or share any seed code.
- **Built for Mobile:** Pinch-to-zoom, drag-to-pan, auto-fit camera, Unlimited Undo, Hint, Smart Solvable Shuffle, synthesized tile audio, and native haptics.

## Local Development

Play directly in a browser:

    python3 -m http.server 8080 -d www

Install dependencies and sync native Capacitor projects (requires Node.js 24+ and pnpm):

    pnpm install
    pnpm run ios:setup

## Privacy
Infinite Mahjong collects no user data and makes no network requests. See [`privacy-policy.html`](./privacy-policy.html) for details.

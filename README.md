# ASCII Space Runner 🚀

An endless side-scrolling **ASCII art game** built for the web using **TypeScript** and **Vite**.  
Pilot your spaceship through space, dodge incoming rocks, and survive as long as you can.
(Made using ChatGPT-5.2 Plus)

---

## Gameplay

- You control a spaceship (`>`) flying through space
- Rocks (`#`) scroll in from the right
- The game gets faster over time
- One hit = game over
- High score is saved locally

All graphics are rendered using **plain text in a `<pre>` element** — no canvas, no libraries.

---

## Controls

| Key | Action |
|---|---|
| ↑ / W | Move ship up |
| ↓ / S | Move ship down |
| P | Pause / Resume |
| R | Restart after game over |

---

## Features

- Endless side-scrolling gameplay
- ASCII framebuffer renderer
- Fixed-timestep game loop
- Fair obstacle spawning (no cheap deaths)
- Difficulty scaling over time
- Pause / resume support
- Persistent high score using `localStorage`
- Clean, modular architecture
- Zero external game libraries

---

## Tech Stack

- **TypeScript**
- **Vite**
- **HTML + CSS**
- No frameworks
- No canvas
- No backend

---

## Getting Started

### Prerequisites
- Node.js

### Install Dependencies

```bash
npm install
```

### Run the game

```bash
npm run dev
```
Then open the local URL shown in the terminal (usually `http://localhost:5173`).

---

## Possible Improvements

- Ship inertia / thrust mechanics

- Multiple obstacle types

- Power-ups

- Sound effects (Web Audio API)

- Mobile controls

- Deterministic seeded runs

---

## Author
- [@DevNeccon](https://github.com/DevNeccon)
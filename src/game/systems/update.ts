import { CONFIG } from "../config";
import type { InputState, GameState, Rock } from "../types";

// Clamp helper
function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

// Picks a rock Y that is usually not unfair (not on/near ship Y).
function pickFairRockY(state: GameState): number {
  const h = CONFIG.screen.height;
  const shipY = Math.round(state.ship.pos.y);

  // Avoid spawning within this distance of the ship's current row
  const avoidRadius = 1; // avoid ship row +/-1

  // Try a few times to find a fair row; if not found, fall back.
  for (let tries = 0; tries < 6; tries++) {
    const y = Math.floor(Math.random() * h);
    if (Math.abs(y - shipY) > avoidRadius) return y;
  }

  return clamp(shipY + 2, 0, h - 1);
}

// Spawns a single rock at the right edge at a fair-ish Y
function spawnRock(state: GameState): Rock {
  const y = pickFairRockY(state);
  return {
    x: CONFIG.screen.width - 1,
    y,
    glyph: CONFIG.glyphs.rock,
  };
}

// Collision check: ship cell vs any rock cell
function checkCollision(state: GameState): boolean {
  const sx = Math.round(state.ship.pos.x);
  const sy = Math.round(state.ship.pos.y);

  for (const r of state.rocks) {
    const rx = Math.round(r.x);
    if (rx === sx && r.y === sy) return true;
  }
  return false;
}

export function updateState(state: GameState, input: InputState, dt: number): GameState {
  // If game over, freeze logic (restart is handled in main.ts)
  if (state.status === "gameover") return state;

  // Toggle pause
  if (input.pause) {
    state.paused = !state.paused;
  }

  // If paused, do not advance simulation
  if (state.paused) {
    return state;
  }

  // ---- Time & difficulty ----
  state.time += dt;

  const ramp = 1 + state.time * CONFIG.difficulty.rampPerSecond;
  state.difficultyMult = clamp(ramp, 1, CONFIG.difficulty.maxMultiplier);

  // ---- Ship movement ----
  const move = CONFIG.ship.speedCellsPerSecond;

  let dy = 0;
  if (input.up) dy -= move * dt;
  if (input.down) dy += move * dt;

  state.ship.pos.y += dy;

  // Clamp ship inside screen
  state.ship.pos.y = clamp(state.ship.pos.y, 0, CONFIG.screen.height - 1);

  // ---- Rocks movement ----
  const rockSpeed = CONFIG.rocks.speedCellsPerSecond * state.difficultyMult;

  for (const r of state.rocks) {
    r.x -= rockSpeed * dt;
  }

  // Remove rocks that left the screen
  state.rocks = state.rocks.filter((r) => r.x >= -1);

  // ---- Rock spawning ----
  const spawnRate = CONFIG.rocks.spawnPerSecond * state.difficultyMult;
  state.rockSpawnAcc += spawnRate * dt;

  while (state.rockSpawnAcc >= 1) {
    state.rocks.push(spawnRock(state));
    state.rockSpawnAcc -= 1;
  }

  // ---- Score ----
  state.score += dt * 10;

  // ---- Collision ----
  if (checkCollision(state)) {
    state.status = "gameover";
  }

  return state;
}

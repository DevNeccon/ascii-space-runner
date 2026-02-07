import { CONFIG } from "./game/config";
import { input, consumeOneShotInputs } from "./game/input";
import { createInitialState } from "./game/state";
import { updateState } from "./game/systems/update";
import { renderStateToBuffer } from "./game/systems/render";
import type { GameState } from "./game/types";

const { width: W, height: H } = CONFIG.screen;

// Grab the <pre> screen element
const screenEl = document.getElementById("screen") as HTMLPreElement;
if (!screenEl) throw new Error("Screen element not found");

// --- Framebuffer ---
let buffer: string[][] = [];

function initBuffer() {
  buffer = [];
  for (let y = 0; y < H; y++) {
    const row: string[] = [];
    for (let x = 0; x < W; x++) row.push(CONFIG.glyphs.empty);
    buffer.push(row);
  }
}

function flushBuffer() {
  screenEl.textContent = buffer.map((row) => row.join("")).join("\n");
}

// --- Game state ---
let state: GameState = createInitialState();

// --- Game loop (fixed timestep) ---
const TICK_RATE = CONFIG.tickRate;
const DT = 1 / TICK_RATE;
const TICK_INTERVAL_MS = 1000 / TICK_RATE;

let lastTime = performance.now();
let accumulator = 0;

function gameLoop(time: number) {
  const deltaMs = time - lastTime;
  lastTime = time;
  accumulator += deltaMs;

  // Prevent spiral of death when tab is inactive
  accumulator = Math.min(accumulator, 250);

  while (accumulator >= TICK_INTERVAL_MS) {
    // Restart handling
    if (state.status === "gameover" && input.restart) {
      state = createInitialState();
    } else {
      state = updateState(state, input, DT);
    }

    // Reset one-shot inputs (pause)
    consumeOneShotInputs();

    accumulator -= TICK_INTERVAL_MS;
  }

  renderStateToBuffer(state, buffer);
  flushBuffer();

  requestAnimationFrame(gameLoop);
}

// --- Boot ---
initBuffer();
renderStateToBuffer(state, buffer);
flushBuffer();
requestAnimationFrame(gameLoop);

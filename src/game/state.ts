import { CONFIG } from "./config";
import type { GameState } from "./types";

// Creates a brand-new game state.
// We'll call this on first load and when restarting after game over.
export function createInitialState(): GameState {
  return {
    status: "playing",
    paused: false,

    time: 0,
    score: 0,

    ship: {
      pos: {
        x: CONFIG.ship.x,
        y: CONFIG.ship.startY,
      },
      vy: 0,
    },

    rocks: [],

    rockSpawnAcc: 0,
    difficultyMult: 1,
  };
}

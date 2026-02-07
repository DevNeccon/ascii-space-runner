import type { GameState } from "../types";

const STORAGE_KEY = "ascii-space-runner:highScore";

export function loadHighScore(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return 0;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
  } catch {
    // localStorage might be blocked in some environments
    return 0;
  }
}

export function saveHighScoreIfBetter(score: number): number {
  const current = loadHighScore();
  const candidate = Math.floor(score);

  if (candidate > current) {
    try {
      localStorage.setItem(STORAGE_KEY, String(candidate));
    } catch {
      // ignore storage failures
    }
    return candidate;
  }

  return current;
}

/**
 * Returns the HUD lines we want to draw.
 * We keep this in a module so render.ts stays focused on drawing.
 */
export function getHudLines(state: GameState): { left: string; right: string } {
  const scoreInt = Math.floor(state.score);

  // Update high score when the player dies (or you can do it continuously later)
  const high =
    state.status === "gameover" ? saveHighScoreIfBetter(scoreInt) : loadHighScore();

  const left = `SCORE: ${scoreInt}`;
  const right = `HIGH: ${high}`;

  return { left, right };
}

// Shared types for the game. Keeping these in one place helps keep
// update/render modules clean.

export type Vec2 = {
  x: number;
  y: number;
};

export type Ship = {
  // We keep ship position as floating-point for smooth movement,
  // then round when rendering/colliding on the ASCII grid.
  pos: Vec2;

  // Vertical velocity (reserved for later if we add inertia/boost)
  vy: number;
};

export type Rock = {
  // Rocks move left. x is floating-point for smooth scrolling.
  x: number;

  // Vertical position on the grid
  y: number;

  // Optional: different rock "sizes" later (for now 1 cell)
  glyph: string;
};

export type InputState = {
  up: boolean;
  down: boolean;

  // Held state for restart
  restart: boolean;

  // Pause toggle key
  pause: boolean;
};

export type GameStatus = "playing" | "gameover";

export type GameState = {
  status: GameStatus;

  // Pause flag
  paused: boolean;

  // Time progression (seconds since start)
  time: number;

  // Score
  score: number;

  ship: Ship;
  rocks: Rock[];

  // Spawn accumulator for rocks (used with spawn rate)
  rockSpawnAcc: number;

  // Difficulty multiplier that increases slowly over time
  difficultyMult: number;
};

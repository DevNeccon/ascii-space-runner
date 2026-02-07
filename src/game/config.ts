// Central place for all tunable game constants.
// Keeping this separate makes it easy to tweak gameplay later.

export const CONFIG = {
  screen: {
    width: 80,
    height: 24,
  },

  tickRate: 60, // logic updates per second

  // Symbols used in the ASCII world
  glyphs: {
    empty: " ",
    ship: ">",
    rock: "#",
    star: ".",
  },

  // Ship settings
  ship: {
    x: 10, // fixed x-position (side scroller)
    startY: 12,
    speedCellsPerSecond: 18, // how fast the ship moves up/down
  },

  // Rock obstacle settings
  rocks: {
    minGap: 3, // minimum vertical gap between rocks
    speedCellsPerSecond: 22, // how fast rocks move left
    spawnPerSecond: 2.2, // average spawns/sec
  },

  // Difficulty scaling
  difficulty: {
    rampPerSecond: 0.015, // slowly increases spawn/speed over time
    maxMultiplier: 2.2,
  },
} as const;

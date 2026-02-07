import type { InputState } from "./types";

// Centralized input state.
// - up/down/restart are "held"
// - pause is "pressed this frame" (edge-triggered)
export const input: InputState = {
  up: false,
  down: false,
  restart: false,
  pause: false,
};

// For edge detection of pause key
let pauseHeld = false;

function setHeldKey(key: string, isDown: boolean) {
  switch (key) {
    case "ArrowUp":
    case "w":
    case "W":
      input.up = isDown;
      break;

    case "ArrowDown":
    case "s":
    case "S":
      input.down = isDown;
      break;

    case "r":
    case "R":
      input.restart = isDown;
      break;
  }
}

window.addEventListener("keydown", (e) => {
  setHeldKey(e.key, true);

  // Pause: edge-trigger on keydown (ignore repeats)
  if ((e.key === "p" || e.key === "P") && !pauseHeld) {
    input.pause = true; // consume in update loop
    pauseHeld = true;
  }
});

window.addEventListener("keyup", (e) => {
  setHeldKey(e.key, false);

  if (e.key === "p" || e.key === "P") {
    pauseHeld = false;
  }
});

/**
 * Call this once per tick (or frame) after the game reads input.pause.
 * It resets one-shot inputs.
 */
export function consumeOneShotInputs() {
  input.pause = false;
}

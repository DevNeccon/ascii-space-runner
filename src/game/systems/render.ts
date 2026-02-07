import { CONFIG } from "../config";
import type { GameState } from "../types";
import { getHudLines } from "../ui/hud";

function clampInt(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

// Draw text onto the buffer at x,y (clipped)
function drawText(buffer: string[][], x: number, y: number, text: string) {
  if (y < 0 || y >= buffer.length) return;
  const row = buffer[y];
  for (let i = 0; i < text.length; i++) {
    const xx = x + i;
    if (xx < 0 || xx >= row.length) continue;
    row[xx] = text[i];
  }
}

// Very light “starfield” background: deterministic-ish pattern from time + coords
function isStar(x: number, y: number, t: number) {
  const v = (x * 31 + y * 17 + Math.floor(t * 6) * 13) % 97;
  return v === 0 || v === 1; // ~2% stars
}

export function renderStateToBuffer(state: GameState, buffer: string[][]) {
  const w = CONFIG.screen.width;
  const h = CONFIG.screen.height;

  // 1) Clear + starfield
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      buffer[y][x] = isStar(x, y, state.time) ? CONFIG.glyphs.star : CONFIG.glyphs.empty;
    }
  }

  // 2) Rocks
  for (const r of state.rocks) {
    const rx = Math.round(r.x);
    const ry = r.y;
    if (rx < 0 || rx >= w || ry < 0 || ry >= h) continue;
    buffer[ry][rx] = r.glyph;
  }

  // 3) Ship
  const sx = clampInt(Math.round(state.ship.pos.x), 0, w - 1);
  const sy = clampInt(Math.round(state.ship.pos.y), 0, h - 1);
  buffer[sy][sx] = CONFIG.glyphs.ship;

  // 4) HUD
  const hud = getHudLines(state);
  drawText(buffer, 1, 0, hud.left);

  // Right-aligned HIGH score
  const rightX = Math.max(1, w - 1 - hud.right.length);
  drawText(buffer, rightX, 0, hud.right);

  // 5) Game over overlay
  if (state.status === "gameover") {
    const msg1 = "=== GAME OVER ===";
    const msg2 = "Press R to restart";

    const x1 = Math.floor((w - msg1.length) / 2);
    const x2 = Math.floor((w - msg2.length) / 2);
    const yMid = Math.floor(h / 2);

    drawText(buffer, x1, yMid - 1, msg1);
    drawText(buffer, x2, yMid + 1, msg2);
  }
}

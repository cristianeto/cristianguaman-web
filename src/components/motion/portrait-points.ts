import type { Point } from "./sample-points";

const ALPHA_LIMIT = 40;
/** The head is taken to be this share of the figure, counted from its top. */
const HEAD_SHARE = 0.52;

/**
 * Turns the RGBA pixels of a portrait into `count` points centred on the origin. The head gets
 * more points and more local contrast, so that the face can be recognised. On a dark background
 * the light parts of the photo are drawn; on a light one the ink goes where the photo is dark.
 */
export function portraitPoints(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  count: number,
  dark: boolean,
  random: () => number = Math.random,
): Point[] {
  const solid = (i: number) => pixels[i * 4 + 3] > ALPHA_LIMIT;
  const light = new Float32Array(width * height);
  let top = height;
  for (let i = 0; i < width * height; i++) {
    light[i] = (pixels[i * 4] * 0.3 + pixels[i * 4 + 1] * 0.59 + pixels[i * 4 + 2] * 0.11) / 255;
    if (solid(i)) top = Math.min(top, Math.floor(i / width));
  }
  const chin = top + (height - top) * HEAD_SHARE;

  /** The mean light of the figure around a pixel. */
  const around = (x: number, y: number) => {
    let total = 0;
    let seen = 0;
    for (let dy = -8; dy <= 8; dy += 4) {
      for (let dx = -8; dx <= 8; dx += 4) {
        const row = Math.min(height - 1, Math.max(0, y + dy));
        const i = row * width + Math.min(width - 1, Math.max(0, x + dx));
        if (!solid(i)) continue;
        total += light[i];
        seen++;
      }
    }
    return total / seen;
  };

  const candidates: Point[] = [];
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const i = y * width + x;
      if (!solid(i)) continue;

      const head = y < chin;
      const sharp = light[i] + (head ? 2.2 : 0.8) * (light[i] - around(x, y));
      const level = Math.min(1, Math.max(0, (sharp - 0.12) / 0.6));
      const ink = dark ? level : 1 - level;
      let share: number;
      if (dark) share = head ? ink ** 1.9 * 11 + 0.25 : ink ** 2 * 2.4 + 0.3;
      else share = (ink ** 2.4 * 6 + 0.12) * (head ? 2.6 : 1);

      const times = Math.floor(share) + (random() < share % 1 ? 1 : 0);
      for (let k = 0; k < times; k++) {
        candidates.push([x - width / 2, y - height / 2, (light[i] - 0.55) * 45]);
      }
    }
  }
  if (candidates.length === 0) return [];

  return Array.from({ length: count }, () => {
    const [x, y, z] = candidates[Math.floor(random() * candidates.length)];
    return [x + random() * 1.6 - 0.8, y + random() * 1.6 - 0.8, z + random() * 4 - 2];
  });
}

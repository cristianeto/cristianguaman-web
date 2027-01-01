import { describe, expect, it } from "vitest";

import { portraitPoints } from "@/components/motion/portrait-points";

const SIDE = 40;

/** A figure whose left half is white and right half black, inside a transparent border. */
function picture() {
  const pixels = new Uint8ClampedArray(SIDE * SIDE * 4);
  for (let y = 4; y < SIDE - 4; y++) {
    for (let x = 4; x < SIDE - 4; x++) {
      const tone = x < SIDE / 2 ? 255 : 0;
      pixels.set([tone, tone, tone, 255], (y * SIDE + x) * 4);
    }
  }
  return pixels;
}

const leftShare = (points: [number, number, number][]) =>
  points.filter(([x]) => x < 0).length / points.length;

describe("portraitPoints", () => {
  it("draws the light parts on a dark background and the dark parts on a light one", () => {
    expect(leftShare(portraitPoints(picture(), SIDE, SIDE, 2000, true))).toBeGreaterThan(0.6);
    expect(leftShare(portraitPoints(picture(), SIDE, SIDE, 2000, false))).toBeLessThan(0.4);
  });

  it("keeps the points inside the figure", () => {
    for (const [x, y] of portraitPoints(picture(), SIDE, SIDE, 500, true)) {
      expect(Math.abs(x)).toBeLessThanOrEqual(17);
      expect(Math.abs(y)).toBeLessThanOrEqual(17);
    }
  });

  it("returns nothing for an empty picture", () => {
    expect(portraitPoints(new Uint8ClampedArray(SIDE * SIDE * 4), SIDE, SIDE, 100, true)).toEqual(
      [],
    );
  });
});

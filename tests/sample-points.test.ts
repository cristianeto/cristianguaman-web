import { describe, expect, it } from "vitest";

import { samplePoints } from "@/components/motion/sample-points";

const pixels = (rgba: number[], size: number) =>
  new Uint8ClampedArray(Array.from({ length: size * size }, () => rgba).flat());

describe("samplePoints", () => {
  it("returns the requested number of points, centred on the origin", () => {
    const points = samplePoints(pixels([255, 255, 255, 255], 8), 8, 8, 50);

    expect(points).toHaveLength(50);
    expect(points.every(([x, y]) => Math.abs(x) <= 5 && Math.abs(y) <= 5)).toBe(true);
  });

  it("returns nothing for a transparent drawing", () => {
    expect(samplePoints(pixels([255, 255, 255, 0], 8), 8, 8, 50)).toEqual([]);
  });
});

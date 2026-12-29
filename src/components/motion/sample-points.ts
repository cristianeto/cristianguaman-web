export type Point = [x: number, y: number, z: number];

/**
 * Turns RGBA pixels into `count` points centred on the origin. Brighter pixels get more
 * points and come forward, which keeps the features of a face readable.
 */
export function samplePoints(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  count: number,
  random: () => number = Math.random,
): Point[] {
  const candidates: Point[] = [];

  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const i = (y * width + x) * 4;
      if (pixels[i + 3] <= 40) continue;

      const light = (pixels[i] * 0.3 + pixels[i + 1] * 0.59 + pixels[i + 2] * 0.11) / 255;
      const weight = Math.round(light * light * 5 + random() * 0.6);
      for (let k = 0; k < weight; k++) {
        candidates.push([x - width / 2, y - height / 2, (light - 0.55) * 80]);
      }
    }
  }
  if (candidates.length === 0) return [];

  return Array.from({ length: count }, () => {
    const [x, y, z] = candidates[Math.floor(random() * candidates.length)];
    return [x + random() * 2 - 1, y + random() * 2 - 1, z + random() * 10 - 5];
  });
}

/** The model looks at photos of this many pixels on each side. */
export const SIDE = 320;

// The colors the model was trained on
const MEAN = [0.485, 0.456, 0.406];
const SPREAD = [0.229, 0.224, 0.225];

/** Pixels (red, green, blue, alpha) as the model wants them: color by color. */
export function toInput(pixels: Uint8ClampedArray): Float32Array {
  const count = pixels.length / 4;

  return Float32Array.from({ length: count * 3 }, (_, index) => {
    const color = Math.floor(index / count);

    return (
      (pixels[(index % count) * 4 + color]! / 255 - MEAN[color]!) /
      SPREAD[color]!
    );
  });
}

/**
 * Scores (0 to 1, how surely a pixel is the subject) as see-through black
 * pixels. Null when nothing stands out: photos with a subject reach 1, and
 * empty ones stayed under 0.25.
 */
export function toMask(scores: Float32Array): Uint8ClampedArray | null {
  if (!scores.some((score) => score > 0.5)) return null;

  const mask = new Uint8ClampedArray(scores.length * 4);

  // Stretched, so that hair stays solid and faint leftovers go
  scores.forEach((score, index) => {
    mask[index * 4 + 3] = ((score - 0.1) / 0.5) * 255;
  });

  return mask;
}

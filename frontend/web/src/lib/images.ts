export type ImageFormat = 'jpeg' | 'png' | 'webp';

/** Longest side we make. Phones fail on canvases above about 16 megapixels. */
export const MAX_SIDE = 4096;

/** Shrinks a size to fit the maximum, keeping its shape. Never enlarges. */
export function fitWithin(
  width: number,
  height: number,
  max: { width: number; height: number },
) {
  const ratio = Math.min(max.width / width, max.height / height, 1);

  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio)),
  };
}

/** "photo.png" becomes "photo_small.jpg". */
export function imageName(original: string, format: string, suffix = '') {
  const base = original.replace(/\.[^/.]+$/, '');

  return `${base}${suffix}.${format === 'jpeg' ? 'jpg' : format}`;
}

type Area = { left: number; top: number; width: number; height: number };

/**
 * Writes an image again in the browser, at the size that `sizeFor` returns.
 * With `crop` the image keeps its shape and loses its outer edges instead.
 * With `area` only that part of the image is used, in the image's own pixels.
 * `quality` is 0 to 100; PNG ignores it.
 */
export async function encodeImage(
  file: Blob | ImageData,
  format: ImageFormat,
  quality: number,
  sizeFor: (
    width: number,
    height: number,
  ) => { width: number; height: number; crop?: boolean; area?: Area },
): Promise<Blob> {
  const image = await createImageBitmap(file);

  try {
    const { width, height, crop, area } = sizeFor(image.width, image.height);
    const canvas = document.createElement('canvas');

    Object.assign(canvas, { width, height });

    const context = canvas.getContext('2d');

    if (!context) throw new Error('This browser cannot process images.');

    if (format === 'jpeg') {
      // JPEG has no transparency; without this, clear areas turn black
      context.fillStyle = '#fff';
      context.fillRect(0, 0, width, height);
    }
    context.imageSmoothingQuality = 'high';

    if (area) {
      const scale = width / area.width;

      context.drawImage(
        image,
        -area.left * scale,
        -area.top * scale,
        image.width * scale,
        image.height * scale,
      );
    } else {
      const scale = Math.max(width / image.width, height / image.height);
      const drawn = crop
        ? { width: image.width * scale, height: image.height * scale }
        : { width, height };

      context.drawImage(
        image,
        (width - drawn.width) / 2,
        (height - drawn.height) / 2,
        drawn.width,
        drawn.height,
      );
    }

    const type = `image/${format}`;
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, quality / 100),
    );

    // Browsers that cannot write a format silently return a PNG instead
    if (blob?.type !== type) {
      throw new Error(`This browser cannot save ${format.toUpperCase()}.`);
    }

    return blob;
  } finally {
    image.close();
  }
}

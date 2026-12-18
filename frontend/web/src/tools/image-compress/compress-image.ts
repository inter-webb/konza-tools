export type ImageFormat = 'jpeg' | 'png' | 'webp';

const MAX_WIDTH = 1920;
const MAX_HEIGHT = 1080;

/** Shrinks a size to fit 1920x1080, keeping its shape. Never enlarges. */
export function fitWithin(width: number, height: number) {
  const ratio = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height, 1);

  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio)),
  };
}

export function outputFileName(originalName: string, format: ImageFormat) {
  const base = originalName.replace(/\.[^/.]+$/, '');

  return `${base}_compressed.${format === 'jpeg' ? 'jpg' : format}`;
}

/** Re-encodes an image in the browser. `quality` is 0 to 100; PNG ignores it. */
export async function compressImage(
  file: Blob,
  format: ImageFormat,
  quality: number,
): Promise<Blob> {
  const image = await createImageBitmap(file);

  try {
    const canvas = document.createElement('canvas');

    Object.assign(canvas, fitWithin(image.width, image.height));

    const context = canvas.getContext('2d');

    if (!context) throw new Error('This browser cannot process images.');

    if (format === 'jpeg') {
      // JPEG has no transparency; without this, clear areas turn black
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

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

import { encodeImage, fitWithin, type ImageFormat } from '@/lib/images';

// Square, so that an upright photo keeps as much detail as a wide one
const MAX_SIZE = { width: 1920, height: 1920 };

/** Writes an image again at a lower quality, and no larger than the maximum. */
export function compressImage(
  file: Blob,
  format: ImageFormat,
  quality: number,
  max = MAX_SIZE,
): Promise<Blob> {
  return encodeImage(file, format, quality, (width, height) =>
    fitWithin(width, height, max),
  );
}

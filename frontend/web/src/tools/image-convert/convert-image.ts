import {
  encodeImage,
  fitWithin,
  type ImageFormat,
  MAX_SIDE,
} from '@/lib/images';

/** Saves an image in another format, at its own size unless that is too large. */
export function convertImage(file: Blob, format: ImageFormat): Promise<Blob> {
  return encodeImage(file, format, 92, (width, height) =>
    fitWithin(width, height, { width: MAX_SIDE, height: MAX_SIDE }),
  );
}

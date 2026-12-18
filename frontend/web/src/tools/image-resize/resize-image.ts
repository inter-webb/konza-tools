import { encodeImage, type ImageFormat, MAX_SIDE } from '@/lib/images';

export type Wanted = { width?: number; height?: number };

/** Reads the two boxes, or returns null when they are empty or out of range. */
export function readSize(width: string, height: string): Wanted | null {
  const sides = [width, height].map((text) => text.trim());
  const isValid = (text: string) =>
    /^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= MAX_SIDE;

  if (!sides.some(Boolean)) return null;
  if (!sides.every((text) => !text || isValid(text))) return null;

  return {
    width: Number(sides[0]) || undefined,
    height: Number(sides[1]) || undefined,
  };
}

/** One side: the other follows. Both sides: exactly that size, cropped to fit. */
export function newSize(width: number, height: number, wanted: Wanted) {
  const size = {
    width:
      wanted.width ??
      Math.max(1, Math.round((width * wanted.height!) / height)),
    height:
      wanted.height ??
      Math.max(1, Math.round((height * wanted.width!) / width)),
    crop: Boolean(wanted.width && wanted.height),
  };

  if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    throw new Error('The new size is too large.');
  }

  return size;
}

/** Keeps the format where it can, because the user did not ask to change it. */
export async function resizeImage(file: Blob, wanted: Wanted): Promise<Blob> {
  const save = (format: ImageFormat) =>
    encodeImage(file, format, 92, (width, height) =>
      newSize(width, height, wanted),
    );

  if (file.type === 'image/png') return save('png');
  // Safari reads WebP but cannot write it
  if (file.type === 'image/webp') return save('webp').catch(() => save('png'));

  return save('jpeg');
}

import { encodeImage } from '@/lib/images';

export type Size = { width: number; height: number };
/** Which part of the photo is in the frame. x and y are its middle, 0 to 1. */
export type View = { zoom: number; x: number; y: number };
export type Paper = 'photo' | 'a4';

export const MAX_ZOOM = 4;

/** Paper sizes in mm. Photo paper is 4 by 6 inches, sold as 10 × 15 cm. */
const papers: Record<Paper, Size> = {
  photo: { width: 101.6, height: 152.4 },
  a4: { width: 210, height: 297 },
};
const MARGIN = 3;
const GAP = 2;
const POINTS_PER_MM = 72 / 25.4;

/** Millimetres to pixels, at the 300 dots per inch of a printed photo. */
export const toPixels = (mm: number) => Math.round((mm / 25.4) * 300);

/** A size typed in mm, or null when it is not from 20 to 90. */
export function readMm(width: string, height: string): Size | null {
  const [w, h] = [width, height].map((text) =>
    /^\d{2}(\.\d+)?$/.test(text.trim()) ? Number(text) : 0,
  );

  return Math.min(w, h) >= 20 && Math.max(w, h) <= 90
    ? { width: w, height: h }
    : null;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** The part of the image to keep, in its own pixels. Never past an edge. */
export function visibleArea(image: Size, size: Size, view: View) {
  const fit = Math.min(image.width / size.width, image.height / size.height);
  const width = (size.width * fit) / view.zoom;
  const height = (size.height * fit) / view.zoom;

  return {
    left: clamp(view.x * image.width - width / 2, 0, image.width - width),
    top: clamp(view.y * image.height - height / 2, 0, image.height - height),
    width,
    height,
  };
}

/** Drags the photo by a part of the frame, and stops at the photo's edges. */
export function moveView(
  image: Size,
  size: Size,
  view: View,
  right: number,
  down: number,
): View {
  const area = visibleArea(image, size, view);
  const middle = (left: number, length: number, full: number) =>
    clamp(left + length / 2, length / 2, full - length / 2) / full;

  return {
    zoom: view.zoom,
    x: middle(area.left - right * area.width, area.width, image.width),
    y: middle(area.top - down * area.height, area.height, image.height),
  };
}

/** Where the photos go on the paper, turned the way that fits the most. */
export function layOut(size: Size, paper: Paper) {
  const { width, height } = papers[paper];
  const [upright, sideways] = [
    { width, height },
    { width: height, height: width },
  ].map((page) => {
    const fit = (room: number, length: number) =>
      Math.floor((room - 2 * MARGIN + GAP) / (length + GAP));

    return {
      page,
      columns: fit(page.width, size.width),
      rows: fit(page.height, size.height),
    };
  });
  const best =
    sideways.columns * sideways.rows > upright.columns * upright.rows
      ? sideways
      : upright;
  const { page, columns, rows } = best;
  const left = (page.width - columns * (size.width + GAP) + GAP) / 2;
  const bottom = (page.height - rows * (size.height + GAP) + GAP) / 2;

  return {
    page,
    places: Array.from({ length: columns * rows }, (_, index) => ({
      x: left + (index % columns) * (size.width + GAP),
      y: bottom + Math.floor(index / columns) * (size.height + GAP),
    })),
  };
}

/** One photo as a JPEG, and a PDF sheet of them at their true size. */
export async function makePhotos(
  file: File,
  size: Size,
  view: View,
  paper: Paper,
): Promise<{ photo: Blob; sheet: Blob; count: number }> {
  const { PDFDocument, rgb } = await import('@cantoo/pdf-lib');
  const photo = await encodeImage(file, 'jpeg', 92, (width, height) => ({
    width: toPixels(size.width),
    height: toPixels(size.height),
    area: visibleArea({ width, height }, size, view),
  }));
  const pdf = await PDFDocument.create();
  const image = await pdf.embedJpg(await photo.arrayBuffer());
  const { page, places } = layOut(size, paper);
  const points = (mm: number) => mm * POINTS_PER_MM;
  const sheet = pdf.addPage([points(page.width), points(page.height)]);

  for (const { x, y } of places) {
    const box = {
      x: points(x),
      y: points(y),
      width: points(size.width),
      height: points(size.height),
    };

    sheet.drawImage(image, box);
    // A thin line to cut along, because a white background has no edge
    sheet.drawRectangle({
      ...box,
      borderColor: rgb(0.7, 0.7, 0.7),
      borderWidth: 0.3,
    });
  }

  return {
    photo,
    sheet: new Blob([(await pdf.save()) as BlobPart], {
      type: 'application/pdf',
    }),
    count: places.length,
  };
}

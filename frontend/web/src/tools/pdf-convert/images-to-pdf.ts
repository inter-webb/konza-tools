import { compressImage } from '@/tools/image-compress/compress-image';

const A4 = { short: 595.28, long: 841.89 };
// About 170 dots per inch on A4: photographed text stays readable
const MAX_SIZE = { width: 2000, height: 2000 };

/** Puts each image on its own A4 page, turned to match the image. */
export async function imagesToPdf(
  files: File[],
): Promise<{ blob: Blob | null; pages: number; failed: string[] }> {
  const { PDFDocument } = await import('@cantoo/pdf-lib');
  const pdf = await PDFDocument.create();
  const failed: string[] = [];

  // One at a time, because phones run out of memory on several large photos
  for (const file of files) {
    try {
      // Re-encoding turns sideways phone photos upright and reads WebP too
      const jpeg = await compressImage(file, 'jpeg', 85, MAX_SIZE);
      const image = await pdf.embedJpg(await jpeg.arrayBuffer());
      const [width, height] =
        image.width > image.height ? [A4.long, A4.short] : [A4.short, A4.long];
      const fitted = image.scaleToFit(width, height);

      pdf.addPage([width, height]).drawImage(image, {
        x: (width - fitted.width) / 2,
        y: (height - fitted.height) / 2,
        width: fitted.width,
        height: fitted.height,
      });
    } catch {
      failed.push(file.name);
    }
  }

  // An empty document would be saved with a blank page
  const pages = pdf.getPageCount();
  const blob =
    pages > 0
      ? new Blob([(await pdf.save()) as BlobPart], { type: 'application/pdf' })
      : null;

  return { blob, pages, failed };
}

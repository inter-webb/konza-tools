import { formatDate, today } from '@/lib/dates';
import { wrap } from '@/lib/pdf-text';

import type { Estimate } from './estimate';

export const WARNING =
  'This is an estimate. Ask your builder to check it before you buy.';

/** The shopping list as a one-page A4 PDF. */
export async function drawList(estimate: Estimate): Promise<Blob> {
  const { PDFDocument, StandardFonts } = await import('@cantoo/pdf-lib');
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const page = pdf.addPage([595.28, 841.89]);
  const x = 56;
  let y = 800;

  const write = (text: string, size = 11, font = regular, gap = 8) => {
    for (const line of wrap(text, 595.28 - 2 * x, (part) =>
      font.widthOfTextAtSize(part, size),
    )) {
      y -= size * 1.4;
      page.drawText(line, { x, y, size, font });
    }
    y -= gap;
  };

  write('Building materials', 22, bold);
  write(formatDate(today()), 11, regular, 16);
  write(estimate.title, 14, bold, 12);
  for (const { name, amount, note } of estimate.materials) {
    write(`${name}: ${amount}`, 13, bold, note ? 0 : 10);
    if (note) write(note, 11, regular, 10);
  }
  y -= 8;
  write(estimate.basis);
  write(WARNING);

  return new Blob([(await pdf.save()) as BlobPart], {
    type: 'application/pdf',
  });
}

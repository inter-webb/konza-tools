import type { PDFFont } from '@cantoo/pdf-lib';

import {
  type CheckedInvoice,
  formatDate,
  formatMoney,
  InvoiceError,
  kinds,
} from './check-invoice';

const PAGE = { width: 595.28, height: 841.89 }; // A4
const LEFT = 48;
const RIGHT = PAGE.width - LEFT;
const BOTTOM = 72; // the footer is below this
const QUANTITY_RIGHT = 360;
const PRICE_RIGHT = 450;
const DESCRIPTION_WIDTH = 240;

/** Breaks text into lines, and breaks words that are wider than a line. */
export function wrap(
  text: string,
  width: number,
  measure: (text: string) => number,
): string[] {
  return text.split('\n').flatMap((paragraph) => {
    const lines: string[] = [];
    let line = '';

    for (const word of paragraph.split(' ')) {
      const longer = line ? `${line} ${word}` : word;

      if (measure(longer) <= width) {
        line = longer;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      for (const character of word) {
        if (line && measure(line + character) > width) {
          lines.push(line);
          line = '';
        }
        line += character;
      }
    }

    return [...lines, line];
  });
}

const clean = (text: string) =>
  text
    .normalize('NFC')
    .replace(/[^\S\n]+/g, ' ')
    .trim();

/** Makes the PDF. Long lists continue on new pages. */
export async function drawInvoice(
  invoice: CheckedInvoice,
): Promise<{ blob: Blob; pages: number }> {
  const { PDFDocument, rgb, StandardFonts } = await import('@cantoo/pdf-lib');
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.1, 0.13, 0.12);
  const soft = rgb(0.36, 0.4, 0.38);
  const rule = rgb(0.8, 0.83, 0.81);
  const { label, to, until, total } = kinds[invoice.kind];
  const { business } = invoice;

  // The built-in fonts keep the file small but only know Western letters
  const known = new Set(regular.getCharacterSet());
  const unknown = new Set(
    [
      ...Object.values(business),
      invoice.customer,
      invoice.customerDetails,
      invoice.number,
      invoice.note,
      ...invoice.items.map((item) => item.description),
    ].flatMap((text) =>
      [...clean(text)].filter(
        (character) =>
          character !== '\n' && !known.has(character.codePointAt(0)!),
      ),
    ),
  );

  if (unknown.size > 0) {
    throw new InvoiceError(
      `The PDF cannot show these characters: ${[...unknown].join(' ')} Take them out and try again.`,
    );
  }

  let page = pdf.addPage([PAGE.width, PAGE.height]);
  let y = PAGE.height - LEFT;

  /** Moves to a new page when this much height is not left. */
  const makeRoom = (height: number) => {
    if (y - height >= BOTTOM) return false;
    page = pdf.addPage([PAGE.width, PAGE.height]);
    y = PAGE.height - LEFT;

    return true;
  };

  type Style = {
    size?: number;
    font?: PDFFont;
    color?: typeof ink;
    /** Right edge to line up with, in place of the left edge. */
    right?: number;
  };

  const put = (
    text: string,
    { size = 10, font = regular, color = ink, right }: Style = {},
  ) => {
    const x =
      right === undefined ? LEFT : right - font.widthOfTextAtSize(text, size);

    page.drawText(text, { x, y, size, font, color });
  };

  /** Writes lines downwards and leaves y on the last one. */
  const write = (text: string, width: number, style: Style = {}) => {
    const { size = 10, font = regular } = style;

    if (!clean(text)) return;
    for (const line of wrap(clean(text), width, (part) =>
      font.widthOfTextAtSize(part, size),
    )) {
      makeRoom(size * 1.45);
      y -= size * 1.45;
      put(line, style);
    }
  };

  const drawRule = () =>
    page.drawLine({
      start: { x: LEFT, y },
      end: { x: RIGHT, y },
      thickness: 1,
      color: rule,
    });

  // Who it is from on the left, what it is on the right
  const top = y;

  write(business.name, 290, { size: 18, font: bold });
  y -= 4;
  write(business.address, 290, { color: soft });
  write(business.phone, 290, { color: soft });
  if (clean(business.tpin))
    write(`TPIN ${business.tpin}`, 290, { color: soft });
  const leftEnd = y;

  y = top;
  write(label, 190, { size: 22, font: bold, right: RIGHT });
  y -= 4;
  write(`No. ${invoice.number}`, 190, { right: RIGHT });
  write(`Date: ${formatDate(invoice.date)}`, 190, { right: RIGHT });
  if (until && invoice.until) {
    write(`${until}: ${formatDate(invoice.until)}`, 190, { right: RIGHT });
  }
  y = Math.min(y, leftEnd) - 20;
  drawRule();

  y -= 8;
  write(to, 400, { size: 9, color: soft });
  write(invoice.customer, 400, { size: 12, font: bold });
  write(invoice.customerDetails, 400, { color: soft });

  const drawTableHead = () => {
    const style = { size: 9, font: bold, color: soft };

    y -= 14;
    put('Description', style);
    put('Quantity', { ...style, right: QUANTITY_RIGHT });
    put('Price each', { ...style, right: PRICE_RIGHT });
    put('Amount', { ...style, right: RIGHT });
    y -= 8;
    drawRule();
  };

  y -= 18;
  drawTableHead();
  for (const item of invoice.items) {
    const lines = wrap(clean(item.description), DESCRIPTION_WIDTH, (part) =>
      regular.widthOfTextAtSize(part, 10),
    );

    if (makeRoom(lines.length * 14.5 + 10)) drawTableHead();
    y -= 17;
    put(item.quantity, { right: QUANTITY_RIGHT });
    put(formatMoney(item.price), { right: PRICE_RIGHT });
    put(formatMoney(item.amount), { right: RIGHT });
    lines.forEach((line, index) => {
      if (index > 0) y -= 14.5;
      put(line);
    });
    y -= 8;
    drawRule();
  }

  makeRoom(34);
  y -= 26;
  put(total, { size: 12, font: bold, right: RIGHT - 130 });
  put(formatMoney(invoice.total), { size: 14, font: bold, right: RIGHT });

  y -= 18;
  write(invoice.note, RIGHT - LEFT);

  const pages = pdf.getPages();

  pages.forEach((current, index) => {
    page = current;
    y = 40;
    // Tax invoices have to come from the tax authority's own system
    if (invoice.kind !== 'quotation') {
      put('This is not a ZRA tax invoice.', { size: 8, color: soft });
    }
    if (pages.length > 1) {
      put(`Page ${index + 1} of ${pages.length}`, {
        size: 8,
        color: soft,
        right: RIGHT,
      });
    }
  });

  return {
    blob: new Blob([(await pdf.save()) as BlobPart], {
      type: 'application/pdf',
    }),
    pages: pages.length,
  };
}

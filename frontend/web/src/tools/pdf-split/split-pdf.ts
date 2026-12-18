/** Reads "1-3, 5" as page numbers in that order, or null when it makes no sense. */
export function parsePages(text: string, pageCount: number): number[] | null {
  const pages: number[] = [];

  for (const part of text.split(',')) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);

    if (!match) return null;
    const first = Number(match[1]);
    const last = Number(match[2] ?? match[1]);

    if (first < 1 || last < first || last > pageCount) return null;
    for (let page = first; page <= last; page++) pages.push(page);
  }

  return [...new Set(pages)];
}

export async function countPages(file: Blob): Promise<number> {
  const { PDFDocument } = await import('@cantoo/pdf-lib');

  return (await PDFDocument.load(await file.arrayBuffer())).getPageCount();
}

/** Makes a new PDF from the given pages, numbered from 1. */
export async function takePages(file: Blob, pages: number[]): Promise<Blob> {
  const { PDFDocument } = await import('@cantoo/pdf-lib');
  const source = await PDFDocument.load(await file.arrayBuffer());
  const result = await PDFDocument.create();
  const copies = await result.copyPages(
    source,
    pages.map((page) => page - 1),
  );

  copies.forEach((page) => result.addPage(page));

  return new Blob([(await result.save()) as BlobPart], {
    type: 'application/pdf',
  });
}

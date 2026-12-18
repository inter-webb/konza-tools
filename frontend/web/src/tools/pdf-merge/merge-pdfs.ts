/** Names the file that could not be read, so the user knows which to remove. */
export class UnreadableFile extends Error {
  constructor(public readonly fileName: string) {
    super(`Could not read ${fileName}`);
  }
}

/** Joins PDFs in the given order. */
export async function mergePdfs(
  files: File[],
): Promise<{ blob: Blob; pages: number }> {
  const { PDFDocument } = await import('@cantoo/pdf-lib');
  const merged = await PDFDocument.create();

  // One at a time, because phones run out of memory on several large files
  for (const file of files) {
    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const pages = await merged.copyPages(source, source.getPageIndices());

      pages.forEach((page) => merged.addPage(page));
    } catch {
      throw new UnreadableFile(file.name);
    }
  }

  const bytes = await merged.save();

  return {
    blob: new Blob([bytes as BlobPart], { type: 'application/pdf' }),
    pages: merged.getPageCount(),
  };
}

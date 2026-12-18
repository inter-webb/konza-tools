import type { Worker } from 'tesseract.js';

import { encodeImage, fitWithin } from '@/lib/images';

// Served by us, not by the library's own server. The browser keeps them after
// the first use. Together about 4.5 MB to download.
const worker = new URL('tesseract.js/dist/worker.min.js', import.meta.url);
const engine = new URL(
  'tesseract.js-core/tesseract-core-simd-lstm.wasm.js',
  import.meta.url,
);
// public/ocr/eng.traineddata is a gzip file from @tesseract.js-data/eng 1.0.0
// (4.0.0_best_int). Its name must not end in .gz: download managers take those
// away from the page
const LANGUAGES = '/ocr';

// Enough for small print on a page, and small enough for a cheap phone
const MAX_SIZE = { width: 2400, height: 2400 };

export type Progress = { photo: number; percent: number } | null;

/** Downloads a file into the browser's cache, or fails. */
async function load(url: string): Promise<void> {
  const response = await fetch(url);
  const { size } = await response.blob();

  if (!response.ok || size === 0) throw new Error(`${url}: ${response.status}`);
}

/** Starts the reader. Fails when it cannot, where the library would hang. */
async function startReader(onPercent: (percent: number) => void) {
  const [{ createWorker }] = await Promise.all([
    import('tesseract.js'),
    load(engine.href),
    load(`${LANGUAGES}/eng.traineddata`),
  ]);

  return new Promise<Worker>((resolve, reject) => {
    createWorker('eng', 1, {
      workerPath: worker.href,
      corePath: engine.href,
      langPath: new URL(LANGUAGES, window.location.href).href,
      gzip: false, // only about the file name; it is unpacked all the same
      cacheMethod: 'none',
      errorHandler: reject,
      logger: ({ status, progress }) => {
        if (status === 'recognizing text') {
          onPercent(Math.round(progress * 100));
        }
      },
    }).then(resolve, reject);
  });
}

/**
 * Reads printed text from photos, on this device. Progress is null while the
 * reader loads. `confidence` is 0 to 100, for the hardest photo.
 */
export async function readText(
  photos: File[],
  onProgress: (progress: Progress) => void,
): Promise<{ text: string; confidence: number; failed: string[] }> {
  let photo = 0;

  onProgress(null);
  const reader = await startReader((percent) => onProgress({ photo, percent }));
  const texts: string[] = [];
  const failed: string[] = [];
  let confidence = 100;

  try {
    for (const file of photos) {
      photo += 1;
      onProgress({ photo, percent: 0 });
      try {
        // Also turns sideways phone photos upright
        const image = await encodeImage(file, 'jpeg', 92, (width, height) =>
          fitWithin(width, height, MAX_SIZE),
        );
        const { data } = await reader.recognize(image);

        if (!data.text.trim()) throw new Error('No text');
        texts.push(data.text.trim());
        confidence = Math.min(confidence, data.confidence);
      } catch {
        failed.push(file.name);
      }
    }
  } finally {
    await reader.terminate();
  }

  return { text: texts.join('\n\n'), confidence, failed };
}

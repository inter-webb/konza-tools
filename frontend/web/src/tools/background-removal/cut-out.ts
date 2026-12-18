import { fitWithin } from '@/lib/images';

import { SIDE, toInput, toMask } from './mask';

const MAX_SIZE = { width: 1920, height: 1920 };

export type Background = 'clear' | 'white';

let worker: Worker | undefined;

/** Stops the model and frees its memory. The next photo starts it again. */
export function stop() {
  worker?.terminate();
  worker = undefined;
}

/** Runs the model off the page's own thread, which would freeze for seconds. */
function findSubject(input: Float32Array): Promise<Float32Array> {
  return new Promise((resolve, reject) => {
    const fail = () => {
      stop(); // so that the next try downloads again
      reject(new Error('The model failed.'));
    };

    worker ??= new Worker(new URL('./cut-out.worker.ts', import.meta.url), {
      type: 'module',
    });
    worker.onerror = fail;
    worker.onmessage = ({ data }) => (data ? resolve(data) : fail());
    worker.postMessage(input);
  });
}

function makeCanvas(width: number, height: number) {
  const canvas = Object.assign(document.createElement('canvas'), {
    width,
    height,
  });
  const context = canvas.getContext('2d');

  if (!context) throw new Error('This browser cannot process images.');
  context.imageSmoothingQuality = 'high';

  return { canvas, context };
}

/** Keeps the subject of a photo. Clear gives a PNG, white a JPEG. */
export async function cutOut(
  file: Blob,
  background: Background,
): Promise<Blob> {
  const image = await createImageBitmap(file);

  try {
    const small = makeCanvas(SIDE, SIDE);

    small.context.drawImage(image, 0, 0, SIDE, SIDE);

    const pixels = small.context.getImageData(0, 0, SIDE, SIDE);
    const mask = toMask(await findSubject(toInput(pixels.data)));

    if (!mask) throw new Error('No subject found.');
    pixels.data.set(mask);
    small.context.putImageData(pixels, 0, 0);

    const { width, height } = fitWithin(image.width, image.height, MAX_SIZE);
    const { canvas, context } = makeCanvas(width, height);

    context.drawImage(image, 0, 0, width, height);
    context.globalCompositeOperation = 'destination-in';
    context.drawImage(small.canvas, 0, 0, width, height);

    if (background === 'white') {
      context.globalCompositeOperation = 'destination-over';
      context.fillStyle = '#fff';
      context.fillRect(0, 0, width, height);
    }

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(
        resolve,
        background === 'white' ? 'image/jpeg' : 'image/png',
        0.92,
      ),
    );

    if (!blob) throw new Error('This browser cannot save the photo.');

    return blob;
  } finally {
    image.close();
  }
}

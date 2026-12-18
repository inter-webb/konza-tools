import { FormProblem } from '@/lib/pdf-text';

export type Holds = 'link' | 'text';

/** Longer text makes squares too small for a cheap phone camera. */
const MAX_LENGTH = 500;

/** The exact text to put in the code. Links get "https://" when it is missing. */
export function readContent(holds: Holds, typed: string): string {
  let content = typed.trim();

  if (holds === 'link') {
    try {
      const url = new URL(
        /^https?:\/\//i.test(content) ? content : `https://${content}`,
      );

      if (!/[^.]\.[^.]/.test(url.hostname) || url.username) throw new Error();
      content = url.href;
    } catch {
      throw new FormProblem(
        'This is not a web link. Write it like konza.com/page, or choose Text.',
      );
    }
  }
  if (!content) throw new FormProblem('Write the text first.');
  if (content.length > MAX_LENGTH) {
    throw new FormProblem(
      `This is too long to scan well. Use ${MAX_LENGTH} characters or fewer.`,
    );
  }

  return content;
}

/** "https://konza.com/page" becomes "qr-konza-com-page.png". */
export function qrName(content: string): string {
  const words = content
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .slice(0, 30)
    .replace(/^-|-$/g, '');

  return `qr-${words || 'code'}.png`;
}

/** Draws the code as a PNG, large enough to print. `size` is its side in pixels. */
export async function makeQr(
  content: string,
): Promise<{ blob: Blob; size: number }> {
  const { encodeQR } = await import('qr');
  const squares = encodeQR(content, 'raw', {
    border: 4, // the white edge that scanners need
    ecc: 'medium',
  });
  // Whole pixels per square keep the edges sharp
  const scale = Math.ceil(1000 / squares.length);
  const size = squares.length * scale;
  const canvas = document.createElement('canvas');

  Object.assign(canvas, { width: size, height: size });

  const context = canvas.getContext('2d');

  if (!context) throw new Error('This browser cannot draw pictures.');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, size, size);
  context.fillStyle = '#000';
  squares.forEach((row, y) =>
    row.forEach((isDark, x) => {
      if (isDark) context.fillRect(x * scale, y * scale, scale, scale);
    }),
  );

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  );

  if (!blob) throw new Error('This browser cannot save the picture.');

  return { blob, size };
}

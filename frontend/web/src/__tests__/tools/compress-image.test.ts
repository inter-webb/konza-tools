import {
  compressImage,
  fitWithin,
  outputFileName,
} from '@/tools/image-compress/compress-image';

describe('fitWithin', () => {
  it.each([
    ['small image is left alone', 800, 600, 800, 600],
    ['wide image', 3840, 1080, 1920, 540],
    ['tall phone photo', 3000, 4000, 810, 1080],
    ['very thin image keeps at least 1px', 100000, 10, 1920, 1],
  ])('%s', (_name, width, height, newWidth, newHeight) => {
    expect(fitWithin(width, height)).toEqual({
      width: newWidth,
      height: newHeight,
    });
  });
});

it('names the output after the format', () => {
  expect(outputFileName('my.photo.png', 'jpeg')).toBe(
    'my.photo_compressed.jpg',
  );
  expect(outputFileName('photo', 'webp')).toBe('photo_compressed.webp');
});

describe('compressImage', () => {
  const close = vi.fn();
  const context = { fillRect: vi.fn(), drawImage: vi.fn(), fillStyle: '' };
  let writtenType: string | null;

  beforeEach(() => {
    vi.clearAllMocks();
    writtenType = null;
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => ({ width: 3840, height: 2160, close })),
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      context as unknown as RenderingContext,
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(
      (callback, type) =>
        callback(new Blob(['x'], { type: writtenType ?? type })),
    );
  });

  it('draws at the reduced size with the chosen quality', async () => {
    const blob = await compressImage(new Blob(), 'webp', 60);

    expect(blob.type).toBe('image/webp');
    expect(context.drawImage).toHaveBeenCalledWith(
      expect.anything(),
      0,
      0,
      1920,
      1080,
    );
    expect(HTMLCanvasElement.prototype.toBlob).toHaveBeenCalledWith(
      expect.any(Function),
      'image/webp',
      0.6,
    );
    expect(context.fillRect).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });

  it('puts white behind JPEG', async () => {
    await compressImage(new Blob(), 'jpeg', 80);
    expect(context.fillRect).toHaveBeenCalledWith(0, 0, 1920, 1080);
  });

  it('fails when the browser writes another format, and frees the image', async () => {
    writtenType = 'image/png';
    await expect(compressImage(new Blob(), 'webp', 80)).rejects.toThrow(
      'cannot save WEBP',
    );
    expect(close).toHaveBeenCalled();
  });

  it('fails without canvas support', async () => {
    vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null);
    await expect(compressImage(new Blob(), 'png', 80)).rejects.toThrow(
      'cannot process',
    );
  });
});

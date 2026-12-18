import { downloadUrl, formatFileSize } from '@/lib/files';

describe('formatFileSize', () => {
  it.each([
    [0, '0 Bytes'],
    [500, '500 Bytes'],
    [1536, '1.5 KB'],
    [5 * 1024 ** 2, '5 MB'],
    [2 * 1024 ** 4, '2048 GB'],
  ])('shows %i as %s', (bytes, text) => {
    expect(formatFileSize(bytes)).toBe(text);
  });
});

it('downloadUrl clicks a link with the file name', () => {
  const click = vi
    .spyOn(HTMLAnchorElement.prototype, 'click')
    .mockImplementation(() => {});

  downloadUrl('blob:abc', 'photo.jpg');

  const link = click.mock.contexts[0] as HTMLAnchorElement;

  expect(link.href).toBe('blob:abc');
  expect(link.download).toBe('photo.jpg');
});

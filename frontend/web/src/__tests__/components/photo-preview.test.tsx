import { fireEvent, render, screen } from '@testing-library/react';
import { ImageIcon } from 'lucide-react';

import { PhotoPreview } from '@/components/tools/photo-preview';

const photos = (count: number) =>
  Array.from({ length: count }, (_, index) => new File(['x'], `${index}.png`));

const show = (count: number) =>
  render(<PhotoPreview icon={ImageIcon} photos={photos(count)} />);

beforeEach(() => {
  let count = 0;

  vi.spyOn(URL, 'createObjectURL').mockImplementation(() => `blob:${++count}`);
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
});

it('shows one photo and frees it afterwards', () => {
  const { container, unmount } = show(1);

  expect(container.querySelector('img')).toHaveAttribute('src', 'blob:1');
  unmount();
  expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:1');
});

it('shows four photos without a count', () => {
  const { container } = show(4);

  expect(container.querySelectorAll('img')).toHaveLength(4);
  expect(screen.queryByText(/^\+/)).not.toBeInTheDocument();
});

it('shows the first photos and counts the others', () => {
  const { container } = show(10);

  expect(container.querySelectorAll('img')).toHaveLength(3);
  expect(screen.getByText('+7')).toBeInTheDocument();
});

it('shows the icon for a photo the browser cannot show', () => {
  const { container } = show(1);

  fireEvent.error(container.querySelector('img')!);
  expect(container.querySelector('img')).not.toBeInTheDocument();
  expect(container.querySelector('svg')).toBeInTheDocument();
});

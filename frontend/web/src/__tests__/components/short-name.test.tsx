import { render, screen } from '@testing-library/react';

import { ShortName } from '@/components/tools/short-name';

it.each([
  ['a.pdf', ['a.pdf']],
  [
    'WhatsApp Image 2026-12-18 at 14.05.33.jpeg',
    ['WhatsApp Image 202', '6-12-18 at 14.05.33.jpeg'],
  ],
])('keeps the whole name of %s and the end in its own part', (name, parts) => {
  render(<ShortName>{name}</ShortName>);
  const shown = screen.getByRole('img', { name });

  expect([...shown.children].map((part) => part.textContent)).toEqual(parts);
});

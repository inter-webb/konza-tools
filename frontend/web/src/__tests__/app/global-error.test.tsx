import { fireEvent, render, screen } from '@testing-library/react';

import GlobalError from '@/app/global-error';

// In its own file, because it replaces the whole document
it('global error page offers a retry and a way home', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const reset = vi.fn();

  render(<GlobalError error={new Error('boom')} reset={reset} />, {
    container: document,
  });
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(reset).toHaveBeenCalled();
  expect(screen.getByRole('link', { name: 'See all tools' })).toHaveAttribute(
    'href',
    '/',
  );
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { AppShell } from '@/components/layout/app-shell';
import { ToolFinder } from '@/components/layout/tool-finder';

describe('AppShell', () => {
  it('opens the menu, and closes it from the button or a link', async () => {
    const { container } = render(<AppShell>content</AppShell>);
    const overlay = () => container.querySelector('[aria-hidden].fixed');

    expect(screen.getByRole('main')).toHaveTextContent('content');
    expect(overlay()).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(overlay()).not.toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(overlay()).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    await userEvent.click(screen.getByRole('link', { name: 'PDF' }));
    expect(overlay()).toBeNull();
  });
});

describe('ToolFinder', () => {
  async function ask(question: string) {
    render(<ToolFinder />);
    await userEvent.click(screen.getByRole('button', { name: 'Find a tool' }));
    await userEvent.type(
      screen.getByLabelText('What do you need?'),
      `${question}{Enter}`,
    );
  }

  it('links a ready tool', async () => {
    await ask('make photo smaller');
    expect(screen.getByText('This should help:')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Image Compress' }),
    ).toHaveAttribute('href', '/image-compress');
  });

  it('says when a tool is not built yet, without linking it', async () => {
    await ask('merge pdf');
    expect(screen.getByText(/PDF Merge is coming soon/)).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'PDF Merge' }),
    ).not.toBeInTheDocument();
  });

  it('handles no match, ignores empty input, and closes', async () => {
    await ask('weather');
    expect(screen.getByText(/could not match/)).toBeInTheDocument();

    await userEvent.type(
      screen.getByLabelText('What do you need?'),
      '   {Enter}',
    );
    expect(screen.getAllByText(/could not match/)).toHaveLength(1);

    await userEvent.click(
      screen.getByRole('button', { name: 'Close tool finder' }),
    );
    expect(
      screen.getByRole('button', { name: 'Find a tool' }),
    ).toBeInTheDocument();
  });
});

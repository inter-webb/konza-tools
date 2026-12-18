import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { AppShell } from '@/components/layout/app-shell';
import { ToolFinder } from '@/components/layout/tool-finder';

vi.mock('next/navigation', () => ({ usePathname: () => '/pdf-merge' }));

describe('AppShell', () => {
  it('opens the menu, and closes it from the button, a link or outside', async () => {
    render(<AppShell>content</AppShell>);
    const menu = () => screen.queryByRole('dialog', { name: 'Menu' });
    const open = async () => {
      await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));

      return menu()!;
    };

    expect(screen.getByRole('main')).toHaveTextContent('content');
    expect(menu()).toBeNull();

    await userEvent.click(
      within(await open()).getByRole('button', { name: 'Close menu' }),
    );
    expect(menu()).toBeNull();

    await userEvent.click(
      within(await open()).getByRole('link', { name: 'PDF Split' }),
    );
    expect(menu()).toBeNull();

    fireEvent.click(await open());
    expect(menu()).toBeNull();
  });

  it('marks the open tool in the menu', () => {
    render(<AppShell>content</AppShell>);
    expect(screen.getByRole('link', { name: 'PDF Merge' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'All tools' })).not.toHaveAttribute(
      'aria-current',
    );
  });
});

describe('ToolFinder', () => {
  async function ask(question: string) {
    render(<ToolFinder />);
    await userEvent.type(
      screen.getByLabelText('What do you need to do?'),
      question,
    );
  }

  it('links a ready tool', async () => {
    await ask('make photo smaller');
    expect(screen.getByText('This should help:')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Image Compress' }),
    ).toHaveAttribute('href', '/image-compress');
  });

  it('says when the best match is not built yet, without linking it', async () => {
    await ask('remove photo background');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Background Removal is coming soon. This may help for now:',
    );
    expect(
      screen.queryByRole('link', { name: 'Background Removal' }),
    ).not.toBeInTheDocument();
  });

  it('says when nothing matches, and stays quiet without a question', async () => {
    await ask('weather');
    expect(screen.getByText(/No tool for that yet/)).toBeInTheDocument();

    await userEvent.clear(screen.getByLabelText('What do you need to do?'));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});

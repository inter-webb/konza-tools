import { render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';

import HomePage from '@/app/(tools)/page';
import ImageCompressPage from '@/app/(tools)/image-compress/page';
import ToolsLayout from '@/app/(tools)/layout';
import PrivacyPage from '@/app/(tools)/privacy/page';
import TermsPage from '@/app/(tools)/terms/page';
import RootLayout from '@/app/layout';
import NotFound from '@/app/not-found';
import { tools } from '@/tools/registry';

it('home lists every tool and links only the ready ones', () => {
  render(<HomePage />);
  for (const tool of tools) {
    const link = screen.getByText(tool.name).closest('a');

    expect(link?.getAttribute('href')).toBe(
      tool.status === 'ready' ? `/${tool.id}` : undefined,
    );
  }
});

it('tool page renders inside the tools layout', () => {
  render(
    <ToolsLayout>
      <ImageCompressPage />
    </ToolsLayout>,
  );
  expect(
    screen.getByRole('heading', { level: 1, name: 'Image Compress' }),
  ).toBeInTheDocument();
});

it.each([
  ['Privacy policy', PrivacyPage],
  ['Terms of use', TermsPage],
])('%s is marked as a draft and gives a contact', (title, Page) => {
  render(<Page />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title);
  expect(screen.getByText(/Draft of/)).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: 'support@inter-webb.com' }),
  ).toHaveAttribute('href', 'mailto:support@inter-webb.com');
});

it('404 page links home', () => {
  render(<NotFound />);
  expect(screen.getByRole('link', { name: 'See all tools' })).toHaveAttribute(
    'href',
    '/',
  );
});

it('root layout renders its children on the server', () => {
  expect(renderToStaticMarkup(<RootLayout>hello</RootLayout>)).toContain(
    'hello',
  );
});

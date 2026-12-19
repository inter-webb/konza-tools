import { render, screen } from '@testing-library/react';

import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { ToolGuide } from '@/components/tools/tool-guide';
import { siteUrl } from '@/lib/site';
import { guides, listedTools } from '@/tools/guides';
import { tools } from '@/tools/registry';

const ids = listedTools.map(({ id }) => id);

const facts = (container: HTMLElement) =>
  JSON.parse(
    container.querySelector('script[type="application/ld+json"]')!.innerHTML,
  );

afterEach(() => vi.unstubAllEnvs());

it.each(ids)('%s can be found: own title, text and guide', async (id) => {
  const { title, description } = guides[id];
  const page = await import(`@/app/(tools)/${id}/page.tsx`);

  expect(page.metadata).toEqual({ title, description });
  expect(title.length).toBeLessThan(53);
  expect(description.length).toBeLessThan(160);
  render(<page.default />);
  expect(
    screen.getByRole('heading', { level: 2, name: guides[id].how }),
  ).toBeInTheDocument();
});

it('only promises "free" for tools that stay free', () => {
  for (const { id, isFree } of tools) {
    if (!isFree && guides[id]) {
      expect(guides[id].title + guides[id].description).not.toMatch(/free/i);
    }
  }
});

it('gives search engines a price only when the tool is free', () => {
  const free = facts(render(<ToolGuide id="qr-code" />).container);
  const paid = facts(render(<ToolGuide id="invoice" />).container);

  expect(free.offers.price).toBe(0);
  expect(paid.offers).toBeFalsy();
});

it('says when a tool asks for payment', () => {
  vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.example.com');
  render(<ToolGuide id="invoice" />);
  expect(
    screen.getByText(/You see the price before you pay/),
  ).toBeInTheDocument();
});

it('lists the home page and the ready tools for search engines', () => {
  expect(sitemap().map(({ url }) => url)).toEqual([
    siteUrl,
    ...ids.map((id) => `${siteUrl}/${id}`),
  ]);
  expect(robots().sitemap).toBe(`${siteUrl}/sitemap.xml`);
});

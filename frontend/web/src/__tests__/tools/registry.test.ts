import { existsSync } from 'node:fs';
import path from 'node:path';

import { findTools, tools } from '@/tools/registry';

const src = path.resolve(import.meta.dirname, '../..');

describe('tool registry', () => {
  it('has unique ids', () => {
    expect(new Set(tools.map((tool) => tool.id)).size).toBe(tools.length);
  });

  it.each(tools.filter((tool) => tool.status === 'ready').map(({ id }) => id))(
    'ready tool %s has its folder and page',
    (id) => {
      expect(existsSync(path.join(src, `tools/${id}/${id}.tsx`))).toBe(true);
      expect(existsSync(path.join(src, `app/(tools)/${id}/page.tsx`))).toBe(
        true,
      );
    },
  );
});

describe('findTools', () => {
  it('puts the best match first', () => {
    expect(findTools('I want to merge PDFs')[0].id).toBe('pdf-merge');
    expect(findTools('compress images')[0].id).toBe('image-compress');
  });

  it('finds tools by keyword', () => {
    expect(findTools('quotation')[0].id).toBe('invoice');
    expect(findTools('I need an invoice')[0].id).toBe('invoice');
    expect(findTools('cover letter for a job')[0].id).toBe('cv-builder');
  });

  it('returns nothing without a match', () => {
    expect(findTools('weather tomorrow')).toEqual([]);
    expect(findTools('')).toEqual([]);
  });
});

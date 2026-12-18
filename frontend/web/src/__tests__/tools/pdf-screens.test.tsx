import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PDFConvertPage from '@/app/(tools)/pdf-convert/page';
import PDFMergePage from '@/app/(tools)/pdf-merge/page';
import PDFSplitPage from '@/app/(tools)/pdf-split/page';
import { downloadBlob } from '@/lib/files';
import { imagesToPdf } from '@/tools/pdf-convert/images-to-pdf';
import { mergePdfs, UnreadableFile } from '@/tools/pdf-merge/merge-pdfs';
import { countPages, takePages } from '@/tools/pdf-split/split-pdf';

vi.mock('@/lib/files', async (original) => ({
  ...(await original<typeof import('@/lib/files')>()),
  downloadBlob: vi.fn(),
}));
vi.mock('@/tools/pdf-merge/merge-pdfs', async (original) => ({
  ...(await original<typeof import('@/tools/pdf-merge/merge-pdfs')>()),
  mergePdfs: vi.fn(),
}));
vi.mock('@/tools/pdf-split/split-pdf', async (original) => ({
  ...(await original<typeof import('@/tools/pdf-split/split-pdf')>()),
  countPages: vi.fn(),
  takePages: vi.fn(),
}));
vi.mock('@/tools/pdf-convert/images-to-pdf', () => ({ imagesToPdf: vi.fn() }));

const pdf = (name: string) =>
  new File(['x'], name, { type: 'application/pdf' });
const image = (name: string) => new File(['x'], name, { type: 'image/png' });
const blob = new Blob(['x'.repeat(2048)]);
const click = (name: string) =>
  userEvent.click(screen.getByRole('button', { name }));
const chosen = () =>
  within(screen.getByRole('list', { name: 'Chosen files' }))
    .getAllByRole('listitem')
    .map((item) =>
      item.querySelector('p')?.textContent?.replace('\u00a0', ' '),
    );

describe('PDF Merge', () => {
  async function choose(...names: string[]) {
    render(<PDFMergePage />);
    await userEvent.upload(
      screen.getByLabelText('Choose PDFs'),
      names.map(pdf),
    );
    await screen.findByRole('list', { name: 'Chosen files' });
  }

  it('orders, removes and joins files, then downloads', async () => {
    vi.mocked(mergePdfs).mockResolvedValue({ blob, pages: 2 });
    await choose('a.pdf', 'b.pdf', 'c.pdf');
    await click('Move c.pdf up');
    await click('Move a.pdf down');
    expect(chosen()).toEqual(['1. c.pdf', '2. a.pdf', '3. b.pdf']);
    await click('Remove a.pdf');
    await click('Join into one PDF');

    expect(await screen.findByText(/2 pages, 2 KB/)).toBeInTheDocument();
    expect(
      vi.mocked(mergePdfs).mock.calls[0][0].map((file) => file.name),
    ).toEqual(['c.pdf', 'b.pdf']);
    await click('Download merged.pdf');
    expect(downloadBlob).toHaveBeenCalledWith(blob, 'merged.pdf');

    // A changed list makes the old result wrong
    await click('Remove b.pdf');
    expect(screen.queryByText(/is ready/)).toBeNull();
    expect(
      screen.getByRole('button', { name: 'Join into one PDF' }),
    ).toBeDisabled();
  });

  it('says which file is bad', async () => {
    vi.mocked(mergePdfs).mockRejectedValueOnce(new UnreadableFile('b.pdf'));
    await choose('a.pdf', 'b.pdf');
    await click('Join into one PDF');
    expect(await screen.findByRole('alert')).toHaveTextContent('read b.pdf');

    vi.mocked(mergePdfs).mockRejectedValueOnce(new Error('out of memory'));
    await click('Join into one PDF');
    expect(await screen.findByText(/Try fewer/)).toBeInTheDocument();
  });
});

describe('PDF Split', () => {
  async function choose() {
    render(<PDFSplitPage />);
    await userEvent.upload(screen.getByLabelText('Choose a PDF'), pdf('a.pdf'));
  }

  it('takes pages out and downloads them', async () => {
    vi.mocked(countPages).mockResolvedValue(9);
    vi.mocked(takePages).mockResolvedValue(blob);
    await choose();
    expect(await screen.findByText(/Pages: 9/)).toBeInTheDocument();

    const pages = screen.getByLabelText(/Pages to keep/);

    await userEvent.type(pages, '10{Enter}');
    expect(screen.getByRole('alert')).toHaveTextContent('from 1 to 9');
    await userEvent.clear(pages);
    await userEvent.type(pages, '4{Enter}');
    expect(await screen.findByText(/1 page, 2 KB/)).toBeInTheDocument();
    expect(takePages).toHaveBeenCalledWith(expect.any(File), [4]);
    await click('Download a_pages.pdf');
    expect(downloadBlob).toHaveBeenCalledWith(blob, 'a_pages.pdf');
  });

  it('reports a file it cannot read or split', async () => {
    vi.mocked(countPages).mockRejectedValueOnce(new Error('locked'));
    await choose();
    expect(await screen.findByRole('alert')).toHaveTextContent('read a.pdf');

    vi.mocked(countPages).mockResolvedValue(9);
    vi.mocked(takePages).mockRejectedValueOnce(new Error('out of memory'));
    await userEvent.upload(screen.getByLabelText('Choose a PDF'), pdf('b.pdf'));
    await userEvent.type(
      await screen.findByLabelText(/Pages to keep/),
      '1{Enter}',
    );
    expect(await screen.findByRole('alert')).toHaveTextContent('Try fewer');
  });
});

describe('Images to PDF', () => {
  async function make() {
    render(<PDFConvertPage />);
    await userEvent.upload(screen.getByLabelText('Choose images'), [
      image('a.png'),
      image('b.png'),
    ]);
    await screen.findByRole('list', { name: 'Chosen files' });
    await click('Make a PDF');
  }

  it('makes a PDF and lists the images it left out', async () => {
    vi.mocked(imagesToPdf).mockResolvedValue({
      blob,
      pages: 1,
      failed: ['b.png'],
    });
    await make();
    expect(await screen.findByRole('alert')).toHaveTextContent('b.png');
    await click('Download images.pdf');
    expect(downloadBlob).toHaveBeenCalledWith(blob, 'images.pdf');
  });

  it('offers no download when it fails', async () => {
    vi.mocked(imagesToPdf).mockRejectedValue(new Error('out of memory'));
    await make();
    expect(await screen.findByRole('alert')).toHaveTextContent('Try fewer');
    expect(screen.queryByText(/is ready/)).toBeNull();
  });
});

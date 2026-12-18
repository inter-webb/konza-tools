import type { PDFFont } from '@cantoo/pdf-lib';

import { formatDate, today } from '@/lib/dates';
import { checkCharacters, clean, FormProblem, wrap } from '@/lib/pdf-text';

/** A job, or a course. */
export type Entry = {
  title: string;
  place: string;
  dates: string;
  details: string;
};

export type Look = 'classic' | 'modern' | 'compact';

export type CvForm = {
  kind: 'cv' | 'letter';
  look: Look;
  name: string;
  phone: string;
  email: string;
  address: string;
  about: string;
  work: Entry[];
  education: Entry[];
  skills: string;
  languages: string;
  references: string;
  /** For the letter: who reads it, where they work, and the job. */
  reader: string;
  company: string;
  job: string;
  letter: string;
};

const PAGE = { width: 595.28, height: 841.89 }; // A4
const LEFT = 56;
const RIGHT = PAGE.width - LEFT;
const WIDTH = RIGHT - LEFT;
const BOTTOM = 64; // the page number is below this

/** The lines of a list, without the bullets that people type or paste. */
export const listLines = (text: string) =>
  clean(text)
    .split('\n')
    .map((line) => line.trim().replace(/^[•●▪■◦○‣·*\uF0B7–-]\s*(?=\D)/u, ''))
    .filter(Boolean);

const isFilled = (entry: Entry) => Object.values(entry).some(clean);

/** Makes the CV or the letter as a PDF. Long text continues on new pages. */
export async function drawCv(
  form: CvForm,
): Promise<{ blob: Blob; pages: number }> {
  const work = form.work.filter(isFilled);
  const education = form.education.filter(isFilled);
  const isLetter = form.kind === 'letter';

  if (
    !isLetter &&
    work.length + education.length === 0 &&
    !clean(form.about + form.skills)
  ) {
    throw new FormProblem('Add your work, education or skills first.');
  }

  const { PDFDocument, rgb, StandardFonts } = await import('@cantoo/pdf-lib');
  const pdf = await PDFDocument.create();
  const isClassic = form.look === 'classic';
  const regular = await pdf.embedFont(
    isClassic ? StandardFonts.TimesRoman : StandardFonts.Helvetica,
  );
  const bold = await pdf.embedFont(
    isClassic ? StandardFonts.TimesRomanBold : StandardFonts.HelveticaBold,
  );
  const ink = rgb(0.1, 0.13, 0.12);
  const soft = rgb(0.36, 0.4, 0.38);
  const accent = form.look === 'modern' ? rgb(0.04, 0.42, 0.27) : ink;
  const base = { classic: 11, modern: 10, compact: 9 }[form.look];
  const gap = base * 0.9;

  checkCharacters(regular, [
    form.name,
    form.phone,
    form.email,
    form.address,
    ...(isLetter
      ? [form.reader, form.company, form.job, form.letter]
      : [
          form.about,
          ...[...work, ...education].flatMap((entry) => [
            entry.title,
            entry.place,
            entry.dates,
            ...listLines(entry.details),
          ]),
          ...listLines(form.skills),
          form.languages,
          form.references,
        ]),
  ]);

  let page = pdf.addPage([PAGE.width, PAGE.height]);
  let y = PAGE.height - LEFT;

  /** Moves to a new page when this much height is not left. */
  const makeRoom = (height: number) => {
    if (y - height >= BOTTOM) return;
    page = pdf.addPage([PAGE.width, PAGE.height]);
    y = PAGE.height - LEFT;
  };

  type Style = {
    size?: number;
    font?: PDFFont;
    color?: typeof ink;
    centered?: boolean;
    indent?: number;
    width?: number;
  };

  /** Writes lines downwards and leaves y on the last one. */
  const write = (
    text: string,
    {
      size = base,
      font = regular,
      color = ink,
      centered = false,
      indent = 0,
      width = WIDTH - indent,
    }: Style = {},
  ) => {
    if (!clean(text)) return;
    const measure = (part: string) => font.widthOfTextAtSize(part, size);

    for (const line of wrap(clean(text), width, measure)) {
      makeRoom(size * 1.4);
      y -= size * 1.4;
      page.drawText(line, {
        x: LEFT + (centered ? (WIDTH - measure(line)) / 2 : indent),
        y,
        size,
        font,
        color,
      });
    }
  };

  const drawRule = () =>
    page.drawLine({
      start: { x: LEFT, y },
      end: { x: RIGHT, y },
      thickness: 1,
      color: rgb(0.8, 0.83, 0.81),
    });

  const writeHeading = (text: string) => {
    makeRoom(base * 7); // so that a heading is never alone at the end of a page
    y -= gap * 1.2;
    write(text, { size: base + 2, font: bold, color: accent });
    y -= base * 0.5;
    drawRule();
    y -= base * 0.2;
  };

  const writeBullets = (text: string) => {
    for (const line of listLines(text)) {
      makeRoom(base * 1.4);
      page.drawText('•', {
        x: LEFT + 4,
        y: y - base * 1.4,
        size: base,
        font: regular,
        color: accent,
      });
      write(line, { indent: 16 });
    }
  };

  const writeEntries = (heading: string, entries: Entry[]) => {
    if (entries.length === 0) return;
    writeHeading(heading);
    entries.forEach((entry, index) => {
      const dates = clean(entry.dates);
      const datesWidth = regular.widthOfTextAtSize(dates, base);
      const [title, place] = [entry.title, entry.place].filter(clean);

      if (index > 0) {
        makeRoom(base * 5);
        y -= gap * 0.7;
      }
      if (dates) {
        page.drawText(dates, {
          x: RIGHT - datesWidth,
          y: y - base * 1.4,
          size: base,
          font: regular,
          color: soft,
        });
      }
      if (title) write(title, { font: bold, width: WIDTH - datesWidth - 16 });
      else if (dates) y -= base * 1.4; // the dates have a line of their own
      write(place ?? '', { color: soft });
      writeBullets(entry.details);
    });
  };

  const writeText = (heading: string, text: string) => {
    if (!clean(text)) return;
    writeHeading(heading);
    write(text);
  };

  write(form.name, {
    size: base * 2.2,
    font: bold,
    color: accent,
    centered: isClassic,
  });
  y -= base * 0.3;
  write(
    [form.address, form.phone, form.email]
      .map(clean)
      .filter(Boolean)
      .join(' · '),
    { color: soft, centered: isClassic },
  );

  if (isLetter) {
    const reader = clean(form.reader);

    y -= gap;
    drawRule();
    y -= gap;
    write(formatDate(today()));
    y -= gap;
    write(reader);
    write(form.company);
    y -= gap;
    write(reader ? `Dear ${reader},` : 'Dear Sir or Madam,');
    y -= gap;
    write(`Application for the position of ${clean(form.job)}`, { font: bold });
    y -= gap;
    write(form.letter);
    makeRoom(base * 8); // the ending stays together, with space to sign
    y -= gap;
    write(reader ? 'Yours sincerely,' : 'Yours faithfully,');
    y -= base * 3;
    write(form.name);
  } else {
    writeText('About me', form.about);
    writeEntries('Work experience', work);
    writeEntries('Education and training', education);
    if (clean(form.skills)) {
      writeHeading('Skills');
      writeBullets(form.skills);
    }
    writeText('Languages', form.languages);
    writeText('References', form.references);
  }

  const pages = pdf.getPages();

  if (pages.length > 1) {
    pages.forEach((current, index) => {
      const text = `Page ${index + 1} of ${pages.length}`;

      current.drawText(text, {
        x: RIGHT - regular.widthOfTextAtSize(text, 8),
        y: 36,
        size: 8,
        font: regular,
        color: soft,
      });
    });
  }

  return {
    blob: new Blob([(await pdf.save()) as BlobPart], {
      type: 'application/pdf',
    }),
    pages: pages.length,
  };
}

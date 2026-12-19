import { FormProblem } from '@/lib/pdf-text';

import type { CvForm } from './draw-cv';

/** New wording. Job titles, employers and dates are never part of it. */
export type Draft = {
  about?: string;
  skills?: string;
  letter?: string;
  /** New details for some of the jobs. Number counts from 1. */
  work?: { number: number; details: string }[];
};

/** Writing help needs our server, so it is off without the server's address. */
export const writerOn = () => Boolean(process.env.NEXT_PUBLIC_WRITER_URL);

/**
 * Asks our server to word the CV or letter for a job advert. The name, contact
 * details, references and the reader's name stay on the device.
 */
export async function writeDraft(form: CvForm, ad: string): Promise<Draft> {
  const { kind, about, work, education, skills, languages } = form;
  const { job, company, letter } = form;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_WRITER_URL}/cv/draft`,
    {
      method: 'POST',
      cache: 'no-store',
      signal: AbortSignal.timeout(90_000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...{ kind, ad, about, work, education, skills, languages },
        ...(kind === 'letter' && { job, company, letter }),
      }),
    },
  );
  const answer = await response.json().catch(() => null);

  if (response.ok && answer) return answer;
  if (answer?.error) throw new FormProblem(answer.error);
  throw new Error('No draft');
}

/** Puts new wording in the form. Parts the draft does not have stay. */
export const applyDraft = (form: CvForm, draft: Draft): CvForm => ({
  ...form,
  about: draft.about ?? form.about,
  skills: draft.skills ?? form.skills,
  letter: draft.letter ?? form.letter,
  work: form.work.map((entry, index) => ({
    ...entry,
    details:
      draft.work?.find(({ number }) => number === index + 1)?.details ??
      entry.details,
  })),
});

/** The user's own words for the parts a draft replaces, to put them back. */
export const wordsBefore = (form: CvForm, draft: Draft): Draft => ({
  about: draft.about && form.about,
  skills: draft.skills && form.skills,
  letter: draft.letter && form.letter,
  work: draft.work?.map(({ number }) => ({
    number,
    details: form.work[number - 1]?.details ?? '',
  })),
});

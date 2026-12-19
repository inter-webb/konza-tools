'use client';

import { Plus } from 'lucide-react';
import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';

import { ChoicePicker } from '@/components/tools/choice-picker';
import { ErrorMessage } from '@/components/tools/error-message';
import { type PdfOutput, PdfResult } from '@/components/tools/pdf-result';
import { ToolPage } from '@/components/tools/tool-page';
import { Working } from '@/components/tools/working';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FormProblem } from '@/lib/pdf-text';

import { type CvForm, drawCv, type Entry, type Look } from './draw-cv';
import {
  applyDraft,
  type Draft,
  wordsBefore,
  writeDraft,
  writerOn,
} from './write-draft';

const kinds: { value: CvForm['kind']; label: string }[] = [
  { value: 'cv', label: 'CV' },
  { value: 'letter', label: 'Cover letter' },
];

const looks: { value: Look; label: string }[] = [
  { value: 'classic', label: 'Classic' },
  { value: 'modern', label: 'Modern' },
  { value: 'compact', label: 'Compact' },
];

const emptyEntry: Entry = { title: '', place: '', dates: '', details: '' };

const emptyForm: CvForm = {
  kind: 'cv',
  look: 'classic',
  name: '',
  phone: '',
  email: '',
  address: '',
  about: '',
  work: [emptyEntry],
  education: [emptyEntry],
  skills: '',
  languages: '',
  references: '',
  reader: '',
  company: '',
  job: '',
  letter: '',
};

type EntryField = { label: string; placeholder?: string };

/** Jobs or courses: the same four fields, as many times as needed. */
function EntryList({
  id,
  heading,
  one,
  title,
  place,
  details,
  entries,
  onChange,
}: {
  id: string;
  heading: string;
  /** What one entry is called, such as "job". */
  one: string;
  title: EntryField;
  place: EntryField;
  details: EntryField;
  entries: Entry[];
  onChange: (entries: Entry[]) => void;
}) {
  const field = (index: number, key: keyof Entry) => ({
    name: `${id}-${index + 1}-${key}`,
    value: entries[index][key],
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(
        entries.map((entry, i) =>
          i === index ? { ...entry, [key]: event.target.value } : entry,
        ),
      ),
  });

  return (
    <Card className="space-y-4 p-4">
      <div>
        <h2 className="text-lg font-medium">{heading}</h2>
        <p className="text-sm text-gray-600">
          Start with the newest. Leave this empty if you have none.
        </p>
      </div>
      <ol className="divide-y">
        {entries.map((_, index) => (
          <li
            key={index}
            aria-label={`${heading} ${index + 1}`}
            className="space-y-3 py-4 first:pt-0"
          >
            <Input
              {...title}
              autoComplete="off"
              maxLength={120}
              {...field(index, 'title')}
            />
            <Input
              {...place}
              autoComplete="off"
              maxLength={120}
              {...field(index, 'place')}
            />
            <Input
              autoComplete="off"
              label="Dates"
              maxLength={40}
              placeholder="2022 to now"
              {...field(index, 'dates')}
            />
            <Textarea
              {...details}
              maxLength={1500}
              {...field(index, 'details')}
            />
            {entries.length > 1 && (
              <Button
                className="w-full"
                variant="ghost"
                onClick={() => onChange(entries.filter((_, i) => i !== index))}
              >
                Remove {one} {index + 1}
              </Button>
            )}
          </li>
        ))}
      </ol>
      <Button
        className="w-full gap-2"
        variant="outline"
        onClick={() => onChange([...entries, emptyEntry])}
      >
        <Plus aria-hidden className="size-5" />
        Add a {one}
      </Button>
    </Card>
  );
}

/** Words the form for a job advert. The user checks the result in the form. */
function WritingHelp({
  ad,
  isLetter,
  isWriting,
  onAdChange,
  onWrite,
  onUndo,
}: {
  ad: string;
  isLetter: boolean;
  isWriting: boolean;
  onAdChange: (ad: string) => void;
  onWrite: () => void;
  /** Only there after the words were changed. */
  onUndo?: () => void;
}) {
  return (
    <Card className="space-y-4 p-4">
      <div>
        <h2 className="text-lg font-medium">Fit it to a job, if you like</h2>
        <p className="text-sm text-gray-600">
          {isLetter
            ? 'Paste the job advert. AI writes the letter from your notes above and what you filled in under CV.'
            : 'Paste the job advert. AI rewrites your own words above to suit it. Job titles, employers and dates stay as they are.'}
        </p>
      </div>
      <Textarea
        label="Job advert"
        maxLength={6000}
        name="ad"
        rows={6}
        value={ad}
        onChange={(event) => onAdChange(event.target.value)}
      />
      <p className="text-sm text-gray-600">
        When you press the button, we send the advert and your work, education,
        skills, languages{isLetter ? ', letter, job, company' : ''} and words
        about you to Anthropic, the AI company that does the writing. We do not
        send the name, phone, email, address or references boxes. We do not save
        any of it.
      </p>
      <Button
        className="w-full"
        isDisabled={!ad.trim()}
        variant="outline"
        onClick={onWrite}
      >
        {isWriting ? (
          <Working>Up to a minute.</Working>
        ) : isLetter ? (
          'Write the letter for this job'
        ) : (
          'Fit my CV to this job'
        )}
      </Button>
      <div role="status">
        {onUndo && (
          <p className="text-sm font-medium">
            We changed your words above. AI makes mistakes: read every line, and
            take out anything that is not true.
          </p>
        )}
      </div>
      {onUndo && (
        <Button className="w-full" variant="ghost" onClick={onUndo}>
          Put my own words back
        </Button>
      )}
    </Card>
  );
}

export function CvBuilder() {
  const [form, setForm] = useState(emptyForm);
  const [output, setOutput] = useState<PdfOutput | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState<'pdf' | 'words' | null>(null);
  const [ad, setAd] = useState('');
  const [before, setBefore] = useState<Draft | null>(null);
  const isLetter = form.kind === 'letter';
  const isTouched = form !== emptyForm;

  // Nothing is saved, so ask before a long form is lost
  useEffect(() => {
    if (!isTouched) return;
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();

    window.addEventListener('beforeunload', ask);

    return () => window.removeEventListener('beforeunload', ask);
  }, [isTouched]);

  const change = (next: Partial<CvForm>) => {
    setForm((previous) => ({ ...previous, ...next }));
    setOutput(null);
    setError('');
    // The old words go back by the place of a job, so not after jobs move
    if (next.kind || (next.work && next.work.length !== form.work.length)) {
      setBefore(null);
    }
  };
  const field = (
    key: Exclude<keyof CvForm, 'kind' | 'look' | 'work' | 'education'>,
  ) => ({
    name: key,
    value: form[key],
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      change({ [key]: event.target.value }),
  });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setOutput(null);
    setError('');
    setBusy('pdf');
    try {
      const result = await drawCv(form);
      const name = form.name.trim().replace(/[^\p{L}\p{N}]+/gu, '-');

      setOutput({
        ...result,
        name: `${isLetter ? 'cover-letter' : 'cv'}-${name}.pdf`,
      });
    } catch (reason) {
      setError(
        reason instanceof FormProblem
          ? reason.message
          : 'Could not make the PDF. Check your connection and try again.',
      );
    }
    setBusy(null);
  };

  const handleWrite = async () => {
    setOutput(null);
    setError('');
    setBefore(null);
    setBusy('words');
    try {
      const draft = await writeDraft(form, ad);

      setForm(applyDraft(form, draft));
      setBefore(wordsBefore(form, draft));
    } catch (reason) {
      setError(
        reason instanceof FormProblem
          ? reason.message
          : 'Could not write the text. Check your connection and try again. Your own words are still here.',
      );
    }
    setBusy(null);
  };

  return (
    <ToolPage id="cv-builder">
      <form onSubmit={handleSubmit}>
        <fieldset className="space-y-5" disabled={busy !== null}>
          <Card className="space-y-4 p-4">
            <ChoicePicker
              legend="What do you need?"
              name="kind"
              options={kinds}
              value={form.kind}
              onChange={(kind) => change({ kind })}
            />
            <ChoicePicker
              legend="Style"
              name="look"
              options={looks}
              value={form.look}
              onChange={(look) => change({ look })}
            />
            <p className="text-sm text-gray-600">
              We do not save what you type. If you close this page, you have to
              type it again.
            </p>
          </Card>

          <Card className="space-y-4 p-4">
            <h2 className="text-lg font-medium">About you</h2>
            <Input
              required
              autoComplete="name"
              label="Full name"
              maxLength={80}
              {...field('name')}
            />
            <Input
              required
              autoComplete="tel"
              inputMode="tel"
              label="Phone"
              maxLength={40}
              {...field('phone')}
            />
            <Input
              autoComplete="email"
              label="Email"
              maxLength={100}
              type="email"
              {...field('email')}
            />
            <Input
              autoComplete="street-address"
              label="Address or town"
              maxLength={150}
              {...field('address')}
            />
            {!isLetter && (
              <Textarea
                label="A few words about you"
                maxLength={800}
                placeholder="Such as: a careful driver with 5 years of experience"
                {...field('about')}
              />
            )}
          </Card>

          {isLetter ? (
            <Card className="space-y-4 p-4">
              <h2 className="text-lg font-medium">The letter</h2>
              <Input
                required
                autoComplete="off"
                label="Job you want"
                maxLength={120}
                {...field('job')}
              />
              <Input
                autoComplete="off"
                label="Who reads it, if you know"
                maxLength={80}
                placeholder="Mrs Phiri"
                {...field('reader')}
              />
              <Textarea
                label="Company and its address"
                maxLength={300}
                {...field('company')}
              />
              <Textarea
                required
                label="Your letter"
                maxLength={5000}
                placeholder="Why you want this job, what you have done before, and when you can start"
                rows={10}
                {...field('letter')}
              />
              <p className="text-sm text-gray-600">
                We add today&apos;s date, the greeting and the ending.
              </p>
            </Card>
          ) : (
            <>
              <EntryList
                details={{
                  label: 'What you did, one per line',
                  placeholder: 'Served customers',
                }}
                entries={form.work}
                heading="Work"
                id="work"
                one="job"
                place={{ label: 'Employer', placeholder: 'Company, town' }}
                title={{ label: 'Job title', placeholder: 'Shop assistant' }}
                onChange={(work) => change({ work })}
              />
              <EntryList
                details={{
                  label: 'Results, one per line',
                  placeholder: 'Merit',
                }}
                entries={form.education}
                heading="Education and training"
                id="education"
                one="course"
                place={{ label: 'School or college' }}
                title={{
                  label: 'Certificate or course',
                  placeholder: 'Grade 12 Certificate',
                }}
                onChange={(education) => change({ education })}
              />
              <Card className="space-y-4 p-4">
                <h2 className="text-lg font-medium">More</h2>
                <Textarea
                  label="Skills, one per line"
                  maxLength={1000}
                  {...field('skills')}
                />
                <Input
                  autoComplete="off"
                  label="Languages"
                  maxLength={150}
                  placeholder="English, Bemba, Nyanja"
                  {...field('languages')}
                />
                <Textarea
                  label="References"
                  maxLength={800}
                  placeholder="Name, job and phone number. Ask them first."
                  {...field('references')}
                />
              </Card>
            </>
          )}

          {writerOn() && (
            <WritingHelp
              ad={ad}
              isLetter={isLetter}
              isWriting={busy === 'words'}
              onAdChange={setAd}
              onUndo={
                before
                  ? () => {
                      change(applyDraft(form, before));
                      setBefore(null);
                    }
                  : undefined
              }
              onWrite={handleWrite}
            />
          )}

          <Button className="w-full" type="submit">
            {busy === 'pdf' ? (
              <Working />
            ) : isLetter ? (
              'Make the letter'
            ) : (
              'Make the CV'
            )}
          </Button>
        </fieldset>
      </form>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {output && <PdfResult output={output} />}
    </ToolPage>
  );
}

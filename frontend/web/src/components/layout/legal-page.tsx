import type { PropsWithChildren } from 'react';

import { supportEmail } from '@/lib/contact';

/** Frame for the terms and the privacy policy. */
export function LegalPage({
  title,
  updated,
  children,
}: PropsWithChildren<{ title: string; updated: string }>) {
  return (
    <article className="mx-auto max-w-2xl space-y-4 p-4 pb-28 text-gray-700 lg:p-8 [&_h2]:pt-4 [&_h2]:text-lg [&_h2]:font-medium [&_h2]:text-gray-900 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
      <h1 className="text-2xl font-medium text-gray-900">{title}</h1>
      <p className="rounded-xl bg-field-amber p-4 text-sm text-gray-900">
        Draft of {updated}. It has not had a legal review yet and may change.
      </p>
      {children}
      <h2>Contact</h2>
      <p>
        Email{' '}
        <a className="underline" href={`mailto:${supportEmail}`}>
          {supportEmail}
        </a>
        .
      </p>
    </article>
  );
}

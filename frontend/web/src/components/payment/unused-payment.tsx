'use client';

import { useSavedReference } from '@/lib/payments';

/** Tells someone whose page closed during payment that they need not pay again. */
export function UnusedPayment() {
  if (!useSavedReference()) return null;

  return (
    <p className="rounded-xl bg-field-green p-4 text-sm text-gray-900">
      You have a payment that is not used yet. If your result is gone, choose
      your file again. We will check that payment before asking for a new one.
    </p>
  );
}

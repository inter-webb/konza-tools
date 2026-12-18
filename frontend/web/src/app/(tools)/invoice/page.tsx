import type { Metadata } from 'next';

import { Invoice } from '@/tools/invoice/invoice';

export const metadata: Metadata = { title: 'Invoices & Receipts' };

export default function Page() {
  return <Invoice />;
}

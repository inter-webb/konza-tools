import type { Metadata } from 'next';

import { QrCode } from '@/tools/qr-code/qr-code';

export const metadata: Metadata = { title: 'QR Code' };

export default function Page() {
  return <QrCode />;
}

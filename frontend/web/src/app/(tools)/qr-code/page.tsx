import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { QrCode } from '@/tools/qr-code/qr-code';

export const metadata = toolMetadata('qr-code');

export default function Page() {
  return (
    <>
      <QrCode />
      <ToolGuide id="qr-code" />
    </>
  );
}

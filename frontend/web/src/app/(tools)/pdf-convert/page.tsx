import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { PDFConvert } from '@/tools/pdf-convert/pdf-convert';

export const metadata = toolMetadata('pdf-convert');

export default function Page() {
  return (
    <>
      <PDFConvert />
      <ToolGuide id="pdf-convert" />
    </>
  );
}

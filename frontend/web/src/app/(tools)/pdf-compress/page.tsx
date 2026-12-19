import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { PDFCompress } from '@/tools/pdf-compress/pdf-compress';

export const metadata = toolMetadata('pdf-compress');

export default function Page() {
  return (
    <>
      <PDFCompress />
      <ToolGuide id="pdf-compress" />
    </>
  );
}

import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { PDFMerge } from '@/tools/pdf-merge/pdf-merge';

export const metadata = toolMetadata('pdf-merge');

export default function Page() {
  return (
    <>
      <PDFMerge />
      <ToolGuide id="pdf-merge" />
    </>
  );
}

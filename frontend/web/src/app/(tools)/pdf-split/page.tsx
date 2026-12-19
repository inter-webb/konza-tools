import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { PDFSplit } from '@/tools/pdf-split/pdf-split';

export const metadata = toolMetadata('pdf-split');

export default function Page() {
  return (
    <>
      <PDFSplit />
      <ToolGuide id="pdf-split" />
    </>
  );
}

import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { TextExtractor } from '@/tools/text-extractor/text-extractor';

export const metadata = toolMetadata('text-extractor');

export default function Page() {
  return (
    <>
      <TextExtractor />
      <ToolGuide id="text-extractor" />
    </>
  );
}

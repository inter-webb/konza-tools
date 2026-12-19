import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { BackgroundRemoval } from '@/tools/background-removal/background-removal';

export const metadata = toolMetadata('background-removal');

export default function Page() {
  return (
    <>
      <BackgroundRemoval />
      <ToolGuide id="background-removal" />
    </>
  );
}

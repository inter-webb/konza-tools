import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { ImageResize } from '@/tools/image-resize/image-resize';

export const metadata = toolMetadata('image-resize');

export default function Page() {
  return (
    <>
      <ImageResize />
      <ToolGuide id="image-resize" />
    </>
  );
}

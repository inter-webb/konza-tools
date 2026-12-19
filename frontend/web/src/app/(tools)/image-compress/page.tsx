import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { ImageCompress } from '@/tools/image-compress/image-compress';

export const metadata = toolMetadata('image-compress');

export default function Page() {
  return (
    <>
      <ImageCompress />
      <ToolGuide id="image-compress" />
    </>
  );
}

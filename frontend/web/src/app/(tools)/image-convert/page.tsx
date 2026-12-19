import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { ImageConvert } from '@/tools/image-convert/image-convert';

export const metadata = toolMetadata('image-convert');

export default function Page() {
  return (
    <>
      <ImageConvert />
      <ToolGuide id="image-convert" />
    </>
  );
}

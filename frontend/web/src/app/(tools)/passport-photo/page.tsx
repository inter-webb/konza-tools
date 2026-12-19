import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { PassportPhoto } from '@/tools/passport-photo/passport-photo';

export const metadata = toolMetadata('passport-photo');

export default function Page() {
  return (
    <>
      <PassportPhoto />
      <ToolGuide id="passport-photo" />
    </>
  );
}

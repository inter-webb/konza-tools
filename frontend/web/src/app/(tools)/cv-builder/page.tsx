import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { CvBuilder } from '@/tools/cv-builder/cv-builder';

export const metadata = toolMetadata('cv-builder');

export default function Page() {
  return (
    <>
      <CvBuilder />
      <ToolGuide id="cv-builder" />
    </>
  );
}

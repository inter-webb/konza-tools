import { ToolGuide } from '@/components/tools/tool-guide';
import { toolMetadata } from '@/tools/guides';
import { Invoice } from '@/tools/invoice/invoice';

export const metadata = toolMetadata('invoice');

export default function Page() {
  return (
    <>
      <Invoice />
      <ToolGuide id="invoice" />
    </>
  );
}

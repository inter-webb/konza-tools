import type { Metadata } from 'next';

import { MaterialsEstimator } from '@/tools/materials-estimator/materials-estimator';

// Not for search engines until a quantity surveyor has checked the figures
export const metadata: Metadata = {
  title: 'Building Materials Estimator',
  robots: { index: false },
};

export default function Page() {
  return <MaterialsEstimator />;
}

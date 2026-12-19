import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/site';
import { listedTools } from '@/tools/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...listedTools.map(({ id }) => ({ url: `${siteUrl}/${id}` })),
  ];
}

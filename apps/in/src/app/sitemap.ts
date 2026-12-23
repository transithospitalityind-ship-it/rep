import type { MetadataRoute } from 'next';

/**
 * TRANSIT India sitemap — the production canonical URLs of www.transithospitality.in, published by
 * this app's own deployment (see the master plan, deployment chapter).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (url: string, priority: number) => ({ url, lastModified, changeFrequency: 'monthly' as const, priority });

  return [
    entry('https://www.transithospitality.in/', 1),
    entry('https://www.transithospitality.in/regions', 0.9),
    entry('https://www.transithospitality.in/enquiries', 0.9),
  ];
}

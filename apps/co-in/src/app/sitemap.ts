import type { MetadataRoute } from 'next';

/**
 * TRANSIT India Identity Gateway sitemap — the routes of www.transithospitality.co.in, published by the
 * independent TRANSIT India Identity Gateway deployment.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (url: string, priority: number) => ({ url, lastModified, changeFrequency: 'monthly' as const, priority });

  return [
    entry('https://www.transithospitality.co.in/', 0.5),
  ];
}

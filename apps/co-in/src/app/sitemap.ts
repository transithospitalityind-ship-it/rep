import type { MetadataRoute } from 'next';

/**
 * TRANSIT — the India identity gateway sitemap — the production canonical URLs of www.transithospitality.co.in, published by
 * this app's own deployment (see the master plan, deployment chapter).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (url: string, priority: number) => ({ url, lastModified, changeFrequency: 'monthly' as const, priority });

  return [
    entry('https://www.transithospitality.co.in/', 0.5),
  ];
}

import type { MetadataRoute } from 'next';

/**
 * TRANSIT Asia-Pacific sitemap — the production canonical URLs of www.transithospitality.asia, published by
 * this app's own deployment (see the master plan, deployment chapter).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (url: string, priority: number) => ({ url, lastModified, changeFrequency: 'monthly' as const, priority });

  return [
    entry('https://www.transithospitality.asia/', 1),
    entry('https://www.transithospitality.asia/partnerships', 0.9),
  ];
}

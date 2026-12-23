import type { MetadataRoute } from 'next';

/**
 * TRANSIT in Europe sitemap — the production canonical URLs of www.transithospitality.eu, published by
 * this app's own deployment (see the master plan, deployment chapter).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (url: string, priority: number) => ({ url, lastModified, changeFrequency: 'monthly' as const, priority });

  return [
    entry('https://www.transithospitality.eu/', 1),
    entry('https://www.transithospitality.eu/partnerships', 0.9),
  ];
}

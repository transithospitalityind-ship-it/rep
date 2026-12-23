import type { MetadataRoute } from 'next';

/**
 * Constellation sitemap — transithospitality.com routes only. Each regional
 * house publishes its own sitemap from its own deployment (see the master
 * plan, deployment chapter).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (url: string, priority: number) => ({ url, lastModified, changeFrequency: 'monthly' as const, priority });

  return [
    // Global house — transithospitality.com
    entry('https://transithospitality.com/engineering', 0.7),
    entry('https://transithospitality.com/house', 0.9),
  ];
}

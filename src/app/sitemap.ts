import type { MetadataRoute } from 'next';

/**
 * Constellation sitemap — production canonical URLs for every route of the
 * four houses built here. In independent per-domain deployment each house
 * serves only its own entries (see the master plan, deployment chapter);
 * the single deployable in review serves the complete map.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (url: string, priority: number) => ({ url, lastModified, changeFrequency: 'monthly' as const, priority });

  return [
    // Global house — transithospitality.com (single deployable in review)
    entry('https://transithospitality.com/engineering', 0.7),
    entry('https://transithospitality.com/house', 0.9),
    // TRANSIT India — transithospitality.in
    entry('https://www.transithospitality.in/', 1),
    entry('https://www.transithospitality.in/regions', 0.9),
    entry('https://www.transithospitality.in/enquiries', 0.9),
    // Asia-Pacific — transithospitality.asia
    entry('https://www.transithospitality.asia/', 1),
    entry('https://www.transithospitality.asia/partnerships', 0.9),
    // Europe — transithospitality.eu
    entry('https://www.transithospitality.eu/', 1),
    entry('https://www.transithospitality.eu/partnerships', 0.9),
    // Official India identity gateway — transithospitality.co.in
    entry('https://www.transithospitality.co.in/', 0.5),
  ];
}

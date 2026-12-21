import type { MetadataRoute } from 'next';

/**
 * Constellation robots — allow all public pages, keep the enquiry API and
 * preview internals out of indexes. Per-domain deployments mirror this file
 * with their own host (see the master plan, deployment chapter).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/data/'] }],
    sitemap: 'https://www.transithospitality.in/sitemap.xml',
  };
}

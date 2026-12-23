import type { MetadataRoute } from 'next';

/**
 * TRANSIT — the India identity gateway robots — allow all public pages, keep the enquiry API and
 * preview internals out of indexes. Mirrors the constellation pattern
 * with this deployment's own host (see the master plan, deployment chapter).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/data/'] }],
    sitemap: 'https://www.transithospitality.co.in/sitemap.xml',
  };
}

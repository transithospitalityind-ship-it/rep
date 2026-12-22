import type { MetadataRoute } from 'next';

/**
 * TRANSIT India Identity Gateway robots — allow all public pages, keep the enquiry API and
 * preview internals out of indexes. Served from the independent
 * TRANSIT India Identity Gateway deployment with its own sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/data/'] }],
    sitemap: 'https://www.transithospitality.co.in/sitemap.xml',
  };
}

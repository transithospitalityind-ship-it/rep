/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  transpilePackages: ['@transit/brand'],
  /**
   * Self-contained production output — `next build` emits .next/standalone
   * (server.js + traced production node_modules), used for deployment.
   * Local preview still runs with `next start`.
   */
  output: 'standalone',
  /**
   * TRANSIT security baseline — headers that cannot break the preview or
   * any regional deployment. Frame-ancestors / CSP policies are set at
   * the production edge per domain, not in this file.
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;

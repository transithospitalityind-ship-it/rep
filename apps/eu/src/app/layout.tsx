import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Fraunces, Inter } from 'next/font/google';
import './root.css';
import '@/sites/eu/site.css';

/**
 * transithospitality.eu — TRANSIT in Europe.
 *
 * A focused European overview and partnership destination: it presents the
 * operating standards of the house to European partners and is honest about
 * its foundations — TRANSIT is founded and operating from Bengaluru, India.
 * Nothing on this site asserts European operations, offices or endorsements.
 *
 * Fonts — Fraunces for display, Inter for text — are exposed as the CSS
 * variables --eu-display and --eu-text for site.css.
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--eu-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--eu-text',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.transithospitality.eu'),
  title: {
    template: '%s — TRANSIT Europe',
    default: 'TRANSIT in Europe — Hospitality & Property Management Standards',
  },
  description:
    'TRANSIT presents its hospitality, property and estate stewardship standards to European partners — a house founded and operating from Bengaluru, India, since 2024.',
};

export default function EuLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className={`eu-root ${fraunces.variable} ${inter.variable}`}>{children}</div>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Marcellus, Jost } from 'next/font/google';
import './root.css';
import '@/sites/asia/site.css';

/*
 * THE HORIZON type system — exposed to site.css as CSS variables.
 * Marcellus: an elegant titling serif for display headings and numerals.
 * Jost: a geometric sans for body text, eyebrows, labels and forms.
 */
const display = Marcellus({
  subsets: ['latin'],
  weight: '400',
  variable: '--asia-display',
  display: 'swap',
});

const sans = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--asia-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.transithospitality.asia'),
  title: {
    default: 'TRANSIT Asia-Pacific — Hospitality & Property Management, India-Rooted',
    template: '%s — TRANSIT Asia-Pacific',
  },
  description:
    'TRANSIT Asia-Pacific — an India-rooted hospitality, property and estate-stewardship house presenting its operating ecosystem to regional partners across Asia-Pacific.',
};

export default function AsiaLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className={`${display.variable} ${sans.variable} asia-root`}>{children}</div>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Newsreader, Mulish } from 'next/font/google';
import './root.css';
import '@/sites/in/site.css';

/**
 * TRANSIT INDIA — transithospitality.in
 * The India regional operating presence: three pages, seven confirmed
 * service cities, six operating pillars, one enquiry desk.
 * Display: Newsreader (400/500/600) · Text: Mulish (400/600/700)
 */
const inDisplay = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--in-display',
  display: 'swap',
});

const inText = Mulish({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--in-text',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.transithospitality.in'),
  title: {
    default: 'TRANSIT India — Hospitality, Property & Estate Stewardship',
    template: '%s — TRANSIT India',
  },
  description:
    'TRANSIT India — hospitality management, property management, facility management, housekeeping operations, corporate hospitality support and private estate management across seven confirmed Indian cities. The India address of TRANSIT — House of Hospitality.',
};

export default function IndiaLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className={`in-root ${inDisplay.variable} ${inText.variable}`}>
          {children}
        </div>
      </body>
    </html>
  );
}

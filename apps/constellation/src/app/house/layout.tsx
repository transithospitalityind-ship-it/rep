import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';
import '@/sites/house/site.css';

/**
 * THE HOUSE OF TRANSIT — a signature section of the global house
 * (transithospitality.com). One architectural hospitality-house
 * experience that introduces the six official TRANSIT domains without
 * disturbing the existing .com design system around it.
 *
 * Fonts — Fraunces display serif, Inter text, IBM Plex Mono figures —
 * are exposed to site.css as --hh-display / --hh-text / --hh-mono.
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--hh-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--hh-text',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--hh-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://transithospitality.com'),
  title: 'The House of Transit',
  description:
    'A HOUSE BUILT AROUND HOSPITALITY. A connected world of hospitality, property and estate stewardship — discover the six destinations through which TRANSIT brings its capabilities, regional perspectives and operating philosophy together.',
  alternates: { canonical: 'https://transithospitality.com/house' },
  openGraph: {
    title: 'The House of Transit — A House Built Around Hospitality',
    description:
      'Six destinations. Distinct perspectives. One enduring commitment to hospitality. Enter the digital ecosystem of TRANSIT.',
    url: 'https://transithospitality.com/house',
    siteName: 'TRANSIT',
    type: 'website',
  },
};

export default function HouseLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`house-root ${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      {children}
    </div>
  );
}

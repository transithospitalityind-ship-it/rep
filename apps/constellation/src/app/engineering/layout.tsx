import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';
import '@/sites/engineering/site.css';

/**
 * TRANSIT — Infrastructure Engineering (in-house division).
 *
 * THE INVISIBLE ENGINE: the engineering division beneath the TRANSIT
 * ecosystem — networks, platforms, security, observability, edge
 * systems and intelligence — presented as a drafting-room document.
 * A division page of the global house (transithospitality.com); it
 * makes no deployment claims and invents no infrastructure.
 *
 * Fonts — Space Grotesk display, Inter text, IBM Plex Mono figures —
 * are exposed to site.css as --eng-display / --eng-text / --eng-mono.
 */
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--eng-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--eng-text',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--eng-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://transithospitality.com'),
  title: 'Infrastructure Engineering',
  description:
    'The in-house engineering division of TRANSIT — networks, platforms, security, observability, edge systems and intelligence, engineered as one ecosystem for hospitality, property and estate operations.',
  alternates: { canonical: 'https://transithospitality.com/engineering' },
};

export default function EngineeringLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`eng-root ${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable}`}>
      {children}
    </div>
  );
}

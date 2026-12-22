import type { ReactNode } from 'react';
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google';
import './root.css';
import '@/sites/coin/site.css';

/**
 * The gateway's type: IBM Plex Serif for the house word, IBM Plex Sans for
 * text, IBM Plex Mono for the document furniture. Institutional, light.
 */
const regDisplay = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--reg-display',
  display: 'swap',
});

const regText = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--reg-text',
  display: 'swap',
});

const regMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--reg-mono',
  display: 'swap',
});

export default function CoInLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className={`${regDisplay.variable} ${regText.variable} ${regMono.variable} gw-root-frame`}>
          {children}
        </div>
      </body>
    </html>
  );
}

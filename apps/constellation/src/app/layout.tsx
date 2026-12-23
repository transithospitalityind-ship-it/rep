import type { Metadata } from 'next';
import './root.css';

export const metadata: Metadata = {
  title: {
    default: 'TRANSIT Constellation — One House, Many Addresses',
    template: '%s — TRANSIT',
  },
  description:
    'The TRANSIT constellation: six domains, one house. Global house, operating engine room, and the regional experiences for Europe, India, Asia-Pacific and the Indian corporate registry.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

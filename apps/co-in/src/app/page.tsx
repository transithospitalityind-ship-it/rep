import type { Metadata } from 'next';
import { BRAND } from '../brand/brand';
import '@/sites/coin/site.css';

/**
 * TRANSITHOSPITALITY.CO.IN — Official India Identity Gateway.
 *
 * Master blueprint: a protected, lightweight brand-identity page that routes
 * visitors to the verified official digital properties. It is NOT a second
 * India website: no service pages, no city pages, no navigation, no forms,
 * no personal data collection. Only verified information is displayed.
 */

export const metadata: Metadata = {
  metadataBase: new URL('https://www.transithospitality.co.in'),
  title: 'TRANSIT — The House of Hospitality · Official India Identity Gateway',
  description:
    'The official, protected India address of TRANSIT Hospitality Services. This identity gateway routes visitors to the verified official TRANSIT websites — the India regional website, the global headquarters and the specialist services site.',
  alternates: { canonical: 'https://www.transithospitality.co.in/' },
  robots: { index: true, follow: true },
};

/** Minimal emblem — a gold ring and the house initial. No seals, no endorsements. */
function GatewayEmblem() {
  return (
    <svg className="gw-emblem" viewBox="0 0 120 120" role="img" aria-label="TRANSIT emblem" width="120" height="120">
      <circle cx="60" cy="60" r="56" fill="none" stroke="#8C7442" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#8C7442" strokeWidth="0.75" opacity="0.55" />
      <circle cx="60" cy="60" r="3" fill="#8C7442" />
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fontFamily="var(--reg-display), 'IBM Plex Serif', Georgia, serif"
        fontSize="52"
        fontWeight="600"
        fill="#1C2433"
      >
        T
      </text>
    </svg>
  );
}

const DESTINATIONS = [
  {
    href: 'https://www.transithospitality.in/',
    title: 'Visit TRANSIT India',
    line: 'The India regional website — service regions, operations and the India enquiry desk.',
  },
  {
    href: 'https://transithospitality.com',
    title: 'Visit TRANSIT Global Headquarters',
    line: 'The global corporate house of TRANSIT — the single source of brand fact.',
  },
  {
    href: 'https://transithospitality.services',
    title: 'Explore TRANSIT Services',
    line: 'The specialist services website — capabilities, ecosystem and delivery.',
  },
];

export default function IdentityGatewayPage() {
  return (
    <div className="gw-root">
      <p className="gw-folio">OFFICIAL IDENTITY GATEWAY · TRANSITHOSPITALITY.CO.IN</p>

      <main className="gw-main" id="gw-main">
        <GatewayEmblem />

        <p className="gw-wordmark">{BRAND.name}</p>
        <p className="gw-descriptor">{BRAND.descriptor}</p>

        <h1 className="gw-title">TRANSIT — THE HOUSE OF HOSPITALITY</h1>
        <p className="gw-official">Official India digital presence.</p>

        <p className="gw-lede">
          This address is the protected official India identity of TRANSIT Hospitality Services. It is a
          brand-authenticity gateway, not a separate company or branch — it routes visitors to the verified
          official TRANSIT digital properties.
        </p>

        <nav className="gw-links" aria-label="Official TRANSIT destinations">
          {DESTINATIONS.map((d) => (
            <a key={d.href} className="gw-link" href={d.href} rel="noopener noreferrer">
              <span className="gw-link__title">{d.title}</span>
              <span className="gw-link__domain">{new URL(d.href).host}</span>
              <span className="gw-link__line">{d.line}</span>
            </a>
          ))}
        </nav>

        <p className="gw-contact">
          Verified business contact —{' '}
          <a href="mailto:info@transithospitality.com">info@transithospitality.com</a>
        </p>
      </main>

      <footer className="gw-foot">
        <span>© 2026 {BRAND.copyright}</span>
        <span>Official India identity gateway · transithospitality.co.in</span>
      </footer>
    </div>
  );
}

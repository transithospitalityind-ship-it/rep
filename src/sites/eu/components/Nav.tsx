import Link from 'next/link';
import { BRAND, Wordmark } from '@/brand/brand';

export type EuNavKey = 'overview' | 'partnerships';

/**
 * The navigation set of the Master Blueprint — focused and concise,
 * nothing else. GLOBAL HEADQUARTERS is the one external link.
 */
const EU_LINKS: ReadonlyArray<{
  key: EuNavKey | 'capabilities' | 'contact' | 'global';
  href: string;
  label: string;
  external?: boolean;
}> = [
  { key: 'overview', href: '/eu', label: 'EUROPEAN OVERVIEW' },
  { key: 'capabilities', href: '/eu#capabilities', label: 'CAPABILITIES' },
  { key: 'partnerships', href: '/eu/partnerships', label: 'PARTNERSHIPS' },
  { key: 'contact', href: '/eu/partnerships#enquiry', label: 'CONTACT' },
  { key: 'global', href: BRAND.globalHouse.url, label: 'GLOBAL HEADQUARTERS', external: true },
];

function ExtGlyph() {
  return (
    <svg
      className="eu-nav__ext"
      width="9"
      height="9"
      viewBox="0 0 9 9"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M1 8L8 1M2.5 1H8v5.5" />
    </svg>
  );
}

/** EuNav — the top bar of TRANSIT in Europe. Server component. */
export function EuNav({ active }: { active: EuNavKey }) {
  return (
    <header className="eu-nav">
      <a className="eu-skip" href="#eu-main">
        Skip to content
      </a>
      <div className="eu-shell eu-nav__bar">
        <Link className="eu-nav__brand" href="/eu" aria-label="TRANSIT in Europe — overview">
          <Wordmark />
        </Link>
        <nav className="eu-nav__links" aria-label="TRANSIT in Europe">
          {EU_LINKS.map((link) =>
            link.external ? (
              <a
                key={link.key}
                className="eu-nav__link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ExtGlyph />
              </a>
            ) : (
              <Link
                key={link.key}
                href={link.href}
                className="eu-nav__link"
                aria-current={link.key === active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}

export default EuNav;

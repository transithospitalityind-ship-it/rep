import Link from 'next/link';
import { Wordmark } from '@/brand/brand';

const LINKS = [
  { key: 'home', href: '/in', label: 'TRANSIT INDIA' },
  { key: 'regions', href: '/in/regions', label: 'SERVICE REGIONS & OPERATIONS' },
  { key: 'enquiries', href: '/in/enquiries', label: 'INDIA ENQUIRIES' },
] as const;

export type InNavKey = (typeof LINKS)[number]['key'];

/**
 * InNav — the masthead bar of TRANSIT INDIA.
 * Server component; the active page is passed by each page so the gold
 * underline renders without client-side routing state.
 */
export default function InNav({ active }: { active?: InNavKey }) {
  return (
    <header className="in-nav">
      <a className="in-skip" href="#in-main">
        Skip to content
      </a>
      <div className="in-nav__inner">
        <Link className="in-nav__brand" href="/in">
          <Wordmark />
        </Link>
        <nav className="in-nav__links" aria-label="TRANSIT India">
          {LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={`in-nav__link${active === link.key ? ' in-nav__link--active' : ''}`}
              aria-current={active === link.key ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

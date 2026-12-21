import Link from 'next/link';
import { Wordmark } from '@/brand/brand';

type NavItem = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
};

/**
 * The exact blueprint navigation set — nothing else.
 * Server component: the active section is passed down by each page,
 * so no client JS is required for the current-page marker.
 */
const SECTIONS: NavItem[] = [
  { id: 'overview', label: 'Regional overview', href: '/asia' },
  { id: 'capabilities', label: 'Our capabilities', href: '/asia#capabilities' },
  { id: 'partnerships', label: 'Partnerships', href: '/asia/partnerships' },
  { id: 'contact', label: 'Contact', href: '/asia/partnerships#enquiry' },
  { id: 'global', label: 'Global headquarters', href: 'https://transithospitality.com', external: true },
];

export type AsiaNavSection = 'overview' | 'partnerships';

export default function AsiaNav({ active }: { active?: AsiaNavSection }) {
  return (
    <header className="asia-header">
      <div className="asia-shell asia-nav__inner">
        <Link href="/asia" className="asia-nav__brand" aria-label="TRANSIT Asia-Pacific — regional overview">
          <Wordmark />
        </Link>
        <nav className="asia-nav" aria-label="Primary">
          <ul className="asia-nav__links">
            {SECTIONS.map((section) =>
              section.external ? (
                <li key={section.id}>
                  <a
                    className="asia-nav__link"
                    href={section.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {section.label}
                    <svg className="asia-nav__mark" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                      <path d="M 3 9 L 9 3 M 4.5 3 H 9 V 7.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </a>
                </li>
              ) : (
                <li key={section.id}>
                  <Link
                    href={section.href}
                    className="asia-nav__link"
                    aria-current={section.id === active ? 'page' : undefined}
                  >
                    {section.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

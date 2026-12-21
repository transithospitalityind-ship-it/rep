import Link from 'next/link';
import { BRAND, PILLARS, Wordmark } from '@/brand/brand';
import HorizonRule from '@/sites/asia/components/HorizonRule';

/**
 * The footer invariants of the house (DNA v2 §10): the wordmark and
 * descriptor, the house line, the four house pillars rendered in the
 * site's native physics, the site's own domain, exactly one external
 * link — the Global House — and the legal line.
 */
export default function AsiaFooter() {
  return (
    <footer className="asia-footer">
      <div className="asia-shell">
        <div className="asia-footer__top">
          <div className="asia-footer__brand">
            <Wordmark />
            <p className="asia-footer__houseline">{BRAND.houseLine}</p>
          </div>
          <nav className="asia-footer__pages" aria-label="Site">
            <Link href="/asia">Regional overview</Link>
            <Link href="/asia/partnerships">Regional partnerships</Link>
            <Link href="/asia/partnerships#enquiry">Enquiries</Link>
          </nav>
        </div>

        <div className="asia-footer__rule">
          <HorizonRule />
        </div>

        <ul className="asia-footer__pillars" aria-label="The four pillars of the house">
          {PILLARS.map((pillar) => (
            <li className="asia-pillar" key={pillar.n}>
              <span className="asia-pillar__n">{pillar.n}</span>
              <span className="asia-pillar__name">{pillar.name}</span>
              <span className="asia-pillar__line">{pillar.line}</span>
            </li>
          ))}
        </ul>

        <div className="asia-footer__meta">
          <p className="asia-footer__domain">transithospitality.asia</p>
          <a
            className="asia-footer__gh"
            href={BRAND.globalHouse.url}
            target="_blank"
            rel="noreferrer"
          >
            TRANSIT Global Headquarters — transithospitality.com
          </a>
          <p className="asia-footer__legal">© 2026 {BRAND.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

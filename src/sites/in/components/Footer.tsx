import Link from 'next/link';
import { BRAND, PILLARS, Wordmark } from '@/brand/brand';

const PAGES = [
  { no: '01', href: '/in', label: 'TRANSIT INDIA' },
  { no: '02', href: '/in/regions', label: 'SERVICE REGIONS & OPERATIONS' },
  { no: '03', href: '/in/enquiries', label: 'INDIA ENQUIRIES' },
] as const;

/**
 * InFooter — the stamped back page of TRANSIT INDIA.
 * Wordmark + descriptor, the house line, the four house pillars rendered as
 * ruled ledger entries, the three pages of this site, the single external
 * Global House link, then the domain line and copyright.
 */
export default function InFooter() {
  return (
    <footer className="in-footer">
      <div className="in-footer__inner">
        <div className="in-footer__head">
          <div className="in-footer__brandblock">
            <Wordmark />
            <p className="in-footer__house">{BRAND.houseLine}</p>
          </div>
          <div className="in-footer__cols">
            <nav className="in-footer__col" aria-label="TRANSIT India pages">
              <h2 className="in-footer__coltitle">The pages</h2>
              <ul className="in-footer__links">
                {PAGES.map((page) => (
                  <li key={page.no}>
                    <Link className="in-footer__link" href={page.href}>
                      <span className="in-footer__regno">{page.no}</span>
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="in-footer__col">
              <h2 className="in-footer__coltitle">The house</h2>
              <ul className="in-footer__links">
                <li>
                  <a
                    className="in-footer__link"
                    href={BRAND.globalHouse.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    TRANSIT Global Headquarters — {BRAND.globalHouse.domain}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="in-footer__pillarband">
          <h2 className="in-footer__coltitle" id="in-pillars-title">
            The four pillars of the house
          </h2>
          <ul className="in-footer__pillars" aria-labelledby="in-pillars-title">
            {PILLARS.map((pillar) => (
              <li key={pillar.n} className="in-pillar">
                <span className="in-pillar__stamp" aria-hidden="true">
                  {pillar.n}
                </span>
                <div>
                  <h3 className="in-pillar__name">{pillar.name}</h3>
                  <p className="in-pillar__line">{pillar.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="in-footer__legal">
          <p>transithospitality.in — the Indian address of the house</p>
          <p>© 2026 {BRAND.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

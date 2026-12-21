import Link from 'next/link';
import { BRAND, PILLARS, Wordmark } from '@/brand/brand';

const FOOTER_LINKS: ReadonlyArray<{ href: string; label: string }> = [
  { href: '/eu', label: 'European Overview' },
  { href: '/eu/partnerships', label: 'Partnerships & Enquiries' },
  { href: '/eu/partnerships#eu-privacy', label: 'Privacy and data handling' },
];

/** EuFooter — the ink footer of TRANSIT in Europe. Server component. */
export function EuFooter() {
  return (
    <footer className="eu-footer" aria-labelledby="eu-footer-title">
      <h2 className="eu-vh" id="eu-footer-title">
        TRANSIT in Europe
      </h2>

      <div className="eu-shell eu-footer__top">
        <div className="eu-footer__house">
          <Wordmark />
          <p className="eu-footer__houseline">{BRAND.houseLine}</p>
          <p className="eu-footer__domain">transithospitality.eu</p>
          <a
            className="eu-footer__global"
            href={BRAND.globalHouse.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            TRANSIT Global Headquarters — transithospitality.com
          </a>
        </div>

        <nav className="eu-footer__nav" aria-label="TRANSIT in Europe — pages">
          <h3 className="eu-footer__navhead">On this site</h3>
          <ul className="eu-footer__navlist">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link className="eu-footer__navlink" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="eu-shell eu-footer__pillars" aria-label="The four pillars of the house">
        {PILLARS.map((pillar) => (
          <article className="eu-pillar" key={pillar.n}>
            <span className="eu-pillar__numeral" aria-hidden="true">
              {pillar.n}
            </span>
            <h3 className="eu-pillar__name">{pillar.name}</h3>
            <p className="eu-pillar__line">{pillar.line}</p>
          </article>
        ))}
      </div>

      <div className="eu-shell eu-footer__legal">
        <p>© 2026 {BRAND.copyright}</p>
        <p>transithospitality.eu</p>
      </div>
    </footer>
  );
}

export default EuFooter;

import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, PILLARS, SIX_OPERATING_PILLARS } from '@/brand/brand';
import AsiaNav from '@/sites/asia/components/Nav';
import AsiaFooter from '@/sites/asia/components/Footer';
import AsiaCtaBand from '@/sites/asia/components/CtaBand';
import DawnHorizon from '@/sites/asia/components/DawnHorizon';
import HorizonRule from '@/sites/asia/components/HorizonRule';
import IndiaFoundationMark from '@/sites/asia/components/IndiaFoundationMark';

export const metadata: Metadata = {
  title: {
    absolute: 'TRANSIT Asia-Pacific — Hospitality & Property Management, India-Rooted',
  },
  description:
    'TRANSIT is an India-rooted hospitality, property and estate-stewardship house presenting its operating ecosystem to regional partners across Asia-Pacific. Operating in India today; regional relationships assessed honestly.',
  alternates: { canonical: 'https://www.transithospitality.asia' },
};

/* One Organization node, per DNA v2 — no LocalBusiness, no address, no telephone. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TRANSIT',
  url: 'https://www.transithospitality.asia',
  parentOrganization: 'https://transithospitality.com',
  slogan: BRAND.ownership,
  description:
    'TRANSIT is an India-rooted hospitality, property and estate-stewardship house presenting its operating ecosystem to regional partners across Asia-Pacific.',
};

const ESTABLISHED_GROUPS = [
  {
    n: PILLARS[0].n,
    name: PILLARS[0].name,
    line: 'Guest-facing service and operations — the daily care, conduct and service standards that define how a property feels to the people it receives.',
  },
  {
    n: PILLARS[1].n,
    name: PILLARS[1].name,
    line: 'Property and facility management — buildings, systems, engineering and grounds kept running to a written standard.',
  },
  {
    n: PILLARS[2].n,
    name: PILLARS[2].name,
    line: 'Staffing and protocol — recruitment, training and supervision that hold every shift to the house standard, with presence that stays discreet.',
  },
  {
    n: PILLARS[3].n,
    name: PILLARS[3].name,
    line: 'Estate and lifestyle stewardship — the grounds, details and personal service that define an estate and its daily life.',
  },
];

const STAFFING_TIERS = [
  {
    name: 'Standard',
    line: 'Dependable daily operations, run to the house baseline.',
  },
  {
    name: 'The House Standard',
    line: 'Elevated service and protocol for demanding residences, hotels and facilities.',
  },
  {
    name: 'Bespoke',
    line: 'An arrangement composed around one property and its owner, in detail.',
  },
];

const VISION_ROWS = [
  {
    name: 'Property owners',
    line: 'Owners of hotels, residences, estates and facilities seeking an operating ecosystem for their asset.',
  },
  {
    name: 'Hospitality groups',
    line: 'Operators exploring shared standards, staffing and operational partnership across properties.',
  },
  {
    name: 'Developers',
    line: 'Teams planning hospitality, residence or facility programmes that will need a considered operator.',
  },
  {
    name: 'Corporate establishments',
    line: 'Organisations seeking hospitality-grade facility, staffing and protocol support for campuses and workplaces.',
  },
  {
    name: 'Private estates',
    line: 'Families and stewards seeking discreet, accountable management of a private estate.',
  },
  {
    name: 'Investors',
    line: 'Partners evaluating the operating platform behind the house’s disciplines.',
  },
];

export default function AsiaOverviewPage() {
  return (
    <>
      <a className="asia-skip" href="#asia-main">Skip to content</a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AsiaNav active="overview" />

      <main id="asia-main" className="asia-main">
        {/* 1 — Regional introduction */}
        <section className="asia-hero" aria-labelledby="asia-hero-title">
          <div className="asia-shell">
            <DawnHorizon />
            <p className="asia-eyebrow asia-eyebrow--rule">TRANSIT ACROSS ASIA-PACIFIC</p>
            <p className="asia-hero__houseline">{BRAND.houseLine}</p>
            <h1 className="asia-h1" id="asia-hero-title">TRANSIT Asia-Pacific</h1>
            <p className="asia-hero__lede">
              TRANSIT is an India-rooted hospitality, property and estate-stewardship house
              presenting its operating ecosystem to regional partners across Asia-Pacific.
            </p>
            <p className="asia-ownership">{BRAND.ownership}</p>
            <div className="asia-hero__actions">
              <Link className="asia-btn asia-btn--solid" href="/asia/partnerships">
                Explore a partnership
              </Link>
              <Link className="asia-btn asia-btn--ghost" href="/asia/partnerships#enquiry">
                Contact TRANSIT
              </Link>
            </div>
          </div>
        </section>

        <HorizonRule warm />

        {/* 2 — Operating philosophy */}
        <section className="asia-section" aria-labelledby="asia-philosophy-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">Operating philosophy</p>
              <h2 className="asia-h2" id="asia-philosophy-title">One arrangement, three parts</h2>
              <p className="asia-lede">
                The philosophy behind every TRANSIT engagement is stated in one sentence and held
                to honestly.
              </p>
            </div>
            <div className="asia-clauses">
              <div className="asia-clause">
                <span className="asia-clause__n" aria-hidden="true">01</span>
                <p className="asia-clause__text">The owner provides the asset.</p>
              </div>
              <div className="asia-clause">
                <span className="asia-clause__n" aria-hidden="true">02</span>
                <p className="asia-clause__text">TRANSIT provides the operating ecosystem.</p>
              </div>
              <div className="asia-clause">
                <span className="asia-clause__n" aria-hidden="true">03</span>
                <p className="asia-clause__text">The guest experiences the result.</p>
              </div>
            </div>
            <div className="asia-prose">
              <p>
                Every engagement begins with an owner’s asset — a hotel, a residence, an estate or a
                facility — and an expectation that it will be run with care. TRANSIT builds the
                operating ecosystem around that asset: the people, the disciplines and the written
                standards that keep a property running and its guests genuinely cared for.
                Ownership stays with the owner; the operating weight is carried by the house.
              </p>
              <p>
                The guest experiences only the result — a building that works, a service that feels
                effortless, a stay remembered for the right reasons. That is what TRANSIT presents
                to partners across Asia-Pacific: not a promise of coverage, but a way of working,
                practised where the house operates and offered wherever an engagement is formally
                confirmed.
              </p>
            </div>
          </div>
        </section>

        <HorizonRule />

        {/* 3 — Company overview */}
        <section className="asia-section asia-section--band" aria-labelledby="asia-overview-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">Company overview</p>
              <h2 className="asia-h2" id="asia-overview-title">The house, as it stands</h2>
              <p className="asia-lede">
                TRANSIT is a founder-led hospitality, property and estate-stewardship house,
                founded and operating from Bengaluru since 2024. It is led by its founder,
                Mr Gopal Raj (Founder/Director), and works to one conviction — that an asset, in
                the right operating hands, becomes an experience.
              </p>
            </div>

            <h3 className="asia-subhead">The four disciplines of the house</h3>
            <ul className="asia-pillars-grid" aria-label="The four disciplines of the house">
              {PILLARS.map((pillar) => (
                <li className="asia-pillar" key={pillar.n}>
                  <span className="asia-pillar__n">{pillar.n}</span>
                  <span className="asia-pillar__name">{pillar.name}</span>
                  <span className="asia-pillar__line">{pillar.line}</span>
                </li>
              ))}
            </ul>

            <h3 className="asia-subhead">Staffing tiers</h3>
            <ul className="asia-tiers" aria-label="Staffing tiers">
              {STAFFING_TIERS.map((tier) => (
                <li className="asia-tier" key={tier.name}>
                  <h4 className="asia-tier__name">{tier.name}</h4>
                  <p className="asia-tier__line">{tier.line}</p>
                </li>
              ))}
            </ul>
            <p className="asia-note">
              The staffing tier for an engagement is set per property and confirmed in writing.
            </p>
          </div>
        </section>

        <HorizonRule />

        {/* 4 — The six operating pillars (nav anchor: #capabilities) */}
        <section className="asia-section" id="capabilities" aria-labelledby="asia-capabilities-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">Regional capability architecture</p>
              <h2 className="asia-h2" id="asia-capabilities-title">The six operating pillars</h2>
              <p className="asia-lede">
                The house’s capability architecture is organised into six operating pillars, stated
                verbatim and in order. Together they describe how TRANSIT builds and runs an
                operating ecosystem for a property placed in its care.
              </p>
            </div>
            <ul className="asia-rows" aria-label="The six operating pillars">
              {SIX_OPERATING_PILLARS.map((pillar) => (
                <li className="asia-row" key={pillar.n}>
                  <span className="asia-row__n" aria-hidden="true">{pillar.n}</span>
                  <div className="asia-row__body">
                    <h3 className="asia-row__name">{pillar.name}</h3>
                    <p className="asia-row__line">{pillar.line}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="asia-note">
              Capabilities are deployed per property requirement and confirmed during the enquiry
              process — no pillar is presented as live in any specific city or country.
            </p>
          </div>
        </section>

        <HorizonRule />

        {/* 5 — Hospitality and property-management capabilities */}
        <section className="asia-section asia-section--band" aria-labelledby="asia-services-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">Established services</p>
              <h2 className="asia-h2" id="asia-services-title">
                Hospitality and property-management capabilities
              </h2>
              <p className="asia-lede">
                The four disciplines of the house are established services, operating in India
                today through the Bengaluru operating headquarters. Each engagement draws on the
                group of disciplines the property requires.
              </p>
            </div>
            <ul className="asia-rows" aria-label="Established capability groups">
              {ESTABLISHED_GROUPS.map((group) => (
                <li className="asia-row" key={group.n}>
                  <span className="asia-row__n" aria-hidden="true">{group.n}</span>
                  <div className="asia-row__body">
                    <h3 className="asia-row__name">{group.name}</h3>
                    <p className="asia-row__line">{group.line}</p>
                  </div>
                  <span className="asia-row__tag">Established · India</span>
                </li>
              ))}
            </ul>
            <p className="asia-note">
              Service scope is set per property and confirmed in writing during the enquiry process.
            </p>
          </div>
        </section>

        <HorizonRule />

        {/* 6 — India: the confirmed operating foundation */}
        <section className="asia-section" aria-labelledby="asia-india-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">The honest position</p>
              <h2 className="asia-h2" id="asia-india-title">India: the confirmed operating foundation</h2>
            </div>
            <blockquote className="asia-quote">
              <p className="asia-quote__text">
                “TRANSIT has no local tax registration, entity or operating infrastructure outside
                India at present; every market is entered only after entity, employment-law,
                immigration, tax, insurance, data-protection and supplier review.”
              </p>
              <cite className="asia-quote__cite">As stated by the global house — transithospitality.com</cite>
            </blockquote>
            <div className="asia-india">
              <div className="asia-prose">
                <p>
                  TRANSIT operates in India today. The house was founded there, runs from Bengaluru,
                  and delivers its established services — hospitality, property and facility,
                  staffing and protocol, estate and lifestyle — across the country it knows.
                </p>
                <p>
                  This site is a regional introduction to that house for partners across
                  Asia-Pacific. It is not an announcement of regional operations — nothing outside
                  India is operating.
                </p>
              </div>
              <IndiaFoundationMark />
            </div>
          </div>
        </section>

        <HorizonRule />

        {/* 7 — Regional partnership vision */}
        <section className="asia-section asia-section--band" aria-labelledby="asia-vision-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">The future, stated plainly</p>
              <h2 className="asia-h2" id="asia-vision-title">Regional partnership vision</h2>
              <p className="asia-lede">
                Nothing outside India is operating today. What TRANSIT brings to the region is a
                defined way of working — and an openness to the relationships that could carry it,
                each one assessed honestly before anything is promised.
              </p>
            </div>
            <ul className="asia-rows" aria-label="Regional relationships TRANSIT is open to">
              {VISION_ROWS.map((row) => (
                <li className="asia-row" key={row.name}>
                  <span className="asia-row__n" aria-hidden="true">—</span>
                  <div className="asia-row__body">
                    <h3 className="asia-row__name">{row.name}</h3>
                    <p className="asia-row__line">{row.line}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="asia-note">
              Every market is entered only after entity, employment-law, immigration, tax,
              insurance, data-protection and supplier review. No market is claimed before that
              review is complete, and no expansion dates are offered.
            </p>
          </div>
        </section>

        <HorizonRule />

        {/* 8 — Global headquarters */}
        <section className="asia-section" aria-labelledby="asia-hq-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">The wider house</p>
              <h2 className="asia-h2" id="asia-hq-title">Global headquarters</h2>
              <p className="asia-lede">
                The global house of TRANSIT — its stated positions, its addresses and the policy
                quoted on this page — is presented by TRANSIT Global Headquarters. The confirmed
                India presence of the house is presented at transithospitality.in.
              </p>
            </div>
            <a
              className="asia-hq__link"
              href={BRAND.globalHouse.url}
              target="_blank"
              rel="noreferrer"
            >
              TRANSIT Global Headquarters — transithospitality.com
              <svg className="asia-hq__mark" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
                <path d="M 3.5 10.5 L 10.5 3.5 M 5 3.5 H 10.5 V 9" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
          </div>
        </section>

        <AsiaCtaBand />
      </main>

      <AsiaFooter />
    </>
  );
}

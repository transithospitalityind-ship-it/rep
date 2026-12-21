import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, PILLARS, SIX_OPERATING_PILLARS } from '@/brand/brand';
import { EuFrame } from '@/sites/eu/components/Frame';

export const metadata: Metadata = {
  title: 'European Overview',
  description:
    'TRANSIT — a hospitality, property and estate stewardship house founded and operating from Bengaluru, India, since 2024 — presents its operating standards to European partners. An introduction and partnership destination, honest about its foundations.',
  alternates: { canonical: 'https://www.transithospitality.eu/' },
};

/** One honest Organization node — no venue, contact or place-of-business types. */
const euOrganizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TRANSIT',
  url: 'https://www.transithospitality.eu',
  parentOrganization: {
    '@type': 'Organization',
    name: 'TRANSIT',
    url: 'https://transithospitality.com',
  },
  slogan: BRAND.ownership,
  description:
    'TRANSIT is a hospitality, property and estate stewardship house founded and operating from Bengaluru, India. This site presents its operating standards to European partners; it is an introduction and partnership destination, not evidence of European operations.',
};

/** The four house pillar groups, summarised as established services in India. */
const ESTABLISHED_ROWS = [
  {
    n: PILLARS[0].n,
    name: PILLARS[0].name,
    line: 'The craft of being cared for — guest service and resident care run to one written standard, end to end.',
  },
  {
    n: PILLARS[1].n,
    name: PILLARS[1].name,
    line: 'Everything running, nothing heard — buildings, systems and grounds managed to a written standard, with the work visible to the owner.',
  },
  {
    n: PILLARS[2].n,
    name: PILLARS[2].name,
    line: 'Presence with discretion — people recruited, vetted, trained and held to the house protocol.',
  },
  {
    n: PILLARS[3].n,
    name: PILLARS[3].name,
    line: 'The details that define an estate — the finishing disciplines that keep a private property at its best.',
  },
];

/** Who TRANSIT seeks to meet in Europe — ruled rows, no dates, no countries. */
const PERSPECTIVES: ReadonlyArray<{ name: string; line: string }> = [
  {
    name: 'Hospitality groups',
    line: 'Owners and operators of hotels and guest properties, considering an operating partner for the hospitality disciplines of the house.',
  },
  {
    name: 'Hotel and property owners',
    line: 'Proprietors of individual assets who want their property run to a written standard, with named accountability.',
  },
  {
    name: 'Developers',
    line: 'Teams bringing hospitality or residential projects towards market, thinking about operations before opening day.',
  },
  {
    name: 'Corporate organisations',
    line: 'Enterprises with portfolios, campuses or workplace hospitality to run, looking for one accountable operating partner.',
  },
  {
    name: 'Consultants and partners',
    line: 'Advisors and specialist firms who guide owners on operations, and who wish to know the house and its standards first-hand.',
  },
  {
    name: 'Private estate owners',
    line: 'Custodians of private residences and estates, seeking discreet, protocol-led stewardship of the details that define an estate.',
  },
];

function ArrowGlyph() {
  return (
    <svg
      className="eu-btn__arrow"
      width="14"
      height="10"
      viewBox="0 0 14 10"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M0.5 5H13M9 1l4 4-4 4" />
    </svg>
  );
}

function ExtGlyph() {
  return (
    <svg
      className="eu-band__ext"
      width="11"
      height="11"
      viewBox="0 0 11 11"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M1 10L10 1M3 1h7v7" />
    </svg>
  );
}

/** A quiet engraved roundel at the hero margin. Decorative. */
function RoundelGlyph() {
  return (
    <svg className="eu-mark" viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <circle className="eu-mark__ring" cx="80" cy="80" r="76" />
      <circle className="eu-mark__ring eu-mark__ring--inner" cx="80" cy="80" r="58" />
      <text className="eu-mark__letter" x="80" y="80" textAnchor="middle" dominantBaseline="central">
        T
      </text>
      <circle className="eu-mark__dot" cx="80" cy="124" r="2.5" />
    </svg>
  );
}

export default function EuropeanOverviewPage() {
  return (
    <EuFrame active="overview" rail="European Overview — India operating foundation">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(euOrganizationJsonLd) }}
      />

      {/* 1 — European regional introduction */}
      <section className="eu-hero" aria-labelledby="eu-hero-title">
        <div className="eu-shell eu-hero__inner">
          <div className="eu-hero__main">
            <p className="eu-hero__eyebrow">TRANSIT IN EUROPE</p>
            <p className="eu-hero__houseline">{BRAND.houseLine}</p>
            <h1 className="eu-hero__title" id="eu-hero-title">
              TRANSIT <em>in Europe</em>.
            </h1>
            <p className="eu-hero__lede">
              TRANSIT presents its operating standards to European hospitality, property and
              business partners — a credible international counterpart, honest about its
              foundations.
            </p>
            <div className="eu-hero__own">
              <span className="eu-hero__ownlabel">The ownership philosophy</span>
              <p>“{BRAND.ownership}”</p>
            </div>
            <div className="eu-hero__actions">
              <Link className="eu-btn eu-btn--solid" href="/eu/partnerships">
                DISCUSS A PARTNERSHIP
                <ArrowGlyph />
              </Link>
              <Link className="eu-btn eu-btn--ghost" href="/eu/partnerships#enquiry">
                CONTACT TRANSIT
                <ArrowGlyph />
              </Link>
            </div>
          </div>
          <div className="eu-hero__margin">
            <RoundelGlyph />
          </div>
        </div>
      </section>

      {/* 2 — About TRANSIT */}
      <section className="eu-section" id="eu-about" aria-labelledby="eu-about-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            01
          </span>
          <h2 className="eu-chapter__title" id="eu-about-title">
            A house of hospitality, property and estate stewardship
          </h2>
          <div className="eu-prose">
            <p>
              TRANSIT runs properties for their owners — the operations, the people and the
              standard of care. The house is founder-led, and everything it does proceeds from the
              same ownership philosophy: the asset belongs to the owner; the operating ecosystem
              belongs to TRANSIT; the experience belongs to the guest.
            </p>
          </div>
          <dl className="eu-facts">
            <div className="eu-facts__item">
              <dt className="eu-facts__term">The house</dt>
              <dd className="eu-facts__desc">
                Hospitality, property and estate stewardship — a single house, run to written
                standards.
              </dd>
            </div>
            <div className="eu-facts__item">
              <dt className="eu-facts__term">Foundation</dt>
              <dd className="eu-facts__desc">
                Founded and operating from Bengaluru, India, since 2024 — the operating
                headquarters of the house.
              </dd>
            </div>
            <div className="eu-facts__item">
              <dt className="eu-facts__term">Leadership</dt>
              <dd className="eu-facts__desc">Founder-led — Mr Gopal Raj, Founder/Director.</dd>
            </div>
            <div className="eu-facts__item">
              <dt className="eu-facts__term">Service disciplines</dt>
              <dd className="eu-facts__desc">
                Twelve service disciplines, organised in four groups aligned to the four pillars of
                the house.
              </dd>
            </div>
            <div className="eu-facts__item">
              <dt className="eu-facts__term">Staffing tiers</dt>
              <dd className="eu-facts__desc">
                Three tiers of service staffing — Standard, The House Standard and Bespoke.
              </dd>
            </div>
          </dl>
          <p className="eu-subkicker">The four pillars of the house</p>
          <div className="eu-house">
            {PILLARS.map((pillar) => (
              <article className="eu-house__item" key={pillar.n}>
                <span className="eu-house__numeral" aria-hidden="true">
                  {pillar.n}
                </span>
                <h3 className="eu-house__name">{pillar.name}</h3>
                <p className="eu-house__line">{pillar.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Operating philosophy */}
      <section className="eu-section" id="eu-philosophy" aria-labelledby="eu-philosophy-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            02
          </span>
          <h2 className="eu-chapter__title" id="eu-philosophy-title">
            Operating philosophy
          </h2>
          <figure className="eu-quote">
            <blockquote className="eu-quote__text">
              <p>“{BRAND.ownership}”</p>
            </blockquote>
          </figure>
          <div className="eu-prose">
            <p>
              The line is professional at its core. An asset is run to a written standard:
              buildings, systems and grounds kept in order; people recruited, trained and held to
              protocol; guests and residents received with care. Professionalism is what makes
              that repeatable — stated expectations, prepared teams, and a service that is the same
              on a quiet day as on a full house.
            </p>
            <p>
              Operational accountability gives the owner visibility: work is organised, supervised
              and reported, so the state of a property is known rather than assumed. Service
              quality is treated as a discipline rather than a slogan. Respect for people and
              property governs how teams conduct themselves in someone else&rsquo;s asset. And
              responsible business practice — lawful employment, honest administration, care for
              safety and for data — is the condition of the house&rsquo;s work, in India and in
              every market it may one day enter.
            </p>
          </div>
        </div>
      </section>

      {/* 4 — The six operating pillars (nav CAPABILITIES anchors here) */}
      <section className="eu-section" id="capabilities" aria-labelledby="eu-capabilities-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            03
          </span>
          <h2 className="eu-chapter__title" id="eu-capabilities-title">
            The six operating pillars
          </h2>
          <ol className="eu-rows">
            {SIX_OPERATING_PILLARS.map((pillar) => (
              <li className="eu-rows__row" key={pillar.n}>
                <span className="eu-rows__index" aria-hidden="true">
                  {pillar.n}
                </span>
                <div className="eu-rows__body">
                  <h3 className="eu-rows__name">{pillar.name}</h3>
                  <p className="eu-rows__line">{pillar.line}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="eu-note">
            <span className="eu-note__label">Deployment</span>
            These capabilities are deployed per property requirement and confirmed during the
            enquiry process.
          </p>
        </div>
      </section>

      {/* 5 — Established capabilities, separated from future opportunities */}
      <section className="eu-section" id="eu-established" aria-labelledby="eu-established-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            04
          </span>
          <h2 className="eu-chapter__title" id="eu-established-title">
            Hospitality and property-management capabilities
          </h2>
          <div className="eu-prose">
            <p>
              The four groups of the house are established in India, where TRANSIT operates today —
              from hotel and guest operations to the management of buildings, people, kitchens and
              brand presence. Summarised, they stand as follows.
            </p>
          </div>
          <ol className="eu-rows">
            {ESTABLISHED_ROWS.map((row) => (
              <li className="eu-rows__row eu-rows__row--tagged" key={row.n}>
                <span className="eu-rows__index" aria-hidden="true">
                  {row.n}
                </span>
                <div className="eu-rows__body">
                  <h3 className="eu-rows__name">{row.name}</h3>
                  <p className="eu-rows__line">{row.line}</p>
                </div>
                <span className="eu-rows__tag">Established · India</span>
              </li>
            ))}
          </ol>
          <div className="eu-split">
            <div className="eu-split__col eu-split__col--established">
              <p className="eu-split__stamp">Established</p>
              <h3 className="eu-split__title">Operating in India today</h3>
              <p className="eu-split__text">
                The capability groups above are in service in India, run from the Bengaluru
                operating headquarters, across hotels, residences, corporate campuses and private
                estates.
              </p>
            </div>
            <div className="eu-split__col eu-split__col--future">
              <p className="eu-split__stamp">Future opportunities</p>
              <h3 className="eu-split__title">Europe, by review — not yet</h3>
              <p className="eu-split__text">
                TRANSIT takes on no engagement outside India before entity, employment-law,
                immigration, tax, insurance, data-protection and supplier review are complete.
                European deployment of these capabilities is therefore a subject for the
                partnership conversation — not a service offered today.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — Company background & the India operating foundation */}
      <section className="eu-section" id="eu-foundation" aria-labelledby="eu-foundation-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            05
          </span>
          <h2 className="eu-chapter__title" id="eu-foundation-title">
            Company background — the India operating foundation
          </h2>
          <figure className="eu-quote">
            <blockquote className="eu-quote__text">
              <p>
                &ldquo;TRANSIT has no local tax registration, entity or operating infrastructure
                outside India at present; every market is entered only after entity,
                employment-law, immigration, tax, insurance, data-protection and supplier
                review.&rdquo;
              </p>
            </blockquote>
            <figcaption className="eu-quote__cite">
              As stated by the global house — transithospitality.com
            </figcaption>
          </figure>
          <div className="eu-prose">
            <p>
              This European site is an introduction and a partnership destination. It sets out the
              standards of the house and the terms on which TRANSIT meets European partners; it is
              not evidence of European operations, and nothing on it should be read as an office,
              an entity or an endorsement in Europe.
            </p>
          </div>
        </div>
      </section>

      {/* 7 — International partnership perspective */}
      <section className="eu-section" id="eu-perspective" aria-labelledby="eu-perspective-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            06
          </span>
          <h2 className="eu-chapter__title" id="eu-perspective-title">
            Who TRANSIT seeks to meet in Europe
          </h2>
          <ol className="eu-rows">
            {PERSPECTIVES.map((row, index) => (
              <li className="eu-rows__row" key={row.name}>
                <span className="eu-rows__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="eu-rows__body">
                  <h3 className="eu-rows__name">{row.name}</h3>
                  <p className="eu-rows__line">{row.line}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="eu-note">
            <span className="eu-note__label">Beginnings</span>
            Every relationship begins with the reviews named above — entity, employment-law,
            immigration, tax, insurance, data-protection and supplier — and no conversation
            commits the house to a market, a date or a country.
          </p>
        </div>
      </section>

      {/* 8 — Global headquarters link */}
      <section className="eu-band" id="eu-global" aria-labelledby="eu-global-title">
        <div className="eu-shell eu-band__inner">
          <p className="eu-band__kicker">Global headquarters</p>
          <h2 className="eu-band__title" id="eu-global-title">
            The complete record of the house.
          </h2>
          <p className="eu-band__text">
            TRANSIT is presented to Europe from its India operating foundation. The full record of
            the house — its standards, its disciplines and its ownership philosophy — stands at the
            global site.
          </p>
          <a
            className="eu-band__global"
            href={BRAND.globalHouse.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            TRANSIT Global Headquarters — transithospitality.com
            <ExtGlyph />
          </a>
          <div className="eu-band__actions">
            <Link className="eu-btn eu-btn--band" href="/eu/partnerships">
              DISCUSS A PARTNERSHIP
              <ArrowGlyph />
            </Link>
          </div>
        </div>
      </section>
    </EuFrame>
  );
}

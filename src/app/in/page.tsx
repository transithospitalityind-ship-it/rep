import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, PILLARS, SIX_OPERATING_PILLARS } from '@/brand/brand';
import InNav from '@/sites/in/components/Nav';
import InFooter from '@/sites/in/components/Footer';
import ShiftClock from '@/sites/in/components/ShiftClock';

export const metadata: Metadata = {
  title: { absolute: 'TRANSIT India — Hospitality, Property & Estate Stewardship' },
  description:
    'Hospitality, property and estate stewardship across India — hotels, corporate campuses, premium residences and private estates run on one operating standard. Operating headquarters Bengaluru, est. 2024; seven confirmed service cities. transithospitality.in.',
  alternates: { canonical: 'https://www.transithospitality.in/' },
};

/** The seven confirmed Indian service cities — plain City names for areaServed. */
const AREA_SERVED = [
  'Bengaluru',
  'Mumbai',
  'Delhi',
  'Noida',
  'Gurugram',
  'Chennai',
  'Hyderabad',
] as const;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TRANSIT',
  url: 'https://www.transithospitality.in',
  parentOrganization: 'https://transithospitality.com',
  slogan: 'The people behind exceptional experiences.',
  email: 'info@transithospitality.com',
  areaServed: AREA_SERVED,
};

/* The four house capability groups, summarised from PILLARS with one
   restrained expansion sentence each — capability statements only. */
const GROUP_NOTES: Record<(typeof PILLARS)[number]['n'], string> = {
  I: 'The guest-facing craft of the house — service culture, protocol and the daily practice of care.',
  II: 'The engineered estate — engineering, maintenance, housekeeping and grounds, kept to written routines.',
  III: 'The people discipline — recruitment, verification, training and the conduct of a well-kept house.',
  IV: 'The close care of private residences and estates — the details that define an address.',
};

export default function IndiaHomePage() {
  return (
    <>
      <InNav active="home" />
      <main id="in-main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />

        {/* 1 · Hero */}
        <section className="in-hero" aria-labelledby="in-hero-title">
          <div className="in-hero__inner">
            <div className="in-hero__text">
              <p className="in-hero__overline">TRANSIT IN INDIA</p>
              <p className="in-hero__house">{BRAND.houseLine}</p>
              <h1 className="in-hero__title" id="in-hero-title">
                The operating ecosystem for India&rsquo;s properties.
              </h1>
              <p className="in-hero__lede">{BRAND.ownership}</p>
              <div className="in-hero__actions">
                <Link className="in-btn in-btn--solid" href="/in/enquiries">
                  Enquire with TRANSIT India
                </Link>
                <Link className="in-btn in-btn--ghost" href="/in/enquiries#enquiry-form">
                  Discuss a property requirement
                </Link>
              </div>
            </div>
            <aside className="in-hero__clockcard">
              <ShiftClock />
            </aside>
          </div>
        </section>

        {/* 2 · India, as the house sees it */}
        <section className="in-section" aria-labelledby="in-india-title">
          <div className="in-sectionhead">
            <span className="in-sectionhead__no" aria-hidden="true">
              01
            </span>
            <h2 id="in-india-title">India, as the house sees it</h2>
          </div>
          <div className="in-prose">
            <p>
              TRANSIT is a founder-led house of hospitality, property and estate stewardship. Its
              Indian operations are led from Bengaluru — the operating headquarters, established in
              2024 — and its confirmed service areas today are seven cities: Bengaluru, Mumbai,
              Delhi, Noida, Gurugram, Chennai and Hyderabad.
            </p>
            <p>
              The work is hospitality in the widest sense: hotels and guest operations, corporate
              and institutional facilities, premium residences and private estates — run to written
              standards, kept by trained people, recorded in reports the owner can read.
            </p>
            <p>
              TRANSIT does not promise a city it has not confirmed, and does not describe a
              deployment it has not made. What is stated here is what stands: an operating
              ecosystem, built in India, open for enquiry.
            </p>
          </div>
        </section>

        {/* 3 · The operating philosophy */}
        <section className="in-section" aria-labelledby="in-philosophy-title">
          <div className="in-sectionhead">
            <span className="in-sectionhead__no" aria-hidden="true">
              02
            </span>
            <h2 id="in-philosophy-title">The operating philosophy</h2>
          </div>
          <div className="in-prose">
            <p>
              Every engagement begins with an owner and an asset. The owner holds the property and
              the ambition for it; TRANSIT builds the operating ecosystem around it — the people,
              the standards, the systems and the reporting that make an asset run.
            </p>
            <p>
              The measure of the ecosystem is the guest&rsquo;s experience: a door that opens
              smoothly, a room that is ready, a meal that arrives as expected. Operations are judged
              by that result — and by the records that show how it was achieved.
            </p>
          </div>
        </section>

        {/* 4 · India service capabilities */}
        <div className="in-band">
          <section className="in-section" aria-labelledby="in-capabilities-title">
            <div className="in-sectionhead">
              <span className="in-sectionhead__no" aria-hidden="true">
                03
              </span>
              <h2 id="in-capabilities-title">India service capabilities</h2>
              <p>The house&rsquo;s capabilities are organised in four groups.</p>
            </div>
            <ul className="in-groups">
              {PILLARS.map((group) => (
                <li key={group.n} className="in-group">
                  <span className="in-group__no" aria-hidden="true">
                    {group.n}
                  </span>
                  <div className="in-group__body">
                    <h3 className="in-group__name">{group.name}</h3>
                    <p className="in-group__line">{group.line}</p>
                    <p className="in-group__note">{GROUP_NOTES[group.n]}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="in-note">
              Specialist detail — the twelve service disciplines behind these groups — is catalogued
              on the specialist services site:{' '}
              <a href={BRAND.engineRoom.url} target="_blank" rel="noopener noreferrer">
                TRANSIT Services — the specialist services site
              </a>
              .
            </p>
          </section>
        </div>

        {/* 5 · The six operating pillars */}
        <section className="in-section" aria-labelledby="in-sixpillars-title">
          <div className="in-sectionhead">
            <span className="in-sectionhead__no" aria-hidden="true">
              04
            </span>
            <h2 id="in-sixpillars-title">The six operating pillars</h2>
            <p>The operating architecture of TRANSIT INDIA — six pillars, one standard.</p>
          </div>
          <ol className="in-pillars">
            {SIX_OPERATING_PILLARS.map((pillar) => (
              <li key={pillar.n} className="in-pillars__cell">
                <span className="in-pillars__no" aria-hidden="true">
                  {pillar.n}
                </span>
                <div>
                  <h3 className="in-pillars__name">{pillar.name}</h3>
                  <p className="in-pillars__line">{pillar.line}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link className="in-entry" href="/in/regions">
            <span className="in-entry__no" aria-hidden="true">
              →
            </span>
            <span className="in-entry__body">
              <span className="in-entry__title">Service Regions &amp; Operations</span>
              <span className="in-entry__scope">
                The operating model, the pillars in full and the seven confirmed service cities.
              </span>
            </span>
          </Link>
        </section>

        {/* 6 · House addresses */}
        <section className="in-section" aria-labelledby="in-addresses-title">
          <div className="in-sectionhead">
            <span className="in-sectionhead__no" aria-hidden="true">
              05
            </span>
            <h2 id="in-addresses-title">House addresses</h2>
          </div>
          <ol className="in-addresslist">
            <li className="in-address">
              <a
                className="in-address__link"
                href={BRAND.globalHouse.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                TRANSIT Global Headquarters — {BRAND.globalHouse.domain}
              </a>
            </li>
            <li className="in-address">
              <span className="in-address__ref">
                TRANSIT Services — the specialist services site · {BRAND.engineRoom.domain}
              </span>
            </li>
          </ol>
        </section>

        {/* 7 · Enquiry band */}
        <section className="in-closing" aria-labelledby="in-enquire-title">
          <div className="in-closing__inner">
            <div>
              <h2 id="in-enquire-title">Begin with an enquiry.</h2>
              <p className="in-closing__line">Enquiries are answered personally by a TRANSIT desk.</p>
            </div>
            <Link className="in-btn in-btn--solid" href="/in/enquiries">
              Enquire with TRANSIT India
            </Link>
          </div>
        </section>
      </main>
      <InFooter />
    </>
  );
}

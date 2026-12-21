import type { Metadata } from 'next';
import Link from 'next/link';
import { SIX_OPERATING_PILLARS } from '@/brand/brand';
import InNav from '@/sites/in/components/Nav';
import InFooter from '@/sites/in/components/Footer';

export const metadata: Metadata = {
  title: 'Service Regions & Operations',
  description:
    'Service regions and operations of TRANSIT India — the operating model, the six operating pillars and seven confirmed service cities: Bengaluru, Mumbai, Delhi, Noida, Gurugram, Chennai and Hyderabad. Property management, facility management, housekeeping operations and hotel operations across India.',
  alternates: { canonical: 'https://www.transithospitality.in/regions' },
};

/* The operating model — how TRANSIT engages. An honest process description:
   no promises, no timelines invented. */
const MODEL = [
  {
    title: 'Enquiry',
    body: 'The conversation begins with an enquiry to TRANSIT INDIA — a property, a requirement and a name to respond to.',
  },
  {
    title: 'Requirement definition',
    body: 'The requirement is defined in discussion: what the property is, what the owner expects, and what the operating scope should cover.',
  },
  {
    title: 'Property review',
    body: 'The property itself is reviewed — its systems, its people, its standards — so that the answer is grounded in the asset, not in assumptions.',
  },
  {
    title: 'Scope & team',
    body: 'Scope and team are set in writing: what TRANSIT operates, who keeps each post, and how the work is supervised.',
  },
  {
    title: 'Operations with reporting',
    body: 'Operations begin under the agreed scope, with reporting that keeps the owner’s account current — an engagement run on records, not assurances.',
  },
] as const;

/* Capability explanations for the six operating pillars. The name and the
   descriptor line come verbatim from SIX_OPERATING_PILLARS; the explanation
   is a capability statement — never a city or deployment claim. */
const PILLAR_CAPABILITIES: Record<string, string> = {
  '01': 'Property and facility management is the planned care of an asset: engineering and utilities, housekeeping and pest control, gardens and grounds, safety and statutory compliance. Routines are written into SOPs, supervised on a rota and recorded, so the owner holds a visible account of the property.',
  '02': 'People and talent management runs the full life of a post: verification and referencing, medical fitness, uniform and grooming, certification against the SOP ledger, and deployment under a named supervisor. Training does not end at induction — refreshers and re-certification keep the standard current.',
  '03': 'Hotel and guest operations bring front office, housekeeping, security and maintenance under one accountable chain, so the guest meets a single standard from arrival to departure. Shifts are planned as watches, handovers are logged, and service recovery is rehearsed before it is needed.',
  '04': 'Food and beverage management covers menus and costing, kitchen production and hygiene, stores and vendor governance, and service standards in the dining room and at banquets. Audits, temperature logs and tasting records make the kitchen as accountable as the ledger room.',
  '05': 'Commercial and brand management aligns pricing, distribution and reputation so the property earns properly while presenting one consistent face. Review response, sales outreach and brand standards are managed together — never as separate afterthoughts.',
  '06': 'Technology and intelligence puts the operation on record: property systems, checklists and logs consolidated into reporting an owner can read at a glance. Data is used to find drift early — energy, response times, guest sentiment — and to keep decisions grounded.',
};

/* The seven confirmed service cities — exactly these, no others.
   Capability trios name the pillars of particular relevance to each city's
   property mix; relevance is not deployment. */
const CITIES = [
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    flag: 'Operating headquarters · Est. 2024',
    hq: true,
    intro:
      'India’s technology and corporate capital. The property mix runs to corporate campuses, premium residences and private estates — and since 2024, Bengaluru is also the home of TRANSIT’s operating centre.',
    capabilities: ['Property & Facility Management', 'Technology & Intelligence', 'People & Talent Management'],
  },
  {
    slug: 'mumbai',
    name: 'Mumbai',
    flag: 'Confirmed service area',
    hq: false,
    intro:
      'India’s financial capital. Corporate headquarters, five-star hospitality, premium residential towers and private estates set a pace that asks for disciplined, accountable operations.',
    capabilities: ['Hotel & Guest Operations', 'Commercial & Brand Management', 'Property & Facility Management'],
  },
  {
    slug: 'delhi',
    name: 'Delhi',
    flag: 'Confirmed service area',
    hq: false,
    intro:
      'The capital region. Institutions, diplomacy and a deep hospitality tradition meet corporate and heritage estates — properties where protocol and stewardship carry equal weight.',
    capabilities: ['Property & Facility Management', 'Hotel & Guest Operations', 'Food & Beverage Management'],
  },
  {
    slug: 'noida',
    name: 'Noida',
    flag: 'Confirmed service area',
    hq: false,
    intro:
      'A planned corporate and industrial hub of the NCR. Office campuses, institutional facilities and modern residential estates reward written standards and steady supervision.',
    capabilities: ['Property & Facility Management', 'Food & Beverage Management', 'People & Talent Management'],
  },
  {
    slug: 'gurugram',
    name: 'Gurugram',
    flag: 'Confirmed service area',
    hq: false,
    intro:
      'The NCR’s corporate and premium-residential heart. Multinational offices, luxury condominiums and gated estates call for operations that match their address.',
    capabilities: ['Property & Facility Management', 'Hotel & Guest Operations', 'People & Talent Management'],
  },
  {
    slug: 'chennai',
    name: 'Chennai',
    flag: 'Confirmed service area',
    hq: false,
    intro:
      'Manufacturing, healthcare and classical hospitality. Corporate campuses, institutions and heritage properties alike are kept to routines that respect both.',
    capabilities: ['Food & Beverage Management', 'Property & Facility Management', 'Hotel & Guest Operations'],
  },
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    flag: 'Confirmed service area',
    hq: false,
    intro:
      'A technology and pharmaceutical hub. Corporate campuses, banquet and events hospitality, and gated residential estates make up its property mix.',
    capabilities: ['Property & Facility Management', 'Food & Beverage Management', 'Technology & Intelligence'],
  },
] as const;

export default function RegionsPage() {
  return (
    <>
      <InNav active="regions" />
      <main id="in-main">
        {/* 1 · Masthead */}
        <header className="in-masthead">
          <div className="in-masthead__inner">
            <p className="in-masthead__eyebrow">Service regions &amp; operations</p>
            <h1 id="in-regions-title">Service Regions &amp; Operations</h1>
            <p className="in-masthead__sub">
              Seven confirmed cities, one operating standard — where TRANSIT INDIA operates today,
              how an engagement runs, and what the operating ecosystem covers.
            </p>
          </div>
        </header>

        {/* 2 · The operating model */}
        <section className="in-section" aria-labelledby="in-model-title">
          <div className="in-sectionhead">
            <span className="in-sectionhead__no" aria-hidden="true">
              01
            </span>
            <h2 id="in-model-title">The operating model</h2>
            <p>How TRANSIT engages — from first enquiry to operations with reporting.</p>
          </div>
          <ol className="in-ruled">
            {MODEL.map((step, index) => (
              <li key={step.title} className="in-step">
                <span className="in-step__no" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="in-step__title">{step.title}</h3>
                  <p className="in-step__body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 3 · The six operating pillars */}
        <div className="in-band">
          <section className="in-section" aria-labelledby="in-pillars-title">
            <div className="in-sectionhead">
              <span className="in-sectionhead__no" aria-hidden="true">
                02
              </span>
              <h2 id="in-pillars-title">The six operating pillars</h2>
              <p>What TRANSIT’s operating ecosystem covers, pillar by pillar.</p>
            </div>
            <ol className="in-ruled">
              {SIX_OPERATING_PILLARS.map((pillar) => (
                <li key={pillar.n} className="in-cap">
                  <span className="in-cap__no" aria-hidden="true">
                    {pillar.n}
                  </span>
                  <div>
                    <h3 className="in-cap__name">{pillar.name}</h3>
                    <p className="in-cap__line">{pillar.line}</p>
                    <p className="in-cap__body">{PILLAR_CAPABILITIES[pillar.n]}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="in-note">
              Capabilities are deployed per property requirement and confirmed during the enquiry
              process. This list states what TRANSIT&rsquo;s operating ecosystem covers — not where
              each capability is live today.
            </p>
          </section>
        </div>

        {/* 4 · The seven confirmed service cities */}
        <section className="in-section" aria-labelledby="in-cities-title">
          <div className="in-sectionhead">
            <span className="in-sectionhead__no" aria-hidden="true">
              03
            </span>
            <h2 id="in-cities-title">The seven confirmed service cities</h2>
            <p>
              Bengaluru, Mumbai, Delhi, Noida, Gurugram, Chennai and Hyderabad — the confirmed
              service areas of TRANSIT INDIA.
            </p>
          </div>
          <ol className="in-ruled in-cities">
            {CITIES.map((city) => (
              <li key={city.slug} className="in-city">
                <div className="in-city__head">
                  <h3 className="in-city__name">{city.name}</h3>
                  <p className={`in-status${city.hq ? ' in-status--hq' : ''}`}>{city.flag}</p>
                </div>
                <div className="in-city__grid">
                  <p className="in-city__intro">{city.intro}</p>
                  <div className="in-city__side">
                    <div>
                      <h4 className="in-city__capstitle">Of particular relevance</h4>
                      <ul className="in-chips">
                        {city.capabilities.map((capability) => (
                          <li key={capability} className="in-chip">
                            {capability}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link className="in-city__enquire" href={`/in/enquiries?city=${city.slug}`}>
                      Enquire for {city.name}
                      <span className="in-city__go" aria-hidden="true">
                        →
                      </span>
                    </Link>
                    <p className="in-city__note">
                      Relevance is not deployment — capabilities are confirmed per property during
                      the enquiry process.
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 5 · Beyond the seven cities */}
        <section className="in-section" aria-labelledby="in-beyond-title">
          <div className="in-sectionhead">
            <span className="in-sectionhead__no" aria-hidden="true">
              04
            </span>
            <h2 id="in-beyond-title">Beyond the seven cities</h2>
          </div>
          <div className="in-prose">
            <p>
              TRANSIT&rsquo;s confirmed service areas are the seven cities above. For property
              elsewhere in India, TRANSIT INDIA accepts enquiries for assessment — availability is
              confirmed, never assumed.
            </p>
          </div>
          <div className="in-hero__actions">
            <Link className="in-btn in-btn--ghost" href="/in/enquiries#enquiry-form">
              Discuss a property requirement
            </Link>
          </div>
        </section>

        {/* 6 · Close with the primary CTA */}
        <section className="in-closing" aria-labelledby="in-regions-close">
          <div className="in-closing__inner">
            <div>
              <h2 id="in-regions-close">Put your property in TRANSIT&rsquo;s care.</h2>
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

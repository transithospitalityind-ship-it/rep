import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { EuFrame } from '@/sites/eu/components/Frame';
import { EuPartnershipForm } from '@/sites/eu/components/EuPartnershipForm';

export const metadata: Metadata = {
  title: 'Partnerships & Business Enquiries',
  description:
    'Begin a partnership conversation with TRANSIT — hospitality partnerships, property-management enquiries, corporate collaboration and business development. TRANSIT operates in India today; European enquiries are received as partnership conversations.',
  alternates: { canonical: 'https://www.transithospitality.eu/partnerships' },
};

/** The five enquiry categories of the Master Blueprint, as ruled rows. */
const ENQUIRY_CATEGORIES: ReadonlyArray<{ id: string; name: string; line: string }> = [
  {
    id: 'hospitality-partnerships',
    name: 'Hospitality partnerships',
    line: 'Operating partnerships for hotels, resorts and guest properties — the hospitality disciplines of the house, applied to an owner’s asset.',
  },
  {
    id: 'property-management',
    name: 'Property-management enquiries',
    line: 'Property and facility management for residential, commercial and private assets — buildings, systems and grounds, run to a written standard.',
  },
  {
    id: 'corporate-collaboration',
    name: 'Corporate collaboration',
    line: 'Collaboration with enterprises — campuses, portfolios, protocol staffing and workplace hospitality, held to one accountable standard.',
  },
  {
    id: 'business-development',
    name: 'Business development',
    line: 'First conversations about projects, ventures and markets — held openly, and always before any commitment.',
  },
  {
    id: 'general',
    name: 'General enquiries',
    line: 'Questions about the house, its standards, or the right route for a specific requirement.',
  },
];

/** Privacy commitments — written as TRANSIT's practice, never as certification. */
const PRIVACY_ROWS: ReadonlyArray<{ term: string; desc: ReactNode }> = [
  {
    term: 'Purpose limitation',
    desc: 'TRANSIT uses the details you provide only to handle your enquiry.',
  },
  {
    term: 'Data minimisation',
    desc: 'This form collects the minimum required to respond.',
  },
  {
    term: 'Consent',
    desc: (
      <>
        The form asks for your explicit consent before an enquiry is sent:{' '}
        &ldquo;I consent to TRANSIT storing and using these details to respond to my
        enquiry.&rdquo;
      </>
    ),
  },
  {
    term: 'Retention & your rights',
    desc: (
      <>
        Enquiry records are kept only as long as needed to handle them. You may request access to,
        or deletion of, your details at any time via{' '}
        <a href="mailto:info@transithospitality.com">info@transithospitality.com</a>.
      </>
    ),
  },
  {
    term: 'Transmission',
    desc: 'Enquiries are transmitted securely and stored with access controls.',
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

export default function PartnershipsPage() {
  return (
    <EuFrame active="partnerships" rail="Partnerships & Enquiries — partnership conversations">
      {/* 1 — Partnership introduction */}
      <section className="eu-hero eu-hero--inner" aria-labelledby="eu-partners-title">
        <div className="eu-shell">
          <p className="eu-hero__eyebrow">PARTNERSHIPS &amp; BUSINESS ENQUIRIES</p>
          <h1 className="eu-hero__title" id="eu-partners-title">
            Partnerships <em>&amp; enquiries</em>.
          </h1>
          <p className="eu-hero__lede">
            An enquiry begins a conversation — about a property, a portfolio, a project or a
            collaboration. It is read personally, and answered by a TRANSIT desk.
          </p>
          <div className="eu-hero__own eu-hero__own--honest" role="note">
            <p>
              TRANSIT operates in India today. European enquiries are received as partnership
              conversations — nothing on this site asserts European operations, offices or
              endorsements.
            </p>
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
      </section>

      {/* 2 — Enquiry categories */}
      <section className="eu-section" id="eu-categories" aria-labelledby="eu-categories-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            01
          </span>
          <h2 className="eu-chapter__title" id="eu-categories-title">
            Enquiry categories
          </h2>
          <ol className="eu-rows">
            {ENQUIRY_CATEGORIES.map((category, index) => (
              <li className="eu-rows__row" id={category.id} key={category.id}>
                <span className="eu-rows__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="eu-rows__body">
                  <h3 className="eu-rows__name">{category.name}</h3>
                  <p className="eu-rows__line">{category.line}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="eu-note">
            <span className="eu-note__label">Choosing</span>
            Choose the closest category in the form below; every enquiry is read personally.
          </p>
        </div>
      </section>

      {/* 3 — Enquiry form */}
      <section className="eu-section" id="enquiry" aria-labelledby="eu-enquiry-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            02
          </span>
          <h2 className="eu-chapter__title" id="eu-enquiry-title">
            The enquiry form
          </h2>
          <div className="eu-prose">
            <p>
              The form collects the minimum required to respond, and every field is required.
              Enquiries are read personally; answers come from a TRANSIT desk.
            </p>
          </div>
          <EuPartnershipForm />
        </div>
      </section>

      {/* 4 — Privacy and data handling */}
      <section className="eu-section" id="eu-privacy" aria-labelledby="eu-privacy-title">
        <div className="eu-shell">
          <span className="eu-chapter__numeral" aria-hidden="true">
            03
          </span>
          <h2 className="eu-chapter__title" id="eu-privacy-title">
            Privacy and data handling
          </h2>
          <div className="eu-privacy">
            <dl className="eu-privacy__list">
              {PRIVACY_ROWS.map((row) => (
                <div className="eu-privacy__row" key={row.term}>
                  <dt className="eu-privacy__term">{row.term}</dt>
                  <dd className="eu-privacy__desc">{row.desc}</dd>
                </div>
              ))}
            </dl>
            <p className="eu-privacy__close">
              TRANSIT reviews its data-processing arrangements before collecting personal
              information from European visitors. No statement on this site should be read as a
              claim of regulatory certification.
            </p>
          </div>
        </div>
      </section>
    </EuFrame>
  );
}

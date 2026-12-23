import type { Metadata } from 'next';
import AsiaNav from '@/sites/asia/components/Nav';
import AsiaFooter from '@/sites/asia/components/Footer';
import AsiaCtaBand from '@/sites/asia/components/CtaBand';
import AsiaPartnershipForm from '@/sites/asia/components/AsiaPartnershipForm';
import HorizonRule from '@/sites/asia/components/HorizonRule';

export const metadata: Metadata = {
  title: 'Regional Partnerships',
  description:
    'Regional partnerships and enquiries with TRANSIT — property & hospitality, corporate partnership and cross-border business enquiries, answered personally by a TRANSIT desk.',
  alternates: { canonical: 'https://www.transithospitality.asia/partnerships' },
};

const CATEGORIES = [
  {
    value: 'property-hospitality',
    name: 'Property & hospitality enquiry',
    line: 'Owners and operators of hotels, residences, estates and facilities.',
  },
  {
    value: 'corporate-partnership',
    name: 'Corporate partnership enquiry',
    line: 'Corporate establishments exploring hospitality, facility and staffing support.',
  },
  {
    value: 'cross-border',
    name: 'Cross-border business enquiry',
    line: 'Organisations exploring regional or international business collaboration.',
  },
];

export default function AsiaPartnershipsPage() {
  return (
    <>
      <a className="asia-skip" href="#asia-main">Skip to content</a>
      <AsiaNav active="partnerships" />

      <main id="asia-main" className="asia-main">
        {/* 1 — Partnership introduction */}
        <section className="asia-masthead" aria-labelledby="asia-partnerships-title">
          <div className="asia-shell">
            <p className="asia-eyebrow asia-eyebrow--rule">Partnerships &amp; enquiries</p>
            <h1 className="asia-masthead__title" id="asia-partnerships-title">Regional Partnerships</h1>
            <p className="asia-masthead__lede">
              A partnership conversation with TRANSIT covers the asset or organisation you
              represent, the disciplines it needs, and how the house’s operating ecosystem could
              serve it — beginning with an honest look at what stands today.
            </p>
            <div className="asia-honest">
              <p className="asia-honest__label">Stated plainly</p>
              <p className="asia-honest__line">
                TRANSIT operates in India today. Enquiries from other countries are received as
                partnership assessments — no operational coverage is promised until formally
                confirmed.
              </p>
            </div>
          </div>
        </section>

        <HorizonRule />

        {/* 2 — Collaboration categories */}
        <section className="asia-section" aria-labelledby="asia-categories-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">Three ways to begin</p>
              <h2 className="asia-h2" id="asia-categories-title">Collaboration categories</h2>
              <p className="asia-lede">
                Enquiries reach the desk through three categories. Choose the closest fit in the
                form below; the desk will read it, however it is framed.
              </p>
            </div>
            <ul className="asia-rows" aria-label="Enquiry categories">
              {CATEGORIES.map((category) => (
                <li className="asia-row" key={category.value}>
                  <span className="asia-row__n" aria-hidden="true">—</span>
                  <div className="asia-row__body">
                    <h3 className="asia-row__name">{category.name}</h3>
                    <p className="asia-row__line">{category.line}</p>
                  </div>
                  <span className="asia-row__code">{category.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <HorizonRule />

        {/* 3 — Enquiry form */}
        <section className="asia-section asia-section--band" id="enquiry" aria-labelledby="asia-enquiry-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">The enquiry</p>
              <h2 className="asia-h2" id="asia-enquiry-title">Write to the desk</h2>
              <p className="asia-lede">
                The desk reads every enquiry itself. Write plainly — who you are, what you
                represent, and where it stands — and the house will answer in the same spirit.
              </p>
            </div>
            <AsiaPartnershipForm />
          </div>
        </section>

        <HorizonRule />

        {/* 4 — Contact */}
        <section className="asia-section" aria-labelledby="asia-contact-title">
          <div className="asia-shell">
            <div className="asia-section__head">
              <p className="asia-eyebrow">The TRANSIT desk</p>
              <h2 className="asia-h2" id="asia-contact-title">Contact</h2>
            </div>
            <div className="asia-contact">
              <p className="asia-contact__line">
                Enquiries are answered personally by a TRANSIT desk — not a ticket queue, not an
                autoresponder. Write to the desk directly, or send the enquiry form above.
              </p>
              <a className="asia-contact__mail" href="mailto:info@transithospitality.com">
                info@transithospitality.com
              </a>
            </div>
          </div>
        </section>

        <AsiaCtaBand />
      </main>

      <AsiaFooter />
    </>
  );
}

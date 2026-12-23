import type { Metadata } from 'next';
import InEnquiryForm from '@/sites/in/components/InEnquiryForm';
import { IN_CITY_SLUGS, type InCitySlug } from '@/sites/in/cities';
import InNav from '@/sites/in/components/Nav';
import InFooter from '@/sites/in/components/Footer';

export const metadata: Metadata = {
  title: 'India Enquiries',
  description:
    'Enquire with TRANSIT India — hospitality management, property management, facility management, housekeeping operations, corporate hospitality support and private estate management. Every enquiry is answered personally by a TRANSIT desk.',
  alternates: { canonical: 'https://www.transithospitality.in/enquiries' },
};

/* What happens after an enquiry — the honest sequence, no timelines invented. */
const NEXT_STEPS = [
  {
    title: 'Enquiry received',
    body: 'Your enquiry reaches the TRANSIT India desk and is recorded against a reference.',
  },
  {
    title: 'Requirement discussion',
    body: 'A TRANSIT desk discusses the requirement with you — the property, the expectation, the scope.',
  },
  {
    title: 'Property review',
    body: 'The property is reviewed before anything is proposed, so the answer fits the asset.',
  },
  {
    title: 'Scope & proposal',
    body: 'Scope, team and reporting are set down in a written proposal.',
  },
  {
    title: 'Operations with reporting',
    body: 'If the proposal is accepted, operations begin with reporting that keeps you current.',
  },
] as const;

export default async function IndiaEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const { city } = await searchParams;
  const initialCity: InCitySlug | undefined = (IN_CITY_SLUGS as readonly string[]).includes(
    city ?? '',
  )
    ? (city as InCitySlug)
    : undefined;

  return (
    <>
      <InNav active="enquiries" />
      <main id="in-main">
        <header className="in-masthead">
          <div className="in-masthead__inner">
            <p className="in-masthead__eyebrow">India enquiries</p>
            <h1 id="in-enquiries-title">India Enquiries</h1>
            <p className="in-masthead__sub">
              One desk, answered personally. Tell us about the property and the requirement — the
              conversation begins there.
            </p>
          </div>
        </header>

        <section className="in-section" aria-labelledby="in-enquiries-title">
          <div className="in-duo">
            <aside className="in-duo__aside" aria-labelledby="in-next-title">
              <h2 className="in-duo__title" id="in-next-title">
                What happens next
              </h2>
              <ol className="in-duo__steps">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step.title} className="in-duostep">
                    <span className="in-duostep__no" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="in-duostep__title">{step.title}</h3>
                      <p className="in-duostep__body">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="in-note in-note--form">
                TRANSIT uses your details only to handle this enquiry.
              </p>
            </aside>

            <div className="in-duo__form" id="enquiry-form">
              <InEnquiryForm initialCity={initialCity} />
            </div>
          </div>
        </section>
      </main>
      <InFooter />
    </>
  );
}

import Link from 'next/link';

/**
 * The shared closing band: both blueprint CTAs, on both pages.
 * Primary — EXPLORE A PARTNERSHIP. Secondary — CONTACT TRANSIT.
 */
export default function AsiaCtaBand() {
  return (
    <div className="asia-ctawrap">
      <div className="asia-shell">
        <section className="asia-ctaband" aria-labelledby="asia-cta-title">
          <div className="asia-ctaband__body">
            <p className="asia-eyebrow">Begin the conversation</p>
            <h2 className="asia-ctaband__title" id="asia-cta-title">
              Explore a partnership with TRANSIT.
            </h2>
            <p className="asia-ctaband__line">The desk responds personally to every enquiry received.</p>
          </div>
          <div className="asia-ctaband__actions">
            <Link className="asia-btn asia-btn--solid" href="/asia/partnerships">
              Explore a partnership
            </Link>
            <Link className="asia-btn asia-btn--ghost" href="/asia/partnerships#enquiry">
              Contact TRANSIT
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

/**
 * TRANSIT Brand DNA — the single shared module of the constellation.
 * Every house imports from here and nowhere else. Substance never changes;
 * each site renders it in its own visual physics.
 */

export const BRAND = {
  name: 'TRANSIT',
  descriptor: 'Hospitality, Property & Estate Stewardship',
  houseLine: 'TRANSIT — House of Hospitality',
  ownership:
    'The owner provides the asset. TRANSIT provides the operating ecosystem. The guest experiences the result.',
  globalHouse: { label: 'TRANSIT Global House', domain: 'transithospitality.com', url: 'https://transithospitality.com' },
  engineRoom: { label: 'Operating Solutions Division', domain: 'transithospitality.services', url: 'https://transithospitality.services' },
  copyright: 'TRANSIT Hospitality Services',
} as const;

/**
 * The six operating pillars — the regional capability architecture.
 * Wording is fixed by the regional master blueprints (.in / .asia / .eu)
 * and MUST be rendered verbatim, in this order, on all three regional sites.
 * Descriptors are capability statements: they never claim a city,
 * an office, a client or a deployment.
 */
export const SIX_OPERATING_PILLARS = [
  { n: '01', name: 'Property & Facility Management', line: 'Buildings, systems and grounds run to a written standard.' },
  { n: '02', name: 'People & Talent Management', line: 'The right people — recruited, trained and held to the house standard.' },
  { n: '03', name: 'Hotel & Guest Operations', line: 'The guest experience run as one disciplined, accountable operation.' },
  { n: '04', name: 'Food & Beverage Management', line: 'Kitchens, service and hygiene managed end to end.' },
  { n: '05', name: 'Commercial & Brand Management', line: 'Revenue, reputation and brand presence managed with care.' },
  { n: '06', name: 'Technology & Intelligence', line: 'Systems, data and reporting that keep operations visible.' },
] as const;

/** The four pillars of the house, exactly as the global house states them. */
export const PILLARS = [
  { n: 'I', name: 'Hospitality', line: 'The craft of being cared for' },
  { n: 'II', name: 'Property & Facility', line: 'Everything running, nothing heard' },
  { n: 'III', name: 'Staffing & Protocol', line: 'Presence with discretion' },
  { n: 'IV', name: 'Estate & Lifestyle', line: 'The details that define an estate' },
] as const;

/**
 * The brand wordmark. Each house sets the type in its own fonts via CSS:
 * `.brandmark__name` and `.brandmark__descriptor` are styled per site.
 */
export function Wordmark({ withDescriptor = true }: { withDescriptor?: boolean }) {
  return (
    <span className="brandmark">
      <span className="brandmark__name">TRANSIT</span>
      {withDescriptor && (
        <span className="brandmark__descriptor">Hospitality, Property &amp; Estate Stewardship</span>
      )}
    </span>
  );
}

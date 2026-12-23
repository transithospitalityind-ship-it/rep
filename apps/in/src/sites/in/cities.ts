/**
 * Shared city data for the .in site — the seven confirmed service areas.
 * Lives in a plain (non-client) module so both server pages and the
 * client form import the identical source of truth.
 */
export const IN_CITY_SLUGS = [
  'bengaluru',
  'mumbai',
  'delhi',
  'noida',
  'gurugram',
  'chennai',
  'hyderabad',
] as const;

export type InCitySlug = (typeof IN_CITY_SLUGS)[number];

export const CITY_OPTIONS: { value: InCitySlug; label: string }[] = IN_CITY_SLUGS.map((slug) => ({
  value: slug,
  label: slug.charAt(0).toUpperCase() + slug.slice(1),
}));

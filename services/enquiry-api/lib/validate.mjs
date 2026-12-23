/**
 * Enquiry validation — field-for-field identical to the constellation API
 * route it was extracted from (rules, error copy and record shape unchanged).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const IN_CITIES = ["bengaluru", "mumbai", "delhi", "noida", "gurugram", "chennai", "hyderabad", "other"];
const IN_PROPERTY_TYPES = ["hotel", "corporate-campus", "premium-residential", "private-estate", "facility-portfolio", "other"];
const IN_SERVICES = ["property-facility", "people-talent", "hotel-guest", "food-beverage", "commercial-brand", "technology-intelligence", "general"];
const IN_SCALES = ["under-25k-sqft", "25k-100k-sqft", "100k-500k-sqft", "500k-plus-sqft", "under-50-keys", "50-150-keys", "150-plus-keys", "not-sure"];
const ASIA_CATEGORIES = ["property-hospitality", "corporate-partnership", "cross-border"];
const EU_CATEGORIES = ["hospitality-partnerships", "property-management", "corporate-collaboration", "business-development", "general"];

const MAX = { short: 160, long: 2000, desc: 1200 };

function asString(v) {
  return typeof v === "string" ? v.trim() : "";
}

function strErr(v, field, min, max, errors) {
  const s = asString(v);
  if (s.length < min) errors[field] = min === 1 ? "This field is required." : `Please enter at least ${min} characters.`;
  else if (s.length > max) errors[field] = `Please keep this under ${max} characters.`;
  return s;
}

/** Indian mobile: accepts +91 / 91 / 0 prefixes, then a 10-digit number starting 6-9. */
function inMobile(v, errors) {
  const raw = asString(v).replace(/[\s()\u2013\u2014-]/g, "");
  const m = raw.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (!m) {
    errors.phone = "Enter a valid Indian mobile number (10 digits, e.g. +91 98XXXXXXXX).";
    return null;
  }
  return `+91${m[1]}`;
}

/** International number: optional +, 7-15 digits, first digit 1-9 (E.164-ish). */
function intlPhone(v, errors) {
  const raw = asString(v).replace(/[\s()\u2013\u2014-]/g, "");
  if (!/^\+?[1-9]\d{6,14}$/.test(raw)) {
    errors.phone = "Enter a valid contact number with country code (e.g. +44 20 1234 5678).";
    return null;
  }
  return raw.startsWith("+") ? raw : `+${raw}`;
}

function enumErr(v, field, allowed, errors) {
  const s = asString(v);
  if (allowed.includes(s)) return s;
  errors[field] = "Please choose one of the listed options.";
  return null;
}

function strArray(v) {
  if (Array.isArray(v)) return v.filter((x) => typeof x === "string");
  if (typeof v === "string" && v.trim()) return [v.trim()];
  return [];
}

/**
 * Validate an enquiry body. Returns { record, response } for accepted
 * enquiries or { errors } / { formError } markers via thrown sentinel
 * objects: { validationErrors } | { unknownSource: true }.
 */
export function validateEnquiry(body) {
  const source = asString(body.source);
  const errors = {};

  if (source === "in") {
    const fullName = strErr(body.fullName, "fullName", 2, MAX.short, errors);
    const organisation = strErr(body.organisation, "organisation", 2, MAX.short, errors);
    const designation = strErr(body.designation, "designation", 2, MAX.short, errors);
    const email = strErr(body.email, "email", 5, MAX.short, errors);
    if (email && !errors.email && !EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
    const phone = inMobile(body.phone, errors);
    const city = enumErr(body.city, "city", IN_CITIES, errors);
    let cityOther = null;
    if (city === "other" && !errors.city) cityOther = strErr(body.cityOther, "cityOther", 2, 80, errors) || null;
    const propertyType = enumErr(body.propertyType, "propertyType", IN_PROPERTY_TYPES, errors);
    const services = strArray(body.serviceRequirements).filter((s) => IN_SERVICES.includes(s));
    if (services.length === 0) errors.serviceRequirements = "Select at least one service requirement.";
    const scale = asString(body.scale);
    if (scale && !IN_SCALES.includes(scale)) errors.scale = "Choose a listed scale or leave it blank.";
    const message = strErr(body.message, "message", 10, MAX.long, errors);

    if (Object.keys(errors).length > 0) throw { validationErrors: errors };

    const record = {
      source,
      at: new Date().toISOString(),
      enquiry: { fullName, organisation, designation, email, phone, city, cityOther, propertyType, services, scale: scale || null, message },
      assessmentCity: city === "other",
    };
    return { record, response: { ok: true, reference: null, assessment: city === "other" } };
  }

  if (source === "asia" || source === "eu") {
    const categories = source === "asia" ? ASIA_CATEGORIES : EU_CATEGORIES;
    const fullName = strErr(body.fullName, "fullName", 2, MAX.short, errors);
    const organisation = strErr(body.organisation, "organisation", 2, MAX.short, errors);
    const country = strErr(body.country, "country", 2, 80, errors);
    const designation = strErr(body.designation, "designation", 2, MAX.short, errors);
    const email = strErr(body.email, "email", 5, MAX.short, errors);
    if (email && !errors.email && !EMAIL_RE.test(email)) errors.email = "Enter a valid business email address.";
    const phone = intlPhone(body.phone, errors);
    const category = enumErr(body.category, "category", categories, errors);
    const description = strErr(body.description, "description", 10, MAX.desc, errors);
    const message = strErr(body.message, "message", 10, MAX.long, errors);

    if (Object.keys(errors).length > 0) throw { validationErrors: errors };

    const record = {
      source,
      at: new Date().toISOString(),
      enquiry: { fullName, organisation, country, designation, email, phone, category, description, message },
    };
    return { record, response: { ok: true, reference: null } };
  }

  throw { unknownSource: true };
}

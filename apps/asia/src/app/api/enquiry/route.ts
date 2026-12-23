import { NextResponse } from 'next/server';
import { mkdirSync, appendFileSync } from 'node:fs';
import path from 'node:path';

/**
 * Shared, server-validated enquiry endpoint for the TRANSIT constellation.
 *
 * Blueprint requirements served here: secure forms, server-side validation,
 * spam protection (honeypot + timing + rate limit), data minimisation
 * (only the declared fields are stored, never the IP), consent required.
 *
 * Storage: one JSON line per accepted submission in <project>/data/enquiries.jsonl.
 * Production wiring (email delivery / CRM / analytics) attaches at deployment
 * and is documented in the master plan — this endpoint never invents a backend.
 */

type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const IN_CITIES = ['bengaluru', 'mumbai', 'delhi', 'noida', 'gurugram', 'chennai', 'hyderabad', 'other'] as const;
const IN_PROPERTY_TYPES = ['hotel', 'corporate-campus', 'premium-residential', 'private-estate', 'facility-portfolio', 'other'] as const;
const IN_SERVICES = ['property-facility', 'people-talent', 'hotel-guest', 'food-beverage', 'commercial-brand', 'technology-intelligence', 'general'] as const;
const IN_SCALES = ['under-25k-sqft', '25k-100k-sqft', '100k-500k-sqft', '500k-plus-sqft', 'under-50-keys', '50-150-keys', '150-plus-keys', 'not-sure'] as const;
const ASIA_CATEGORIES = ['property-hospitality', 'corporate-partnership', 'cross-border'] as const;
const EU_CATEGORIES = ['hospitality-partnerships', 'property-management', 'corporate-collaboration', 'business-development', 'general'] as const;

const MAX = { short: 160, long: 2000, desc: 1200 } as const;

function asString(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

function strErr(v: unknown, field: string, min: number, max: number, errors: Errors): string {
  const s = asString(v);
  if (s.length < min) errors[field] = min === 1 ? 'This field is required.' : `Please enter at least ${min} characters.`;
  else if (s.length > max) errors[field] = `Please keep this under ${max} characters.`;
  return s;
}

/** Indian mobile: accepts +91 / 91 / 0 prefixes, then a 10-digit number starting 6-9. */
function inMobile(v: unknown, errors: Errors): string | null {
  const raw = asString(v).replace(/[\s()\u2013\u2014-]/g, '');
  const m = raw.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (!m) {
    errors.phone = 'Enter a valid Indian mobile number (10 digits, e.g. +91 98XXXXXXXX).';
    return null;
  }
  return `+91${m[1]}`;
}

/** International number: optional +, 7–15 digits, first digit 1-9 (E.164-ish). */
function intlPhone(v: unknown, errors: Errors): string | null {
  const raw = asString(v).replace(/[\s()\u2013\u2014-]/g, '');
  if (!/^\+?[1-9]\d{6,14}$/.test(raw)) {
    errors.phone = 'Enter a valid contact number with country code (e.g. +44 20 1234 5678).';
    return null;
  }
  return raw.startsWith('+') ? raw : `+${raw}`;
}

function enumErr<T extends readonly string[]>(v: unknown, field: string, allowed: T, errors: Errors): T[number] | null {
  const s = asString(v);
  if ((allowed as readonly string[]).includes(s)) return s as T[number];
  errors[field] = 'Please choose one of the listed options.';
  return null;
}

function strArray(v: unknown): string[] {
  if (Array.isArray(v)) return v.filter((x): x is string => typeof x === 'string');
  if (typeof v === 'string' && v.trim()) return [v.trim()];
  return [];
}

/* --------------------------------- rate limit --------------------------------- */

const WINDOW_MS = 30 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) return true;
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear(); // crude self-defence against map growth
  return false;
}

function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? 'local';
}

/* --------------------------------- persistence --------------------------------- */

function persist(record: object): void {
  try {
    const dir = path.join(process.cwd(), 'data');
    mkdirSync(dir, { recursive: true });
    appendFileSync(path.join(dir, 'enquiries.jsonl'), JSON.stringify(record) + '\n', { encoding: 'utf8' });
  } catch {
    // storage is best-effort in the preview environment; never fail the request on it
  }
}

function reference(): string {
  return `TRC-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, '0')}`;
}

/* --------------------------------- the handler --------------------------------- */

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, formError: 'Invalid request.' }, { status: 400 });
  }

  // Spam protection — honeypot must be empty, timestamp plausible, rate capped.
  if (asString(body.hpt) !== '') {
    return NextResponse.json({ ok: true, reference: reference() }); // silently swallow bot traffic
  }
  const ts = typeof body.submittedAt === 'number' ? body.submittedAt : NaN;
  const now = Date.now();
  if (!Number.isFinite(ts) || ts > now + 5 * 60 * 1000 || now - ts > 24 * 60 * 60 * 1000) {
    return NextResponse.json({ ok: false, formError: 'This form expired. Please try again.' }, { status: 400 });
  }
  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ ok: false, formError: 'Too many enquiries from this network just now. Please try again later.' }, { status: 429 });
  }

  if (body.consent !== true) {
    return NextResponse.json({ ok: false, errors: { consent: 'Your consent is required before TRANSIT can respond.' } }, { status: 400 });
  }

  const source = asString(body.source);
  const errors: Errors = {};
  let record: object;

  if (source === 'in') {
    const fullName = strErr(body.fullName, 'fullName', 2, MAX.short, errors);
    const organisation = strErr(body.organisation, 'organisation', 2, MAX.short, errors);
    const designation = strErr(body.designation, 'designation', 2, MAX.short, errors);
    const email = strErr(body.email, 'email', 5, MAX.short, errors);
    if (email && !errors.email && !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';
    const phone = inMobile(body.phone, errors);
    const city = enumErr(body.city, 'city', IN_CITIES, errors);
    let cityOther: string | null = null;
    if (city === 'other' && !errors.city) cityOther = strErr(body.cityOther, 'cityOther', 2, 80, errors) || null;
    const propertyType = enumErr(body.propertyType, 'propertyType', IN_PROPERTY_TYPES, errors);
    const services = strArray(body.serviceRequirements).filter((s) => (IN_SERVICES as readonly string[]).includes(s));
    if (services.length === 0) errors.serviceRequirements = 'Select at least one service requirement.';
    const scale = asString(body.scale);
    if (scale && !(IN_SCALES as readonly string[]).includes(scale)) errors.scale = 'Choose a listed scale or leave it blank.';
    const message = strErr(body.message, 'message', 10, MAX.long, errors);

    if (Object.keys(errors).length > 0) return NextResponse.json({ ok: false, errors }, { status: 400 });

    record = {
      source,
      at: new Date().toISOString(),
      enquiry: { fullName, organisation, designation, email, phone, city, cityOther, propertyType, services, scale: scale || null, message },
      assessmentCity: city === 'other',
    };
    const ref = reference();
    persist({ ...record, reference: ref });
    return NextResponse.json({ ok: true, reference: ref, assessment: city === 'other' });
  }

  if (source === 'asia' || source === 'eu') {
    const categories = source === 'asia' ? ASIA_CATEGORIES : EU_CATEGORIES;
    const fullName = strErr(body.fullName, 'fullName', 2, MAX.short, errors);
    const organisation = strErr(body.organisation, 'organisation', 2, MAX.short, errors);
    const country = strErr(body.country, 'country', 2, 80, errors);
    const designation = strErr(body.designation, 'designation', 2, MAX.short, errors);
    const email = strErr(body.email, 'email', 5, MAX.short, errors);
    if (email && !errors.email && !EMAIL_RE.test(email)) errors.email = 'Enter a valid business email address.';
    const phone = intlPhone(body.phone, errors);
    const category = enumErr(body.category, 'category', categories, errors);
    const description = strErr(body.description, 'description', 10, MAX.desc, errors);
    const message = strErr(body.message, 'message', 10, MAX.long, errors);

    if (Object.keys(errors).length > 0) return NextResponse.json({ ok: false, errors }, { status: 400 });

    record = { source, at: new Date().toISOString(), enquiry: { fullName, organisation, country, designation, email, phone, category, description, message } };
    const ref = reference();
    persist({ ...record, reference: ref });
    return NextResponse.json({ ok: true, reference: ref });
  }

  return NextResponse.json({ ok: false, formError: 'Unknown enquiry source.' }, { status: 400 });
}

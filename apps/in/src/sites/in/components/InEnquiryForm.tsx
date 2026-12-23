'use client';

import { useState } from 'react';

// Enquiry endpoint — the absolute base when NEXT_PUBLIC_ENQUIRY_API_URL is
// configured (standalone service), same-origin bundled route otherwise.
const ENQUIRY_BASE = (process.env.NEXT_PUBLIC_ENQUIRY_API_URL ?? '').replace(/\/+$/, '');
import type { ChangeEvent, FormEvent } from 'react';
import { SIX_OPERATING_PILLARS } from '../../../brand/brand';
import { CITY_OPTIONS, IN_CITY_SLUGS, type InCitySlug } from '@/sites/in/cities';

/**
 * InEnquiryForm — the India enquiry desk (PAGE 03).
 * Posts to the shared server-validated endpoint /api/enquiry with
 * source 'in'. The client validates first (HTML5 + JS), sends the
 * honeypot and timestamp honestly, and maps server field errors inline.
 */

const PROPERTY_TYPES: { value: string; label: string }[] = [
  { value: 'hotel', label: 'Hotel' },
  { value: 'corporate-campus', label: 'Corporate campus / office' },
  { value: 'premium-residential', label: 'Premium residential' },
  { value: 'private-estate', label: 'Private estate' },
  { value: 'facility-portfolio', label: 'Facility portfolio' },
  { value: 'other', label: 'Other' },
];

/* The six operating pillars as service-requirement values (fixed by the
   blueprint) — labels are the verbatim pillar names from the brand module. */
const SERVICE_VALUES = [
  'property-facility',
  'people-talent',
  'hotel-guest',
  'food-beverage',
  'commercial-brand',
  'technology-intelligence',
] as const;

const SERVICE_OPTIONS: { value: string; label: string }[] = [
  ...SIX_OPERATING_PILLARS.map((pillar, index) => ({
    value: SERVICE_VALUES[index],
    label: pillar.name,
  })),
  { value: 'general', label: 'General / multiple requirements' },
];

const SCALES: { value: string; label: string }[] = [
  { value: 'under-25k-sqft', label: 'Under 25,000 sq ft' },
  { value: '25k-100k-sqft', label: '25,000–100,000 sq ft' },
  { value: '100k-500k-sqft', label: '100,000–500,000 sq ft' },
  { value: '500k-plus-sqft', label: '500,000+ sq ft' },
  { value: 'under-50-keys', label: 'Under 50 keys' },
  { value: '50-150-keys', label: '50–150 keys' },
  { value: '150-plus-keys', label: '150+ keys' },
  { value: 'not-sure', label: 'Prefer not to say' },
];

type Fields = {
  fullName: string;
  organisation: string;
  designation: string;
  email: string;
  phone: string;
  city: string;
  cityOther: string;
  propertyType: string;
  scale: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields | 'serviceRequirements' | 'consent', string>>;

const EMPTY_FIELDS: Fields = {
  fullName: '',
  organisation: '',
  designation: '',
  email: '',
  phone: '',
  city: '',
  cityOther: '',
  propertyType: '',
  scale: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const IN_MOBILE_RE = /^(?:\+?91|0)?([6-9]\d{9})$/;

function stripPhone(raw: string): string {
  return raw.replace(/[\s()\u2013\u2014-]/g, '');
}

function initialCity(initial?: InCitySlug): string {
  return initial && (IN_CITY_SLUGS as readonly string[]).includes(initial) ? initial : '';
}

/**
 * InEnquiryForm — client component. `initialCity` prefills the City select
 * from the page's ?city= parameter (already validated by the server page).
 */
export default function InEnquiryForm({ initialCity: prefill }: { initialCity?: InCitySlug }) {
  const [fields, setFields] = useState<Fields>({ ...EMPTY_FIELDS, city: initialCity(prefill) });
  const [services, setServices] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [received, setReceived] = useState<{ reference: string; assessment: boolean } | null>(null);

  function clearError(key: keyof Errors) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function update(key: keyof Fields) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFields((prev) => ({ ...prev, [key]: value }));
      clearError(key);
    };
  }

  function toggleService(value: string) {
    return () => {
      setServices((prev) => {
        const next = prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value];
        return next;
      });
      clearError('serviceRequirements');
    };
  }

  function updateConsent(event: ChangeEvent<HTMLInputElement>) {
    setConsent(event.target.checked);
    clearError('consent');
  }

  function validate(values: Fields, chosen: string[], agreed: boolean): Errors {
    const next: Errors = {};
    if (values.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (values.organisation.trim().length < 2) next.organisation = 'Enter your organisation.';
    if (values.designation.trim().length < 2) next.designation = 'Enter your designation.';
    if (!EMAIL_RE.test(values.email.trim())) next.email = 'Enter a valid email address.';
    if (!IN_MOBILE_RE.test(stripPhone(values.phone)))
      next.phone = 'Enter a valid Indian mobile number (10 digits, e.g. +91 98XXX XXXXX).';
    if (!values.city) next.city = 'Select a city.';
    if (values.city === 'other' && values.cityOther.trim().length < 2)
      next.cityOther = 'Enter your city or town.';
    if (!values.propertyType) next.propertyType = 'Select a property or facility type.';
    if (chosen.length === 0) next.serviceRequirements = 'Select at least one service requirement.';
    if (values.message.trim().length < 10)
      next.message = 'Please describe the requirement in at least 10 characters.';
    if (!agreed) next.consent = 'Your consent is required before TRANSIT can respond.';
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const next = validate(fields, services, consent);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSending(true);
    setFormError(null);

    /* The honeypot is an uncontrolled field; read its real value so bot
       fills are forwarded and swallowed server-side. */
    const honeypot = String(new FormData(event.currentTarget).get('hpt') ?? '');

    const payload: Record<string, unknown> = {
      source: 'in',
      submittedAt: Date.now(),
      hpt: honeypot,
      consent,
      fullName: fields.fullName.trim(),
      organisation: fields.organisation.trim(),
      designation: fields.designation.trim(),
      email: fields.email.trim(),
      phone: stripPhone(fields.phone),
      city: fields.city,
      propertyType: fields.propertyType,
      serviceRequirements: services,
      message: fields.message.trim(),
    };
    if (fields.city === 'other') payload.cityOther = fields.cityOther.trim();
    if (fields.scale) payload.scale = fields.scale;

    try {
      const res = await fetch(`${ENQUIRY_BASE}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; reference?: string; assessment?: boolean; errors?: Errors; formError?: string }
        | null;

      if (res.ok && data?.ok && data.reference) {
        setReceived({ reference: data.reference, assessment: data.assessment === true });
        setFields({ ...EMPTY_FIELDS });
        setServices([]);
        setConsent(false);
        setErrors({});
        return;
      }

      if (data?.errors) setErrors(data.errors);
      if (data?.formError) setFormError(data.formError);
      else if (!data?.errors)
        setFormError('The enquiry could not be sent just now. Please try again.');
    } catch {
      setFormError('The enquiry could not be sent just now. Please try again.');
    } finally {
      setSending(false);
    }
  }

  if (received) {
    return (
      <div className="in-success" role="status">
        <span className="in-stamp">{received.assessment ? 'Assessment requested' : 'Received'}</span>
        <p className="in-success__ref">
          Reference <strong>{received.reference}</strong>
        </p>
        <p className="in-success__main">
          {received.assessment
            ? 'Thank you. TRANSIT India will assess availability for your city and respond personally. An enquiry does not confirm service availability.'
            : 'Your enquiry has been received. A TRANSIT desk responds personally.'}
        </p>
      </div>
    );
  }

  const bound = (key: keyof Fields, errorId: string) => ({
    value: fields[key],
    onChange: update(key),
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? errorId : undefined,
  });

  return (
    <form className="in-formcard" onSubmit={handleSubmit}>
      <div className="in-formgrid">
        <div className="in-field">
          <label htmlFor="in-f-name">Full name</label>
          <input
            id="in-f-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            {...bound('fullName', 'in-f-name-error')}
          />
          {errors.fullName ? (
            <p className="in-field__error" id="in-f-name-error">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="in-field">
          <label htmlFor="in-f-org">Organisation</label>
          <input
            id="in-f-org"
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            minLength={2}
            {...bound('organisation', 'in-f-org-error')}
          />
          {errors.organisation ? (
            <p className="in-field__error" id="in-f-org-error">
              {errors.organisation}
            </p>
          ) : null}
        </div>

        <div className="in-field">
          <label htmlFor="in-f-designation">Designation</label>
          <input
            id="in-f-designation"
            name="designation"
            type="text"
            autoComplete="organization-title"
            required
            minLength={2}
            {...bound('designation', 'in-f-designation-error')}
          />
          {errors.designation ? (
            <p className="in-field__error" id="in-f-designation-error">
              {errors.designation}
            </p>
          ) : null}
        </div>

        <div className="in-field">
          <label htmlFor="in-f-email">Email</label>
          <input
            id="in-f-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            {...bound('email', 'in-f-email-error')}
          />
          {errors.email ? (
            <p className="in-field__error" id="in-f-email-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="in-field in-field--full">
          <label htmlFor="in-f-phone">Indian mobile number</label>
          <input
            id="in-f-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            required
            {...bound('phone', 'in-f-phone-error')}
          />
          {errors.phone ? (
            <p className="in-field__error" id="in-f-phone-error">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="in-field in-field--full">
          <label htmlFor="in-f-city">City</label>
          <select
            id="in-f-city"
            name="city"
            required
            value={fields.city}
            onChange={update('city')}
            aria-invalid={errors.city ? true : undefined}
            aria-describedby={errors.city ? 'in-f-city-error' : undefined}
          >
            <option value="" disabled>
              Select a city
            </option>
            {CITY_OPTIONS.map((city) => (
              <option key={city.value} value={city.value}>
                {city.label}
              </option>
            ))}
            <option value="other">Another city — request an assessment</option>
          </select>
          {errors.city ? (
            <p className="in-field__error" id="in-f-city-error">
              {errors.city}
            </p>
          ) : null}
        </div>

        {fields.city === 'other' ? (
          <div className="in-field in-field--full">
            <label htmlFor="in-f-cityother">City / town</label>
            <input
              id="in-f-cityother"
              name="cityOther"
              type="text"
              required
              minLength={2}
              {...bound('cityOther', 'in-f-cityother-error')}
            />
            <p className="in-field__hint">
              TRANSIT will assess service availability for your location — an enquiry does not
              confirm availability.
            </p>
            {errors.cityOther ? (
              <p className="in-field__error" id="in-f-cityother-error">
                {errors.cityOther}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="in-field in-field--full">
          <label htmlFor="in-f-type">Property or facility type</label>
          <select
            id="in-f-type"
            name="propertyType"
            required
            value={fields.propertyType}
            onChange={update('propertyType')}
            aria-invalid={errors.propertyType ? true : undefined}
            aria-describedby={errors.propertyType ? 'in-f-type-error' : undefined}
          >
            <option value="" disabled>
              Select a property or facility type
            </option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.propertyType ? (
            <p className="in-field__error" id="in-f-type-error">
              {errors.propertyType}
            </p>
          ) : null}
        </div>

        <fieldset className="in-field in-field--full in-checkgroup" aria-describedby={errors.serviceRequirements ? 'in-f-services-error' : undefined}>
          <legend>Service requirement</legend>
          <div className="in-checkgroup__options">
            {SERVICE_OPTIONS.map((option) => (
              <label key={option.value} className="in-check">
                <input
                  type="checkbox"
                  name="serviceRequirements"
                  value={option.value}
                  checked={services.includes(option.value)}
                  onChange={toggleService(option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {errors.serviceRequirements ? (
            <p className="in-field__error" id="in-f-services-error">
              {errors.serviceRequirements}
            </p>
          ) : null}
        </fieldset>

        <div className="in-field in-field--full">
          <label htmlFor="in-f-scale">
            Approximate property scale <span className="in-optional">(optional)</span>
          </label>
          <select
            id="in-f-scale"
            name="scale"
            value={fields.scale}
            onChange={update('scale')}
            aria-invalid={errors.scale ? true : undefined}
            aria-describedby={errors.scale ? 'in-f-scale-error' : undefined}
          >
            <option value="">No answer</option>
            {SCALES.map((scale) => (
              <option key={scale.value} value={scale.value}>
                {scale.label}
              </option>
            ))}
          </select>
          {errors.scale ? (
            <p className="in-field__error" id="in-f-scale-error">
              {errors.scale}
            </p>
          ) : null}
        </div>

        <div className="in-field in-field--full">
          <label htmlFor="in-f-message">Message</label>
          <textarea
            id="in-f-message"
            name="message"
            rows={6}
            required
            minLength={10}
            {...bound('message', 'in-f-message-error')}
          />
          {errors.message ? (
            <p className="in-field__error" id="in-f-message-error">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="in-field in-field--full in-consent">
          <label className="in-check" htmlFor="in-f-consent">
            <input
              id="in-f-consent"
              name="consent"
              type="checkbox"
              required
              checked={consent}
              onChange={updateConsent}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={
                errors.consent ? 'in-f-consent-note in-f-consent-error' : 'in-f-consent-note'
              }
            />
            <span>I consent to TRANSIT storing and using these details to respond to my enquiry.</span>
          </label>
          <p className="in-consent__note" id="in-f-consent-note">
            Your details are used only to handle this enquiry and are never sold or shared.
          </p>
          {errors.consent ? (
            <p className="in-field__error" id="in-f-consent-error">
              {errors.consent}
            </p>
          ) : null}
        </div>
      </div>

      {formError ? (
        <p className="in-form__error" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="in-form__foot">
        <button type="submit" className="in-btn in-btn--solid" disabled={sending}>
          {sending ? 'Sending…' : 'Send the enquiry'}
        </button>
      </div>

      <div className="in-hp" aria-hidden="true">
        <label htmlFor="in-f-hpt">Leave this field empty</label>
        <input id="in-f-hpt" name="hpt" type="text" tabIndex={-1} autoComplete="off" />
      </div>
    </form>
  );
}

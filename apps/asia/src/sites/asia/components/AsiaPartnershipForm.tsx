'use client';

import { useState } from 'react';

// Enquiry endpoint — the absolute base when NEXT_PUBLIC_ENQUIRY_API_URL is
// configured (standalone service), same-origin bundled route otherwise.
const ENQUIRY_BASE = (process.env.NEXT_PUBLIC_ENQUIRY_API_URL ?? '').replace(/\/+$/, '');
import type { FormEvent } from 'react';

/**
 * The regional partnership enquiry form — the conversion object of .asia.
 * Posts to the shared, server-validated endpoint /api/enquiry (contract:
 * source 'asia', honeypot `hpt`, consent, submittedAt, then the exact
 * blueprint field set). Client validation runs first and mirrors the
 * server rules; server field errors are mapped back inline; on success
 * the form is replaced by a confirmation state carrying the reference.
 */

const CATEGORIES = [
  {
    value: 'property-hospitality',
    label: 'Property & hospitality enquiry',
    audience: 'Owners and operators of hotels, residences, estates and facilities.',
  },
  {
    value: 'corporate-partnership',
    label: 'Corporate partnership enquiry',
    audience: 'Corporate establishments exploring hospitality, facility and staffing support.',
  },
  {
    value: 'cross-border',
    label: 'Cross-border business enquiry',
    audience: 'Organisations exploring regional or international business collaboration.',
  },
] as const;

type FieldName =
  | 'fullName'
  | 'organisation'
  | 'country'
  | 'designation'
  | 'email'
  | 'phone'
  | 'category'
  | 'description'
  | 'message'
  | 'consent';

type FieldErrors = Partial<Record<FieldName, string>>;

const FIELD_NAMES: FieldName[] = [
  'fullName',
  'organisation',
  'country',
  'designation',
  'email',
  'phone',
  'category',
  'description',
  'message',
  'consent',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[1-9]\d{6,14}$/; // international: optional +, 7–15 digits

type Values = {
  fullName: string;
  organisation: string;
  country: string;
  designation: string;
  email: string;
  phone: string;
  category: string;
  description: string;
  message: string;
  consent: boolean;
};

function readValues(data: FormData): Values {
  return {
    fullName: String(data.get('fullName') ?? '').trim(),
    organisation: String(data.get('organisation') ?? '').trim(),
    country: String(data.get('country') ?? '').trim(),
    designation: String(data.get('designation') ?? '').trim(),
    email: String(data.get('email') ?? '').trim(),
    phone: String(data.get('phone') ?? '').trim(),
    category: String(data.get('category') ?? ''),
    description: String(data.get('description') ?? '').trim(),
    message: String(data.get('message') ?? '').trim(),
    consent: data.get('consent') === 'on',
  };
}

function validate(values: Values): FieldErrors {
  const errors: FieldErrors = {};
  if (values.fullName.length < 2 || values.fullName.length > 160) {
    errors.fullName = 'Enter your full name (2–160 characters).';
  }
  if (values.organisation.length < 2 || values.organisation.length > 160) {
    errors.organisation = 'Enter your organisation (2–160 characters).';
  }
  if (values.country.length < 2 || values.country.length > 80) {
    errors.country = 'Enter the country you are writing from (2–80 characters).';
  }
  if (values.designation.length < 2 || values.designation.length > 160) {
    errors.designation = 'Enter your designation (2–160 characters).';
  }
  if (values.email.length < 5 || values.email.length > 160 || !EMAIL_RE.test(values.email)) {
    errors.email = 'Enter a valid business email address.';
  }
  const phone = values.phone.replace(/[\s()\u2013\u2014-]/g, '');
  if (!PHONE_RE.test(phone)) {
    errors.phone = 'Enter a valid contact number with country code (e.g. +61 2 9123 4567).';
  }
  if (!CATEGORIES.some((category) => category.value === values.category)) {
    errors.category = 'Select an enquiry category.';
  }
  if (values.description.length < 10 || values.description.length > 1200) {
    errors.description = 'Describe the property or business in at least 10 characters (under 1,200).';
  }
  if (values.message.length < 10 || values.message.length > 2000) {
    errors.message = 'Write your message in at least 10 characters (under 2,000).';
  }
  if (!values.consent) {
    errors.consent = 'Your consent is required before TRANSIT can respond.';
  }
  return errors;
}

function describedBy(id: string, hasHint: boolean, hasError: boolean): string | undefined {
  const parts: string[] = [];
  if (hasHint) parts.push(`${id}-hint`);
  if (hasError) parts.push(`${id}-error`);
  return parts.length > 0 ? parts.join(' ') : undefined;
}

export default function AsiaPartnershipForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  function clearError(field: FieldName) {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = readValues(data);

    const clientErrors = validate(values);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setFormError(null);
      return;
    }

    setSending(true);
    setFormError(null);

    try {
      const response = await fetch(`${ENQUIRY_BASE}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'asia',
          submittedAt: Date.now(),
          hpt: String(data.get('hpt') ?? ''),
          consent: values.consent,
          fullName: values.fullName,
          organisation: values.organisation,
          country: values.country,
          designation: values.designation,
          email: values.email,
          phone: values.phone,
          category: values.category,
          description: values.description,
          message: values.message,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reference?: string;
        errors?: Record<string, string>;
        formError?: string;
      } | null;

      if (response.status === 200 && payload?.ok && payload.reference) {
        setReference(payload.reference);
        return;
      }

      if (response.status === 400 && payload?.errors) {
        const serverErrors: FieldErrors = {};
        for (const [field, message] of Object.entries(payload.errors)) {
          if ((FIELD_NAMES as string[]).includes(field)) {
            serverErrors[field as FieldName] = message;
          }
        }
        setErrors(serverErrors);
        setFormError(
          payload.formError ??
            'The desk could not accept the enquiry as sent. Please review the highlighted fields.',
        );
        return;
      }

      setFormError(
        payload?.formError ??
          'The enquiry could not be sent just now. Please try again, or write to info@transithospitality.com.',
      );
    } catch {
      setFormError(
        'The enquiry could not be sent just now. Please try again, or write to info@transithospitality.com.',
      );
    } finally {
      setSending(false);
    }
  }

  if (reference) {
    return (
      <div className="asia-success" role="status">
        <p className="asia-success__eyebrow">Enquiry received</p>
        <p className="asia-success__ref">
          Reference — <strong>{reference}</strong>
        </p>
        <p className="asia-success__line">
          Your enquiry has been received. A TRANSIT desk responds personally.
        </p>
      </div>
    );
  }

  return (
    <form className="asia-form" onSubmit={handleSubmit} noValidate aria-busy={sending}>
      <input
        className="asia-hp"
        type="text"
        name="hpt"
        defaultValue=""
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="asia-form__grid">
        <div className="asia-form__row">
          <div className="asia-field">
            <label className="asia-label" htmlFor="asia-f-fullname">
              Full name <span className="asia-label--req" aria-hidden="true">*</span>
            </label>
            <input
              className="asia-input"
              id="asia-f-fullname"
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={160}
              aria-invalid={errors.fullName ? true : undefined}
              aria-describedby={describedBy('asia-f-fullname', false, Boolean(errors.fullName))}
              onChange={() => clearError('fullName')}
            />
            {errors.fullName ? (
              <p className="asia-error" id="asia-f-fullname-error">{errors.fullName}</p>
            ) : null}
          </div>
          <div className="asia-field">
            <label className="asia-label" htmlFor="asia-f-organisation">
              Organisation <span className="asia-label--req" aria-hidden="true">*</span>
            </label>
            <input
              className="asia-input"
              id="asia-f-organisation"
              name="organisation"
              type="text"
              autoComplete="organization"
              maxLength={160}
              aria-invalid={errors.organisation ? true : undefined}
              aria-describedby={describedBy('asia-f-organisation', false, Boolean(errors.organisation))}
              onChange={() => clearError('organisation')}
            />
            {errors.organisation ? (
              <p className="asia-error" id="asia-f-organisation-error">{errors.organisation}</p>
            ) : null}
          </div>
        </div>

        <div className="asia-form__row">
          <div className="asia-field">
            <label className="asia-label" htmlFor="asia-f-country">
              Country <span className="asia-label--req" aria-hidden="true">*</span>
            </label>
            <input
              className="asia-input"
              id="asia-f-country"
              name="country"
              type="text"
              autoComplete="country-name"
              maxLength={80}
              aria-invalid={errors.country ? true : undefined}
              aria-describedby={describedBy('asia-f-country', false, Boolean(errors.country))}
              onChange={() => clearError('country')}
            />
            {errors.country ? (
              <p className="asia-error" id="asia-f-country-error">{errors.country}</p>
            ) : null}
          </div>
          <div className="asia-field">
            <label className="asia-label" htmlFor="asia-f-designation">
              Designation <span className="asia-label--req" aria-hidden="true">*</span>
            </label>
            <input
              className="asia-input"
              id="asia-f-designation"
              name="designation"
              type="text"
              autoComplete="organization-title"
              maxLength={160}
              aria-invalid={errors.designation ? true : undefined}
              aria-describedby={describedBy('asia-f-designation', false, Boolean(errors.designation))}
              onChange={() => clearError('designation')}
            />
            {errors.designation ? (
              <p className="asia-error" id="asia-f-designation-error">{errors.designation}</p>
            ) : null}
          </div>
        </div>

        <div className="asia-form__row">
          <div className="asia-field">
            <label className="asia-label" htmlFor="asia-f-email">
              Business email <span className="asia-label--req" aria-hidden="true">*</span>
            </label>
            <input
              className="asia-input"
              id="asia-f-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={160}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy('asia-f-email', false, Boolean(errors.email))}
              onChange={() => clearError('email')}
            />
            {errors.email ? (
              <p className="asia-error" id="asia-f-email-error">{errors.email}</p>
            ) : null}
          </div>
          <div className="asia-field">
            <label className="asia-label" htmlFor="asia-f-phone">
              Contact number with country code <span className="asia-label--req" aria-hidden="true">*</span>
            </label>
            <input
              className="asia-input"
              id="asia-f-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+61 2 9XXX XXXX"
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={describedBy('asia-f-phone', true, Boolean(errors.phone))}
              onChange={() => clearError('phone')}
            />
            <p className="asia-hint" id="asia-f-phone-hint">Include your country code</p>
            {errors.phone ? (
              <p className="asia-error" id="asia-f-phone-error">{errors.phone}</p>
            ) : null}
          </div>
        </div>

        <div className="asia-field">
          <label className="asia-label" htmlFor="asia-f-category">
            Enquiry category <span className="asia-label--req" aria-hidden="true">*</span>
          </label>
          <select
            className="asia-select"
            id="asia-f-category"
            name="category"
            defaultValue=""
            required
            aria-invalid={errors.category ? true : undefined}
            aria-describedby={describedBy('asia-f-category', false, Boolean(errors.category))}
            onChange={() => clearError('category')}
          >
            <option value="" disabled>
              Select an enquiry category
            </option>
            {CATEGORIES.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
          {errors.category ? (
            <p className="asia-error" id="asia-f-category-error">{errors.category}</p>
          ) : null}
        </div>

        <div className="asia-field">
          <label className="asia-label" htmlFor="asia-f-description">
            Property or business description <span className="asia-label--req" aria-hidden="true">*</span>
          </label>
          <textarea
            className="asia-textarea"
            id="asia-f-description"
            name="description"
            rows={4}
            maxLength={1200}
            aria-invalid={errors.description ? true : undefined}
            aria-describedby={describedBy('asia-f-description', true, Boolean(errors.description))}
            onChange={() => clearError('description')}
          />
          <p className="asia-hint" id="asia-f-description-hint">
            The asset, portfolio or organisation you represent, and where it stands.
          </p>
          {errors.description ? (
            <p className="asia-error" id="asia-f-description-error">{errors.description}</p>
          ) : null}
        </div>

        <div className="asia-field">
          <label className="asia-label" htmlFor="asia-f-message">
            Message <span className="asia-label--req" aria-hidden="true">*</span>
          </label>
          <textarea
            className="asia-textarea"
            id="asia-f-message"
            name="message"
            rows={6}
            maxLength={2000}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy('asia-f-message', false, Boolean(errors.message))}
            onChange={() => clearError('message')}
          />
          {errors.message ? (
            <p className="asia-error" id="asia-f-message-error">{errors.message}</p>
          ) : null}
        </div>
      </div>

      <div className="asia-consent">
        <div className="asia-consent__row">
          <input
            id="asia-f-consent"
            name="consent"
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy('asia-f-consent', true, Boolean(errors.consent))}
            onChange={() => clearError('consent')}
          />
          <label className="asia-consent__text" htmlFor="asia-f-consent">
            I consent to TRANSIT storing and using these details to respond to my enquiry.
          </label>
        </div>
        <p className="asia-consent__note" id="asia-f-consent-hint">
          Your details are used only to handle this enquiry and are never sold or shared.
        </p>
        {errors.consent ? (
          <p className="asia-error" id="asia-f-consent-error">{errors.consent}</p>
        ) : null}
      </div>

      {formError ? (
        <p className="asia-formerror" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="asia-form__actions">
        <button className="asia-btn asia-btn--solid" type="submit" disabled={sending}>
          {sending ? 'Sending the enquiry' : 'Submit enquiry'}
        </button>
        <p className="asia-form__meta">All fields are required.</p>
      </div>
    </form>
  );
}

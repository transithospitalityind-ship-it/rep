'use client';

import { useState } from 'react';

// Enquiry endpoint — the absolute base when NEXT_PUBLIC_ENQUIRY_API_URL is
// configured (standalone service), same-origin bundled route otherwise.
const ENQUIRY_BASE = (process.env.NEXT_PUBLIC_ENQUIRY_API_URL ?? '').replace(/\/+$/, '');
import type { ChangeEvent, FormEvent } from 'react';

/**
 * EuPartnershipForm — the enquiry form of transithospitality.eu.
 *
 * Posts to the shared, server-validated endpoint /api/enquiry with source
 * 'eu' (the endpoint is built and is not modified here). Client-side
 * validation mirrors the server rules; field errors from the server are
 * mapped inline. On success the form is replaced by a confirmation state
 * showing the reference. The honeypot stays empty and off-screen; the
 * submit timestamp is set at submit time.
 */

const CATEGORIES: ReadonlyArray<{ value: string; label: string }> = [
  { value: 'hospitality-partnerships', label: 'Hospitality partnerships' },
  { value: 'property-management', label: 'Property-management enquiries' },
  { value: 'corporate-collaboration', label: 'Corporate collaboration' },
  { value: 'business-development', label: 'Business development' },
  { value: 'general', label: 'General enquiries' },
];

type FieldKey =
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

type FieldErrors = Partial<Record<FieldKey, string>>;

interface FormValues {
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
  hpt: string;
}

const EMPTY_VALUES: FormValues = {
  fullName: '',
  organisation: '',
  country: '',
  designation: '',
  email: '',
  phone: '',
  category: '',
  description: '',
  message: '',
  consent: false,
  hpt: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** International number: optional +, 7–15 digits, first digit 1–9 (E.164-ish). */
const PHONE_RE = /^\+?[1-9]\d{6,14}$/;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (values.fullName.trim().length < 2) errors.fullName = 'Enter your full name.';
  if (values.organisation.trim().length < 2)
    errors.organisation = 'Enter the organisation behind the enquiry.';
  if (values.country.trim().length < 2) errors.country = 'Enter your country.';
  if (values.designation.trim().length < 2)
    errors.designation = 'Enter your designation or role.';
  const email = values.email.trim();
  if (email.length === 0) errors.email = 'Enter a business email address.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid business email address.';
  const phone = values.phone.replace(/[\s()\u2013\u2014-]/g, '');
  if (phone.length === 0) errors.phone = 'Enter a contact number that includes your country code.';
  else if (!PHONE_RE.test(phone))
    errors.phone = 'Enter a valid contact number with country code, e.g. +49 30 1234567.';
  if (!values.category) errors.category = 'Select an enquiry category.';
  if (values.description.trim().length < 10)
    errors.description = 'Describe the property or business in at least ten characters.';
  if (values.message.trim().length < 10)
    errors.message = 'Tell the desk what you need in at least ten characters.';
  if (!values.consent) errors.consent = 'Your consent is required before TRANSIT can respond.';
  return errors;
}

export function EuPartnershipForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  function clearError(key: FieldKey) {
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function update(key: FieldKey) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((previous) => ({ ...previous, [key]: value }));
      clearError(key);
    };
  }

  function updateConsent(event: ChangeEvent<HTMLInputElement>) {
    const checked = event.target.checked;
    setValues((previous) => ({ ...previous, consent: checked }));
    clearError('consent');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (posting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFormError(null);
    const invalidKeys = Object.keys(nextErrors) as FieldKey[];
    if (invalidKeys.length > 0) {
      document.getElementById(`eu-f-${invalidKeys[0]}`)?.focus();
      return;
    }

    setPosting(true);
    try {
      const response = await fetch(`${ENQUIRY_BASE}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'eu',
          submittedAt: Date.now(),
          hpt: values.hpt,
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
      const data = (await response.json().catch(() => null)) as {
        ok: boolean;
        reference?: string;
        errors?: Record<string, string>;
        formError?: string;
      } | null;

      if (response.ok && data?.ok && data.reference) {
        setReference(data.reference);
        return;
      }

      if (data?.errors) {
        const serverErrors: FieldErrors = {};
        for (const key of Object.keys(data.errors) as FieldKey[]) {
          serverErrors[key] = data.errors[key];
        }
        setErrors(serverErrors);
        const firstBad = (Object.keys(serverErrors) as FieldKey[])[0];
        if (firstBad) document.getElementById(`eu-f-${firstBad}`)?.focus();
      }
      setFormError(
        data?.formError ??
          'The enquiry could not be sent as written. Please check the highlighted fields and try again.',
      );
    } catch {
      setFormError(
        'The enquiry could not be sent. Please try again, or write to info@transithospitality.com.',
      );
    } finally {
      setPosting(false);
    }
  }

  if (reference) {
    return (
      <div className="eu-success" role="status">
        <p className="eu-success__eyebrow">Enquiry received</p>
        <p className="eu-success__line">
          Your enquiry has been received. A TRANSIT desk responds personally.
        </p>
        <p className="eu-success__ref">
          Reference <strong>{reference}</strong>
        </p>
      </div>
    );
  }

  return (
    <form className="eu-form" onSubmit={handleSubmit} noValidate>
      <p className="eu-form__note">
        All fields are required. The form collects the minimum needed to respond.
      </p>

      <div className="eu-form__grid">
        <div className="eu-field">
          <label className="eu-field__label" htmlFor="eu-f-fullName">
            Full name
          </label>
          <input
            className="eu-field__control"
            id="eu-f-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={160}
            required
            aria-required="true"
            value={values.fullName}
            onChange={update('fullName')}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? 'eu-f-fullName-error' : undefined}
          />
          {errors.fullName && (
            <p className="eu-field__error" id="eu-f-fullName-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="eu-field">
          <label className="eu-field__label" htmlFor="eu-f-organisation">
            Organisation
          </label>
          <input
            className="eu-field__control"
            id="eu-f-organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            maxLength={160}
            required
            aria-required="true"
            value={values.organisation}
            onChange={update('organisation')}
            aria-invalid={errors.organisation ? true : undefined}
            aria-describedby={errors.organisation ? 'eu-f-organisation-error' : undefined}
          />
          {errors.organisation && (
            <p className="eu-field__error" id="eu-f-organisation-error">
              {errors.organisation}
            </p>
          )}
        </div>

        <div className="eu-field">
          <label className="eu-field__label" htmlFor="eu-f-country">
            Country
          </label>
          <input
            className="eu-field__control"
            id="eu-f-country"
            name="country"
            type="text"
            autoComplete="country-name"
            maxLength={80}
            required
            aria-required="true"
            value={values.country}
            onChange={update('country')}
            aria-invalid={errors.country ? true : undefined}
            aria-describedby={errors.country ? 'eu-f-country-error' : undefined}
          />
          {errors.country && (
            <p className="eu-field__error" id="eu-f-country-error">
              {errors.country}
            </p>
          )}
        </div>

        <div className="eu-field">
          <label className="eu-field__label" htmlFor="eu-f-designation">
            Designation
          </label>
          <input
            className="eu-field__control"
            id="eu-f-designation"
            name="designation"
            type="text"
            autoComplete="organization-title"
            maxLength={160}
            required
            aria-required="true"
            value={values.designation}
            onChange={update('designation')}
            aria-invalid={errors.designation ? true : undefined}
            aria-describedby={errors.designation ? 'eu-f-designation-error' : undefined}
          />
          {errors.designation && (
            <p className="eu-field__error" id="eu-f-designation-error">
              {errors.designation}
            </p>
          )}
        </div>

        <div className="eu-field">
          <label className="eu-field__label" htmlFor="eu-f-email">
            Business email
          </label>
          <input
            className="eu-field__control"
            id="eu-f-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            required
            aria-required="true"
            value={values.email}
            onChange={update('email')}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'eu-f-email-error' : undefined}
          />
          {errors.email && (
            <p className="eu-field__error" id="eu-f-email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="eu-field">
          <label className="eu-field__label" htmlFor="eu-f-phone">
            Contact number
          </label>
          <input
            className="eu-field__control"
            id="eu-f-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            placeholder="+49 30 XXXXXXX"
            required
            aria-required="true"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={
              errors.phone ? 'eu-f-phone-hint eu-f-phone-error' : 'eu-f-phone-hint'
            }
          />
          <p className="eu-field__hint" id="eu-f-phone-hint">
            Include your country code
          </p>
          {errors.phone && (
            <p className="eu-field__error" id="eu-f-phone-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="eu-field eu-field--full">
          <label className="eu-field__label" htmlFor="eu-f-category">
            Enquiry category
          </label>
          <select
            className="eu-field__control eu-field__control--select"
            id="eu-f-category"
            name="category"
            required
            aria-required="true"
            value={values.category}
            onChange={update('category')}
            aria-invalid={errors.category ? true : undefined}
            aria-describedby={errors.category ? 'eu-f-category-error' : undefined}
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
          {errors.category && (
            <p className="eu-field__error" id="eu-f-category-error">
              {errors.category}
            </p>
          )}
        </div>

        <div className="eu-field eu-field--full">
          <label className="eu-field__label" htmlFor="eu-f-description">
            Property or business description
          </label>
          <textarea
            className="eu-field__control eu-field__control--area"
            id="eu-f-description"
            name="description"
            rows={4}
            maxLength={1200}
            required
            aria-required="true"
            value={values.description}
            onChange={update('description')}
            aria-invalid={errors.description ? true : undefined}
            aria-describedby={errors.description ? 'eu-f-description-error' : undefined}
          />
          {errors.description && (
            <p className="eu-field__error" id="eu-f-description-error">
              {errors.description}
            </p>
          )}
        </div>

        <div className="eu-field eu-field--full">
          <label className="eu-field__label" htmlFor="eu-f-message">
            Message
          </label>
          <textarea
            className="eu-field__control eu-field__control--area"
            id="eu-f-message"
            name="message"
            rows={6}
            maxLength={2000}
            required
            aria-required="true"
            value={values.message}
            onChange={update('message')}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'eu-f-message-error' : undefined}
          />
          {errors.message && (
            <p className="eu-field__error" id="eu-f-message-error">
              {errors.message}
            </p>
          )}
        </div>

        <div className="eu-consent">
          <input
            className="eu-consent__box"
            id="eu-f-consent"
            name="consent"
            type="checkbox"
            required
            aria-required="true"
            checked={values.consent}
            onChange={updateConsent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'eu-f-consent-error' : undefined}
          />
          <label className="eu-consent__label" htmlFor="eu-f-consent">
            I consent to TRANSIT storing and using these details to respond to my enquiry.
          </label>
          {errors.consent && (
            <p className="eu-field__error" id="eu-f-consent-error">
              {errors.consent}
            </p>
          )}
        </div>

        <div className="eu-form__actions">
          <button
            className="eu-btn eu-btn--solid"
            type="submit"
            disabled={posting}
            aria-busy={posting}
          >
            {posting ? 'Sending the enquiry…' : 'Send the enquiry'}
          </button>
          {formError && (
            <p className="eu-form__formerror" role="alert">
              {formError}
            </p>
          )}
        </div>
      </div>

      <div className="eu-hp" aria-hidden="true">
        <input
          id="eu-f-hpt"
          name="hpt"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.hpt}
          onChange={(event) => setValues((previous) => ({ ...previous, hpt: event.target.value }))}
        />
      </div>
    </form>
  );
}

export default EuPartnershipForm;

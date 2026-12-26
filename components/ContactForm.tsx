"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { ENQUIRY_REGIONS, ENQUIRY_TYPES } from "@/lib/enquiries";

type FormState = {
  name: string;
  email: string;
  organization: string;
  region: string;
  enquiryType: string;
  message: string;
  consentGiven: boolean;
  website: string;
};

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  organization: "",
  region: "kenya",
  enquiryType: "partnership",
  message: "",
  consentGiven: false,
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 15) {
      errors.message =
        "Please share at least 15 characters about your enquiry.";
    }
    if (!form.consentGiven) {
      errors.consentGiven = "Please confirm you agree to our privacy policy.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError("Please review the highlighted fields before submitting.");
      requestAnimationFrame(() => alertRef.current?.focus());
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceCode?: string;
      };

      if (!res.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        const msg =
          data.error || "Could not submit your enquiry. Please try again.";
        setFormError(
          data.referenceCode
            ? `${msg} (Reference: ${data.referenceCode})`
            : msg
        );
        requestAnimationFrame(() => alertRef.current?.focus());
        return;
      }

      setSubmittedRef(data.referenceCode || "ENQ-RECEIVED");
      setForm(INITIAL_STATE);
    } catch {
      setFormError(
        "A network error occurred while sending your enquiry. Please try again."
      );
      requestAnimationFrame(() => alertRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-6 text-[var(--ink-primary)]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2 className="text-lg font-bold">Enquiry received</h2>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Thank you for contacting The Shilingi Times. Your reference code
              is{" "}
              <span className="font-mono font-semibold text-[var(--ink-primary)]">
                {submittedRef}
              </span>
              . Our editorial or partnerships desk will follow up via email.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="mt-2 inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 sm:p-8"
    >
      {formError && (
        <div
          ref={alertRef}
          role="alert"
          tabIndex={-1}
          className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 dark:text-red-300"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>{formError}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Full name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "enquiry-name-err" : undefined}
            className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
          />
          {fieldErrors.name && (
            <p
              id="enquiry-name-err"
              className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Email address <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "enquiry-email-err" : undefined
            }
            className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
          />
          {fieldErrors.email && (
            <p
              id="enquiry-email-err"
              className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-organization"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Organization{" "}
            <span className="font-normal text-[var(--ink-muted)]">
              (optional)
            </span>
          </label>
          <input
            id="enquiry-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            value={form.organization}
            onChange={(e) => setForm({ ...form, organization: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-region"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            Market / Region
          </label>
          <select
            id="enquiry-region"
            name="region"
            value={form.region}
            onChange={(e) => setForm({ ...form, region: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
          >
            {ENQUIRY_REGIONS.map((region) => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-type"
          className="block text-sm font-semibold text-[var(--ink-primary)]"
        >
          Enquiry type <span className="text-red-600">*</span>
        </label>
        <select
          id="enquiry-type"
          name="enquiryType"
          required
          value={form.enquiryType}
          onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
          className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
        >
          {ENQUIRY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-sm font-semibold text-[var(--ink-primary)]"
        >
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "enquiry-message-err" : "enquiry-message-hint"
          }
          className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30"
        />
        <p
          id="enquiry-message-hint"
          className="mt-1 text-xs text-[var(--ink-muted)]"
        >
          Include relevant dates, campaign goals, or story context (minimum 15
          characters).
        </p>
        {fieldErrors.message && (
          <p
            id="enquiry-message-err"
            className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
          >
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-start gap-2.5">
          <input
            id="enquiry-consent"
            name="consentGiven"
            type="checkbox"
            checked={form.consentGiven}
            onChange={(e) =>
              setForm({ ...form, consentGiven: e.target.checked })
            }
            aria-invalid={Boolean(fieldErrors.consentGiven)}
            aria-describedby={
              fieldErrors.consentGiven ? "enquiry-consent-err" : undefined
            }
            className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--border-subtle)] accent-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/40"
          />
          <label
            htmlFor="enquiry-consent"
            className="text-xs leading-relaxed text-[var(--ink-secondary)]"
          >
            I consent to The Shilingi Times storing and processing my details to
            respond to this enquiry under the Kenya Data Protection Act, 2019,
            as described in the{" "}
            <Link
              href="/privacy#website"
              className="font-semibold text-[var(--accent)] underline"
            >
              Website Privacy Policy
            </Link>
            . <span className="text-red-600">*</span>
          </label>
        </div>
        {fieldErrors.consentGiven && (
          <p
            id="enquiry-consent-err"
            className="mt-1 text-xs font-medium text-red-600 dark:text-red-400"
          >
            {fieldErrors.consentGiven}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Sending enquiry..." : "Submit enquiry"}
      </button>
    </form>
  );
}

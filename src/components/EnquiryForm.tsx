import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Check, CheckCircle2, Copy, Loader2, MessageCircle, Send } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';
import { formatPhoneDisplay, telHref, todayIST, waHref } from '../lib/format';
import {
  SERVICE_KEY_TO_NAME,
  SERVICE_OPTIONS,
  validateEnquiry,
  type EnquiryValues,
} from '../lib/validation';
import { WA_MESSAGES } from '../lib/whatsapp';

type SuccessResult = { ref: string; whatsapp_url: string; whatsapp_message: string };

const EMPTY = {
  name: '',
  phone: '',
  service: SERVICE_OPTIONS[0],
  pickup: '',
  destination: '',
  goods: '',
  preferred_date: '',
  requirements: '',
  website: '',
};

function Field({
  id,
  label,
  required = false,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}{' '}
        {required ? (
          <span className="text-brand-red" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="font-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function EnquiryForm({ defaultServiceKey }: { defaultServiceKey?: string }) {
  const { profile } = useSiteData();
  const [values, setValues] = useState<EnquiryValues>({ ...EMPTY, form_started_at: Date.now() });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState<SuccessResult | null>(null);
  const [copied, setCopied] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const today = useMemo(() => todayIST(), []);

  useEffect(() => {
    if (defaultServiceKey && SERVICE_KEY_TO_NAME[defaultServiceKey]) {
      setValues((v) => ({ ...v, service: SERVICE_KEY_TO_NAME[defaultServiceKey] }));
    }
  }, [defaultServiceKey]);

  const set = (field: keyof EnquiryValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[field];
        return next;
      });
    }
  };

  const describedBy = (id: string, hint?: string) =>
    errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const focusField = (name: string) => {
    formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError('');
    setCopied(false);
    const errs = validateEnquiry(values, today);
    setErrors(errs);
    const keys = Object.keys(errs);
    if (keys.length) {
      focusField(keys[0]);
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        if (data?.errors) setErrors(data.errors);
        throw new Error(data?.error || 'Your enquiry could not be sent. Please call or WhatsApp +91 63062 81618.');
      }
      const success: SuccessResult = {
        ref: data.ref,
        whatsapp_url: data.whatsapp_url,
        whatsapp_message: data.whatsapp_message,
      };
      setResult(success);
      setStatus('success');
      window.setTimeout(() => successRef.current?.focus(), 60);
      // Open WhatsApp with the prepared message. If a browser blocks the popup,
      // the success panel keeps a prominent button to open it manually.
      try {
        window.open(success.whatsapp_url, '_blank', 'noopener,noreferrer');
      } catch {
        /* popup blocked — button remains available */
      }
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or call +91 63062 81618.',
      );
    }
  };

  const copyMessage = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.whatsapp_message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setServerError('Could not copy automatically. Please select the message text and copy it manually.');
    }
  };

  const reset = () => {
    setValues({ ...EMPTY, form_started_at: Date.now() });
    setErrors({});
    setResult(null);
    setServerError('');
    setStatus('idle');
  };

  if (status === 'success' && result) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-wa/30 bg-white p-6 shadow-sm outline-none sm:p-8"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-wa/10 text-wa">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-2xl font-bold leading-tight text-navy-950 sm:text-3xl">
              Enquiry received — reference {result.ref}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">
              Your enquiry has been saved and a WhatsApp message with your details has been prepared.{' '}
              <strong className="font-semibold text-navy-950">Your booking is not confirmed yet.</strong>{' '}
              Jaiswal Tempo Service will confirm the vehicle, date and charges with you by call or WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Your WhatsApp message</p>
          <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-navy-950">
            {result.whatsapp_message}
          </pre>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={result.whatsapp_url} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Open WhatsApp &amp; send
          </a>
          <button type="button" onClick={() => void copyMessage()} className="btn btn-outline btn-lg">
            {copied ? <Check className="h-5 w-5" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy message'}
          </button>
          <button type="button" onClick={reset} className="btn btn-ghost btn-lg">
            Send another enquiry
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          If WhatsApp did not open automatically, tap “Open WhatsApp &amp; send”. You can also call{' '}
          <a href={telHref(profile.phone)} className="font-semibold text-brand-red underline">
            {formatPhoneDisplay(profile.phone)}
          </a>
          .
        </p>
      </div>
    );
  }

  const errorKeys = Object.keys(errors);

  return (
    <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">Send an enquiry</h3>
          <p className="mt-1 text-[15px] text-muted">
            Fill in your requirement and we will prepare a WhatsApp message for you to send to JTS.
          </p>
        </div>
        <a
          href={waHref(profile.whatsapp, WA_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa btn-sm shrink-0"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
        </a>
      </div>

      <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
        {errorKeys.length > 0 ? (
          <div role="alert" className="rounded-2xl border border-brand-red/30 bg-brand-red-light p-4 text-sm text-brand-red-dark">
            <p className="font-semibold">Please fix the following before sending:</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5">
              {errorKeys.map((k) => (
                <li key={k}>
                  <a
                    href={`#${k}`}
                    onClick={(e) => {
                      e.preventDefault();
                      focusField(k);
                    }}
                    className="underline underline-offset-2"
                  >
                    {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {status === 'error' && serverError ? (
          <div role="alert" className="rounded-2xl border border-brand-red/30 bg-brand-red-light p-4 text-sm font-medium text-brand-red-dark">
            {serverError}
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Your name" required error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              value={values.name}
              onChange={(e) => set('name', e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy('name')}
              className="field-input"
              placeholder="e.g. Rahul Verma"
            />
          </Field>

          <Field id="phone" label="Mobile number" required error={errors.phone} hint="10-digit Indian mobile number">
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
              maxLength={16}
              value={values.phone}
              onChange={(e) => set('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy('phone', '10-digit Indian mobile number')}
              className="field-input"
              placeholder="e.g. 98765 43210"
            />
          </Field>

          <Field id="service" label="Service needed">
            <select
              id="service"
              name="service"
              value={values.service}
              onChange={(e) => set('service', e.target.value)}
              className="field-input"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </Field>

          <Field id="preferred_date" label="Preferred date" error={errors.preferred_date} hint="You can leave this blank if unsure">
            <input
              id="preferred_date"
              name="preferred_date"
              type="date"
              min={today}
              value={values.preferred_date}
              onChange={(e) => set('preferred_date', e.target.value)}
              aria-invalid={Boolean(errors.preferred_date)}
              aria-describedby={describedBy('preferred_date', 'You can leave this blank if unsure')}
              className="field-input"
            />
          </Field>

          <Field id="pickup" label="Pickup location" required error={errors.pickup}>
            <input
              id="pickup"
              name="pickup"
              type="text"
              required
              maxLength={140}
              value={values.pickup}
              onChange={(e) => set('pickup', e.target.value)}
              aria-invalid={Boolean(errors.pickup)}
              aria-describedby={describedBy('pickup')}
              className="field-input"
              placeholder="Area, landmark or full address"
            />
          </Field>

          <Field id="destination" label="Destination" required error={errors.destination}>
            <input
              id="destination"
              name="destination"
              type="text"
              required
              maxLength={140}
              value={values.destination}
              onChange={(e) => set('destination', e.target.value)}
              aria-invalid={Boolean(errors.destination)}
              aria-describedby={describedBy('destination')}
              className="field-input"
              placeholder="Area, landmark or full address"
            />
          </Field>
        </div>

        <Field
          id="goods"
          label="Goods description"
          required
          error={errors.goods}
          hint="List the main items and approximate quantity, e.g. 1 fridge, 1 bed, 6 boxes"
        >
          <textarea
            id="goods"
            name="goods"
            rows={3}
            required
            maxLength={600}
            value={values.goods}
            onChange={(e) => set('goods', e.target.value)}
            aria-invalid={Boolean(errors.goods)}
            aria-describedby={describedBy('goods', 'List the main items and approximate quantity, e.g. 1 fridge, 1 bed, 6 boxes')}
            className="field-input resize-y"
            placeholder="What are you moving?"
          />
        </Field>

        <Field
          id="requirements"
          label="Additional requirements"
          error={errors.requirements}
          hint="Floor or lift details, loading help needed, timing, fragile items, etc."
        >
          <textarea
            id="requirements"
            name="requirements"
            rows={3}
            maxLength={800}
            value={values.requirements}
            onChange={(e) => set('requirements', e.target.value)}
            aria-invalid={Boolean(errors.requirements)}
            aria-describedby={describedBy('requirements', 'Floor or lift details, loading help needed, timing, fragile items, etc.')}
            className="field-input resize-y"
            placeholder="Anything else JTS should know?"
          />
        </Field>

        {/* Honeypot field for spam bots — hidden from visitors and assistive tech */}
        <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => set('website', e.target.value)}
          />
        </div>

        <button type="submit" disabled={status === 'submitting'} className="btn btn-red btn-lg w-full">
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending your enquiry…
            </>
          ) : (
            <>
              <Send className="h-5 w-5" aria-hidden="true" /> Send Enquiry &amp; Continue on WhatsApp
            </>
          )}
        </button>

        <p className="text-xs leading-relaxed text-muted">
          By sending this enquiry you agree to our{' '}
          <a href="/privacy-policy" className="font-semibold text-navy-900 underline">
            Privacy Policy
          </a>
          . Sending the form does not confirm a booking — Jaiswal Tempo Service confirms availability, vehicle and
          charges with you first.
        </p>
      </form>
    </div>
  );
}

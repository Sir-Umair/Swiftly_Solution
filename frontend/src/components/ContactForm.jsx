'use client';

import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteData';

export default function ContactForm({
  source = 'home',
  options = [],
  selectLabel = 'Service Required *',
  selectPlaceholder = 'Select a service...',
  detailsLabel = 'Project Details *',
  detailsPlaceholder = 'Share your target niche, preferred DR range, monthly goals, or agency requirements...',
  submitLabel = 'Request a Quote',
  selectedValue = '',
  onSelectionChange,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [selection, setSelection] = useState(selectedValue);
  const [details, setDetails] = useState('');
  const [companyHp, setCompanyHp] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState('');
  const [fallbackMailto, setFallbackMailto] = useState('');

  const dropdownRef = useRef(null);

  const buildLocalMailto = () => {
    const subject = `[Swiftify Solutions] ${
      source === 'pricing' ? 'Proposal Request' : 'New Inquiry'
    }: ${selection || 'General'} — ${name.trim() || 'Website Visitor'}`;
    const body = [
      `Name: ${name.trim()}`,
      `Business Email: ${email.trim()}`,
      `Website: ${website.trim()}`,
      `${source === 'pricing' ? 'Plan / Service' : 'Service Required'}: ${selection}`,
      '',
      'Project / Campaign Details:',
      details.trim(),
    ].join('\n');
    return `mailto:${encodeURIComponent(SITE_CONFIG.contactEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  useEffect(() => {
    if (selectedValue) {
      setSelection(selectedValue);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [selectedValue]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const chooseOption = (opt) => {
    setSelection(opt);
    setDropdownOpen(false);
    setErrors((prev) => ({ ...prev, service: undefined }));
    if (onSelectionChange) onSelectionChange(opt);
  };

  const validateClient = () => {
    const nextErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (!/^https?:\/\/.+\..+/.test(website.trim())) {
      nextErrors.website = 'Please enter a valid website URL (including https://).';
    }
    if (!selection) {
      nextErrors.service =
        source === 'pricing' ? 'Please select a plan or service.' : 'Please select a service.';
    }
    if (details.trim().length < 10) {
      nextErrors.details = 'Please provide brief project details (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setFallbackMailto('');
    setResult(null);

    if (!validateClient()) return;

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      // Use same-origin /api/contact by default (proxied by Next.js rewrites to backend:5000).
      // Works seamlessly on localhost, 127.0.0.1, and LAN IPs like 192.168.1.3:3000 with zero CORS issues.
      const configuredBase = (process.env.NEXT_PUBLIC_API_URL || '').trim().replace(/\/$/, '');
      const endpoint = configuredBase ? `${configuredBase}/api/contact` : '/api/contact';

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          website: website.trim(),
          service: selection,
          details: details.trim(),
          source,
          company_hp: companyHp,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : null;

      if (!data) {
        setFallbackMailto(buildLocalMailto());
        setServerError(
          `The inquiry backend server (port 5000) is not responding right now. Start it with "cd backend && npm run dev" or send your inquiry directly to ${SITE_CONFIG.contactEmail} below.`
        );
        return;
      }

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setFallbackMailto(buildLocalMailto());
        setServerError(
          data.message ||
            `We could not send your request right now. Please email ${SITE_CONFIG.contactEmail} directly.`
        );
        return;
      }

      setResult(data);
      setName('');
      setEmail('');
      setWebsite('');
      setSelection('');
      setDetails('');
      if (onSelectionChange) onSelectionChange('');
    } catch (err) {
      setFallbackMailto(buildLocalMailto());
      if (err && err.name === 'AbortError') {
        setServerError(
          `The request timed out waiting for the backend server. Please verify the backend is running or email ${SITE_CONFIG.contactEmail} directly below.`
        );
      } else {
        setServerError(
          `Could not reach the inquiry backend server (make sure "cd backend && npm run dev" is running on port 5000), or click below to email ${SITE_CONFIG.contactEmail} directly.`
        );
      }
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  const isPricing = source === 'pricing';

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Anti-spam honeypot */}
      <input
        type="text"
        name="company_hp"
        value={companyHp}
        onChange={(e) => setCompanyHp(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">Name *</span>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            placeholder="Your full name"
            required
            aria-invalid={Boolean(errors.name)}
            className="w-full min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline hover:border-light-primary/60 focus:border-light-primary focus:ring-2 focus:ring-primary-90 focus:outline-none transition-colors"
          />
          {errors.name && (
            <span role="alert" className="font-body text-body-sm text-light-error">
              {errors.name}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">Business Email *</span>
          <input
            type="email"
            name="email"
            inputMode="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="you@company.com"
            required
            aria-invalid={Boolean(errors.email)}
            className="w-full min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline hover:border-light-primary/60 focus:border-light-primary focus:ring-2 focus:ring-primary-90 focus:outline-none transition-colors"
          />
          {errors.email && (
            <span role="alert" className="font-body text-body-sm text-light-error">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">Website *</span>
          <input
            type="url"
            name="website"
            value={website}
            onChange={(e) => {
              setWebsite(e.target.value);
              if (errors.website) setErrors((p) => ({ ...p, website: undefined }));
            }}
            placeholder="https://yourcompany.com"
            required
            aria-invalid={Boolean(errors.website)}
            className="w-full min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline hover:border-light-primary/60 focus:border-light-primary focus:ring-2 focus:ring-primary-90 focus:outline-none transition-colors"
          />
          {errors.website && (
            <span role="alert" className="font-body text-body-sm text-light-error">
              {errors.website}
            </span>
          )}
        </label>

        {/* Accessible Custom Dropdown */}
        <div ref={dropdownRef} className="flex flex-col gap-1.5 relative">
          <span className="font-label text-label-md text-light-on-surface">{selectLabel}</span>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            aria-invalid={Boolean(errors.service)}
            onClick={() => setDropdownOpen((o) => !o)}
            className={`w-full min-h-[44px] flex items-center justify-between gap-2 rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-left text-body-md hover:border-light-primary focus:border-light-primary focus:ring-2 focus:ring-primary-90 focus:outline-none transition-colors ${
              selection ? 'text-light-on-surface' : 'text-light-outline'
            }`}
          >
            <span className="truncate">{selection || selectPlaceholder}</span>
            <ChevronDown
              className={`w-4 h-4 text-light-on-surface-variant shrink-0 transition-transform duration-150 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {dropdownOpen && (
            <ul
              role="listbox"
              className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-light-surface border border-light-outline-variant rounded-xl p-1.5 editorial-shadow flex flex-col gap-0.5 max-h-64 overflow-y-auto"
            >
              {options.map((opt) => {
                const active = opt === selection;
                return (
                  <li
                    key={opt}
                    role="option"
                    aria-selected={active}
                    onClick={() => chooseOption(opt)}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg cursor-pointer text-body-md transition-colors ${
                      active
                        ? 'bg-light-surface-container text-light-primary font-semibold'
                        : 'text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary'
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {active && <Check className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />}
                  </li>
                );
              })}
            </ul>
          )}

          {errors.service && (
            <span role="alert" className="font-body text-body-sm text-light-error">
              {errors.service}
            </span>
          )}
        </div>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-light-on-surface">{detailsLabel}</span>
        <textarea
          name="details"
          rows={isPricing ? 3 : 4}
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
            if (errors.details) setErrors((p) => ({ ...p, details: undefined }));
          }}
          placeholder={detailsPlaceholder}
          required
          aria-invalid={Boolean(errors.details)}
          className="w-full rounded border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline hover:border-light-primary/60 focus:border-light-primary focus:ring-2 focus:ring-primary-90 focus:outline-none transition-colors"
        />
        {errors.details && (
          <span role="alert" className="font-body text-body-sm text-light-error">
            {errors.details}
          </span>
        )}
      </label>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="cta-btn min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-secondary disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">Sending...</span>
            </>
          ) : (
            <>
              <span className="font-label text-label-lg">{submitLabel}</span>
              {isPricing ? (
                <ArrowRight className="cta-arrow w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </>
          )}
        </button>
        <span className="font-body text-body-sm text-light-outline">
          100% confidential. No commitment required.
        </span>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-2 p-4 rounded-md bg-red-50 border border-red-200 flex flex-col gap-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-body-sm text-red-900 break-words">{serverError}</p>
          </div>
          {fallbackMailto && (
            <div className="flex flex-wrap gap-2 pl-7">
              <a
                href={fallbackMailto}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send via Email App ({SITE_CONFIG.contactEmail})</span>
              </a>
            </div>
          )}
        </div>
      )}

      {result && (
        <div
          role="status"
          className="mt-2 p-4 rounded-md bg-light-surface-container border border-light-primary flex flex-col gap-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-label text-label-lg text-light-on-surface">
                {result.deliveryStatus === 'sent' ? 'Inquiry Sent Successfully' : 'Inquiry Recorded'}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant break-words">
                {result.message}
              </p>
            </div>
          </div>

          {result.mailtoUrl && result.deliveryStatus !== 'sent' && (
            <div className="flex flex-wrap gap-2 pl-7">
              <a
                href={result.mailtoUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send via Email App ({result.recipient})</span>
              </a>
            </div>
          )}
        </div>
      )}
    </form>
  );
}

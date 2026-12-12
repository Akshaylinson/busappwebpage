import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO, type LegalDocKey } from '../data/landingContent';
import { trackEvent } from '../lib/analytics';
import {
  ENQUIRY_CATEGORIES,
  isBusinessEnquiry,
  validateEnquiryInput,
  type EnquiryCategory,
  type EnquiryFormInput,
  type EnquiryValidationErrors,
} from '../lib/enquiryValidation';

interface ContactSectionProps {
  selectedCategory: EnquiryCategory;
  categorySelectionTrigger: number;
  onOpenLegalDoc: (doc: LegalDocKey) => void;
}

interface SubmissionSuccess {
  referenceId: string;
  interestedIn: string;
  message: string;
}

export function ContactSection({
  selectedCategory,
  categorySelectionTrigger,
  onOpenLegalDoc,
}: ContactSectionProps) {
  const formLoadedAtRef = useRef<number>(Date.now());
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<EnquiryFormInput>({
    fullName: '',
    organizationName: '',
    phoneNumber: '',
    email: '',
    interestedIn: selectedCategory,
    busCount: '',
    district: '',
    message: '',
    privacyConsent: false,
    website: '', // Honeypot
  });

  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successInfo, setSuccessInfo] = useState<SubmissionSuccess | null>(null);
  const formStartTrackedRef = useRef(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      interestedIn: selectedCategory,
    }));
    setErrors((prev) => {
      if (!prev.interestedIn && !prev.organizationName) return prev;
      const next = { ...prev };
      delete next.interestedIn;
      if (!isBusinessEnquiry(selectedCategory)) {
        delete next.organizationName;
      }
      return next;
    });
    if (categorySelectionTrigger > 0) {
      setSuccessInfo(null);
      setTimeout(() => {
        fullNameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  }, [selectedCategory, categorySelectionTrigger]);

  const orgRequired = isBusinessEnquiry(formData.interestedIn);

  const updateField = <K extends keyof EnquiryFormInput>(field: K, value: EnquiryFormInput[K]) => {
    if (!formStartTrackedRef.current) {
      formStartTrackedRef.current = true;
      trackEvent('contact_form_start', { category: formData.interestedIn });
      if (formData.interestedIn === 'School Transportation') {
        trackEvent('school_enquiry_start', { category: 'School Transportation' });
      } else if (formData.interestedIn === 'Private Bus Transportation') {
        trackEvent('transit_operator_enquiry', { category: 'Private Bus Transportation' });
      }
    }

    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field as keyof EnquiryValidationErrors];
      return next;
    });
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const payload: EnquiryFormInput = {
      ...formData,
      formLoadedAt: formLoadedAtRef.current,
    };

    const clientCheck = validateEnquiryInput(payload, {
      nowMs: Date.now(),
      minFillTimeMs: 0,
    });

    if (clientCheck.isSpam) {
      setServerError('Unable to verify your submission. Please refresh and try again.');
      return;
    }

    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const emailBody = [
        `Name: ${payload.fullName}`,
        `Interested In: ${payload.interestedIn}`,
        `Organization: ${payload.organizationName || '—'}`,
        `Phone: ${payload.phoneNumber}`,
        `Email: ${payload.email || '—'}`,
        `Bus Count: ${payload.busCount || '—'}`,
        `District: ${payload.district || '—'}`,
        `Message: ${payload.message || '—'}`,
      ].join('\n');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `EvideNow Enquiry — ${payload.interestedIn} — ${payload.fullName}`,
          from_name: payload.fullName,
          replyto: payload.email || undefined,
          message: emailBody,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        setServerError(
          data.message || 'Could not submit your enquiry. Please check your details and try again.'
        );
        return;
      }

      const submittedCategory = formData.interestedIn;
      trackEvent('contact_form_submit', { category: submittedCategory });
      if (submittedCategory === 'School Transportation') {
        trackEvent('school_enquiry_submit', { category: submittedCategory });
      } else if (submittedCategory === 'Private Bus Transportation') {
        trackEvent('transit_operator_enquiry_submit', { category: submittedCategory });
      }

      setSuccessInfo({
        referenceId: `EVN-${Date.now().toString(36).toUpperCase().slice(-6)}`,
        interestedIn: submittedCategory,
        message: 'Your enquiry has been received. Our team will reach out shortly.',
      });

      setFormData({
        fullName: '',
        organizationName: '',
        phoneNumber: '',
        email: '',
        interestedIn: selectedCategory,
        busCount: '',
        district: '',
        message: '',
        privacyConsent: false,
        website: '',
      });
      setErrors({});
      formLoadedAtRef.current = Date.now();
      formStartTrackedRef.current = false;
    } catch {
      setServerError('Network error while submitting your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F3F4F6] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
              Get in touch
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010] text-balance">
              Let&apos;s talk transportation.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#404040]">
              Interested in bringing EvideNow to your school or bus service? We&apos;d like to hear
              from you.
            </p>

            <div className="mt-10 divide-y divide-neutral-300 border-t border-b border-neutral-300">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                onClick={() => trackEvent('email_contact_click', { placement: 'contact_section' })}
                className="flex items-center gap-4 py-4 text-[#101010] hover:text-neutral-700 transition-colors"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-neutral-200 shrink-0">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold text-[#525252]">Email</span>
                  <span className="text-sm font-bold">{CONTACT_INFO.email}</span>
                </div>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackEvent('phone_contact_click', { placement: 'contact_section' })}
                className="flex items-center gap-4 py-4 text-[#101010] hover:text-neutral-700 transition-colors"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-neutral-200 shrink-0">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold text-[#525252]">Call us</span>
                  <span className="text-sm font-bold tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_contact_click', { placement: 'contact_section' })
                }
                className="flex items-center gap-4 py-4 text-[#101010] hover:text-neutral-700 transition-colors"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-neutral-200 shrink-0">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold text-[#525252]">WhatsApp</span>
                  <span className="text-sm font-bold tabular-nums">
                    {CONTACT_INFO.whatsappDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 py-4 text-[#101010]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-neutral-200 shrink-0">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-semibold text-[#525252]">Based in</span>
                  <span className="text-sm font-bold">{CONTACT_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-10">
              <h3 className="text-2xl font-extrabold tracking-tight text-[#101010]">
                Send us an enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#525252]">
                Tell us about your school or bus service and our team will get back to you.
              </p>

              {successInfo ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-7"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFCC00] text-[#101010]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 text-xl font-extrabold text-[#101010]">
                    Enquiry submitted
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                    {successInfo.message}
                  </p>
                  <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-neutral-300 pt-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-[#525252]">Reference ID</dt>
                      <dd className="mt-0.5 font-extrabold text-[#101010] tabular-nums">
                        {successInfo.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#525252]">Category</dt>
                      <dd className="mt-0.5 font-extrabold text-[#101010]">
                        {successInfo.interestedIn}
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => setSuccessInfo(null)}
                    className="mt-6 rounded-xl bg-[#101010] px-5 py-2.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  {/* Honeypot spam protection field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => updateField('website', e.target.value)}
                    />
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-sm font-bold text-[#101010]"
                      >
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <input
                        ref={fullNameInputRef}
                        id="enquiry-full-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-full-name' : undefined}
                        className={`mt-1.5 block w-full rounded-xl border px-4 py-3 text-sm text-[#101010] placeholder:text-neutral-400 focus:outline-2 focus:outline-offset-0 ${
                          errors.fullName
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-neutral-300 focus:border-[#101010] focus:outline-[#101010]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="err-full-name" role="alert" className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-interested-in"
                        className="block text-sm font-bold text-[#101010]"
                      >
                        Interested in <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="enquiry-interested-in"
                        name="interestedIn"
                        required
                        value={formData.interestedIn}
                        onChange={(e) => updateField('interestedIn', e.target.value)}
                        aria-invalid={Boolean(errors.interestedIn)}
                        aria-describedby={errors.interestedIn ? 'err-interested-in' : undefined}
                        className={`mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#101010] focus:outline-2 focus:outline-offset-0 ${
                          errors.interestedIn
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-neutral-300 focus:border-[#101010] focus:outline-[#101010]'
                        }`}
                      >
                        {ENQUIRY_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                      {errors.interestedIn && (
                        <p
                          id="err-interested-in"
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-700"
                        >
                          {errors.interestedIn}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-org"
                        className="block text-sm font-bold text-[#101010]"
                      >
                        Organization name{' '}
                        {orgRequired ? (
                          <span className="text-red-600">*</span>
                        ) : (
                          <span className="font-normal text-[#525252]">(Optional)</span>
                        )}
                      </label>
                      <input
                        id="enquiry-org"
                        name="organizationName"
                        type="text"
                        required={orgRequired}
                        autoComplete="organization"
                        placeholder="School or bus service name"
                        value={formData.organizationName}
                        onChange={(e) => updateField('organizationName', e.target.value)}
                        aria-invalid={Boolean(errors.organizationName)}
                        aria-describedby={errors.organizationName ? 'err-org' : undefined}
                        className={`mt-1.5 block w-full rounded-xl border px-4 py-3 text-sm text-[#101010] placeholder:text-neutral-400 focus:outline-2 focus:outline-offset-0 ${
                          errors.organizationName
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-neutral-300 focus:border-[#101010] focus:outline-[#101010]'
                        }`}
                      />
                      {errors.organizationName && (
                        <p id="err-org" role="alert" className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.organizationName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-bold text-[#101010]"
                      >
                        Phone number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phoneNumber"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98470 12345"
                        value={formData.phoneNumber}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={errors.phoneNumber ? 'err-phone' : undefined}
                        className={`mt-1.5 block w-full rounded-xl border px-4 py-3 text-sm text-[#101010] placeholder:text-neutral-400 tabular-nums focus:outline-2 focus:outline-offset-0 ${
                          errors.phoneNumber
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-neutral-300 focus:border-[#101010] focus:outline-[#101010]'
                        }`}
                      />
                      {errors.phoneNumber && (
                        <p id="err-phone" role="alert" className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-1">
                      <label
                        htmlFor="enquiry-email"
                        className="block text-sm font-bold text-[#101010]"
                      >
                        Email <span className="font-normal text-[#525252]">(Optional)</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@domain.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`mt-1.5 block w-full rounded-xl border px-4 py-3 text-sm text-[#101010] placeholder:text-neutral-400 focus:outline-2 focus:outline-offset-0 ${
                          errors.email
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-neutral-300 focus:border-[#101010] focus:outline-[#101010]'
                        }`}
                      />
                      {errors.email && (
                        <p id="err-email" role="alert" className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-1">
                      <label
                        htmlFor="enquiry-buses"
                        className="block text-sm font-bold text-[#101010]"
                      >
                        Number of buses{' '}
                        <span className="font-normal text-[#525252]">(Optional)</span>
                      </label>
                      <input
                        id="enquiry-buses"
                        name="busCount"
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 12"
                        value={formData.busCount}
                        onChange={(e) => updateField('busCount', e.target.value)}
                        aria-invalid={Boolean(errors.busCount)}
                        aria-describedby={errors.busCount ? 'err-buses' : undefined}
                        className={`mt-1.5 block w-full rounded-xl border px-4 py-3 text-sm text-[#101010] placeholder:text-neutral-400 tabular-nums focus:outline-2 focus:outline-offset-0 ${
                          errors.busCount
                            ? 'border-red-500 focus:outline-red-600'
                            : 'border-neutral-300 focus:border-[#101010] focus:outline-[#101010]'
                        }`}
                      />
                      {errors.busCount && (
                        <p id="err-buses" role="alert" className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.busCount}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-1">
                      <label
                        htmlFor="enquiry-district"
                        className="block text-sm font-bold text-[#101010]"
                      >
                        District / location{' '}
                        <span className="font-normal text-[#525252]">(Optional)</span>
                      </label>
                      <input
                        id="enquiry-district"
                        name="district"
                        type="text"
                        placeholder="e.g. Ernakulam"
                        value={formData.district}
                        onChange={(e) => updateField('district', e.target.value)}
                        aria-invalid={Boolean(errors.district)}
                        className="mt-1.5 block w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-[#101010] placeholder:text-neutral-400 focus:border-[#101010] focus:outline-2 focus:outline-[#101010]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-bold text-[#101010]"
                    >
                      Message <span className="font-normal text-[#525252]">(Optional)</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={3}
                      placeholder="Tell us about your routes, fleet, or requirements"
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      className="mt-1.5 block w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-[#101010] placeholder:text-neutral-400 focus:border-[#101010] focus:outline-2 focus:outline-[#101010]"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="enquiry-consent"
                        name="privacyConsent"
                        type="checkbox"
                        checked={formData.privacyConsent}
                        onChange={(e) => updateField('privacyConsent', e.target.checked)}
                        aria-invalid={Boolean(errors.privacyConsent)}
                        aria-describedby={errors.privacyConsent ? 'err-consent' : undefined}
                        className="mt-0.5 h-4 w-4 rounded border-neutral-400 accent-[#101010] shrink-0"
                      />
                      <span className="text-xs leading-relaxed text-[#404040]">
                        I agree to EvideNow collecting these details to respond to my enquiry in
                        accordance with the{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegalDoc('privacy')}
                          className="font-bold text-[#101010] underline underline-offset-2 hover:text-neutral-700 cursor-pointer"
                        >
                          Privacy Policy
                        </button>
                        . <span className="text-red-600">*</span>
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p
                        id="err-consent"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-red-700"
                      >
                        {errors.privacyConsent}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#101010] px-7 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

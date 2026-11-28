import { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { getWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { WarriMap } from './WarriMap';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  mapsQuotaExceeded: boolean;
  onMapsQuotaExceeded: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

type DeliveryChannel = 'email' | 'whatsapp';

export function ContactSection({
  selectedService,
  onServiceChange,
  mapsQuotaExceeded,
  onMapsQuotaExceeded,
}: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    service: selectedService || SITE_CONFIG.services[0].shortLabel,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedInfo, setSubmittedInfo] = useState<{
    channel: DeliveryChannel;
    summaryText: string;
    actionHref: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmittedInfo(null);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid phone number (at least 10 digits).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.service.trim()) {
      nextErrors.service = 'Please select a service.';
    }

    if (!values.message.trim() || values.message.trim().length < 8) {
      nextErrors.message = 'Please briefly describe your project or enquiry.';
    }

    return nextErrors;
  };

  const buildSummaryText = () => {
    return [
      `Hello ${SITE_CONFIG.business.name},`,
      '',
      `I would like to request a quote for: ${values.service}`,
      '',
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      'Project Details:',
      values.message.trim(),
    ].join('\n');
  };

  const handleDeliver = (channel: DeliveryChannel) => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const summaryText = buildSummaryText();
    const subject = `Quote Request: ${values.service} — ${values.name.trim()}`;
    const mailtoHref = `mailto:${SITE_CONFIG.business.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(summaryText)}`;
    const whatsappHref = getWhatsAppUrl(summaryText);
    const actionHref = channel === 'email' ? mailtoHref : whatsappHref;

    setSubmittedInfo({
      channel,
      summaryText,
      actionHref,
    });
    setCopied(false);

    if (channel === 'email') {
      const link = document.createElement('a');
      link.href = mailtoHref;
      link.click();
    } else {
      const link = document.createElement('a');
      link.href = whatsappHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    }
  };

  const handleCopySummary = async () => {
    if (!submittedInfo) return;
    try {
      await navigator.clipboard.writeText(submittedInfo.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedInfo(null);
    setValues((prev) => ({ ...prev, message: '' }));
    setErrors({});
    nameInputRef.current?.focus();
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'service') {
      onServiceChange(value);
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C27803]">Contact Us</p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl"
          >
            Request a Free Quote or Site Survey
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Tell us what you need and send your request directly via Email or WhatsApp. You can also
            call us right away on either line below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Quote Request Form */}
          <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-8 lg:col-span-6">
            {submittedInfo ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-emerald-200 bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                      {submittedInfo.channel === 'email'
                        ? 'Your Quote Email Is Ready'
                        : 'Your WhatsApp Enquiry Is Ready'}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {submittedInfo.channel === 'email'
                        ? `We prepared a pre-filled email addressed to ${SITE_CONFIG.business.email}. If your email app did not open automatically, tap the button below or copy your message.`
                        : 'We opened WhatsApp with your pre-filled quote enquiry. If it did not launch automatically, tap the button below or copy your message.'}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={submittedInfo.actionHref}
                    target={submittedInfo.channel === 'whatsapp' ? '_blank' : undefined}
                    rel={submittedInfo.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132F55]"
                  >
                    {submittedInfo.channel === 'email' ? (
                      <>
                        <Mail className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                        <span>Open Email App</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                        <span>Open WhatsApp Chat</span>
                      </>
                    )}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>Copied Summary</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-11 items-center justify-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#C27803] hover:underline cursor-pointer"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handleDeliver('email');
                }}
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="e.g. Chinedu Okafor"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-[#F5A623] ${
                      errors.name ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="e.g. 0903 431 2399"
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-[#F5A623] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-[#F5A623] ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => updateField('service', e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    className={`mt-1.5 block min-h-12 w-full rounded-lg border bg-white px-4 py-2.5 text-base text-slate-900 focus-visible:outline-2 focus-visible:outline-[#F5A623] ${
                      errors.service ? 'border-red-500' : 'border-slate-300'
                    }`}
                  >
                    {SITE_CONFIG.services.map((service) => (
                      <option key={service.id} value={service.shortLabel}>
                        {service.shortLabel}
                      </option>
                    ))}
                    <option value="Multiple Services / General Enquiry">
                      Multiple Services / General Enquiry
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.service}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share your location in Warri/Delta State, building type (home, office, church, school), and what you want installed..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-[#F5A623] ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F5A623] px-5 py-3 text-sm font-semibold text-[#0B1F3A] whitespace-nowrap transition-colors duration-150 hover:bg-[#DC8F12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] cursor-pointer"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send via Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeliver('whatsapp')}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#132F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#F5A623]" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>

                <p className="text-xs text-slate-500">
                  Direct destination: {SITE_CONFIG.business.email} · WhatsApp +
                  {SITE_CONFIG.business.whatsappNumber}
                </p>
              </form>
            )}
          </div>

          {/* Contact Details + Embedded Google Map */}
          <div className="space-y-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C27803]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                    Call Directly
                  </h3>
                  <div className="mt-1 flex flex-col space-y-1">
                    {SITE_CONFIG.business.phones.map((phone) => (
                      <a
                        key={phone.telHref}
                        href={phone.telHref}
                        className="text-sm font-semibold text-[#0B1F3A] hover:text-[#C27803] tabular-nums"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C27803]" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">Email</h3>
                  <a
                    href={`mailto:${SITE_CONFIG.business.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-[#0B1F3A] hover:text-[#C27803]"
                  >
                    {SITE_CONFIG.business.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C27803]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">Location</h3>
                  <p className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                    {SITE_CONFIG.business.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C27803]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                    Working Hours
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {SITE_CONFIG.business.businessHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Interactive Warri Google Map */}
            <WarriMap
              quotaExceeded={mapsQuotaExceeded}
              onQuotaExceeded={onMapsQuotaExceeded}
            />

            {/* Social Media Placeholders */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <span className="text-xs font-semibold text-slate-500">Connect with us</span>
              <div className="flex items-center gap-2">
                {SITE_CONFIG.business.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={`${SITE_CONFIG.business.name} on ${social.name}`}
                    title={`${social.name} (${social.handle})`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#0B1F3A] hover:text-[#0B1F3A]"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SocialIcon({ name }: { name: 'Facebook' | 'Instagram' | 'LinkedIn' | 'X' }) {
  switch (name) {
    case 'Facebook':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12c-.3-.04-1.3-.12-2.48-.12-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.25 7.44A1.97 1.97 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.45 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.61V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'X':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

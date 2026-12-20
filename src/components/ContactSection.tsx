import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  CONTACT_METHODS,
  STUDIO_CONFIG,
  WEBSITE_TYPES,
} from '../data/studioData';

interface ContactSectionProps {
  preselectedWebsiteType: string;
}

interface FormState {
  fullName: string;
  email: string;
  businessName: string;
  websiteType: string;
  description: string;
  budget: string;
  preferredMethod: (typeof CONTACT_METHODS)[number];
}

export function ContactSection({ preselectedWebsiteType }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    businessName: '',
    websiteType: WEBSITE_TYPES[0],
    description: '',
    budget: BUDGET_OPTIONS[1],
    preferredMethod: 'Email',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [briefReady, setBriefReady] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'brief' | null>(null);

  useEffect(() => {
    if (preselectedWebsiteType && WEBSITE_TYPES.includes(preselectedWebsiteType)) {
      setForm((prev) => ({ ...prev, websiteType: preselectedWebsiteType }));
      setBriefReady(false);
    }
  }, [preselectedWebsiteType]);

  const copyText = (text: string, key: 'email' | 'phone' | 'brief') => {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedKey(key);
        window.setTimeout(() => setCopiedKey(null), 2400);
      })
      .catch(() => {});
  };

  const formattedMessage = () =>
    [
      `New Website Enquiry — Site Happens`,
      ``,
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Business: ${form.businessName.trim() || 'Not specified'}`,
      `Website Type: ${form.websiteType}`,
      `Estimated Budget: ${form.budget}`,
      `Preferred Contact Method: ${form.preferredMethod}`,
      ``,
      `Project Description:`,
      form.description.trim(),
    ].join('\n');

  const mailtoHref = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(
    `Project Enquiry: ${form.websiteType}${form.businessName ? ` — ${form.businessName.trim()}` : ''}`
  )}&body=${encodeURIComponent(formattedMessage())}`;

  const whatsappHref = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    formattedMessage()
  )}`;

  const quickWhatsAppHref = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Site Happens, I would like to discuss a website project.'
  )}`;

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.description.trim().length < 15) {
      next.description = 'Please share a brief description of your project (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setBriefReady(false);
      return;
    }
    setBriefReady(true);
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setBriefReady(false);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#111111] border-b border-[#292929] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[13px] font-medium tracking-[0.14em] uppercase text-[#A0A0A0]">
                Start a Conversation
              </p>
              <h2
                className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-white leading-[1.06]"
                style={{
                  fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                  textWrap: 'balance',
                }}
              >
                HAVE A PROJECT IN MIND?
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-[#A0A0A0] max-w-[44ch]">
                Tell us what you are building and how you prefer to be reached. You can complete
                the brief or contact us directly using email, WhatsApp, or phone.
              </p>
            </div>

            {/* Official Contact Details */}
            <div className="divide-y divide-[#292929] border-y border-[#292929]">
              <div className="py-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[12px] uppercase tracking-[0.1em] text-[#A0A0A0] mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="text-[15.5px] font-medium text-white hover:text-[#A0A0A0] transition-colors break-all"
                  >
                    {STUDIO_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(STUDIO_CONFIG.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#292929] bg-[#171717] text-[#A0A0A0] hover:border-white hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4 text-white" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.1em] text-[#A0A0A0] mb-1">
                    WhatsApp / Phone
                  </p>
                  <a
                    href={`tel:${STUDIO_CONFIG.phoneHref}`}
                    className="text-[15.5px] font-medium text-white hover:text-[#A0A0A0] transition-colors tabular-nums"
                  >
                    {STUDIO_CONFIG.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(STUDIO_CONFIG.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#292929] bg-[#171717] text-[#A0A0A0] hover:border-white hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-4 w-4 text-white" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Direct Clickable Contact Actions */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white px-6 py-3.5 text-[14px] font-semibold text-[#080808] hover:bg-[#e5e5e5] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#292929] bg-[#171717] px-4 py-3 text-[13.5px] font-medium text-white hover:border-white transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
                <a
                  href={`tel:${STUDIO_CONFIG.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#292929] bg-[#171717] px-4 py-3 text-[13.5px] font-medium text-white hover:border-white transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Directly</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Project Enquiry Form */}
          <div className="lg:col-span-7 border border-[#292929] bg-[#171717] p-6 sm:p-9">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-white">
                    Full name <span className="text-[#A0A0A0]">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full border border-[#292929] bg-[#080808] px-4 py-3 text-[14.5px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none transition-colors"
                  />
                  {errors.fullName && (
                    <span className="block text-[12.5px] text-[#E5E5E5]">{errors.fullName}</span>
                  )}
                </label>

                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-white">
                    Email address <span className="text-[#A0A0A0]">*</span>
                  </span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full border border-[#292929] bg-[#080808] px-4 py-3 text-[14.5px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <span className="block text-[12.5px] text-[#E5E5E5]">{errors.email}</span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-white">Business name</span>
                  <input
                    type="text"
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="Optional"
                    className="w-full border border-[#292929] bg-[#080808] px-4 py-3 text-[14.5px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none transition-colors"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-white">
                    Type of website required
                  </span>
                  <select
                    value={form.websiteType}
                    onChange={(e) => updateField('websiteType', e.target.value)}
                    className="w-full border border-[#292929] bg-[#080808] px-4 py-3 text-[14.5px] text-white focus:border-white focus:outline-none transition-colors"
                  >
                    {WEBSITE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-[13px] font-medium text-white">
                  Project description <span className="text-[#A0A0A0]">*</span>
                </span>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Share your goals, key pages or features needed, and any timeline you have in mind."
                  aria-invalid={Boolean(errors.description)}
                  className="w-full border border-[#292929] bg-[#080808] px-4 py-3 text-[14.5px] text-white placeholder:text-[#666666] focus:border-white focus:outline-none transition-colors resize-y"
                />
                {errors.description && (
                  <span className="block text-[12.5px] text-[#E5E5E5]">{errors.description}</span>
                )}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-2">
                  <span className="text-[13px] font-medium text-white">Estimated budget</span>
                  <select
                    value={form.budget}
                    onChange={(e) => updateField('budget', e.target.value)}
                    className="w-full border border-[#292929] bg-[#080808] px-4 py-3 text-[14.5px] text-white focus:border-white focus:outline-none transition-colors"
                  >
                    {BUDGET_OPTIONS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </label>

                <fieldset className="space-y-2">
                  <legend className="text-[13px] font-medium text-white">
                    Preferred contact method
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {CONTACT_METHODS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={form.preferredMethod === method}
                        onClick={() => updateField('preferredMethod', method)}
                        className={`py-3 px-2 text-[12.5px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          form.preferredMethod === method
                            ? 'border-white bg-white text-[#080808]'
                            : 'border-[#292929] bg-[#080808] text-[#A0A0A0] hover:border-white hover:text-white'
                        }`}
                      >
                        {method === 'Phone Call' ? 'Phone' : method}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="pt-2 space-y-4">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-white px-7 py-4 text-[14px] font-semibold text-[#080808] hover:bg-[#e5e5e5] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Project Enquiry</span>
                </button>
                <p className="text-[12.5px] leading-relaxed text-[#A0A0A0]">
                  Direct dispatch — no backend form server is connected on this site. Submitting
                  validates your brief and opens real options to send it straight via email or
                  WhatsApp.
                </p>
              </div>
            </form>

            {/* Honest Dispatch Panel once validated */}
            {briefReady && (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 border border-white bg-[#080808] p-6 space-y-4 animate-fade-in"
              >
                <div className="space-y-1">
                  <p className="text-[14px] font-semibold text-white">
                    Your enquiry brief is ready to send
                  </p>
                  <p className="text-[13.5px] text-[#A0A0A0]">
                    Nothing has been transmitted yet. Choose how you would like to send it to Site
                    Happens:
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-white px-4 py-3 text-[13px] font-semibold text-[#080808] hover:bg-[#e5e5e5] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-[#292929] bg-[#171717] px-4 py-3 text-[13px] font-medium text-white hover:border-white transition-colors whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(formattedMessage(), 'brief')}
                    className="inline-flex items-center justify-center gap-2 border border-[#292929] bg-[#171717] px-4 py-3 text-[13px] font-medium text-white hover:border-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedKey === 'brief' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

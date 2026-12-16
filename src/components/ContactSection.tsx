import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl, triggerExternalAnchor } from '../config/clinic';

interface ContactFormValues {
  name: string;
  contact: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<ContactFormValues>({
    name: '',
    contact: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_CONFIG.brandName}, I have a general enquiry regarding your dental services in Nagpur.`
  );

  const validate = (values: ContactFormValues): ContactFormErrors => {
    const next: ContactFormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!values.contact.trim() || values.contact.trim().length < 5) {
      next.contact = 'Please enter a valid phone number or email.';
    }
    if (!values.message.trim() || values.message.trim().length < 5) {
      next.message = 'Please enter your question or message.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const text = [
      `Hello ${CLINIC_CONFIG.brandName} (Nagpur),`,
      `Contact Page Enquiry:`,
      ``,
      `Name: ${form.name.trim()}`,
      `Phone / Email: ${form.contact.trim()}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(text);
    setSentUrl(url);
    triggerExternalAnchor(url);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-teal-700">Contact Us · Nagpur, Maharashtra</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
            Reach Our Clinic Desk Directly
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Call, message on WhatsApp, or send a quick question below. All clinic details are
            easy to update before launch.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Info + Hours + Map Placeholder */}
          <div className="space-y-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-teal-700">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-sm font-semibold text-slate-900">
                  Phone & WhatsApp
                </h3>
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="mt-1 block text-base font-semibold text-teal-700 hover:text-teal-800 tabular-nums"
                >
                  +91 {CLINIC_CONFIG.phoneDisplay}
                </a>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-sm font-semibold text-slate-900">
                  Clinic Location
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {CLINIC_CONFIG.sampleAddress}
                </p>
              </div>
            </div>

            {/* Editable Sample Clinic Hours */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Clinic Hours
                  </h3>
                </div>
                <span className="text-xs font-medium text-slate-500">
                  Editable Sample Information
                </span>
              </div>

              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                {CLINIC_CONFIG.hours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                  >
                    <dt className="font-medium text-slate-800">{slot.days}</dt>
                    <dd className="text-slate-600 tabular-nums">{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Google Maps Embed Placeholder for Nagpur */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative flex min-h-[210px] flex-col justify-between bg-gradient-to-br from-sky-50 via-slate-50 to-teal-50/70 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-teal-800">
                      Google Maps Embed Placeholder
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-slate-900">
                      Nagpur, Maharashtra, India
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Replace with your clinic’s verified Google Maps embed iframe or pin URL.
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
                  <span className="text-xs text-slate-500">
                    Area Preview: Dharampeth / West High Court Road, Nagpur
                  </span>
                  <a
                    href="https://maps.google.com/?q=Nagpur,Maharashtra,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <span>View Nagpur on Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Send a General Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Have a question about timings, location, or treatments? Send us a quick message.
              </p>

              {sentUrl ? (
                <div className="mt-6 space-y-5 rounded-xl border border-teal-200 bg-teal-50/60 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-sm font-semibold text-slate-900">
                        Message Prepared for WhatsApp
                      </p>
                      <p className="mt-1 text-sm text-slate-700">
                        Your enquiry message is formatted and ready to send to{' '}
                        <span className="font-medium tabular-nums">
                          +91 {CLINIC_CONFIG.phoneDisplay}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={sentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSentUrl(null)}
                      className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Your Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone-email"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Phone Number or Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-phone-email"
                      type="text"
                      required
                      placeholder="e.g., 98XXXXXXXX or name@example.com"
                      value={form.contact}
                      onChange={(e) => {
                        setForm({ ...form, contact: e.target.value });
                        if (errors.contact) setErrors({ ...errors, contact: undefined });
                      }}
                      aria-invalid={Boolean(errors.contact)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {errors.contact && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Your Question <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="How can our dental team help you?"
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message on WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

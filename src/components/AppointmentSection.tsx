import { useEffect, useState, type FormEvent } from 'react';
import { CalendarCheck, MessageCircle, Phone, CheckCircle2, RotateCcw } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl, triggerExternalAnchor } from '../config/clinic';
import { DENTAL_SERVICES } from '../data/clinicData';

interface AppointmentSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormValues {
  patientName: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  patientName?: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
}

const TIME_SLOTS = [
  '10:00 AM – 11:30 AM (Morning)',
  '11:30 AM – 1:30 PM (Midday)',
  '5:00 PM – 6:30 PM (Evening)',
  '6:30 PM – 8:00 PM (Late Evening)',
];

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentSection({
  selectedService,
  onServiceChange,
}: AppointmentSectionProps) {
  const [values, setValues] = useState<FormValues>({
    patientName: '',
    phone: '',
    service: selectedService || DENTAL_SERVICES[0].title,
    preferredDate: '',
    preferredTime: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setPreparedWhatsAppUrl(null);
    }
  }, [selectedService]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.patientName.trim() || form.patientName.trim().length < 2) {
      nextErrors.patientName = 'Please enter the patient’s full name.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (!form.service.trim()) {
      nextErrors.service = 'Please select a dental service.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred date.';
    }

    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please choose a preferred time slot.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    const whatsappMessage = [
      `Hello ${CLINIC_CONFIG.brandName} (Nagpur),`,
      `I would like to submit an appointment enquiry:`,
      ``,
      `Patient Name: ${values.patientName.trim()}`,
      `Phone Number: ${values.phone.trim()}`,
      `Dental Service: ${values.service}`,
      `Preferred Date: ${values.preferredDate}`,
      `Preferred Time: ${values.preferredTime}`,
      values.message.trim() ? `Additional Message: ${values.message.trim()}` : null,
      ``,
      `Please share available slot options. Thank you.`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const url = buildWhatsAppUrl(whatsappMessage);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setPreparedWhatsAppUrl(url);
      setSubmittedSummary({ ...values });
      triggerExternalAnchor(url);
    }, 220);
  };

  const handleReset = () => {
    setPreparedWhatsAppUrl(null);
    setSubmittedSummary(null);
    setErrors({});
  };

  const todayIso = getTodayIso();

  return (
    <section
      id="appointment"
      className="scroll-mt-20 border-t border-slate-200/80 bg-gradient-to-b from-sky-50/50 to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-teal-700">Appointment Enquiry</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
              Request a Visit Slot via WhatsApp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Complete this short enquiry form with your preferred service and timing. Submitting
              opens WhatsApp with a structured enquiry message to our Nagpur desk — no account or
              login required.
            </p>

            <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-3">
                <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900">
                    Enquiry vs. Confirmation
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Submitting this form sends an appointment enquiry to{' '}
                    <span className="font-medium text-slate-800 tabular-nums">
                      +91 {CLINIC_CONFIG.phoneDisplay}
                    </span>
                    . Your visit time is confirmed only after the clinic desk replies.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-medium text-slate-500">Prefer speaking directly?</p>
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="mt-2 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Call {CLINIC_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form / Ready State Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {preparedWhatsAppUrl && submittedSummary ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50/70 p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        WhatsApp Appointment Enquiry Ready
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">
                        Please note: Submitting this form initiates an appointment enquiry on
                        WhatsApp and does not automatically confirm a slot until the clinic responds.
                      </p>
                    </div>
                  </div>

                  <dl className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-slate-500">Patient Name</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">
                        {submittedSummary.patientName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Phone Number</dt>
                      <dd className="mt-0.5 font-medium text-slate-900 tabular-nums">
                        {submittedSummary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Selected Service</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">
                        {submittedSummary.service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Date & Time</dt>
                      <dd className="mt-0.5 font-medium text-slate-900 tabular-nums">
                        {submittedSummary.preferredDate} · {submittedSummary.preferredTime}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp Enquiry</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Edit Details</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Patient Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g., Aarav Deshmukh"
                        value={values.patientName}
                        onChange={(e) => {
                          setValues({ ...values, patientName: e.target.value });
                          if (errors.patientName) setErrors({ ...errors, patientName: undefined });
                        }}
                        aria-invalid={Boolean(errors.patientName)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                      {errors.patientName && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.patientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Phone Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        inputMode="tel"
                        placeholder="10-digit mobile number"
                        value={values.phone}
                        onChange={(e) => {
                          setValues({ ...values, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Select Dental Service <span className="text-rose-600">*</span>
                    </label>
                    <select
                      id="booking-service"
                      required
                      value={values.service}
                      onChange={(e) => {
                        const next = e.target.value;
                        setValues({ ...values, service: next });
                        onServiceChange(next);
                        if (errors.service) setErrors({ ...errors, service: undefined });
                      }}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    >
                      {DENTAL_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="General Consultation">General Consultation</option>
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Preferred Date <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={todayIso}
                        value={values.preferredDate}
                        onChange={(e) => {
                          setValues({ ...values, preferredDate: e.target.value });
                          if (errors.preferredDate) {
                            setErrors({ ...errors, preferredDate: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                      {errors.preferredDate && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Preferred Time <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="booking-time"
                        required
                        value={values.preferredTime}
                        onChange={(e) => {
                          setValues({ ...values, preferredTime: e.target.value });
                          if (errors.preferredTime) {
                            setErrors({ ...errors, preferredTime: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredTime)}
                        className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      >
                        <option value="">Choose a time window</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Additional Message <span className="text-xs font-normal text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      placeholder="Share any tooth sensitivity, questions, or preferred doctor..."
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isSubmitting ? 'Preparing WhatsApp Enquiry...' : 'Send Enquiry via WhatsApp'}
                      </span>
                    </button>
                    <p className="mt-2.5 text-xs text-slate-500">
                      Opens WhatsApp addressed to +91 {CLINIC_CONFIG.phoneDisplay}. Submitting sends
                      an enquiry and does not guarantee instant slot confirmation.
                    </p>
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

import { Phone, ArrowRight, MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppUrl } from '../config/clinic';
import { CLINIC_IMAGES, HERO_HIGHLIGHTS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function HeroSection() {
  const quickWhatsAppHref = buildWhatsAppUrl(
    `Hello ${CLINIC_CONFIG.brandName}, I would like to enquire about booking a dental appointment in Nagpur.`
  );

  return (
    <section id="top" className="border-b border-slate-200/80 bg-gradient-to-b from-sky-50/60 via-white to-white">
      <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-teal-800">
              <span>{CLINIC_CONFIG.tagline}</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-600">
                {CLINIC_CONFIG.city}, {CLINIC_CONFIG.state}
              </span>
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              <span className="text-slate-500">Portfolio Demo</span>
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 text-balance sm:text-5xl lg:text-[3.5rem]">
              A Healthier Smile Starts Here.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Thoughtful, gentle dental care for individuals and families across Nagpur. From routine
              check-ups and painless cleanings to restorative and orthodontic consultations, every
              visit is unhurried and clearly explained.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#appointment"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CLINIC_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>Call Now · {CLINIC_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-5">
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 underline-offset-4 transition-colors hover:text-sky-900 hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Or message our Nagpur desk directly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Hero Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:min-h-[360px]">
              <ClinicImage
                src={CLINIC_IMAGES.hero}
                alt="Sunlit modern dental consultation room at SmileCare Dental Clinic"
                className="h-full w-full object-cover lg:h-full"
                fallbackTitle="SmileCare Dental Suite"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-sky-200">
                  Illustrative Clinic Preview · Nagpur, Maharashtra
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  Bright, calm treatment suites built for comfortable visits
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Clinic Highlights Strip */}
        <div className="mt-12 grid gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="rounded-xl bg-slate-50/80 p-5 border border-slate-200/70">
              <p className="font-display text-sm font-semibold text-slate-900 tabular-nums">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

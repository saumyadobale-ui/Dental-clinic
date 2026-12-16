import { CLINIC_IMAGES } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image Column */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <ClinicImage
                src={CLINIC_IMAGES.treatmentSuite}
                alt="Modern dental treatment room with digital imaging monitor and sterile instruments"
                className="h-full w-full object-cover lg:h-full"
                fallbackTitle="Modern Dental Treatment Bay"
              />
            </div>
          </div>

          {/* Content Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-semibold text-teal-700">
              About Our Practice · Sample Clinic Overview
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
              Calm, Patient-First Dentistry Designed Around Trust
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              SmileCare Dental Clinic is presented as a modern neighbourhood dental practice model
              for Nagpur, Maharashtra. Our goal is simple: make every dental check-up, cleaning, or
              restorative visit clear, comfortable, and respectful of your time.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Rather than rushing patients through procedures, we prioritize gentle chairside
              communication, clean clinical hygiene, and straightforward scheduling via phone or
              WhatsApp.
            </p>

            <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-sky-50/40 p-5">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To deliver attentive, hygiene-focused preventive and restorative dentistry where
                  patients feel informed, relaxed, and respected at every step.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-5">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To build long-term oral health habits across Nagpur families through transparent
                  guidance, modern diagnostic tools, and warm care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

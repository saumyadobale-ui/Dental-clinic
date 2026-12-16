import { WHY_CHOOSE_PILLARS } from '../data/clinicData';
import { CLINIC_CONFIG } from '../config/clinic';

export function WhyChooseSection() {
  return (
    <section className="bg-slate-900 py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-teal-300">
              Why Families Choose SmileCare
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Built Around Cleanliness, Clarity, and Comfort
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Every aspect of this Nagpur dental clinic model is structured to remove uncertainty —
              from spotless clinical bays to direct WhatsApp appointment coordination.
            </p>

            <div className="mt-8 border-t border-slate-800 pt-6">
              <p className="text-sm text-slate-400">Direct Enquiry Desk</p>
              <a
                href={CLINIC_CONFIG.phoneHref}
                className="mt-1 inline-block font-display text-2xl font-bold tracking-tight text-white transition-colors hover:text-teal-300 tabular-nums"
              >
                +91 {CLINIC_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-slate-800 bg-slate-800/50 p-6"
              >
                <span className="font-display text-sm font-semibold text-teal-300 tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

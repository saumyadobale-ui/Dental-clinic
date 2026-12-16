import { Info } from 'lucide-react';
import { SAMPLE_DENTISTS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function DentistsSection() {
  return (
    <section id="dentists" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">
              Our Dentists · Sample Demo Profiles
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
              Meet the Clinical Team
            </h2>
          </div>

          <div className="flex max-w-md items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
            <span>
              <strong>Sample Information:</strong> Doctor names, qualifications, and portraits below
              are illustrative demo profiles to be replaced with your real Nagpur clinic team.
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_DENTISTS.map((dentist) => (
            <article
              key={dentist.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                <ClinicImage
                  src={dentist.imageSrc}
                  alt={dentist.imageAlt}
                  className="h-full w-full object-cover object-top"
                  fallbackTitle={dentist.name}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-teal-700">
                  {dentist.specialization}
                  <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-500">{dentist.experienceNote}</span>
                </p>

                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  {dentist.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-slate-700">
                  {dentist.qualification}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{dentist.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Info, Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/clinicData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">
              Patient Feedback · Illustrative Sample Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
              How Your Clinic Reviews Will Appear
            </h2>
          </div>

          <div className="flex max-w-md items-start gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
            <span>
              <strong>Demo Content Notice:</strong> The stories below are illustrative sample
              testimonials created for demonstration purposes and are not genuine patient reviews.
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-500">
                    Sample Demo Story
                  </span>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-slate-200/80 pt-4">
                <p className="font-display text-sm font-semibold text-slate-900">
                  {item.patientName}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {item.treatment}
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                  <span>{item.area}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Scan,
  Sun,
  AlignCenter,
  Smile,
  HeartHandshake,
  ArrowUpRight,
} from 'lucide-react';
import { DENTAL_SERVICES, type DentalService, type ServiceIconKey } from '../data/clinicData';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

const FILTER_GROUPS = [
  { id: 'all', label: 'All Services' },
  { id: 'preventive', label: 'Preventive & Kids' },
  { id: 'restorative', label: 'Restorative & Implants' },
  { id: 'aesthetic', label: 'Braces & Cosmetic' },
] as const;

type FilterId = (typeof FILTER_GROUPS)[number]['id'];

function renderServiceIcon(iconKey: ServiceIconKey) {
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (iconKey) {
    case 'stethoscope':
      return <Stethoscope {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'scan':
      return <Scan {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'align-center':
      return <AlignCenter {...props} />;
    case 'smile':
      return <Smile {...props} />;
    case 'heart-handshake':
      return <HeartHandshake {...props} />;
  }
}

function matchesFilter(service: DentalService, filter: FilterId): boolean {
  if (filter === 'all') return true;
  if (filter === 'preventive') {
    return ['general-dentistry', 'teeth-cleaning', 'pediatric-dentistry'].includes(service.id);
  }
  if (filter === 'restorative') {
    return ['root-canal-treatment', 'dental-implants'].includes(service.id);
  }
  return ['teeth-whitening', 'braces-orthodontics', 'cosmetic-dentistry'].includes(service.id);
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleServices = DENTAL_SERVICES.filter((service) =>
    matchesFilter(service, activeFilter)
  );

  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">Comprehensive Dental Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
              Focused Treatments for Every Stage of Oral Health
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Select any treatment below to pre-fill your appointment enquiry on WhatsApp.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter dental services"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 self-start"
          >
            {FILTER_GROUPS.map((group) => {
              const isActive = activeFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveFilter(group.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-teal-700 transition-colors duration-150 group-hover:bg-teal-700 group-hover:text-white">
                    {renderServiceIcon(service.icon)}
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {service.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">{service.focusNote}</p>
                <button
                  type="button"
                  onClick={() => onEnquireService(service.title)}
                  className="mt-3 inline-flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-teal-700 hover:bg-teal-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

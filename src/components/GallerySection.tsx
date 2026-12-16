import { useEffect, useState } from 'react';
import { Expand, Shield, Sparkles, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function GallerySection() {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  return (
    <section id="gallery" className="scroll-mt-20 bg-slate-50/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-teal-700">Clinic Gallery · Visual Preview</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
            Clean Spaces & Modern Dental Equipment
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Explore our illustrative clinic interiors, chairside digital diagnostics, and welcoming
            patient waiting lounge.
          </p>
        </div>

        {/* Modern Bento Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Primary Wide Interior */}
          <button
            type="button"
            onClick={() => setActivePhoto(GALLERY_ITEMS[0])}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left lg:col-span-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <ClinicImage
                src={GALLERY_ITEMS[0].imageSrc}
                alt={GALLERY_ITEMS[0].imageAlt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle={GALLERY_ITEMS[0].title}
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {GALLERY_ITEMS[0].title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{GALLERY_ITEMS[0].caption}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors group-hover:bg-slate-900 group-hover:text-white">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Treatment Bay */}
          <button
            type="button"
            onClick={() => setActivePhoto(GALLERY_ITEMS[1])}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left lg:col-span-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <div className="aspect-[4/3] w-full flex-1 overflow-hidden bg-slate-100">
              <ClinicImage
                src={GALLERY_ITEMS[1].imageSrc}
                alt={GALLERY_ITEMS[1].imageAlt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle={GALLERY_ITEMS[1].title}
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {GALLERY_ITEMS[1].title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{GALLERY_ITEMS[1].caption}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors group-hover:bg-slate-900 group-hover:text-white">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Reception Lounge */}
          <button
            type="button"
            onClick={() => setActivePhoto(GALLERY_ITEMS[2])}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left lg:col-span-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <ClinicImage
                src={GALLERY_ITEMS[2].imageSrc}
                alt={GALLERY_ITEMS[2].imageAlt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackTitle={GALLERY_ITEMS[2].title}
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {GALLERY_ITEMS[2].title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{GALLERY_ITEMS[2].caption}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors group-hover:bg-slate-900 group-hover:text-white">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Architectural Hygiene & Diagnostics Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-900">
                Structured Hygiene & Digital Diagnostics
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Every clinical bay is organized around clear sterilization workflows, sealed
                instrument pouches, and digital intraoral visualization so patients can see and
                understand their dental health clearly.
              </p>
            </div>

            <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Sparkles className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Sealed Sterile Kits</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Prepared individually before each scheduled consultation.
                </p>
              </div>

              <div className="rounded-xl bg-sky-50/60 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Shield className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Chairside Clarity</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Visual review of scans before recommending any care plan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-slate-500">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[75vh] w-full overflow-hidden bg-slate-100">
              <ClinicImage
                src={activePhoto.imageSrc}
                alt={activePhoto.imageAlt}
                className="h-full max-h-[75vh] w-full object-contain"
                fallbackTitle={activePhoto.title}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
